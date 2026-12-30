"""WhatsApp bridge server: WAHA webhook + the Gradio UI in one process.

Run this *instead of* ``web_app.py`` when WhatsApp is enabled. It loads the model
once (shared with the mounted Gradio UI via the ``get_engine`` singleton), exposes
``POST /whatsapp/webhook`` for WAHA to push inbound messages to, and sends replies
back through a ``WahaClient``. Generation runs in a threadpool and the webhook
returns ``200`` immediately so WAHA's webhook does not time out while the GPU works.

Mock mode (``KAYA_WHATSAPP_MOCK=1`` or ``whatsapp.mock_mode: true``) swaps in
``MockWahaClient`` so the entire flow runs with no real number — replies are
captured and readable at ``GET /whatsapp/outbox``. This is what
``scripts/whatsapp_simulator.py`` drives.

    KAYA_WHATSAPP_MOCK=1 kaya_chatbot_env/bin/python -m src.chat.whatsapp_server
"""

import asyncio
import hmac
import os
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent.parent))

from fastapi import BackgroundTasks, FastAPI, Header, HTTPException, Request
from starlette.concurrency import run_in_threadpool

from src.config_loader import load_config
from src.chat.engine import get_engine, build_system_prompt
from src.chat.gpu_lock import GpuBusyError, gpu_section, run_when_gpu_free
from src.chat.inference_backend import ensure_model_loaded, gpu1_lent
from src.chat.whatsapp_adapter import PendingReply, WhatsAppAdapter
from src.chat.relay import BacklogTracker, RelayState, parse_envelope
from src.chat.waha_client import WahaClient, MockWahaClient
from src.chat import metrics
from src.chat import feedback
from src.chat import poll_votes
from src.chat import chats_mcp
from src.chat.web_search import CITATION_PREFIX

# WAHA event names that carry an emoji reaction (engine-dependent spelling).
_REACTION_EVENTS = ("message.reaction", "reaction")
# WAHA event names that carry a tap on a poll. The Pi journals them and the
# adapter records who voted (src/chat/poll_votes.py); they are never answered.
_POLL_EVENTS = poll_votes.POLL_VOTE_EVENTS + poll_votes.POLL_VOTE_FAILED_EVENTS

_docker_cfg = "/app/config.yaml"
_local_cfg = str(Path(__file__).parent.parent.parent / "config.yaml")
config_path = _docker_cfg if os.path.exists(_docker_cfg) else _local_cfg
config = load_config(config_path)

_wcfg = config.setdefault("whatsapp", {})

# Merge real phone->name mappings from a gitignored local file (PII stays out of
# git). Keys are bare phone numbers or full JIDs; see config.yaml whatsapp.contacts.
import json as _json

_contacts_path = Path(config_path).parent / "data" / "whatsapp_contacts.json"
if _contacts_path.exists():
    try:
        _local_contacts = _json.loads(_contacts_path.read_text(encoding="utf-8"))
        _wcfg["contacts"] = {**(_wcfg.get("contacts") or {}), **_local_contacts}
        print(f"✓ Loaded {len(_local_contacts)} WhatsApp contact name(s) from {_contacts_path.name}")
    except Exception as exc:  # noqa: BLE001
        print(f"⚠️  Could not read {_contacts_path}: {exc}")

# Let the adapter learn phone -> member mappings from real traffic: group_members.json
# has names and aliases but no phone numbers, so the map cannot be generated ahead of
# time. Matching WhatsApp's pushName against an alias fills it in as people talk.
_wcfg["contacts_file"] = str(_contacts_path)
_wcfg["chat_names_file"] = str(Path(config_path).parent / "data" / "whatsapp_chat_names.json")
try:
    _members_file = config.get("data", {}).get("group_members_file")
    if _members_file:
        _mpath = Path(_members_file)
        if not _mpath.is_absolute():
            _mpath = Path(config_path).parent / _members_file
        if _mpath.exists():
            _members = _json.loads(_mpath.read_text(encoding="utf-8"))
            _members = _members.get("members", _members) if isinstance(_members, dict) else _members
            _aliases = {}
            for _m in _members:
                _name = _m.get("name") if isinstance(_m, dict) else str(_m)
                if not _name:
                    continue
                _aliases[_name.lower()] = _name
                for _a in (_m.get("aliases") or []) if isinstance(_m, dict) else []:
                    _aliases[str(_a).lower()] = _name
            _wcfg["member_aliases"] = _aliases
            print(f"✓ Loaded {len(_aliases)} member name/alias(es) for speaker resolution")
except Exception as exc:  # noqa: BLE001
    print(f"⚠️  Could not load member aliases: {exc}")

# The same resolver the extraction pipeline uses, so the live bot and the corpus
# agree on who somebody is. It adds per-token matching and the sender_aliases
# overrides, neither of which the bridge had: "Tomas Carnall" was resolving to
# nobody because only the FIRST token was tried and the alias is "tomás".
_sender_resolver = None
try:
    from src.data.identity_resolver import SenderResolver

    if _mpath.exists():
        _sender_resolver = SenderResolver(
            _mpath, (config.get("data", {}) or {}).get("sender_aliases") or {})
        print("✓ Sender resolver ready (token matching + sender_aliases)")
        # Name anyone the resolver cannot place. Their messages are invisible to
        # person-filtered retrieval and would become a phantom profile the moment
        # the biography refresh runs. Genuine outsiders appear here too, which is
        # why this warns rather than acting.
        for _sender, _count in sorted(
            _sender_resolver.unresolved_senders(
                Path(config_path).parent / "data" / "live_messages").items(),
            key=lambda kv: -kv[1],
        ):
            print(f"⚠️  sender {_sender!r} ({_count} msg) maps to no member — add an "
                  f"alias in group_members.json or data.sender_aliases")
except Exception as exc:  # noqa: BLE001 — fall back to the bridge's own matching
    print(f"⚠️  Could not build the sender resolver: {exc}")

# Which chats count as GROUP-WIDE memory, from a gitignored local file (a chat id
# is still an identifier, so it stays out of git like the contacts and whitelist).
# Shape: {"shared_chats": ["1203...@g.us"], "shared_communities": ["1203...@g.us"]}.
# Without this the group's own history is private to it — safe, but it loses the
# shared memory the bot exists for. The adapter writes community groups it
# discovers back into the same file.
_scopes_path = Path(config_path).parent / "data" / "whatsapp_shared_chats.json"
_wcfg["shared_chats_file"] = str(_scopes_path)
if _scopes_path.exists():
    try:
        _shared = _json.loads(_scopes_path.read_text(encoding="utf-8"))
        _wcfg["shared_chats"] = list(
            {*(_wcfg.get("shared_chats") or []), *(_shared.get("shared_chats") or [])}
        )
        _wcfg["shared_communities"] = list(
            {*(_wcfg.get("shared_communities") or []),
             *(_shared.get("shared_communities") or [])}
        )
        print(f"✓ Loaded {len(_wcfg['shared_chats'])} shared-memory chat id(s), "
              f"{len(_wcfg['shared_communities'])} shared communit(y/ies)")
    except Exception as exc:  # noqa: BLE001
        print(f"⚠️  Could not read {_scopes_path}: {exc}")


# Nothing else ever mentions that file, so a group missing from it fails
# silently: its history is written to a private scope and image editing is
# refused in the very room it exists for. Name them at startup.
try:
    from src.chat.scope import unregistered_groups as _unregistered_groups

    for _chat_id in _unregistered_groups(
        Path(config_path).parent / "data" / "live_messages",
        _wcfg.get("shared_chats") or [],
    ):
        print(f"⚠️  group {_chat_id} is NOT shared memory: its history stays private "
              f"to it. Add it to {_scopes_path} and restart if that is not intended.")
except Exception as _exc:  # noqa: BLE001 — a startup hint is never worth a crash
    print(f"⚠️  Could not check shared-chat registration: {_exc}")

# Merge the DM anti-spam whitelist from a gitignored local file (PII stays out of
# git). Shape: {"allowed": ["351XXXXXXXXX", ...]}. Only used when
# whatsapp.whitelist.enabled is true; see config.yaml whatsapp.whitelist.
_whitelist_path = Path(config_path).parent / "data" / "whatsapp_whitelist.json"
if _whitelist_path.exists():
    import json as _json

    try:
        _wl = _json.loads(_whitelist_path.read_text(encoding="utf-8"))
        _allowed = _wl.get("allowed", _wl) if isinstance(_wl, dict) else _wl
        _wcfg.setdefault("whitelist", {})
        merged = list({*(_wcfg["whitelist"].get("allowed") or []), *(_allowed or [])})
        _wcfg["whitelist"]["allowed"] = merged
        print(f"✓ Loaded {len(_allowed or [])} WhatsApp whitelist number(s) from {_whitelist_path.name}")
    except Exception as exc:  # noqa: BLE001
        print(f"⚠️  Could not read {_whitelist_path}: {exc}")

# Where /bug and /feedback reports are announced. A bare phone or a full JID; the
# adapter normalises it. Env-only for the same reason as the whitelist above — it
# is somebody's real number, so it lives in .env rather than config.yaml.
_report_to = os.environ.get("KAYA_REPORT_JID", "").strip()
if _report_to:
    _wcfg["report_to"] = _report_to
    print("✓ Bug/feedback reports will be announced by DM")

MOCK_MODE = os.environ.get("KAYA_WHATSAPP_MOCK", "").lower() in ("1", "true", "yes") or bool(
    _wcfg.get("mock_mode", False)
)
WEBHOOK_TOKEN = os.environ.get("KAYA_WHATSAPP_WEBHOOK_TOKEN") or _wcfg.get("webhook_token", "")

# Engine (one model load) + the prompt policy for WhatsApp (uncensored per config).
engine = get_engine(config)
_system_prompt = build_system_prompt(
    config, config_path, include_uncensored=config.get("chat", {}).get("uncensored_mode", False)
)


_prompt_stamp = None


def _data_path(value: str) -> Path:
    path = Path(value)
    return path if path.is_absolute() else Path(config_path).parent / path


def _current_prompt() -> str:
    """The fixed prompt, rebuilt when group_members.json changes.

    Built once at import, an applied profile fact (bio_gate, review_bios) reached
    factual answers only after a restart. Checking the file's mtime costs nothing."""
    global _system_prompt, _prompt_stamp
    try:
        members = _data_path(config["data"]["group_members_file"])
        stamp = members.stat().st_mtime_ns
    except (KeyError, OSError):
        return _system_prompt
    if _prompt_stamp is None:
        _prompt_stamp = stamp
    elif stamp != _prompt_stamp:
        _prompt_stamp = stamp
        _system_prompt = build_system_prompt(
            config, config_path,
            include_uncensored=config.get("chat", {}).get("uncensored_mode", False))
        print("✓ Member profiles changed; system prompt rebuilt")
    return _system_prompt


def _prompt_for_turn(sample_facts: bool = False, only=None) -> str:
    """Rebuild the system prompt for one turn. ~0.6ms, so it is not worth caching.

    The prompt above is built ONCE, at import. That was invisible until someone
    asked to be roasted twice: the member profiles — and the shuffle meant to vary
    them — were byte-identical for the whole uptime, and every one of a member's
    facts was in every prompt, so the model reached for the same two every time.
    Peter got Rotterdam, editing other people's videos and Five Guys in four
    separate roasts across three days.

    Only open-ended turns pass ``sample_facts``; a factual answer keeps the full
    set and the fixed prompt above.
    """
    return build_system_prompt(
        config, config_path,
        include_uncensored=config.get("chat", {}).get("uncensored_mode", False),
        max_facts=int((config.get("rag", {}) or {}).get("max_facts_open_ended", 0))
        if sample_facts else None,
        sample_facts=sample_facts,
        only=only,
    )


engine.system_prompt_factory = _prompt_for_turn


def _responder(message: str, speaker: str, recent_lines, scope=None,
               exclude_from=None, summary: str = "", link_context: str = "",
               chat_id: str = "", late_note: str = "", preempt: bool = True):
    """Answer one message, returning the text AND how it was routed.

    ``respond`` (rather than ``generate_reply``) so the adapter can act on routed
    commands — switching a chat to voice replies, clearing its context — which are
    executed in code rather than generated.

    ``scope`` limits which chat's long-term memory may be retrieved, and
    ``exclude_from`` stops retrieval re-injecting the recent turns the prompt
    already carries verbatim. ``summary`` is this chat's rolling summary of the
    turns that have already scrolled out of that window. ``chat_id`` is the chat
    to read when building a poll: community sub-groups share one log file.
    ``late_note`` marks a message the gateway held while the PC was off.
    """
    return engine.respond(
        message, speaker, recent_lines, _current_prompt(),
        scope=scope, exclude_from=exclude_from, summary=summary,
        link_context=link_context, chat_id=chat_id, late_note=late_note,
        preempt=preempt,
    )


if MOCK_MODE:
    print("⚠️  WhatsApp bridge in MOCK mode — replies are captured, not sent to WhatsApp.")
    waha_client = MockWahaClient()
else:
    waha_client = WahaClient(
        base_url=os.environ.get("KAYA_WAHA_URL") or _wcfg.get("waha_base_url", "http://waha:3000"),
        session=_wcfg.get("waha_session", "default"),
        api_key=os.environ.get("KAYA_WAHA_API_KEY") or _wcfg.get("waha_api_key"),
    )

def _tts(text: str):
    """Synthesise a voice note, or None if voice replies are unavailable.

    Injected into the adapter so it stays free of TTS imports. Piper runs on CPU
    (~28x realtime), so speaking never competes with the GPU that is answering.
    """
    from src.chat import tts

    if not tts.is_available(config):
        return None
    return tts.synthesize_voice_note(text, config)


def _speech_text(text: str) -> str:
    """The spoken form of a written reply (see tts.sanitize_for_speech)."""
    from src.chat import tts

    return tts.sanitize_for_speech(text, citation_prefix=CITATION_PREFIX)


def _stt(url: str, mimetype: str, urgent: bool = True):
    """Transcribe an incoming voice note, or None if STT is unavailable.

    ``urgent``: a reply waits on it, so GPU1 is taken back first. Otherwise the
    adapter has already checked the card is free (src/chat/enrichment.py).
    """
    from src.chat import stt

    if not stt.is_available(config):
        return None
    ensure_model_loaded(config, urgent=urgent)
    return stt.transcribe_url(
        url, mimetype, config,
        api_key=os.environ.get("KAYA_WAHA_API_KEY", ""),
        # WAHA reports its files as localhost:3000, which is unreachable from
        # this container; rewrite to the address we actually talk to it on.
        waha_base_url=os.environ.get("KAYA_WAHA_URL") or _wcfg.get("waha_base_url", ""),
    )


def _describe(url: str, mimetype: str, urgent: bool = True):
    """Read an inbound photo with the serving model, or None if vision is off."""
    from src.chat import vision

    if not vision.is_available(config):
        return None
    ensure_model_loaded(config, urgent=urgent)
    return vision.describe_url(
        url, mimetype, config,
        api_key=os.environ.get("KAYA_WAHA_API_KEY", ""),
        waha_base_url=os.environ.get("KAYA_WAHA_URL") or _wcfg.get("waha_base_url", ""),
    )


def _ingest_document(msg, urgent: bool = True):
    """Read, index and archive a document shared in the chat.

    Returns the one line that goes into the message text, or None when there is
    nothing to say — an unreadable or scanned PDF must not be announced as one
    the bot has read.

    Runs on the webhook's background worker, not under the GPU lock: extraction
    is CPU work and the synopsis is one short llama call. Embedding borrows the
    retriever's already-loaded bge-m3.
    """
    from src.chat import documents
    from src.chat.scope import scope_for_chat

    if not documents.is_available(config):
        return None

    dcfg = config.get("documents", {}) or {}
    payload = documents.download(
        msg.media_url,
        api_key=os.environ.get("KAYA_WAHA_API_KEY", ""),
        waha_base_url=os.environ.get("KAYA_WAHA_URL") or _wcfg.get("waha_base_url", ""),
        max_bytes=int(float(dcfg.get("max_file_mb", 50)) * 1024 * 1024),
    )
    if not payload:
        return None

    ensure_model_loaded(config, urgent=urgent)
    report = documents.index_document(
        payload,
        filename=msg.media_filename or "documento",
        scope=scope_for_chat(msg.chat_id, adapter.shared_chats),
        # The CANONICAL member name, not the raw WhatsApp push name. This runs
        # before the adapter resolves the speaker for the reply, and the name is
        # stored on every chunk — "enviado por Tomas Carnall" would be invisible
        # to the person filter that matches "Carnall". `resolve_speaker` is an
        # idempotent lookup, so calling it early costs nothing.
        sender=adapter.resolve_speaker(msg) or msg.sender_name or "",
        config=config,
        mimetype=msg.media_mimetype,
        timestamp=msg.timestamp,
    )
    if not report.get("ok"):
        print(f"⚠️  could not index {msg.media_filename!r}: "
              f"{report.get('error', 'unknown')}")
        return None
    print(f"📄 indexed {report['filename']!r}: {report['pages']} pages, "
          f"{report['chunks']} chunks")
    return documents.describe_for_log(report)


def _read_links(text: str, preview):
    """``[(line, excerpt)]`` for the links in a message, or ``[]`` when links are off.

    Runs before the relay acks the event, like a document read, so every fetch is
    capped by ``chat.links.timeout`` and a repeat is served from the cache.
    """
    from src.chat import links

    if not links.is_enabled(config):
        return []
    lcfg = links.settings(config)
    found = []
    urls = links.extract_urls(text, int(lcfg["max_per_message"]))
    for url in urls:
        # WhatsApp previews one link per message, and its `matchedText` is not
        # always byte-identical to what the regex pulled out.
        same_link = preview if preview and (
            len(urls) == 1 or preview.get("url", "").rstrip("/") == url.rstrip("/")) else None
        content = links.read(url, config, preview=same_link)
        if content.ok:
            found.append((links.render(content),
                          links.excerpt(content, int(lcfg["max_words_context"]))))
    return found


def _archive_sticker(msg):
    """Keep a sticker's bytes under its hash, once."""
    from src.chat import documents, stickers

    if stickers.is_archived(config, msg.sticker_sha):
        return
    payload = documents.download(
        msg.media_url,
        api_key=os.environ.get("KAYA_WAHA_API_KEY", ""),
        waha_base_url=os.environ.get("KAYA_WAHA_URL") or _wcfg.get("waha_base_url", ""),
        max_bytes=2 * 1024 * 1024,
    )
    if payload:
        stickers.archive(payload, msg.sticker_sha, config)


def _fetch_media(msg, max_bytes: int):
    """The bytes of an inbound file, kept while its reading waits for GPU1."""
    from src.chat import documents

    return documents.download(
        msg.media_url,
        api_key=os.environ.get("KAYA_WAHA_API_KEY", ""),
        waha_base_url=os.environ.get("KAYA_WAHA_URL") or _wcfg.get("waha_base_url", ""),
        max_bytes=max_bytes,
    )


def _fill_image(part, payload, entry=None):
    from src.chat import vision

    if not vision.is_available(config):
        return None
    if payload:
        description = vision.describe_bytes(payload, config, part.get("mimetype") or "image/jpeg")
    else:
        description = _describe(part.get("url", ""), part.get("mimetype", ""), urgent=False)
    if not description:
        return None
    label = "Sticker" if part["kind"] == "sticker" else "Imagem"
    return f"[{label}: {description}]"


def _fill_audio(part, payload, entry=None):
    import tempfile

    from src.chat import stt

    if not stt.is_available(config):
        return None
    if not payload:
        return _stt(part.get("url", ""), part.get("mimetype", ""), urgent=False)
    with tempfile.NamedTemporaryFile(suffix=".ogg") as handle:
        handle.write(payload)
        handle.flush()
        return stt.transcribe_file(handle.name, config)


def _fill_document(part, payload, entry=None):
    from src.chat import documents

    entry = entry or {}
    if not documents.is_available(config) or not payload:
        return None
    report = documents.index_document(
        payload, filename=part.get("filename") or "documento", scope=entry.get("scope", ""),
        sender=(entry.get("log") or {}).get("sender", ""), config=config,
        mimetype=part.get("mimetype", ""), timestamp=entry.get("timestamp"))
    return f"[Documento: {documents.describe_for_log(report)}]" if report.get("ok") else None


from src.chat import enrichment as _enrichment
from src.chat.reply_review import ReplyLedger
from src.chat.summary import SummaryWriter

# The bot's own replies and the verdicts on them, shared by the adapter (which
# records them) and the summary writer (which judges and filters them).
_reply_ledger = ReplyLedger((config.get("whatsapp", {}) or {}).get(
    "replies_dir", "data/whatsapp_replies"))
# Rolling per-chat summary of what has scrolled out of the verbatim window.
# Shares the engine's backend, so no second model is loaded.
_summary_writer = SummaryWriter(config, engine.backend, ledger=_reply_ledger)

# The polls Kaya created and who voted on them. The adapter records votes on it
# and the reminder scheduler runs on it, so it is built ONCE here and shared:
# two registries on the same file would overwrite each other's writes. The store
# path resolves against the config's directory, the same way the birthday state
# does, so the adapter and the scheduler can never disagree about the file.
_poll_cfg = poll_votes.settings(config)
_poll_registry = None
if _poll_cfg["enabled"]:
    _poll_store = Path(_poll_cfg["store"])
    _poll_registry = poll_votes.PollRegistry(
        _poll_store if _poll_store.is_absolute() else Path(config_path).parent / _poll_store)

# Media nobody asked about while GPU1 is lent waits for the card
# (src/chat/enrichment.py). Built before the adapter, which queues into it.
_enrich_queue = _enrichment.EnrichmentQueue(_enrichment.queue_dir(config))


adapter = WhatsAppAdapter(_responder, waha_client, config,
                          tts_synthesize=_tts, speech_text=_speech_text,
                          transcribe=_stt,
                          describe_image=_describe,
                          ingest_document=_ingest_document,
                          read_links=_read_links,
                          archive_sticker=_archive_sticker,
                          summary_writer=_summary_writer,
                          sender_resolver=_sender_resolver,
                          reply_ledger=_reply_ledger,
                          poll_registry=_poll_registry,
                          fetch_media=_fetch_media)
adapter.enricher = _enrichment.Enricher(
    config, _enrich_queue,
    fillers={"image": _fill_image, "sticker": _fill_image, "audio": _fill_audio,
             "document": _fill_document},
    message_log=adapter.message_log, session_store=adapter.session_store,
    can_run=lambda: ensure_model_loaded(config, urgent=False),
    prepare_urgent=lambda: ensure_model_loaded(config))
adapter.enricher.start()
# Ignore any backlog WAHA replays after a reconnect — only answer fresh messages.
adapter.ignore_before_ts = int(time.time())

# No /docs or /openapi.json: the routes are token-gated machine endpoints, nothing to browse.
app = FastAPI(title="Kaya WhatsApp bridge", docs_url=None, redoc_url=None, openapi_url=None)


@app.get("/whatsapp/health")
def health():
    return {"status": "ok", "mock": MOCK_MODE, "bot_jid": adapter.bot_jid}


@app.post("/whatsapp/ingest")
def ingest_now():
    """Fold logged messages into the vector store, in THIS process. Mock only.

    The simulator needs recall of something said earlier in the same run, and mock
    mode deliberately skips the ingest scheduler. Running the ingester as a
    separate process does not work: this process's ChromaDB client keeps its own
    view, so the app goes on answering "não tenho essa informação" about a fact
    that is sitting in the store. Production never has this problem — its
    scheduler runs in-process, against the same client.
    """
    if not MOCK_MODE:
        raise HTTPException(status_code=404, detail="ingest is only available in mock mode")
    from src.data.ingest import run_ingest

    results = run_ingest(config)
    return {"scopes": len(results),
            "chunks": sum(r.get("chunks", 0) for r in results),
            "messages": sum(r.get("messages", 0) for r in results)}


@app.get("/whatsapp/outbox")
def outbox():
    """In mock mode, return everything the bot 'sent' (for the simulator/tests)."""
    if isinstance(waha_client, MockWahaClient):
        return {"sent": waha_client.sent}
    raise HTTPException(status_code=404, detail="outbox is only available in mock mode")


def _log_reaction_feedback(fb: dict) -> None:
    """Persist a 👍/👎 emoji reaction on a bot reply as user feedback."""
    if not fb:
        return
    feedback.log_rating(
        source="whatsapp",
        rating=fb["rating"],
        user_message=fb.get("user_text", ""),
        assistant_response=fb.get("reply", ""),
        is_group=bool(fb.get("is_group")),
    )


def _process_reaction(event: dict):
    try:
        _log_reaction_feedback(adapter.handle_reaction(event))
    except Exception as exc:  # noqa: BLE001 — never crash the webhook worker
        print(f"⚠️  WhatsApp reaction handler error: {exc}")


def _log_interaction_metrics(result: dict, t0: float) -> None:
    """Log one answered message to the metrics sink (shared by the live + mock paths).

    What counts as loggable lives in ``metrics.should_log`` — this module cannot
    be imported without loading the model, so the rule would otherwise be
    untestable, which is how "no image request is ever recorded" went unnoticed.
    """
    if metrics.should_log(result):
        metrics.log_interaction(
            source="whatsapp",
            user_message=result.get("user_text", ""),
            assistant_response=result["reply"],
            latency_ms=(time.perf_counter() - t0) * 1000.0,
            is_group=bool(result.get("is_group")),
            web_search_used=bool(result.get("citation")),
            delivered_as=result.get("delivered_as", "text"),
            spoken_text=result.get("spoken_text", ""),
            # Who was writing. It was missing, so nothing could detect the bot
            # naming the person it was answering.
            speaker=result.get("speaker", ""),
            # route_mode, retrieval and who the reply named — see Reply.telemetry.
            **(result.get("telemetry") or {}),
        )


def _process_poll_vote(event: dict):
    try:
        adapter.handle_poll_vote(event)
    except Exception as exc:  # noqa: BLE001 — never crash the webhook worker
        print(f"⚠️  WhatsApp poll vote handler error: {exc}")


def _process(event: dict):
    if event.get("event") in _REACTION_EVENTS:
        _process_reaction(event)
        return
    if event.get("event") in _POLL_EVENTS:
        _process_poll_vote(event)
        return
    t0 = time.perf_counter()
    try:
        result = adapter.handle_event(event, system_prompt=_current_prompt())
        _log_interaction_metrics(result, t0)
    except GpuBusyError:
        print("⚠️  GPU busy — dropped a WhatsApp message rather than queueing it.")
    except Exception as exc:  # noqa: BLE001 — never crash the webhook worker
        print(f"⚠️  WhatsApp handler error: {exc}")


def _preload_audio_models() -> None:
    """Warm Whisper in the background so the first voice note is not slow.

    Loading large-v3 takes ~30s, and it happens lazily on first use — which made
    the first voice note of a session take 40-46s end to end, well past the
    latency budget. Doing it at startup moves that cost off the user's path.
    """
    from src.chat import stt

    if not stt.is_available(config):
        return

    def _warm() -> None:
        # Not next to a borrower: GPU1 has ~2 GB free during an idea build.
        if gpu1_lent(config):
            print("Whisper preload skipped: GPU1 is lent")
            return
        try:
            import time as _t
            t0 = _t.time()
            stt._load(config)
            print(f"✓ Whisper preloaded in {_t.time() - t0:.0f}s")
        except Exception as exc:  # noqa: BLE001 — warming is best-effort
            print(f"⚠️  Whisper preload failed: {exc}")

    threading.Thread(target=_warm, name="kaya-whisper-warm", daemon=True).start()


def _start_bio_scheduler() -> None:
    """Keep proposing profile updates from what the group has been saying.

    Same shape as the ingest scheduler below and for the same reason: a daemon
    thread, never at message time. It generates against the llama-server that is
    already serving, taking the GPU lock per call and giving up on
    ``GpuBusyError``, so a refresh can never cost somebody their reply.

    Nothing it produces reaches the bot on its own — a cycle writes proposals and
    ``scripts/review_bios.py`` is where a human accepts them.

    ``on_boot`` defaults to False: a restart should not spend GPU on backlog
    while the group is mid-conversation.
    """
    bcfg = config.get("bio_refresh") or {}
    if not bcfg.get("enabled", False):
        return

    from src.data.bio_refresh import run_cycle

    def _once(label: str) -> None:
        try:
            report = run_cycle(config, engine.backend)
            if report.get("skipped"):
                print(f"ℹ️  {label} bio refresh skipped: {report['skipped']}")
            else:
                print(f"✓ {label} bio refresh: {report['messages_read']} message(s), "
                      f"{report.get('gate') or str(len(report['proposals'])) + ' proposal(s) pending review'}")
        except Exception as exc:  # noqa: BLE001 — must never take the bot down
            print(f"⚠️  {label} bio refresh failed: {exc}")

    def _loop() -> None:
        if bcfg.get("on_boot", False):
            _once("Boot")
        interval = float(bcfg.get("interval_minutes", 0) or 0)
        if interval <= 0:
            return
        while True:
            time.sleep(interval * 60)
            _once("Periodic")

    threading.Thread(target=_loop, name="kaya-bio-refresh", daemon=True).start()
    print(f"✓ Biography refresh scheduled (every {bcfg.get('interval_minutes', 0)} min, "
          f"mode {bcfg.get('mode', 'gate')} — scripts/review_bios.py --queue)")


def _bio_paths():
    from src.data.bio_refresh import queue_path

    members = _data_path(config["data"]["group_members_file"])
    limit = int((config.get("bio_refresh") or {}).get("max_key_facts", 8))
    return queue_path(config), members, limit


def _bio_list_generate(system: str, user: str) -> str:
    """Kaya's model reading his answer: owner DM, so never preempts GPU1 or touches kaya_last_active."""
    if not ensure_model_loaded(config, urgent=True, preempt=False):
        raise GpuBusyError("GPU1 is lent to an idea build")
    with gpu_section(config, timeout=60):
        return engine.backend.generate(
            [{"role": "system", "content": system}, {"role": "user", "content": user}],
            max_new_tokens=700,
            sampling={"temperature": 0.1, "top_p": 0.9, "top_k": 0, "repetition_penalty": 1.0})


def _answer_bio_list(text: str) -> str:
    """The owner's quoted answer to the weekly 👤 list (adapter.owner_reply_hook):
    text or a transcribed voice note, in his own words."""
    from src.data.bio_gate import QUEUE_LOCK, BioQueue, apply_answer

    queue_file, members, limit = _bio_paths()
    with QUEUE_LOCK:
        return apply_answer(BioQueue(queue_file), members, text, limit, generate=_bio_list_generate)


def _complete_owner_bio_list(chat_id: str, reply_to: str, text: str, audio=None) -> None:
    """Wait until GPU1 is free (never preempting), then apply the queued 👤 answer."""
    from src.data.bio_gate import BIO_TAG

    def _on_wait(reason: str) -> None:
        if reason == "lent":
            print("⏳ Owner 👤 reply queued: waiting for GPU1 borrower to finish (no preemption).")
        else:
            print("⏳ Owner 👤 reply hit GpuBusyError — staying in queue.")

    def _run_once() -> str:
        answer_text = text
        if not answer_text.strip() and audio:
            answer_text = _fill_audio(
                {"url": audio.get("url", ""), "mimetype": audio.get("mimetype", "")},
                audio.get("payload"),
            ) or ""
        if not answer_text.strip():
            return f"{BIO_TAG} Could not transcribe your voice note; nothing was changed."
        return _answer_bio_list(answer_text)

    try:
        reply = run_when_gpu_free(
            lambda: gpu1_lent(config),
            _run_once,
            poll_s=OWNER_DM_WAIT_POLL_S,
            max_wait_s=OWNER_DM_MAX_WAIT_S,
            on_wait=_on_wait,
        )
    except GpuBusyError:
        print("⚠️  Owner 👤 reply wait timed out after 4h; nothing was changed.")
        reply = f"{BIO_TAG} Timed out waiting for GPU1; nothing was changed."
    except Exception as exc:  # noqa: BLE001
        print(f"⚠️  Queued weekly list answer failed: {exc}")
        reply = f"{BIO_TAG} That didn't work ({type(exc).__name__}); nothing was changed."
    try:
        waha_client.send_text(chat_id, reply, reply_to=reply_to or None)
    except Exception as exc:  # noqa: BLE001
        print(f"⚠️  Queued weekly list reply not sent: {exc}")


def _queue_owner_bio_list(chat_id: str, reply_to: str, text: str, audio=None) -> str:
    """Queue a 👤 reply onto ``_owner_dm_executor`` when GPU1 is lent instead of failing."""
    from src.data.bio_gate import BIO_TAG

    _owner_dm_executor.submit(_complete_owner_bio_list, chat_id, reply_to, text, audio)
    return f"{BIO_TAG} GPU1 is busy right now — queued your answer and I'll apply it as soon as it's free."


def _stale_profile_facts(members_file) -> list:
    """Up to three old job/home/relationship facts for the weekly "Still true?" block."""
    from src.data import fact_meta

    try:
        doc = _json.loads(Path(members_file).read_text(encoding="utf-8"))
    except (OSError, ValueError) as exc:
        print(f"⚠️  could not read the profiles for the re-check: {exc}")
        return []
    return fact_meta.stale_facts(doc.get("members", []))


def _start_bio_digest_scheduler() -> None:
    """Once a week, the facts waiting for his yes and the answers called wrong, by DM.

    Prod only, to KAYA_REPORT_JID. The profile updater proposed for three months
    and nobody was asked (2026-11-19); this is the asking."""
    from datetime import datetime as _datetime
    from zoneinfo import ZoneInfo

    from src.data.bio_gate import (QUEUE_LOCK, BioQueue, digest_due, digest_text, mark_sent,
                                   recent_called_wrong)

    bcfg = config.get("bio_refresh") or {}
    if not bcfg.get("enabled", False) or os.environ.get("KAYA_ENV") != "prod":
        return
    if not adapter.owner_jid():
        print("⚠️  Weekly profile list: no KAYA_REPORT_JID and the maintainer's number is unknown; not starting.")
        return
    hour = int(bcfg.get("digest_hour", 18))
    zone = ZoneInfo("Europe/Lisbon")

    def _pass() -> None:
        if _datetime.now(zone).hour < hour:
            return
        queue_file, members_file, _limit = _bio_paths()
        with QUEUE_LOCK:
            queue = BioQueue(queue_file)
            since = float(queue.data["asked"].get("answered_at") or 0)
            days = max(7.0, (time.time() - since) / 86400) if since else 7.0
            wrong = recent_called_wrong(feedback.feedback_log_path(config), days=int(days) + 1)
            stale = _stale_profile_facts(members_file)
            if not digest_due(queue, wrong, stale):
                return
            text, ids, added_ids = digest_text(queue, wrong, stale)
            waha_client.send_text(adapter.owner_jid(), text)
            mark_sent(queue, ids, added_ids, recheck=stale)
            queue.save()
        print(f"✓ Weekly profile list sent ({len(ids)} waiting, {len(added_ids)} added, "
              f"{len(stale)} to re-check, {len(wrong)} called wrong)")

    def _loop() -> None:
        while True:
            try:
                _pass()
            except Exception as exc:  # noqa: BLE001 — must never take the bot down
                print(f"⚠️  weekly profile list failed: {exc}")
            time.sleep(3600)

    adapter.owner_reply_hook = _answer_bio_list
    adapter.owner_reply_queue_hook = _queue_owner_bio_list
    threading.Thread(target=_loop, name="kaya-bio-digest", daemon=True).start()
    print(f"✓ Weekly profile list scheduled (from {hour}:00 Lisbon, every 7 days when something waits)")


def _start_birthday_scheduler() -> None:
    """Notice birthdays nobody has confirmed, and tell the maintainer.

    The greeting itself is sent by the Pi gateway (src/gateway/birthdays.py),
    which is on at midnight when this PC may not be. Prod only: dev and the
    simulator run this same module, and a DM from either is a real message.
    """
    from datetime import date, datetime as _datetime

    from src.chat import birthdays

    bcfg = birthdays.settings(config)
    if not bcfg["enabled"] or not _report_to:
        return
    if os.environ.get("KAYA_ENV") != "prod":
        return

    def _path(value: str) -> Path:
        path = Path(value)
        return path if path.is_absolute() else Path(config_path).parent / path

    state = birthdays.GreetingState(_path(bcfg["state"]))

    def _notice() -> None:
        """A burst today for somebody with no date: tell the maintainer, once."""
        log = Path(_wcfg.get("message_log_dir", "data/live_messages"))
        log = log if log.is_absolute() else Path(config_path).parent / log
        rows = []
        try:
            for line in (log / "shared.jsonl").read_text(encoding="utf-8").splitlines()[-600:]:
                row = _json.loads(line)
                when = _datetime.fromtimestamp(int(row.get("timestamp") or 0))
                if when.date() == date.today():
                    rows.append((when, row.get("sender", ""), row.get("text", "")))
        except (OSError, ValueError):
            return
        members = _json.loads(Path(_path(config["data"]["group_members_file"])).read_text(
            encoding="utf-8"))
        aliases = {m["name"]: list(m.get("aliases") or []) for m in members.get("members", [])}
        known = birthdays.load_dates(config, Path(config_path).parent)
        for candidate in birthdays.mine(rows, aliases):
            key = f"noticed-{candidate.month_day}"
            if candidate.member in known or state.sent(date.today().year, f"{key}:{candidate.member}"):
                continue
            adapter.waha_client.send_text(_report_to, (
                f"Parece que hoje foi o aniversário do {candidate.member} "
                f"({candidate.senders} pessoas deram os parabéns). Para confirmar: "
                f"scripts/mine_birthdays.py --accept {candidate.member}={candidate.month_day}"))
            state.mark(date.today().year, f"{key}:{candidate.member}", "noticed")

    def _loop() -> None:
        while True:
            try:
                if _datetime.now().hour >= 22:
                    _notice()
            except Exception as exc:  # noqa: BLE001 — must never take the bot down
                print(f"⚠️  birthday check failed: {exc}")
            time.sleep(300)

    threading.Thread(target=_loop, name="kaya-birthdays", daemon=True).start()
    print("✓ Birthday notices scheduled (after 22:00, to the maintainer)")


def _start_ingest_scheduler() -> None:
    """Catch up on what was missed while down, then keep folding in new messages.

    Runs in a daemon thread, never at message time: embedding competes with
    answering for the GPU, and a reply must not wait on it. Ingest is idempotent
    (chunk ids derive from message ids), so a crash mid-run is safe to repeat.
    Each pass waits while the Pi gateway is still replaying a backlog: ingest's
    timestamp watermark would strand older messages appended after newer ones
    had already been embedded.
    """
    icfg = (_wcfg.get("ingest") or {})
    if not icfg.get("on_boot", True) and not icfg.get("interval_minutes", 0):
        return

    from src.data.ingest import run_ingest

    def _wait_for_backlog() -> None:
        while _backlog.draining():
            time.sleep(30)

    def _loop() -> None:
        if icfg.get("on_boot", True):
            _wait_for_backlog()
            try:
                run_ingest(config)
            except Exception as exc:  # noqa: BLE001 — ingestion must never take the bot down
                print(f"⚠️  Boot ingest failed: {exc}")
        interval = float(icfg.get("interval_minutes", 0) or 0)
        if interval <= 0:
            return
        while True:
            time.sleep(interval * 60)
            _wait_for_backlog()
            try:
                run_ingest(config)
            except Exception as exc:  # noqa: BLE001
                print(f"⚠️  Periodic ingest failed: {exc}")

    threading.Thread(target=_loop, name="kaya-ingest", daemon=True).start()
    print(
        f"✓ Ingestion scheduled (boot={icfg.get('on_boot', True)}, "
        f"every {icfg.get('interval_minutes', 0)} min)"
    )


def _start_poll_reminder_scheduler() -> None:
    """@-mention the people who have not voted on a poll Kaya created.

    The votes themselves are recorded at relay time (``adapter.handle_poll_vote``);
    this only decides when to nag. Prod only, and never at message time: a
    reminder is a plain ``send_text`` with no model call, so it is a daemon thread
    like the birthday notices. Each pass waits while the Pi gateway is still
    replaying a backlog, so a reminder is never built on a half-arrived log.
    ``dry_run`` sends to the maintainer's DM instead of the group, because a wrong
    electorate would mean tagging the wrong people.
    """
    from datetime import datetime as _datetime
    from zoneinfo import ZoneInfo

    cfg = poll_votes.settings(config)
    if not cfg["enabled"] or not cfg["remind"]["enabled"]:
        return
    if _poll_registry is None:
        return
    if os.environ.get("KAYA_ENV") != "prod":
        print("Poll reminders only run in prod; not starting.")
        return
    if cfg["remind"]["dry_run"] and not _report_to:
        print("⚠️  Poll reminders are in dry run but KAYA_REPORT_JID is unset; not starting.")
        return

    zone = ZoneInfo(cfg["timezone"])
    remind_cfg = cfg["remind"]

    def _pass() -> None:
        # Skip the tick entirely while a backlog is draining, and take ``now``
        # only after: a slot computed before a long drain would run its window
        # and gap checks against a stale timestamp.
        if _backlog.draining():
            return
        now = _datetime.now(zone)
        for poll, slot, missing in adapter.due_poll_reminders(now):
            adapter.send_poll_reminder(poll, slot, missing,
                                       dry_run_to=_report_to if remind_cfg["dry_run"] else "")

    def _loop() -> None:
        while True:
            try:
                _pass()
            except Exception as exc:  # noqa: BLE001 — must never take the bot down
                print(f"⚠️  poll reminder check failed: {exc}")
            time.sleep(300)

    threading.Thread(target=_loop, name="kaya-poll-reminders", daemon=True).start()
    print(f"✓ Poll reminders scheduled (every {remind_cfg['interval_hours']}h, "
          f"stop at {remind_cfg['stop_after_hours']}h, "
          f"{remind_cfg['send_between'][0]}–{remind_cfg['send_between'][1]}, "
          f"dry run {remind_cfg['dry_run']})")


# The Pi gateway (src/gateway) journals every WhatsApp event and forwards it here
# in order, retrying until acked. An ack means the event is on disk; the answer is
# generated afterwards, on one worker, so replies keep their order too.
RELAY_TOKEN = os.environ.get("KAYA_RELAY_TOKEN", "")
_relay_state = RelayState(str(_wcfg.get("relay", {}).get("state_file", "data/relay_state.json")))
_backlog = BacklogTracker()
_relay_lock = asyncio.Lock()
_reply_executor = ThreadPoolExecutor(max_workers=1, thread_name_prefix="kaya-reply")
# Owner DMs wait here when GPU1 is lent to idea-pipeline so they never interrupt or downgrade
# 2-card builds and never block group chats or friends' DMs on `_reply_executor`.
_owner_dm_executor = ThreadPoolExecutor(max_workers=1, thread_name_prefix="kaya-owner-dm")
OWNER_DM_WAIT_POLL_S = 10.0
OWNER_DM_MAX_WAIT_S = 4 * 3600.0
_pending_replies = 0
_pending_lock = threading.Lock()


def _complete_pending(pending: PendingReply, t0: float) -> None:
    global _pending_replies
    try:
        _log_interaction_metrics(adapter.complete(pending), t0)
    except GpuBusyError:
        print("⚠️  GPU busy — dropped a relayed WhatsApp reply rather than queueing it.")
    except Exception as exc:  # noqa: BLE001 — never crash the reply worker
        print(f"⚠️  WhatsApp relay reply error: {exc}")
    finally:
        with _pending_lock:
            _pending_replies -= 1


def _complete_owner_dm(pending: PendingReply, t0: float) -> None:
    """Wait until GPU1 is free (without evicting or writing kaya_last_active), then reply."""
    global _pending_replies

    def _on_wait(reason: str) -> None:
        if reason == "lent":
            print("⏳ Owner DM queued: waiting for GPU1 borrower to finish (no preemption).")
        else:
            print("⏳ Owner DM hit GpuBusyError race — staying in queue.")

    def _attempt() -> None:
        global _pending_replies
        with _pending_lock:
            _pending_replies += 1
        try:
            _log_interaction_metrics(adapter.complete(pending), t0)
        finally:
            with _pending_lock:
                _pending_replies -= 1

    try:
        run_when_gpu_free(
            lambda: gpu1_lent(config),
            _attempt,
            poll_s=OWNER_DM_WAIT_POLL_S,
            max_wait_s=OWNER_DM_MAX_WAIT_S,
            on_wait=_on_wait,
        )
    except GpuBusyError:
        print("⚠️  Owner DM wait timed out after 4h; dropping.")
    except Exception as exc:  # noqa: BLE001 — never crash the owner DM worker
        print(f"⚠️  WhatsApp relay reply error: {exc}")


def _check_relay_token(token: str) -> None:
    if not RELAY_TOKEN:
        raise HTTPException(status_code=503, detail="relay disabled (KAYA_RELAY_TOKEN unset)")
    if not hmac.compare_digest(token.encode(), RELAY_TOKEN.encode()):
        raise HTTPException(status_code=401, detail="invalid relay token")


# The groups, read-only, for the lab assistant (src/chat/chats_mcp.py). Off until
# KAYA_MCP_TOKEN is set; the PC's port is LAN-only (the tunnel is the Pi's).
_chat_log_dir = Path(_wcfg.get("message_log_dir", "data/live_messages"))
_chat_log_dir = _chat_log_dir if _chat_log_dir.is_absolute() else Path(config_path).parent / _chat_log_dir
app.include_router(chats_mcp.router(chats_mcp.ChatLog(_chat_log_dir, Path(_wcfg["chat_names_file"]),
                                                     config=config),
                                    lambda: os.environ.get("KAYA_MCP_TOKEN", "")))


if not MOCK_MODE:
    if ((config.get("chat", {}) or {}).get("audio", {}) or {}).get("whisper_preload", False):
        _preload_audio_models()
    _start_ingest_scheduler()
    _start_bio_scheduler()
    _start_bio_digest_scheduler()
    _start_birthday_scheduler()
    _start_poll_reminder_scheduler()


@app.post("/whatsapp/webhook")
async def webhook(
    request: Request,
    background_tasks: BackgroundTasks,
    x_webhook_token: str = Header(default=""),
):
    if WEBHOOK_TOKEN and not hmac.compare_digest(x_webhook_token.encode(), WEBHOOK_TOKEN.encode()):
        raise HTTPException(status_code=401, detail="invalid webhook token")
    event = await request.json()
    if os.environ.get("KAYA_WHATSAPP_DEBUG"):
        import json as _json
        print(f"[wpp-debug] raw event: {_json.dumps(event, ensure_ascii=False)[:3000]}", flush=True)
    # Generation is slow; in mock mode we await it so the simulator/tests see the
    # reply, but in production we ack immediately and generate in the background so
    # WAHA's webhook doesn't time out and retry (which would duplicate replies).
    if MOCK_MODE:
        if event.get("event") in _REACTION_EVENTS:
            fb = await run_in_threadpool(adapter.handle_reaction, event)
            _log_reaction_feedback(fb)
            return {"handled": fb is not None, **(fb or {})}
        if event.get("event") in _POLL_EVENTS:
            result = await run_in_threadpool(adapter.handle_poll_vote, event)
            return {"handled": result is not None, **(result or {})}
        t0 = time.perf_counter()
        result = await run_in_threadpool(adapter.handle_event, event, _current_prompt())
        _log_interaction_metrics(result, t0)
        return {"handled": result is not None, **(result or {})}
    background_tasks.add_task(_process, event)
    return {"handled": True}


@app.post("/whatsapp/relay")
async def relay(request: Request, x_relay_token: str = Header(default="")):
    """One journaled event from the Pi gateway. Acked only once it is durable."""
    global _pending_replies
    _check_relay_token(x_relay_token)
    try:
        envelope = parse_envelope(await request.json())
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    async with _relay_lock:
        _backlog.update(envelope.backlog_remaining)
        if _relay_state.is_duplicate(envelope.journal_id, envelope.seq):
            return {"ack": envelope.seq, "duplicate": True}
        t0 = time.perf_counter()
        event = envelope.event
        if event.get("event") in _REACTION_EVENTS:
            _log_reaction_feedback(await run_in_threadpool(adapter.handle_reaction, event))
            _relay_state.mark_applied(envelope.journal_id, envelope.seq)
            return {"ack": envelope.seq}
        if event.get("event") in _POLL_EVENTS:
            await run_in_threadpool(adapter.handle_poll_vote, event)
            _relay_state.mark_applied(envelope.journal_id, envelope.seq)
            return {"ack": envelope.seq}
        try:
            pending = await run_in_threadpool(adapter.ingest_event, event,
                                              envelope.deferred_reply)
        except Exception:
            # The gateway retries an unacked event; without this the retry would
            # be dropped as a duplicate delivery of a message never logged.
            adapter._processed_ids.pop(str((event.get("payload") or {}).get("id") or ""), None)
            raise
        _relay_state.mark_applied(envelope.journal_id, envelope.seq)
    if isinstance(pending, PendingReply):
        if MOCK_MODE:
            result = await run_in_threadpool(adapter.complete, pending)
            _log_interaction_metrics(result, t0)
            return {"ack": envelope.seq, "handled": result is not None, **(result or {})}
        if not pending.preempt:
            _owner_dm_executor.submit(_complete_owner_dm, pending, t0)
        else:
            with _pending_lock:
                _pending_replies += 1
            _reply_executor.submit(_complete_pending, pending, t0)
    elif pending is not None:
        _log_interaction_metrics(pending, t0)
    return {"ack": envelope.seq}


@app.get("/whatsapp/relay/status")
def relay_status(x_relay_token: str = Header(default="")):
    """What the gateway and the shutdown script need: position, queue, backlog."""
    _check_relay_token(x_relay_token)
    return {"journal_id": _relay_state.journal_id,
            "last_applied_seq": _relay_state.last_applied_seq,
            "pending_replies": _pending_replies,
            "draining": _backlog.draining(),
            "pending_enrichment": len(_enrich_queue)}


@app.get("/whatsapp/relay/birthdays")
def relay_birthdays(x_relay_token: str = Header(default="")):
    """The roster the Pi greets from: date, aliases and the id to tag, per member."""
    _check_relay_token(x_relay_token)
    from src.chat import birthdays

    try:
        contacts = _json.loads(_contacts_path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        contacts = {}
    return {"members": birthdays.roster(config, Path(config_path).parent, contacts=contacts)}


# The public showcase page (sigmakayachat.pt "/" and "/assets/<name>") is served only by the Pi
# gateway (src/gateway/app.py), which Cloudflare routes all public traffic to. This app served a
# copy on :7860 that nothing reached; it was removed on 2026-11-02.


if __name__ == "__main__":
    import uvicorn

    server_name = os.environ.get("GRADIO_SERVER_NAME", "127.0.0.1")
    server_port = int(os.environ.get("KAYA_WEB_PORT") or config.get("chat", {}).get("web_server_port", 7860))
    uvicorn.run(app, host=server_name, port=server_port)
