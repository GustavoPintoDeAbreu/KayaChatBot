"""Inbound side of the WhatsApp bridge: WAHA webhook → model → reply.

This module is intentionally model-agnostic and IO-light so the routing rules can
be unit-tested without a GPU or a real WhatsApp number. It depends on:

  * a ``responder`` callable ``(message, speaker, recent_lines) -> str`` — in
    production this wraps ``KayaEngine.generate_reply``; in tests it's a stub;
  * a ``waha_client`` with ``send_text`` — real (``WahaClient``) or
    ``MockWahaClient``;
  * a ``KeyedSessionMemory`` for per-chat history.

Routing rules (matching the chosen behaviour):
  * **DM** (chat id without ``@g.us``): always respond.
  * **Group**: respond only when the bot is **@-mentioned** or when the message
    **replies to one of the bot's own messages**. Never reply to itself.
"""

import datetime
import inspect
import json
import logging
import os
import re
import time
from collections import OrderedDict
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Callable, Dict, List, Optional, Tuple, Union

from src.chat import documents, enrichment, feedback
from src.chat.channels import ChannelNames
from src.chat.memory import ChatPreferences, KeyedSessionMemory
from src.chat import mode_directive
from src.chat.response_utils import language_signal, truncate_history_line
from src.chat.scope import scope_for_chat
from src.data.message_log import MessageLog, message_uid
from src.chat.waha_client import extract_sent_id

# Routed commands whose reply is a generated answer, not a confirmation.
ANSWERED_COMMANDS = frozenset({"count", "recap", "stats"})

# A friend calling a Kaya answer wrong in words, not with a 👎 (2026-11-19: a
# "holy allucinacao" after a member was given another's job went nowhere). Strong
# words count within CALLED_WRONG_WINDOW of the bot's last answer in that chat; the
# weak ones only as a reply to it, or naming the bot, because "mentira!" is also
# just surprise.
_CALLED_WRONG_STRONG = re.compile(
    r"(?i)(h?al+u+c+[ií]na\w*|hallucinat\w*|inventaste|inventou|est[aá]s a inventar|"
    r"isso n[aã]o [eé] verdade|n[aã]o [eé] nada disso|fake news)")
_CALLED_WRONG_WEAK = re.compile(
    r"(?i)\b(mentira|errad[oa]s?|erraste|wrong|n[aã]o [eé] verdade|que treta)\b")
CALLED_WRONG_WINDOW = 30 * 60

logger = logging.getLogger(__name__)


def _accepts_kwarg(fn: Any, name: str) -> bool:
    """Whether ``fn`` will accept ``name=`` — asked once, not guessed per call."""
    try:
        params = inspect.signature(fn).parameters
    except (TypeError, ValueError):
        return False
    if name in params:
        return True
    return any(p.kind == p.VAR_KEYWORD for p in params.values())

Responder = Callable[[str, str, List[str]], str]


@dataclass
class InboundMessage:
    """Normalized view of a WAHA ``message`` event, engine-shape agnostic."""

    chat_id: str
    sender_id: str
    sender_name: str
    text: str
    is_group: bool
    from_me: bool
    message_id: str
    timestamp: Optional[int] = None
    sender_phone: str = ""
    mentioned_ids: List[str] = field(default_factory=list)
    reply_to_participant: Optional[str] = None
    # What this message is a reply to. Only the participant used to be read —
    # enough to decide whether to answer, and the quoted text was thrown away.
    # So "A culpa é do", sent as a reply, reached the model with nothing to
    # attach it to and came back as "A culpa é do quem? Completa lá a frase."
    reply_to_id: str = ""
    quoted_text: str = ""
    quoted_sender: str = ""
    # Voice notes arrive with empty text; the audio has to be fetched and
    # transcribed before the message means anything.
    media_url: str = ""
    media_mimetype: str = ""
    # A document's name is not decoration: it is how the group refers to the
    # thing ("aquele paper do Bana"), and for an attachment with no declared
    # mimetype the extension is the only evidence of what it is.
    media_filename: str = ""
    # Filled in once a photo has been read by the vision model.
    image_description: str = ""
    # WhatsApp's own preview of a shared link (title, description, url). It
    # costs nothing and is sometimes all there is: for an X post the description
    # IS the post, and some news sites answer a fetch with nothing readable.
    link_preview: Dict[str, str] = field(default_factory=dict)
    # What the shared links say, for the reply to read. The log only gets the
    # one-line synopsis; a question about the link needs the article itself.
    link_context: str = ""
    # A sticker arrives as image/webp, the same as a photo. `fileSha256` is the
    # same for every copy of the same sticker, which is what lets it be read once.
    is_sticker: bool = False
    sticker_sha: str = ""
    sticker_animated: bool = False
    # Addressed to the bot while this PC was off: the Pi gateway held it and
    # flagged it, and it is still young enough to be worth answering late.
    deferred: bool = False


def _normalize_jid(value: Optional[str]) -> str:
    """Lower-case and strip a JID so identity comparisons are robust."""
    return (value or "").strip().lower()


def _phone_from_alt(alt: Optional[str]) -> str:
    """Pull the bare phone number from a ``...@s.whatsapp.net``/``@c.us`` JID."""
    if not alt:
        return ""
    return _normalize_jid(alt).split("@", 1)[0]


def _context_info(data: Dict[str, Any]) -> Dict[str, Any]:
    """Find the Baileys ``contextInfo`` (mentions/quotes) inside ``_data.message``.

    NOWEB nests it under the message-type key (``extendedTextMessage`` etc.), so we
    scan the message dict rather than assume one shape.
    """
    message = data.get("message")
    if not isinstance(message, dict):
        return {}
    for value in message.values():
        if isinstance(value, dict) and isinstance(value.get("contextInfo"), dict):
            return value["contextInfo"]
    return {}


def _media_filename(payload: Dict[str, Any]) -> str:
    """The attachment's original name, from wherever WAHA put it.

    ``media.filename`` is the documented field, but NOWEB does not always fill
    it, and for a document the name is the only thing that survives into the
    chat as something a person can refer to. Baileys carries it on the
    ``documentMessage`` node, so that is the fallback.

    Returns the bare name: a path separator here would let a crafted filename
    escape the archive directory when the bytes are stored.
    """
    media = payload.get("media") or {}
    name = media.get("filename") or media.get("fileName") or ""
    if not name:
        message = ((payload.get("_data") or {}).get("message") or {})
        if isinstance(message, dict):
            for value in message.values():
                if isinstance(value, dict) and value.get("fileName"):
                    name = value["fileName"]
                    break
    return os.path.basename(str(name or "").strip().replace("\\", "/"))


def _link_preview(data: Dict[str, Any]) -> Dict[str, str]:
    """WhatsApp's preview of the link in this message, or ``{}``.

    NOWEB carries it on ``extendedTextMessage``: ``matchedText`` is the URL,
    ``title``/``description`` what the sender's phone rendered. A preview whose
    title is only the domain or whose description is the URL again says nothing.
    """
    message = data.get("message")
    if not isinstance(message, dict):
        return {}
    extended = message.get("extendedTextMessage")
    if not isinstance(extended, dict) or not extended.get("matchedText"):
        return {}
    url = str(extended.get("matchedText") or "")
    preview = {"url": url,
               "title": str(extended.get("title") or ""),
               "description": str(extended.get("description") or "")}
    if preview["description"].strip() == url.strip():
        preview["description"] = ""
    return preview


def _sticker(data: Dict[str, Any]) -> tuple:
    """``(is_sticker, sha, animated)`` from ``_data.message.stickerMessage``."""
    message = data.get("message")
    sticker = message.get("stickerMessage") if isinstance(message, dict) else None
    if not isinstance(sticker, dict):
        return False, "", False
    sha = str(sticker.get("fileSha256") or "")
    safe = sha.replace("/", "_").replace("+", "-").rstrip("=")
    return True, safe, bool(sticker.get("isAnimated"))


def _baileys_text(message: Any) -> str:
    """Pull the text out of a Baileys message object, whatever type it is.

    NOWEB keys the body by message type — ``conversation`` for a plain message,
    ``extendedTextMessage.text`` for one with context, ``caption`` for media —
    and a quoted message is just another message object, so the same walk works
    for both. A quoted photo contributes its caption, or nothing.
    """
    if isinstance(message, str):
        return message.strip()
    if not isinstance(message, dict):
        return ""
    direct = message.get("conversation") or message.get("text") or message.get("caption")
    if isinstance(direct, str) and direct.strip():
        return direct.strip()
    for value in message.values():
        if isinstance(value, dict):
            found = _baileys_text(value)
            if found:
                return found
    return ""


def _sticker(data: Dict[str, Any]) -> tuple:
    """``(is_sticker, sha, animated)`` from ``_data.message.stickerMessage``."""
    message = data.get("message")
    sticker = message.get("stickerMessage") if isinstance(message, dict) else None
    if not isinstance(sticker, dict):
        return False, "", False
    sha = str(sticker.get("fileSha256") or "")
    safe = sha.replace("/", "_").replace("+", "-").rstrip("=")
    return True, safe, bool(sticker.get("isAnimated"))


def _quoted(payload: Dict[str, Any], context: Dict[str, Any]) -> tuple:
    """``(reply_to_id, quoted_text, quoted_sender)`` for a reply, or blanks.

    Both engine shapes, because the bridge has to work with either: NOWEB hangs
    the original off ``contextInfo.quotedMessage`` with its id in ``stanzaId``,
    while WEBJS sends a flatter ``replyTo``/``quotedMsg`` carrying ``body``.
    WAHA does not always include the quoted body — a reply to something it never
    saw comes through with the participant only — so every field is optional and
    the caller must cope with an id and no text.
    """
    reply_to = payload.get("replyTo") or payload.get("quotedMsg") or {}
    if not isinstance(reply_to, dict):
        reply_to = {}

    text = ""
    for candidate in (reply_to.get("body"), reply_to.get("text"),
                      context.get("quotedMessage")):
        text = _baileys_text(candidate)
        if text:
            break

    quoted_id = str(
        context.get("stanzaId") or reply_to.get("id") or reply_to.get("_serialized") or ""
    )
    sender = _normalize_jid(
        reply_to.get("participant") or reply_to.get("author") or context.get("participant") or ""
    )
    return quoted_id, text, sender


def parse_waha_message(event: Dict[str, Any]) -> Optional[InboundMessage]:
    """Parse a WAHA webhook event into an ``InboundMessage``.

    Returns ``None`` for non-``message`` events (status, presence, etc.). Field
    access is defensive because payload keys vary across WAHA engines: NOWEB
    (Baileys, used here) addresses chats by ``@lid``, carries the sender name at
    ``_data.pushName``, mentions at ``_data.message.*.contextInfo.mentionedJid``
    and the real phone at ``_data.key.{remoteJidAlt,participantAlt}``; WEBJS uses
    top-level ``mentionedIds``/``notifyName``. All of that is centralized here.
    """
    if event.get("event") != "message":
        return None
    payload = event.get("payload") or {}

    chat_id = str(payload.get("from") or "")
    if not chat_id:
        return None
    is_group = chat_id.endswith("@g.us")

    data = payload.get("_data") or {}
    key = data.get("key") or {}
    context = _context_info(data)

    # In groups the author is ``participant``/``author``; in DMs it's the chat itself.
    sender_id = str(payload.get("participant") or payload.get("author") or chat_id)
    # The real phone (NOWEB exposes it as the ``...Alt`` JID alongside the @lid id).
    sender_phone = _phone_from_alt(key.get("participantAlt") or key.get("remoteJidAlt"))

    reply_to = payload.get("replyTo") or payload.get("quotedMsg") or {}
    reply_to_participant = None
    if isinstance(reply_to, dict):
        reply_to_participant = reply_to.get("participant") or reply_to.get("author")
    reply_to_participant = reply_to_participant or context.get("participant")
    quoted_id, quoted_text, quoted_sender = _quoted(payload, context)

    mentioned = (
        payload.get("mentionedIds")
        or payload.get("mentions")
        or context.get("mentionedJid")
        or data.get("mentionedJidList")
        or []
    )
    if not isinstance(mentioned, list):
        mentioned = []

    sender_name = (
        payload.get("notifyName")
        or payload.get("pushName")
        or data.get("pushName")
        or ""
    )

    try:
        timestamp = int(payload.get("timestamp")) if payload.get("timestamp") is not None else None
    except (TypeError, ValueError):
        timestamp = None
    is_sticker, sticker_sha, sticker_animated = _sticker(data)

    return InboundMessage(
        chat_id=chat_id,
        sender_id=sender_id,
        sender_name=str(sender_name),
        text=str(payload.get("body") or ""),
        is_group=is_group,
        from_me=bool(payload.get("fromMe", False)),
        message_id=str(payload.get("id") or ""),
        timestamp=timestamp,
        sender_phone=sender_phone,
        mentioned_ids=[_normalize_jid(m) for m in mentioned],
        reply_to_participant=_normalize_jid(reply_to_participant) if reply_to_participant else None,
        reply_to_id=quoted_id,
        quoted_text=quoted_text,
        quoted_sender=quoted_sender,
        # A voice note carries no body text — the words live in this file, which
        # has to be fetched and transcribed before the message means anything.
        media_url=str((payload.get("media") or {}).get("url") or ""),
        media_mimetype=str((payload.get("media") or {}).get("mimetype") or ""),
        media_filename=_media_filename(payload),
        link_preview=_link_preview(data),
        is_sticker=is_sticker,
        sticker_sha=sticker_sha,
        sticker_animated=sticker_animated,
    )


# Words that make an image request point at a picture already in the chat rather
# than describe a new one from scratch. "põe-LHE uma coroa" and "edita ESTA foto"
# refer; "faz uma imagem de um gato astronauta" does not. Without this test every
# A leading "/word" that is not one of the commands we know. Requires at least
# one letter, so a bare "/" or "/2026" is not treated as an attempted command —
# though note a bare "/ " HAS been sent to the bot ("/ convence o Gil a ficar
# até mais tarde") and is better handled as prose than as a typo.
# A group's name is looked up again after this long, so a rename is picked up.
CHANNEL_NAME_MAX_AGE_SECONDS = 24 * 3600
_UNKNOWN_COMMAND = re.compile(r"^/[a-zA-ZÀ-ÿ][\w\-À-ÿ]*$")


# A WhatsApp mention in the message body. Baileys writes the @lid or the phone
# number, never the display name — what the group sees as "@Rafa" arrives here as
# "@257487651496102".
_MENTION = re.compile(r"@(\d{5,})\b")
# The lab registry entry for this repo: /help and the "did you mean" line read it.
_LAB_YAML = Path(__file__).resolve().parent.parent.parent / "lab.yaml"


# Thumbs reactions we treat as quality signal. Skin-tone modifiers and variation
# selectors trail the base codepoint, so a substring test catches every variant.
_THUMBS_UP = "\U0001F44D"  # 👍
_THUMBS_DOWN = "\U0001F44E"  # 👎


def reaction_rating(emoji: str) -> Optional[str]:
    """Map a reaction emoji to ``up``/``down``; ``None`` for anything else.

    An empty string means the reaction was *removed* (also ``None``).
    """
    if not emoji:
        return None
    if _THUMBS_UP in emoji:
        return "up"
    if _THUMBS_DOWN in emoji:
        return "down"
    return None


def parse_waha_reaction(event: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    """Parse a WAHA ``message.reaction`` event into a normalized dict.

    Returns ``None`` for non-reaction events. Like ``parse_waha_message`` this is
    defensive because the payload shape varies across WAHA engines: the reaction body
    may sit at ``payload.reaction`` (``{text, messageId}``) or be flattened onto the
    payload, and the target id may be ``messageId``/``msgId``/``id``.
    """
    if event.get("event") not in ("message.reaction", "reaction"):
        return None
    payload = event.get("payload") or {}

    chat_id = str(payload.get("from") or "")
    reactor = _normalize_jid(payload.get("participant") or payload.get("author") or chat_id)

    reaction = payload.get("reaction")
    if not isinstance(reaction, dict):
        reaction = payload
    emoji = str(reaction.get("text") or reaction.get("emoji") or "")
    target_msg_id = str(
        reaction.get("messageId")
        or reaction.get("msgId")
        or reaction.get("id")
        or payload.get("messageId")
        or ""
    )
    if not target_msg_id:
        return None
    return {
        "chat_id": chat_id,
        "reactor": reactor,
        "target_msg_id": target_msg_id,
        "emoji": emoji,
        "from_me": bool(payload.get("fromMe", False)),
    }


def dm_allowed(msg: InboundMessage, whitelist_enabled: bool,
               whitelist_numbers: set) -> bool:
    """Whether a DM from this sender is allowed by the anti-spam whitelist.

    When the whitelist is disabled the bot answers every DM (original
    behaviour). When enabled, only DMs from whitelisted numbers are answered;
    everyone else is silently ignored so a leaked number can't be spammed.
    """
    if not whitelist_enabled:
        return True
    candidates = {
        _phone_from_alt(msg.sender_phone),
        _phone_from_alt(msg.sender_id),
        msg.sender_id.split("@", 1)[0].strip().lower(),
    }
    return bool(candidates & whitelist_numbers)


def is_addressed(msg: InboundMessage, bot_jids: set, respond_on_mention: bool,
                 respond_on_reply: bool, whitelist_enabled: bool,
                 whitelist_numbers: set) -> bool:
    """Whether this message is addressed to the bot.

    Returns ``False`` for ``from_me``. For a DM it delegates to
    ``dm_allowed``. For a group it checks mention-or-reply-to-bot exactly as
    ``should_respond`` does, but does NOT check empty text,
    ``ignore_before_ts`` or ``_answered_ids``: the Pi gateway asks this of a
    voice note before anyone has transcribed it.
    """
    if msg.from_me:
        return False
    if not msg.is_group:
        return dm_allowed(msg, whitelist_enabled, whitelist_numbers)
    mentioned = (
        respond_on_mention
        and bool(bot_jids.intersection(msg.mentioned_ids))
    )
    replied = (
        respond_on_reply
        and msg.reply_to_participant is not None
        and msg.reply_to_participant in bot_jids
    )
    return bool(mentioned or replied)


@dataclass
class PendingReply:
    """A message that passed the reply gate, with everything its answer needs.

    Snapshotted at ingest time, so a reply generated later (the relay path acks
    the gateway first and answers in the background) sees the conversation as it
    stood when the message arrived, not as it stands when the GPU is free.
    ``preempt`` is True for group chats and DMs from other people (takes GPU1
    back immediately and touches ``kaya_last_active``), False for the owner's
    own DM (queues behind any running GPU1 borrower and never downgrades
    ``idea-pipeline``).
    """
    msg: InboundMessage
    speaker: str
    text: str
    asked: str
    recent: List[str]
    kwargs: Dict[str, Any]
    preempt: bool = True


class WhatsAppAdapter:
    """Decides whether/how to reply and wires history + engine + WAHA together."""

    def __init__(
        self,
        responder: Responder,
        waha_client: Any,
        config: Dict[str, Any],
        session_store: Optional[KeyedSessionMemory] = None,
        prefs: Optional[ChatPreferences] = None,
        message_log: Optional[MessageLog] = None,
        tts_synthesize: Optional[Callable[[str], Optional[bytes]]] = None,
        speech_text: Optional[Callable[[str], str]] = None,
        transcribe: Optional[Callable[[str, str], Optional[str]]] = None,
        describe_image: Optional[Callable[[str, str], Optional[str]]] = None,
        ingest_document: Optional[Callable[["InboundMessage"], Optional[str]]] = None,
        read_links: Optional[Callable[[str, Dict[str, str]], List[Tuple[str, str]]]] = None,
        archive_sticker: Optional[Callable[["InboundMessage"], None]] = None,
        summary_writer: Any = None,
        sender_resolver: Any = None,
        reply_ledger: Any = None,
        poll_registry: Any = None,
        enricher: Any = None,
        fetch_media: Optional[Callable[["InboundMessage", int], Optional[bytes]]] = None,
    ):
        wcfg = config.get("whatsapp", {}) or {}
        self.responder = responder
        self.waha_client = waha_client
        self.bot_jid = _normalize_jid(wcfg.get("bot_jid", ""))
        # The bot is reachable under several identities (its @c.us number AND its
        # NOWEB @lid). Group mentions/replies may reference any of them.
        self.bot_jids = {self.bot_jid} if self.bot_jid else set()
        group_cfg = wcfg.get("group", {}) or {}
        self.respond_on_mention = bool(group_cfg.get("respond_on_mention", True))
        self.respond_on_reply = bool(group_cfg.get("respond_on_reply", True))
        # phone/JID -> display name, so the model knows who is speaking
        self.contacts = {_normalize_jid(k): v for k, v in (wcfg.get("contacts", {}) or {}).items()}
        # Canonical member name lookup, keyed by name AND alias, used to learn the
        # phone->member mapping from real traffic (see resolve_speaker). Without it
        # every unmapped sender is labelled by their WhatsApp pushName, which may
        # not match the name RAG person-filtering expects.
        self.member_aliases = {k.lower(): v for k, v in (wcfg.get("member_aliases", {}) or {}).items()}
        self.learn_contacts = bool(wcfg.get("learn_contacts", True))
        # Display-name resolution, shared with the extraction pipeline so the
        # live bot and the corpus agree on who somebody is. Injected rather than
        # built here: it needs group_members.json, which this module otherwise
        # never touches. None keeps the older, weaker fallback in resolve_speaker.
        self.sender_resolver = sender_resolver
        self._contacts_path = wcfg.get("contacts_file")
        # DM anti-spam whitelist. When enabled, direct messages are only answered
        # for sender numbers in ``allowed`` (groups stay governed by @mention). The
        # numbers are loaded from the gitignored data/whatsapp_whitelist.json and
        # merged into ``whatsapp.whitelist.allowed`` by whatsapp_server at startup.
        whitelist_cfg = wcfg.get("whitelist", {}) or {}
        self.whitelist_enabled = bool(whitelist_cfg.get("enabled", False))
        self.whitelist_dm_only = bool(whitelist_cfg.get("dm_only", True))
        self.whitelist_numbers = {
            _phone_from_alt(n) for n in (whitelist_cfg.get("allowed", []) or []) if n
        }
        # Words kept from the message a reply quotes. It is context above the
        # real message, not the message itself.
        self.quoted_max_words = int(wcfg.get("quoted_max_words", 30))
        self.clear_commands = {"/clear", "/limpar"}
        # Slash commands that carry an argument: "/bug o áudio não funcionou".
        # Kept literal rather than routed — the router mistaking an ordinary
        # message for a silent bug report is worse than typing seven characters.
        self.bug_commands = {"/bug", "/erro"}
        self.feedback_commands = {"/feedback", "/sugestao", "/sugestão"}
        # A member stating their own birthday: the most trusted source there is,
        # so it needs no review (see src/chat/birthdays.py).
        self.birthday_commands = {"/aniversario", "/aniversário", "/birthday", "/anos"}
        # The command list for this chat, from the lab's registry (src/chat/commands.py).
        # The Pi answers it in groups and the owner's DM; a member's DM lands here.
        self.help_commands = {"/help", "/ajuda"}
        # Every command token, used to keep these messages OUT of the memory log
        # (see _parse_command — the log is written before the reply gate).
        self.all_commands = (
            self.clear_commands | self.bug_commands | self.feedback_commands
            | self.birthday_commands | self.help_commands
        )
        self._command_families = {
            **{token: "help" for token in self.help_commands},
            **{token: "clear" for token in self.clear_commands},
            **{token: "bug" for token in self.bug_commands},
            **{token: "feedback" for token in self.feedback_commands},
            **{token: "birthday" for token in self.birthday_commands},
        }
        # Where a new report is announced. A JID (…@c.us); empty disables it.
        # Real numbers stay out of git, so this comes from KAYA_REPORT_JID.
        self.report_jid = _normalize_jid(str(wcfg.get("report_to") or ""))
        self.describe_image = describe_image
        # Reads a shared PDF and files it into the document store, returning a
        # one-line synopsis. Injected like describe_image so the adapter keeps
        # no pypdf import and stays testable without one.
        self.ingest_document = ingest_document
        # Reads the links in a message: ``(text, preview) -> [(line, excerpt)]``.
        # The line goes into the message the way a photo's description does; the
        # excerpt is kept for a reply that asks about the link. Injected so the
        # adapter makes no HTTP calls of its own and tests need no network.
        self.read_links = read_links
        # Keeps a sticker's bytes by hash. The Pi purges media after 7 days, and
        # the group's stickers are the vocabulary a later feature would use.
        self.archive_sticker = archive_sticker
        self.config = config
        # Chat ids whose content is group-wide memory (the Kaya group). Everything
        # else is private to its own chat — see src/chat/scope.py.
        self.shared_chats = set(wcfg.get("shared_chats", []) or [])
        # Since 2026-09-29 Kaya is a WhatsApp Community: the old group is one of
        # its linked groups, and every new sub-group (trips, dinners) is Kaya
        # too. Such a group is recognised by its linkedParent, asked of WAHA once.
        self.shared_communities = set(wcfg.get("shared_communities", []) or [])
        self.community_recheck_seconds = 60 * float(wcfg.get("community_recheck_minutes", 60))
        self._community_checked: Dict[str, float] = {}
        self._shared_chats_path = wcfg.get("shared_chats_file")
        # The sub-groups' names (src/chat/channels.py), so a reply knows which
        # room it is in and memory remembers where things were said.
        self.channels = (ChannelNames(Path(wcfg["chat_names_file"]))
                         if wcfg.get("chat_names_file") else None)
        self.bare_mention_text = str(wcfg.get("bare_mention_text") or "Então, o que achas disto?")
        # Durable log of every message SEEN (not just replied to) — the group's
        # ordinary chatter is the most valuable thing to remember, and the bot
        # only replies when addressed. Consumed by src/data/ingest.py.
        self.message_log = message_log or MessageLog(
            wcfg.get("message_log_dir", "data/live_messages")
        )
        self.log_messages = bool(wcfg.get("log_messages", True))
        self.history_turns = int(wcfg.get("history_turns", 10))
        self.send_seen = bool(wcfg.get("send_seen", True))
        dcfg = wcfg.get("deferred_reply") or {}
        self.deferred_max_age_hours = float(dcfg.get("max_age_hours", 12))
        # A deferred message older than this is answered with a note saying so:
        # on 16 Oct a 17:23 question got a 23:44 roast that read as if nothing
        # had been said in between.
        self.deferred_late_note_s = float(dcfg.get("late_note_after_minutes", 30)) * 60
        self.deferred_timezone = str(dcfg.get("timezone", "Europe/Lisbon"))
        # Messages older than this (unix seconds) are ignored — set on startup so a
        # reconnecting WAHA replaying backlog doesn't make the bot answer stale msgs.
        self.ignore_before_ts = 0
        # Message ids already answered, so a replay is not answered twice.
        self._answered_ids: "OrderedDict[str, bool]" = OrderedDict()
        self._answered_max = 2000
        # Message ids already SEEN. Separate from `_answered_ids`, which is
        # checked in should_respond — far too late to stop the expensive work.
        self._processed_ids: "OrderedDict[str, bool]" = OrderedDict()
        # Deeper than the read window, so the file always has more than the prompt
        # asks for. It used to be 2x on the assumption of one asker line per bot
        # line; now every message the bot SEES goes in, and in a busy group that
        # is several inbound lines per reply.
        self.session_store = session_store or KeyedSessionMemory(
            base_dir=wcfg.get("sessions_dir", "data/whatsapp_sessions"),
            max_lines=max(3 * self.history_turns, 20),
        )
        # Sticky per-chat settings (currently the reply modality). "Responde só em
        # áudio" holds until changed, so it is state on disk, not a per-message flag.
        self.prefs = prefs or ChatPreferences(
            base_dir=wcfg.get("prefs_dir", "data/whatsapp_prefs")
        )
        # Confirmations for router-detected commands, kept here so the wording is
        # not generated (and so it cannot drift or refuse).
        # No dashes anywhere in here: the group asked for commas at most, and a
        # canned string is the one place a prompt rule can never reach.
        self.command_replies = {
            "audio": "Feito, passo a responder-te por áudio.",
            "text": "Feito, volto a responder por texto.",
            "audio_en": "Got it, I'll answer by voice from now on.",
            "text_en": "Got it, text only from now on.",
            "clear": "Contexto limpo, esqueci as mensagens recentes desta conversa.",
            # Until TTS exists, saying yes and then answering in text forever is
            # worse than saying no. See chat.audio.reply_enabled.
            "audio_unavailable": "Ainda não sei responder por áudio, o Gustavo está a tratar disso. Por agora continuo a escrever.",
            # The bot reads photos but no longer makes or edits them (removed
            # 2026-09-04). Saying so plainly is the whole handler: an unanswered
            # image request used to be answered by the model, which cheerfully
            # promised a picture that was never coming.
            "image_unsupported": ("Já não faço nem edito imagens. Ver e falar "
                                  "sobre elas ainda sim, manda a foto."),
            # Reports are collected for a week before anything is acted on, so the
            # confirmation has to say the message landed somewhere a person reads.
            "bug_logged": "Registado. Obrigado, o Gustavo vai ver isto.",
            "bug_usage": ("Escreve /bug e a seguir o que aconteceu. "
                          "Exemplo: /bug não respondeu ao meu áudio."),
            "feedback_logged": "Registado. Obrigado pelo feedback.",
            "feedback_usage": ("Escreve /feedback e a seguir a tua sugestão. "
                               "Exemplo: /feedback devias ser mais curto nas respostas."),
            # An unrecognised /word. Answering it with the model is how "/feature
            # have better update of facts" got "Understood. I will prioritize and
            # integrate new information more aggressively... Expect more relevant
            # updates in our future interactions" — a promise the bot has no state
            # to keep, from the one mode whose prompt lacked the clause forbidding
            # exactly that.
            "birthday_usage": ("Escreve /aniversario e o dia em que fazes anos. "
                               "Exemplo: /aniversario 8/9."),
            "birthday_not_member": "Só guardo aniversários de quem é do grupo.",
            "birthday_saved": "Registado, fazes anos a {date}.",
            # Polls: the fixed line for every way a poll can fail to be sent.
            # The poll itself is a native WhatsApp message, never generated text.
            "poll_not_enough": ("Não encontrei pelo menos duas opções em cima da mesa "
                                "para uma sondagem. Diz-me quais queres e eu faço-a."),
            "poll_one_option": ("Só encontrei uma opção em cima da mesa: {option}. "
                                "Para uma sondagem preciso de pelo menos duas."),
            "poll_unreadable": ("Não consegui ler a conversa agora. "
                                "Tenta outra vez daqui a bocado."),
            "poll_disabled": "Ainda não faço sondagens.",
            "poll_send_failed": ("Não consegui criar a sondagem. "
                                 "As opções que encontrei: {options}."),
            "poll_left_out": "Deixei de fora: {items}.",
            # No poll of the bot's own is running in this chat. The status is
            # built by code from the recorded votes, never generated, so the
            # "none" case is a fixed line too (src/chat/poll_votes.py).
            "poll_none": "Não tenho nenhuma sondagem minha a decorrer nesta conversa.",
        }
        # Capability gate: the routed command is still recognised, but without TTS
        # the preference is NOT stored, because it would silently do nothing.
        # Injected so the adapter stays free of model/TTS imports (and tests can
        # exercise voice delivery without Piper installed).
        # Keeps each chat's rolling summary of what has scrolled out of the
        # verbatim window. Injected like tts_synthesize so the adapter needs no
        # model import and tests can run without one.
        self.summary_writer = summary_writer
        # Every reply the bot sends, with the mode that produced it and what was
        # later decided about it (src/chat/reply_review.py). The summary and the
        # ingester read it so a roast never comes back as a fact.
        self.reply_ledger = reply_ledger
        # The polls Kaya created and who voted on them (src/chat/poll_votes.py).
        # The Pi journals WAHA's poll.vote events and the server forwards them to
        # handle_poll_vote; the prod-only reminder scheduler runs on the same
        # registry. None when whatsapp.poll_votes.enabled is off.
        self.poll_registry = poll_registry
        # Media nobody asked about waits while GPU1 is lent (src/chat/enrichment.py):
        # logged with a placeholder, its bytes fetched now by ``fetch_media``.
        self.enricher = enricher
        self.fetch_media = fetch_media
        self._responder_takes_summary = _accepts_kwarg(responder, "summary")
        self._responder_takes_links = _accepts_kwarg(responder, "link_context")
        self._responder_takes_chat_id = _accepts_kwarg(responder, "chat_id")
        self._responder_takes_late_note = _accepts_kwarg(responder, "late_note")
        self._responder_takes_preempt = _accepts_kwarg(responder, "preempt")
        self.tts_synthesize = tts_synthesize
        # What a reply sounds like is not what it looks like: emoji, markdown and
        # URLs are read out loud by Piper. Injected like tts_synthesize so the
        # adapter keeps no tts import.
        self.speech_text = speech_text
        self.transcribe = transcribe
        self._media_takes_urgent = {
            name: _accepts_kwarg(fn, "urgent") for name, fn in (
                ("transcribe", transcribe), ("describe_image", describe_image),
                ("ingest_document", ingest_document)) if fn is not None}
        audio_cfg = ((config.get("chat", {}) or {}).get("audio", {}) or {})
        self.audio_reply_enabled = bool(audio_cfg.get("reply_enabled", False))
        self.send_citation_as_text = bool(audio_cfg.get("send_citation_as_text", True))
        # Whether to attribute 👍/👎 emoji reactions on the bot's own replies as
        # feedback. The actual logging happens in the server; the adapter only tracks
        # which sent message ids are the bot's and resolves a reaction back to them.
        self.feedback_enabled = bool((wcfg.get("feedback", {}) or {}).get("enabled", True))
        # bot_message_id -> {chat_id, user_text, reply, is_group, speaker}. Bounded so a
        # long-running process doesn't grow unbounded; oldest entries drop first.
        self.sent_messages: "OrderedDict[str, Dict[str, Any]]" = OrderedDict()
        self.sent_messages_max = 500
        # Answers the owner's quoted reply to Kaya's weekly 👤 list (set by the server):
        # ``(text) -> reply``. None leaves those replies to the normal path.
        self.owner_reply_hook: Optional[Callable[[str], str]] = None
        # Optional async queue fallback when GPU1 is lent (set by the server):
        # ``(chat_id, reply_to, text, audio_info) -> ack_reply``.
        self.owner_reply_queue_hook: Optional[Callable[..., str]] = None
        self.maintainer = str(((config.get("chat", {}) or {}).get("maintainer")) or "")
        # chat_id -> recent message unix times, so we know where the verbatim
        # session window begins (used to stop retrieval duplicating it).
        self._session_times: Dict[str, List[int]] = {}

    # ── decision ────────────────────────────────────────────────────────────
    def should_respond(self, msg: InboundMessage) -> bool:
        if msg.from_me:
            return False
        if not msg.text.strip():
            return False
        # A deferred message is the exception: the gateway held it while this PC
        # was off and flagged it as addressed to the bot, so it predates startup
        # by design and still deserves its answer.
        if (self.ignore_before_ts and msg.timestamp and not msg.deferred
                and msg.timestamp < self.ignore_before_ts):
            return False
        # WAHA replays its backlog after a reconnect — which the DNS drop that
        # killed the session in production would cause — and the same message id
        # then arrives twice. `ignore_before_ts` only covers a restart, so without
        # this the bot answers the same question again. Bounded, because the
        # process is long-lived.
        if msg.message_id:
            if msg.message_id in self._answered_ids:
                logger.info("ignoring replayed message %s", msg.message_id)
                return False
            self._answered_ids[msg.message_id] = True
            while len(self._answered_ids) > self._answered_max:
                self._answered_ids.popitem(last=False)
        return is_addressed(msg, self.bot_jids, self.respond_on_mention,
                            self.respond_on_reply, self.whitelist_enabled,
                            self.whitelist_numbers)

    def _deliver(self, chat_id: str, text: str, reply_to: Optional[str] = None,
                 force_voice: bool = False, citation: str = "", mode_key: Optional[str] = None):
        """Send the reply as text, or as a voice note if this chat asked for it.

        Falls back to text whenever synthesis fails — a silent non-reply is much
        worse than the wrong medium.

        ``citation`` is the sources line of a web-grounded answer. In text it is
        appended exactly as before. Spoken, it is NOT: Piper reading "🌐 Fontes:
        x.com, play.google.com" at the end of a voice note is what the group heard
        and did not want. It goes out as a short written follow-up instead.

        Returns ``(sent, delivered_as, spoken_text)`` so the caller can record what
        was actually said, which the metrics log had no way of knowing before.
        """
        wants_voice = (force_voice or
                       self.prefs.output_mode(mode_key or chat_id) == ChatPreferences.OUTPUT_AUDIO)
        written = f"{text}\n\n{citation}" if citation else text
        if not wants_voice:
            return self.waha_client.send_text(chat_id, written, reply_to=reply_to), "text", ""

        spoken = self.speech_text(text) if self.speech_text else text
        ogg = None
        if self.tts_synthesize is not None and spoken.strip():
            ogg = self.tts_synthesize(spoken)
        if not ogg:
            print("⚠️  voice synthesis unavailable — replying with text instead")
            return self.waha_client.send_text(chat_id, written, reply_to=reply_to), "text", ""

        try:
            sent = self.waha_client.send_voice(chat_id, ogg, reply_to=reply_to, text=spoken)
        except Exception as exc:  # noqa: BLE001
            print(f"⚠️  sending the voice note failed ({exc}); replying with text")
            return self.waha_client.send_text(chat_id, written, reply_to=reply_to), "text", ""

        if citation and self.send_citation_as_text:
            try:
                self.waha_client.send_text(chat_id, citation)
            except Exception as exc:  # noqa: BLE001 — the answer already went out
                print(f"⚠️  sending the sources line failed ({exc})")
        return sent, "voice", spoken

    def _note_message_time(self, chat_id: str, ts: Optional[int]) -> None:
        """Track message times so we know where this chat's verbatim window starts.

        Kept in memory only. After a restart the window start is unknown until the
        chat is active again, which costs nothing: the ingester runs periodically,
        so the newest messages are not in the vector store yet either.
        """
        if not ts:
            return
        window = self._session_times.setdefault(chat_id, [])
        window.append(int(ts))
        # One timestamp per INBOUND message the bot saw. How many of those are
        # still inside the verbatim window is not a fixed fraction any more —
        # every message goes in, so a burst of chatter fills it with inbound
        # lines and a quiet exchange with alternating ones. The caller counts the
        # lines it is actually sending and asks for that many; this only bounds
        # the list, since more lines than the window can hold is the one thing
        # that is certainly wrong.
        #
        # Getting this wrong opens a hole rather than a duplicate: the window
        # start would sit further back than what the prompt actually carries, so
        # retrieval would drop chunks covering messages that are NOT held
        # verbatim, and nothing would have them. At history_turns=6 the hole was
        # three messages wide and easy to miss; at 60 it would be thirty.
        del window[: max(0, len(window) - self.history_turns)]

    @staticmethod
    def _inbound_lines(recent: List[str]) -> int:
        """How many of these history lines are messages rather than bot replies."""
        return sum(1 for line in recent if not line.startswith("Kaya Bot:"))

    def _session_window_start(self, chat_id: str,
                              inbound_lines: Optional[int] = None) -> Optional[str]:
        """ISO timestamp of the oldest message still held verbatim in this chat.

        Retrieval drops chunks at or after this, so the session store owns recent
        history and the vector DB owns everything older — the two can never inject
        the same text. None when this chat has not been active since startup.

        ``inbound_lines`` is how many messages the prompt is actually carrying,
        counted by the caller from the lines it is about to send. Passing it makes
        the boundary exact instead of a fraction assumed from the line budget.
        Omitting it falls back to the whole tracked window, which errs old and can
        open a hole — see ``_note_message_time``.
        """
        window = self._session_times.get(chat_id)
        if not window:
            return None
        if inbound_lines is not None:
            window = window[-max(1, inbound_lines):]
        return datetime.datetime.fromtimestamp(
            window[0], tz=datetime.timezone.utc
        ).replace(tzinfo=None).isoformat()

    def announce(self, chat_id: str, text: str) -> Any:
        """Say something nobody asked for: the birthday greeting, and nothing else.

        Always written, never spoken, and added to the chat's window so the next
        reply knows the bot already said parabéns.
        """
        sent = self.waha_client.send_text(chat_id, text)
        self.session_store.append(chat_id, f"Kaya Bot: {text}")
        return sent

    def _is_member(self, name: str) -> bool:
        if self.sender_resolver is not None:
            try:
                return bool(self.sender_resolver.is_member(name))
            except Exception:  # noqa: BLE001
                return False
        return name in set(self.member_aliases.values())

    def _handle_birthday(self, msg: InboundMessage, body: str,
                         speaker: str) -> Dict[str, Any]:
        """Store the speaker's own birthday. Answered by code, never generated."""
        from src.chat import birthdays

        month_day = birthdays.parse_date(body)
        if not month_day:
            reply = self.command_replies["birthday_usage"]
        elif not self._is_member(speaker):
            reply = self.command_replies["birthday_not_member"]
        else:
            store_path = birthdays.settings(self.config)["store"]
            path = Path(store_path)
            birthdays.BirthdayStore(
                path if path.is_absolute() else birthdays.BASE_DIR / path
            ).set(speaker, month_day, "self")
            reply = self.command_replies["birthday_saved"].format(
                date=birthdays.spoken_date(month_day))
        self.waha_client.send_text(msg.chat_id, reply)
        return {"chat_id": msg.chat_id, "speaker": speaker, "reply": reply,
                "command": "birthday"}

    def handle_poll_vote(self, event: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Record one tap on a poll Kaya created (src/chat/poll_votes.py).

        The Pi journals the WAHA poll.vote event and the server forwards it here.
        It is bookkeeping, not a message: nothing is written to the message log
        or the session store, and nothing is answered. A vote on a poll that is
        not the bot's is ignored (the registry keeps only its own polls).
        Returns a small dict the webhook can ack, or None when there is nothing
        to record. Never raises: a lost vote is a repeated reminder, not a dead
        webhook.
        """
        from src.chat import poll_votes

        failed = event.get("event") in poll_votes.POLL_VOTE_FAILED_EVENTS
        if failed:
            logger.warning("WAHA reported a failed poll vote: %s",
                           json.dumps(event.get("payload", {}), ensure_ascii=False)[:300])
        if self.poll_registry is None:
            return {"poll_vote_failed": True} if failed else None
        # A failed vote still says who tapped: recorded as "voted, choice unknown"
        # so the reminders skip them (src/chat/poll_votes.py).
        vote = (poll_votes.parse_waha_poll_vote_failed(event) if failed
                else poll_votes.parse_waha_poll_vote(event))
        if vote is None:
            return None
        name = self._name_for_jid(vote.voter_id)
        if name == "Kaya Bot":
            name = ""
        recorded = self.poll_registry.record_vote(vote, name, int(time.time()))
        if recorded:
            logger.info("poll vote recorded: %s on %s", name or vote.voter_id,
                        vote.poll_id)
        result = {"chat_id": vote.chat_id, "poll_id": vote.poll_id,
                  "voter": name or vote.voter_id, "options": list(vote.options),
                  "recorded": bool(recorded)}
        if failed:
            result["poll_vote_failed"] = True
        return result

    def _bot_local_ids(self) -> set:
        """The local parts of every bot identity, for the electorate filter."""
        return {_phone_from_alt(j) for j in self.bot_jids} - {""}

    def poll_voters(self, poll: Dict[str, Any]) -> List[Any]:
        """Who could have voted: the members active in this chat since the poll."""
        from src.chat import poll_votes

        scope = scope_for_chat(poll["chat_id"], self.shared_chats)
        cfg = poll_votes.settings(self.config)
        since = poll["created_at"] - cfg["electorate_days"] * 86400
        return poll_votes.electorate(
            self.message_log.read(scope, after_ts=since - 1),
            poll["chat_id"], since, self._bot_local_ids(), self._is_member)

    def due_poll_reminders(self, now: Any) -> List[Tuple[Dict[str, Any], Any, List[Any]]]:
        """The open polls whose next reminder slot has come, with who is missing.

        A poll nobody has written in yet has no electorate to remind, so the
        slot is marked reminded and skipped (not closed): a poll auto-registered
        from its first vote can still get reminders on later slots once people
        start writing. One everyone has voted on is closed as "all_voted". The
        rest are returned as ``(poll, slot, missing)`` for the scheduler to send.
        """
        from src.chat import poll_votes

        if self.poll_registry is None:
            return []
        cfg = poll_votes.settings(self.config)
        remind = cfg["remind"]
        due = []
        for poll in self.poll_registry.open_polls(now.timestamp(), remind["stop_after_hours"]):
            slot = poll_votes.due_slot(poll, now, remind)
            if slot is None:
                continue
            electorate = self.poll_voters(poll)
            if not electorate:
                # No identifiable voters yet: skip this slot, but do not close the
                # poll, so a later slot (after someone writes) can still remind.
                # Nothing was sent, so do not touch last_reminder_at — a skipped
                # slot must not eat the min-gap that protects the next real one.
                self.poll_registry.mark_slot_skipped(poll["id"], slot)
                logger.info("poll %s: no identifiable voters, skipped slot %s",
                            poll["id"], slot)
                continue
            missing = poll_votes.missing_voters(poll, electorate)
            if not missing:
                self.poll_registry.close(poll["id"], "all_voted")
                logger.info("poll %s: everyone voted, closed", poll["id"])
                continue
            due.append((poll, slot, missing))
        return due

    def send_poll_reminder(self, poll: Dict[str, Any], slot: Any, missing: List[Any],
                           dry_run_to: str = "") -> Dict[str, Any]:
        """@-mention the non-voters of one poll, or send it to the maintainer.

        A dry run goes to ``dry_run_to`` (the maintainer's DM) as plain text with
        no mentions, so the wording is checked before it reaches the group. A
        real run sends the @-mention version to the poll's chat and appends the
        names version to the session store, so the group sees the bot said it.
        """
        from src.chat import poll_votes

        tokens_text, names_text, jids = poll_votes.reminder_text(poll, missing)
        now_ts = int(time.time())
        if dry_run_to:
            self.waha_client.send_text(dry_run_to, f"[ensaio, para {poll['chat_id']}] {names_text}")
            self.poll_registry.mark_reminded(poll["id"], slot, now_ts)
            return {"dry_run": True, "to": dry_run_to, "text": names_text}
        self.waha_client.send_text(poll["chat_id"], tokens_text, mentions=jids)
        self.session_store.append(poll["chat_id"], f"Kaya Bot: {names_text}")
        self.poll_registry.mark_reminded(poll["id"], slot, now_ts)
        return {"dry_run": False, "to": poll["chat_id"], "text": names_text,
                "mentions": list(jids)}

    def _handle_poll_status(self, msg: InboundMessage, speaker: str, text: str,
                            telemetry: Dict[str, Any]) -> Dict[str, Any]:
        """Answer "quem está a ganhar?" from the recorded votes, by code.

        The status is built from the registry, never generated: a poll the bot
        created and someone asked about is a fact question, and the numbers must
        come out the same every time. No poll in this chat gets the fixed line.
        """
        from src.chat import poll_votes

        cfg = poll_votes.settings(self.config)
        poll = None
        if self.poll_registry is not None:
            poll = self.poll_registry.latest_for_chat(
                msg.chat_id, int(time.time()), cfg["status_max_age_hours"])
        if poll is None:
            reply = self.command_replies["poll_none"]
        else:
            voters = self.poll_voters(poll)
            reply = poll_votes.status_text(poll, voters, cfg["timezone"])
        self._deliver(msg.chat_id, reply,
                      reply_to=msg.message_id if msg.is_group else None)
        self.session_store.append(msg.chat_id, f"Kaya Bot: {reply}")
        telemetry["command"] = "poll_status"
        # poll_status is deliberately logged (it is not in BOOKKEEPING_COMMANDS),
        # so the row needs the same user_text / is_group / telemetry the normal
        # path carries — otherwise the log gets an empty user_message and no
        # route telemetry.
        return {"chat_id": msg.chat_id, "speaker": speaker, "reply": reply,
                "user_text": text, "is_group": msg.is_group,
                "command": "poll_status", "telemetry": telemetry}

    def _answer_expected(self, msg: InboundMessage) -> bool:
        """Whether this message will be answered, without ``should_respond``'s side effects.

        Decides whether its media is worth taking GPU1 back for now. A backlog
        replayed after a restart is not answered, so its media can wait too.
        """
        if (self.ignore_before_ts and msg.timestamp and not msg.deferred
                and msg.timestamp < self.ignore_before_ts):
            return False
        return is_addressed(msg, self.bot_jids, self.respond_on_mention,
                            self.respond_on_reply, self.whitelist_enabled,
                            self.whitelist_numbers)

    def _media(self, name: str, *args: Any, urgent: bool) -> Any:
        """Call an injected media reader, telling it whether a reply waits on it."""
        fn = getattr(self, name)
        if self._media_takes_urgent.get(name):
            return fn(*args, urgent=urgent)
        return fn(*args)

    def _defer_part(self, msg: InboundMessage, kind: str, block: str,
                    parts: List[Dict[str, Any]], payloads: Dict[int, bytes]) -> None:
        payload = None
        if self.fetch_media is not None:
            try:
                payload = self.fetch_media(msg, int(float((self.config.get("documents", {}) or {})
                                                          .get("max_file_mb", 50)) * 1024 * 1024))
            except Exception as exc:  # noqa: BLE001 — the Pi keeps the file 7 days
                logger.warning("could not keep a copy of deferred media: %s", exc)
        if payload:
            payloads[len(parts)] = payload
        parts.append({"kind": kind, "block": block, "url": msg.media_url or "",
                      "mimetype": msg.media_mimetype or "", "filename": msg.media_filename or ""})

    def _read_links(self, text: str, preview: Dict[str, str]) -> List[Tuple[str, str]]:
        """The injected link reader, never raising: a failed read is not a lost message."""
        try:
            return list(self.read_links(text, preview) or [])
        except Exception as exc:  # noqa: BLE001
            logger.warning("link reading failed: %s", exc)
            return []

    def _handle_image_request(self, msg: "InboundMessage", speaker: str,
                              text: str) -> Dict[str, Any]:
        """Say plainly that pictures are not a thing the bot does any more.

        CMD_IMAGE is deliberately kept in the router. Dropping the intent would
        let "faz uma imagem de um gato astronauta" fall through to GENERAL, where
        the model answers conversationally — which in practice means describing
        the picture it is not making, or promising to send one later. A fixed
        line costs no GPU and cannot promise anything.
        """
        reply = self.command_replies.get("image_unsupported", "")
        if reply:
            self._deliver(msg.chat_id, reply)
        return {"chat_id": msg.chat_id, "speaker": speaker, "reply": reply,
                "user_text": text, "command": "image"}

    def _handle_poll(self, msg: InboundMessage, speaker: str, text: str,
                     draft: Any, telemetry: Dict[str, Any]) -> Dict[str, Any]:
        """CMD_POLL: send the native poll the engine drafted from this chat's log.

        The poll is a WhatsApp poll message, never generated text, so the bot
        cannot reword the options or add one. Everything that can go wrong has a
        fixed line instead, and a sent poll is recorded in ``data/polls.jsonl``
        so a later pass can track who voted what.
        """
        from src.chat import polls

        reply_to = msg.message_id if (msg.is_group or msg.deferred) else None
        if draft is None or draft.status == polls.STATUS_ERROR:
            line = self.command_replies["poll_unreadable"]
        elif draft.status == polls.STATUS_DISABLED:
            line = self.command_replies["poll_disabled"]
        elif draft.status == polls.STATUS_NO_MESSAGES or not draft.options:
            line = self.command_replies["poll_not_enough"]
        elif len(draft.options) == 1:
            line = self.command_replies["poll_one_option"].format(option=draft.options[0])
        else:
            line = ""
        if line:
            # A poll line is always text, never a voice note: _deliver would honour
            # this chat's audio preference and read it out with Piper.
            self.waha_client.send_text(msg.chat_id, line, reply_to=reply_to)
            return {"chat_id": msg.chat_id, "speaker": speaker, "reply": line,
                    "user_text": text, "command": "poll", "telemetry": telemetry}

        try:
            sent = self.waha_client.send_poll(
                msg.chat_id, draft.question, draft.options, multiple_answers=True)
        except Exception as exc:  # noqa: BLE001 — a failed send must not drop the turn
            logger.warning("send_poll failed: %s", exc)
            line = self.command_replies["poll_send_failed"].format(
                options=", ".join(draft.options))
            self.waha_client.send_text(msg.chat_id, line, reply_to=reply_to)
            return {"chat_id": msg.chat_id, "speaker": speaker, "reply": line,
                    "user_text": text, "command": "poll", "telemetry": telemetry}

        left_out = polls.left_out_line(
            draft.dropped, self.command_replies["poll_left_out"],
            polls.settings(self.config)["max_dropped_listed"])
        if left_out:
            self.waha_client.send_text(msg.chat_id, left_out)

        try:
            polls.PollStore(polls.store_path(self.config)).record({
                "poll_id": extract_sent_id(sent),
                "chat_id": msg.chat_id,
                "scope": scope_for_chat(msg.chat_id, self.shared_chats),
                "question": draft.question,
                "options": list(draft.options),
                "dropped": [{"option": name, "reason": reason}
                            for name, reason in draft.dropped],
                "multiple_answers": True,
                "created_at": int(time.time()),
                "asked_by": speaker,
                "asked_message_id": msg.message_id,
                "messages_read": draft.messages_read,
            })
        except Exception as exc:  # noqa: BLE001 — the poll went out; the record is best-effort
            logger.warning("poll record failed: %s", exc)
        # The vote registry (whatsapp.poll_votes) learns about the poll now, so the
        # reminders count from when it was sent rather than from its first vote.
        poll_id = extract_sent_id(sent)
        if self.poll_registry is not None and poll_id:
            try:
                self.poll_registry.register(msg.chat_id, poll_id, list(draft.options),
                                            int(time.time()))
            except Exception as exc:  # noqa: BLE001 — same: the poll already went out
                logger.warning("poll registry failed: %s", exc)

        summary_line = f"[Sondagem: {draft.question}: {', '.join(draft.options)}]"
        if left_out:
            summary_line += f"\n{left_out}"
        self.session_store.append(msg.chat_id, f"Kaya Bot: {summary_line}")

        return {
            "chat_id": msg.chat_id, "speaker": speaker,
            "reply": summary_line, "user_text": text,
            "is_group": msg.is_group, "command": "poll",
            "poll_id": extract_sent_id(sent), "telemetry": telemetry,
        }

    def _apply_command(self, chat_id: str, command: str, mode_key: Optional[str] = None,
                       said: str = "") -> str:
        """Execute a routed command and return the confirmation to send back.

        ``mode_key`` is whose reply mode changes (``_mode_key``: the chat, or one person in a
        group); ``said`` picks the confirmation's language."""
        if command == ChatPreferences.OUTPUT_AUDIO and not self.audio_reply_enabled:
            # Don't confirm a mode we cannot honour, and don't persist it either —
            # a stored preference that changes nothing is how "it said yes and
            # then kept typing" happens.
            return self.command_replies["audio_unavailable"]
        if command in (ChatPreferences.OUTPUT_AUDIO, ChatPreferences.OUTPUT_TEXT):
            self.prefs.set_output_mode(mode_key or chat_id, command)
            if (language_signal(said) or mode_directive.language(said)) == "en":
                return self.command_replies.get(f"{command}_en", self.command_replies.get(command, ""))
        elif command == "clear":
            self.session_store._store(chat_id).clear()
        else:
            return ""
        return self.command_replies.get(command, "")

    @staticmethod
    def _mode_key(msg: "InboundMessage") -> str:
        """Whose reply mode a message reads and sets: the DM, or the sender within a group.

        Per person in groups (Gustavo's choice, 2026-11-18): his "answer in audio" must not
        make the bot send voice notes to everyone else in the group."""
        if not msg.is_group:
            return msg.chat_id
        return f"{msg.chat_id}~{_normalize_jid(msg.sender_id) or msg.sender_id}"

    def output_mode(self, chat_id: str) -> str:
        """The sticky reply modality for this chat (``"text"`` or ``"audio"``)."""
        return self.prefs.output_mode(chat_id)

    def _dm_allowed(self, msg: InboundMessage) -> bool:
        """Anti-spam gate for direct messages; see ``dm_allowed``."""
        return dm_allowed(msg, self.whitelist_enabled, self.whitelist_numbers)

    # ── speaker identity ──────────────────────────────────────────────────────
    def resolve_speaker(self, msg: InboundMessage) -> str:
        """Map the sender to a known Kaya member name when possible.

        Falls back to the WhatsApp push name, then a generic label, so the model
        always gets a usable ``"<who>: <text>"`` and RAG person-filtering can fire.
        """
        id_local = msg.sender_id.split("@", 1)[0]
        candidates = [
            _normalize_jid(msg.sender_id),
            _normalize_jid(f"{msg.sender_phone}@c.us") if msg.sender_phone else "",
            msg.sender_phone,
            _normalize_jid(f"{id_local}@c.us"),
            id_local,
        ]
        for candidate in candidates:
            if candidate and candidate in self.contacts:
                name = self.contacts[candidate]
                # Learn the OTHER shapes of the same person while we are here. A
                # member whose phone number is already mapped never reached the
                # learning branch below, so their @lid stayed unknown — and @lid
                # is the only form a mention in the message body comes in. Four
                # of the group were in this state: perfectly identified as
                # speakers, invisible when someone @-ed them.
                if self.learn_contacts:
                    self._learn_contact(candidates, name, verified=True)
                return name

        # Not mapped yet, so fall back to the display name. That is resolved by
        # the SAME resolver the extraction pipeline uses, rather than the
        # whole-name-then-first-token attempt this used to make on its own: "Tomas
        # Carnall" failed because the first token is "tomas" and the alias is
        # "tomás", and the second token — "carnall", an exact alias — was never
        # tried. Five of a real member's messages were logged under a name that is
        # not a member, invisible to RAG person-filtering.
        #
        # It also declines to guess. "Ricardo" matches both Ricardo Romano and
        # Ricardo Alberto, so it resolves to nobody rather than to whichever came
        # first; ``data.sender_aliases`` settles the cases that need settling.
        pushname = (msg.sender_name or "").strip()
        canonical = ""
        if pushname and self.sender_resolver is not None:
            resolved = self.sender_resolver.resolve(pushname)
            if self.sender_resolver.is_member(resolved):
                canonical = resolved
        elif pushname:
            # No resolver injected (tests, older callers): the previous behaviour.
            canonical = self.member_aliases.get(pushname.lower()) or self.member_aliases.get(
                pushname.split()[0].lower(), "")

        if canonical:
            # Remember the number, so the mapping self-populates from real
            # traffic instead of needing a hand-maintained file.
            if self.learn_contacts:
                self._learn_contact(candidates, canonical)
            return canonical

        return pushname or "Alguém"

    def _name_for_jid(self, jid: str) -> str:
        """Best known name for a bare JID. "" when it maps to nobody."""
        normalized = _normalize_jid(jid)
        if not normalized:
            return ""
        local = normalized.split("@", 1)[0]
        # ``@lid`` is in the list because that is how Baileys addresses people and
        # therefore how most of data/whatsapp_contacts.json is keyed. A mention in
        # the message body arrives as the bare number, with no suffix at all, so
        # without this every @lid contact was a miss.
        candidates = (normalized, f"{local}@c.us", f"{local}@lid", local)
        # The bot is matched against the same shapes for the same reason: bot_jids
        # holds "<lid>@lid", a body mention is the bare number, and comparing only
        # the raw form left the bot's own @ unresolved in the message log — which
        # is the log that becomes searchable memory.
        if self.bot_jids.intersection(candidates):
            return "Kaya Bot"
        for candidate in candidates:
            if candidate in self.contacts:
                return self.contacts[candidate]
        return ""

    def late_note(self, msg: InboundMessage, now: Optional[float] = None) -> str:
        """The prompt line for a message answered late, or "".

        Only for a deferred message (the gateway held it while the PC was off)
        older than ``deferred_reply.late_note_after_minutes``. A fresh one, or a
        short outage, reads as an ordinary reply.
        """
        if not msg.deferred or not msg.timestamp:
            return ""
        now = time.time() if now is None else now
        age = now - msg.timestamp
        if age < self.deferred_late_note_s:
            return ""
        from zoneinfo import ZoneInfo

        tz = ZoneInfo(self.deferred_timezone)
        sent = datetime.datetime.fromtimestamp(msg.timestamp, tz)
        today = datetime.datetime.fromtimestamp(now, tz).date()
        when = sent.strftime("%H:%M")
        if sent.date() != today:
            when = ("de ontem às " if sent.date() == today - datetime.timedelta(days=1)
                    else sent.strftime("de %d/%m às ")) + when
        else:
            when = "das " + when
        ago = (f"há {round(age / 3600)} horas" if age >= 5400
               else f"há {round(age / 60)} minutos")
        return (f"Esta mensagem é {when} ({ago}). Estavas desligado quando chegou e só a "
                "vês agora, por isso respondes com atraso e o grupo pode já ter seguido "
                "em frente: não respondas como se tivesse acabado de chegar, e podes "
                "dizer que respondes tarde.")

    def quoted_context(self, msg: InboundMessage) -> str:
        """The message this one replies to, as a line to put above it.

        Without it a reply is a fragment. "A culpa é do" was answered "A culpa é
        do quem? Completa lá a frase, papi" because the quoted message was
        parsed for its sender and then discarded. Roughly a third of the group's
        messages are four words or fewer, and most of those are replies.

        Truncated, because the parent is context and not the message being
        answered. Empty when WAHA sent no quoted body, which it does not always.
        """
        if not msg.quoted_text.strip():
            return ""
        who = self._name_for_jid(msg.quoted_sender)
        body = truncate_history_line(msg.quoted_text.strip(), self.quoted_max_words)
        label = f"a responder a {who}" if who else "a responder a"
        return f"[{label}: \"{body}\"]"

    def _learn_contact(self, candidates, name: str, verified: bool = False) -> None:
        """Remember phone -> member name, persisting so it survives a restart.

        A learned mapping is usually a GUESS: it comes from the sender's display
        name, which the person chooses and which two people can share. One member
        is known to the group by a nickname while his display name is another
        member's actual name, so this quietly learned him as that other member
        and every message he sent was attributed to the wrong man for weeks.

        It still learns — that is how most of the file got populated — but a
        newly learned name that ALREADY belongs to a different id is the smell,
        and it is now said out loud. Two ids for one member is normal (a phone
        and a @lid); two *people* behind one member is the failure.

        ``verified`` says the name came from an id already in the file rather
        than from a display name, which is how the other shapes of an
        already-known person get filled in. That case is precisely "two ids for
        one member", so it must not raise the alarm meant for the other one.
        """
        key = next((c for c in candidates if c), None)
        if not key or key in self.contacts:
            return
        existing_ids = [i for i, n in self.contacts.items() if n == name and i != key]
        if existing_ids and not verified:
            print(f"⚠️  learned {key} -> {name} from a display name, but {name} is "
                  f"already {', '.join(existing_ids)}. If this is a different "
                  f"person they need their own entry — check with "
                  f"scripts/map_senders.py.")
        self.contacts[key] = name
        if not self._contacts_path:
            return
        try:
            path = Path(self._contacts_path)
            existing = {}
            if path.exists():
                existing = json.loads(path.read_text(encoding="utf-8")) or {}
            if existing.get(key) == name:
                return
            existing[key] = name
            path.parent.mkdir(parents=True, exist_ok=True)
            tmp = path.with_suffix(path.suffix + ".tmp")
            tmp.write_text(json.dumps(existing, ensure_ascii=False, indent=2), encoding="utf-8")
            os.replace(tmp, path)
            print(f"✓ Learned WhatsApp contact {key} -> {name}")
        except (OSError, json.JSONDecodeError) as exc:
            print(f"⚠️  Could not persist learned contact {key}: {exc}")

    def _strip_bot_mention(self, text: str) -> str:
        """Remove an ``@<botnumber/lid>`` token so it doesn't pollute the prompt."""
        cleaned = text
        for jid in self.bot_jids:
            number = jid.split("@", 1)[0]
            if number:
                cleaned = re.sub(rf"@{re.escape(number)}\b", "", cleaned)
        return cleaned.strip()

    def _resolve_mentions(self, text: str) -> str:
        """Turn ``@<lid>`` tokens into the member's name.

        Only the bot's own mention was ever removed; everybody else's arrived at
        the model as a bare number. So "@257487651496102 tas fraquinho. Que
        desilusão" said nothing about Rafa to the model and nothing to
        ``extract_query_persons``, which matches member NAMES — and the roast,
        handed the usual pile of profiles with no one named in the question, went
        to Manuel, who was not in the conversation at all. Both filed reports of
        the bot "referencing the wrong people" are this.

        A lid that maps to nobody is left as it is. An unknown mention is still a
        mention, and deleting it would turn "@X e o @Y" into a sentence about one
        person.
        """
        def replace(match: "re.Match") -> str:
            name = self._name_for_jid(match.group(1))
            return f"@{name}" if name else match.group(0)

        return _MENTION.sub(replace, text)

    def _parse_command(self, text: str) -> Optional[Tuple[str, str]]:
        """Find a slash command anywhere in the message. ``(family, body)`` or None.

        Used for two things: keeping commands out of the memory log, which is
        written *before* the reply gate — so without it a ``/bug`` becomes a
        searchable "message the group sent" and comes back out of retrieval a week
        later — and deciding what to record.

        It scans every token, not just the first, because people do not write the
        way a parser expects. The single most useful note of the first group
        session was typed as "Andas a dizer demasiado foda-se no fim das frases.
        /feedback o problema é a construção frásica ser repetitiva": the command
        arrived mid-message, so it was never recorded at all. The model answered
        it instead, promising to do better, and the whole line went into group
        memory.

        The body is everything after the command word — the run-up is what
        prompted the report, not part of it.

        An unrecognised ``/word`` at the START of the message is family
        ``"unknown"``. Without that, "/feature have better update of facts" fell
        through to the model, which routed it GENERAL and answered "Understood. I
        will prioritize and integrate new information more aggressively… Expect
        more relevant updates in our future interactions" — a promise it has no
        state to keep — and the whole line went into the memory log and from
        there into ChromaDB, becoming a searchable thing "the group said". That
        is precisely the leak this method exists to prevent; it simply did not
        know ``/feature`` was a command.

        Only at the start, deliberately. Mid-message is where the KNOWN commands
        are found (see above), but treating any stray "/" mid-sentence as a
        command would swallow ordinary messages — dates, URLs, "sim/não". The
        run-up before a real command is prose, and prose containing a slash must
        stay answerable.
        """
        for index, token in enumerate((text or "").split()):
            family = self._command_families.get(token.strip().lower())
            if family:
                body = (text or "").split(maxsplit=index + 1)
                return family, (body[index + 1].strip() if len(body) > index + 1 else "")
        first = (text or "").strip().split(maxsplit=1)
        if first and _UNKNOWN_COMMAND.match(first[0]):
            return "unknown", (first[1].strip() if len(first) > 1 else "")
        return None

    def _notify(self, chat_id: str, text: str) -> None:
        """Send a side-channel message. A failed notification never breaks a report."""
        if not chat_id or not text:
            return
        try:
            self.waha_client.send_text(chat_id, text)
        except Exception as exc:  # noqa: BLE001 — the report is already on disk
            print(f"⚠️  could not deliver notification to {chat_id}: {exc}")

    def _reporter_dm(self, msg: InboundMessage) -> str:
        """The reporter's own chat, so a group report can be acknowledged privately."""
        phone = _phone_from_alt(msg.sender_phone) or _phone_from_alt(msg.sender_id)
        if phone:
            return f"{phone}@c.us"
        return msg.sender_id or ""

    def _handle_report(self, msg: InboundMessage, body: str, speaker: str,
                       command: str) -> Dict[str, Any]:
        """Record a ``/bug`` or ``/feedback`` and confirm it, without generating.

        ``body`` is everything after the command word, already split off by
        ``_parse_command``. A bare command explains itself and stores nothing — no
        pending-capture state, so an unrelated next message can never be swallowed
        into somebody's bug report.
        """
        is_bug = command == "bug"
        body = (body or "").strip()

        if not body:
            reply = self.command_replies["bug_usage" if is_bug else "feedback_usage"]
            self.waha_client.send_text(msg.chat_id, reply)
            return {"chat_id": msg.chat_id, "speaker": speaker, "reply": reply,
                    "command": command, "logged": False}

        recent = self.session_store.recent(msg.chat_id, 6) if is_bug else []
        if is_bug:
            feedback.log_bug_report(
                source="whatsapp", description=body, contact=speaker,
                env=os.environ.get("KAYA_ENV"), version=os.environ.get("KAYA_VERSION"),
                recent_turns=list(recent),
                path=feedback.bug_log_path(self.config),
            )
            # A bug report is the plainest verdict there is on what the bot just
            # said: none of those replies should reach the summary or memory.
            if self.reply_ledger is not None:
                self.reply_ledger.mark_bug_report(msg.chat_id, list(recent))
        else:
            feedback.log_note(
                source="whatsapp", text=body, contact=speaker,
                env=os.environ.get("KAYA_ENV"), version=os.environ.get("KAYA_VERSION"),
                path=feedback.feedback_log_path(self.config),
            )

        reply = self.command_replies["bug_logged" if is_bug else "feedback_logged"]
        self.waha_client.send_text(msg.chat_id, reply)

        label = "Bug" if is_bug else "Feedback"
        where = "no grupo" if msg.is_group else "por DM"
        self._notify(self.report_jid, f"{label} de {speaker} ({where}):\n{body}")
        # Reported from the group, the confirmation above is public and scrolls
        # away; a DM is the copy the reporter keeps. From a DM it would be the
        # same message twice, so it is not sent.
        if msg.is_group:
            self._notify(self._reporter_dm(msg), f"{label} registado: {body}")

        return {"chat_id": msg.chat_id, "speaker": speaker, "reply": reply,
                "command": command, "logged": True}

    def _register_community_group(self, chat_id: str) -> bool:
        """Make a group linked to a shared community shared memory. Returns whether it did.

        Asked of WAHA once per group, not per message. A failed lookup, or a
        group linked to some other community, keeps the private scope: the safe
        default is the one that stays private. Failures are retried after
        ``community_recheck_minutes``, so a WAHA blip does not decide it forever.
        The result is written back to the shared-chats file, so a restart, the
        ingester and the unregistered-groups warning at startup all agree.
        """
        if not self.shared_communities or not chat_id.endswith("@g.us") \
                or chat_id in self.shared_chats:
            return False
        checked_at = self._community_checked.get(chat_id)
        if checked_at is not None and time.time() - checked_at < self.community_recheck_seconds:
            return False
        self._community_checked[chat_id] = time.time()
        group_info = getattr(self.waha_client, "group_info", None)
        if group_info is None:
            return False
        try:
            info = group_info(chat_id) or {}
        except Exception as exc:  # noqa: BLE001 — unknown stays private
            logger.warning("could not look up group %s: %s", chat_id, exc)
            return False
        self._remember_channel(chat_id, info)
        if chat_id not in self.shared_communities \
                and info.get("linkedParent") not in self.shared_communities:
            return False
        self.shared_chats.add(chat_id)
        print(f"✓ community group {chat_id} ({info.get('subject', '')}) is now shared memory")
        self._persist_shared_chats()
        return True

    def _learn_channel(self, chat_id: str) -> None:
        """Look up a shared group's name once a day, so a rename is picked up.

        Only shared groups: a private group's name is nobody else's business,
        and the name is shown to the model as the room it is answering in.
        """
        if not chat_id.endswith("@g.us") or chat_id not in self.shared_chats \
                or self.channels is None:
            return
        if not self.channels.stale(chat_id, CHANNEL_NAME_MAX_AGE_SECONDS):
            return
        group_info = getattr(self.waha_client, "group_info", None)
        if group_info is None:
            return
        try:
            self._remember_channel(chat_id, group_info(chat_id) or {})
        except Exception as exc:  # noqa: BLE001 — a missing name is not a lost message
            logger.warning("could not look up the name of group %s: %s", chat_id, exc)

    def _remember_channel(self, chat_id: str, info: Dict[str, Any]) -> None:
        if self.channels is None:
            return
        try:
            self.channels.remember(chat_id, str(info.get("subject") or ""))
        except OSError as exc:
            logger.warning("could not store the name of group %s: %s", chat_id, exc)

    def _persist_shared_chats(self) -> None:
        """Rewrite the gitignored shared-chats file with the current set, keeping its other keys."""
        if not self._shared_chats_path:
            return
        path = Path(self._shared_chats_path)
        try:
            existing = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
            existing["shared_chats"] = sorted(
                {*(existing.get("shared_chats") or []), *self.shared_chats})
            tmp = path.with_suffix(path.suffix + ".tmp")
            tmp.write_text(json.dumps(existing, ensure_ascii=False, indent=2) + "\n",
                           encoding="utf-8")
            os.replace(tmp, path)
        except Exception as exc:  # noqa: BLE001 — in memory it is already shared
            logger.warning("could not save %s: %s", path, exc)

    # ── main entry ─────────────────────────────────────────────────────────────
    def handle_event(self, event: Dict[str, Any], system_prompt: str = "") -> Optional[Dict[str, Any]]:
        """Process one webhook event end-to-end. Returns a result dict or ``None``.

        ``None`` means "ignored" (not a message, from self, empty, or a group
        message that didn't address the bot). The caller (server/simulator)
        supplies the ``system_prompt`` to use.
        """
        pending = self.ingest_event(event)
        if isinstance(pending, PendingReply):
            return self.complete(pending)
        return pending

    def ingest_event(self, event: Dict[str, Any], deferred: bool = False
                     ) -> Union[PendingReply, Dict[str, Any], None]:
        """Everything a message costs before its answer: parse, media, logging, the gate.

        Returns ``None`` when there is nothing to answer, a result dict when a
        command was answered by code, or a ``PendingReply`` for ``complete``. The
        relay endpoint acks the gateway once this returns, so everything here
        must be durable by then. ``deferred`` is the gateway's flag for a message
        addressed to the bot while this PC was off; it is honoured only while the
        message is younger than ``whatsapp.deferred_reply.max_age_hours``.
        """
        # Learn the bot's own identities from the webhook envelope so group
        # @-mention/reply detection works. NOWEB mentions the bot by its @lid, so
        # we must track both ``me.id`` (its @c.us number) and ``me.lid``.
        me = event.get("me") or {}
        for ident in (me.get("id"), me.get("lid")):
            normalized = _normalize_jid(ident)
            if normalized:
                self.bot_jids.add(normalized)
                if not self.bot_jid:
                    self.bot_jid = normalized

        msg = parse_waha_message(event)
        if msg is None:
            return None
        if deferred and msg.timestamp is not None \
                and time.time() - msg.timestamp < self.deferred_max_age_hours * 3600:
            msg.deferred = True

        # The same message, delivered twice, must not be processed twice.
        #
        # WAHA sends every event to this URL TWICE — confirmed in its own logs,
        # the same `event.id` dispatched by two WebhookPlugin instances, because
        # the hook is registered both globally (WHATSAPP_HOOK_URL) and in the
        # session config. It also replays its backlog after a reconnect.
        #
        # `should_respond` already guards the REPLY (`_answered_ids`), which is
        # why this was invisible: nobody ever got two answers. But it is checked
        # further down, after the media branches have run, so every photo was
        # described twice, every voice note transcribed twice, and every PDF
        # downloaded, extracted, summarised by the model and embedded twice. Two
        # synopses of the same paper came back at 488 and 465 chars, which is what
        # a wasted second generation looks like.
        #
        # Dropping the duplicate outright is safe: `message_log.append` upserts by
        # a content hash, so nothing is lost by not repeating it.
        if msg.message_id:
            if msg.message_id in self._processed_ids:
                logger.info("ignoring duplicate delivery of %s", msg.message_id)
                return None
            self._processed_ids[msg.message_id] = True
            while len(self._processed_ids) > self._answered_max:
                self._processed_ids.popitem(last=False)

        answered = self._owner_list_reply(msg)
        if answered is not None:
            return answered
        self._log_called_wrong(msg)

        # Before anything is written under a scope: the log line and a shared
        # document both take theirs from shared_chats.
        self._register_community_group(msg.chat_id)
        self._learn_channel(msg.chat_id)

        # A shared document is read BEFORE the audio branch, because the two used
        # to be the same branch: transcription was gated on "not an image", so a
        # PDF went to Whisper and was lost. Reading documents first also means
        # that if this step is disabled or fails, the strict `audio/` gate below
        # still refuses the file rather than transcribing it.
        #
        # The result is written into the message text the same way a photo's
        # description is. Once it is "[Documento: nome — sinopse]" the message
        # log, the ingester, the router and retrieval need no changes, and the
        # group can ask about it a month later. Nothing is announced in the chat.
        # While GPU1 is lent, media in a message nobody will answer (or in the
        # owner's own DM, which waits for GPU1 instead of interrupting idea builds)
        # is not read now: it gets a placeholder and waits for the card.
        # Only a group chat or another person's DM takes the card back.
        owner_dm = self.is_owner_dm(msg)
        urgent = self._answer_expected(msg) and not owner_dm
        defer = (not urgent and not msg.from_me and bool(msg.media_url)
                 and self.enricher is not None and self.enricher.should_defer())
        parts: List[Dict[str, Any]] = []
        payloads: Dict[int, bytes] = {}

        if msg.media_url and self.ingest_document is not None \
                and documents.is_document(msg.media_mimetype, msg.media_filename,
                                          self.config):
            if defer:
                block = enrichment.document_placeholder(msg.media_filename)
                self._defer_part(msg, "document", block, parts, payloads)
                described = block[len("[Documento: "):-1]
            else:
                try:
                    described = self._media("ingest_document", msg, urgent=urgent)
                except Exception as exc:  # noqa: BLE001 — a failed read is not a lost message
                    logger.warning("document ingestion failed: %s", exc)
                    described = ""
            if described:
                caption = msg.text.strip()
                msg.text = (f"{caption}\n[Documento: {described}]" if caption
                            else f"[Documento: {described}]")
                print(f"📄 read document ({len(described)} chars)")

        # A voice note arrives with empty text. Transcribe it first so it becomes
        # an ordinary message — logged as memory, routed, and answered like any
        # other. Without this it is silently dropped by the empty-text gate.
        #
        # The gate is on `audio/`, not on "anything that is not an image". It used
        # to be the latter, which meant a PDF was handed to Whisper: the download
        # succeeded, `_EXT` defaulted the suffix to `.ogg`, faster-whisper raised,
        # and the caught failure left `msg.text` empty — so the message was never
        # logged and never answered. Four papers shared in the group on
        # 2026-09-05 left no trace on disk at all because of this line.
        if not msg.text.strip() and msg.media_url and self.transcribe is not None \
                and (msg.media_mimetype or "").startswith("audio/"):
            if defer:
                transcript = enrichment.PLACEHOLDERS["audio"]
                self._defer_part(msg, "audio", transcript, parts, payloads)
            else:
                transcript = self._media("transcribe", msg.media_url, msg.media_mimetype,
                                         urgent=urgent)
            if transcript:
                msg.text = transcript
                if not defer:
                    print(f"🎤 transcribed voice note ({len(transcript)} chars)")

        # A photo is the same problem as a voice note: the message means nothing
        # until its content is turned into text. Described here, it becomes
        # memory, is ingested, and is answerable a week later — and a caption is
        # kept, since "quem é este?" is the question and the description is the
        # evidence.
        if msg.media_url and (msg.media_mimetype or "").startswith("image/") \
                and self.describe_image is not None:
            # A sticker is a reaction, not a photo, and the payload says which
            # it is whether or not understanding is on. Labelled "[Imagem: …]",
            # a meme of a man with his hands on his head came back as "Essa
            # cara de desespero diz tudo sobre ti, Gil" (2026-09-28).
            label = "Sticker" if msg.is_sticker else "Imagem"
            caption = msg.text.strip()
            if defer:
                kind = "sticker" if msg.is_sticker else "image"
                block = enrichment.PLACEHOLDERS[kind]
                self._defer_part(msg, kind, block, parts, payloads)
                msg.text = f"{caption}\n{block}" if caption else block
            else:
                description = self._media("describe_image", msg.media_url, msg.media_mimetype,
                                          urgent=urgent)
                if description:
                    msg.image_description = description
                    msg.text = (f"{caption}\n[{label}: {description}]" if caption
                                else f"[{label}: {description}]")
                    print(f"🖼️  described {label.lower()} ({len(description)} chars)")

        if msg.is_sticker and msg.media_url and self.archive_sticker is not None:
            try:
                self.archive_sticker(msg)
            except Exception as exc:  # noqa: BLE001 — an archive miss is not a lost message
                logger.warning("could not archive a sticker: %s", exc)

        # A shared link is the same problem once more: the message is a URL, and
        # what it says lives somewhere else. Read here, it becomes
        # "[Link: título (site) — sinopse]" in the text, so the log, the ingester,
        # the router and retrieval see what was shared rather than an address.
        if self.read_links is not None and msg.text.strip():
            links = self._read_links(msg.text, msg.link_preview)
            if links:
                msg.text += "".join(f"\n{line}" for line, _ in links)
                msg.link_context = "\n\n".join(excerpt for _, excerpt in links if excerpt)
                print(f"🔗 read {len(links)} link(s)")

        # A slash command is an instruction to the bot, not something the group
        # said, and this log is what gets embedded into long-term memory. It is
        # written BEFORE the reply gate below, so commands have to be excluded
        # here or they come back out of retrieval later as things people "said" —
        # which is exactly what a week of collected bug reports must not become.
        # Mention-stripped first: in a group the text arrives as "@Kaya /bug ...".
        _command = self._parse_command(self._strip_bot_mention(msg.text))

        # Who wrote this, resolved once: the durable log, the verbatim window and
        # the reply itself must all agree on the name, and resolve_speaker learns
        # contacts as a side effect.
        speaker = self.resolve_speaker(msg)
        seen = (not msg.from_me and msg.text.strip() and not _command)

        # Log every message the bot SEES, before deciding whether to reply. Group
        # conversation the bot was not addressed in is exactly the memory worth
        # keeping, and it would otherwise be dropped by the gate below.
        log_kwargs = dict(
            sender=speaker,
            reply_to_id=msg.reply_to_id,
            reply_to_text=truncate_history_line(
                msg.quoted_text.strip(), self.quoted_max_words),
            # The bot's own words are not the group's. The ingester keeps a
            # quoted reply of the bot's only when the ledger says it was
            # neither a joke nor judged bad.
            reply_to_bot=bool(msg.quoted_text.strip())
            and self._name_for_jid(msg.quoted_sender) == "Kaya Bot",
            # Who actually sent it, not just what they are currently called.
            sender_id=msg.sender_id,
            sender_phone=msg.sender_phone,
            # Its text is the transcript: without this, nothing says it was spoken.
            media="audio" if (msg.media_mimetype or "").startswith("audio/") else "",
        )
        # Named, not numbered. This log is embedded into ChromaDB, and a
        # message stored as "@257487651496102 tas fraquinho" can never be
        # retrieved by a question about Rafa.
        logged_text = self._resolve_mentions(msg.text)
        if self.log_messages and seen:
            self.message_log.append(
                chat_id=msg.chat_id,
                message_id=msg.message_id,
                text=logged_text,
                timestamp=msg.timestamp,
                scope=scope_for_chat(msg.chat_id, self.shared_chats),
                **log_kwargs,
            )

        # Strip the bot's own mention, then name everybody else's: the resolved
        # text is what reaches the model, the retriever's person filter and the
        # session store, and a bare @lid is invisible to all three.
        text = self._resolve_mentions(self._strip_bot_mention(msg.text))
        # A reply carries the message it answers, or it is a fragment.
        quoted = self.quoted_context(msg)

        # The verbatim window gets every message the bot SEES, not only the ones
        # it answers. In a group it replies on a mention or a reply, so its own
        # history was a thread of its own mentions stitched to its own answers:
        # one live morning, 46 messages in the room and 29 in the prompt. It never
        # saw "Bruh nunca vi programador tão fraco" or "Bruv is hallucinating
        # hard", which is why a "toma aí" between them came back as an unrelated
        # stock insult. The durable log already had all of it; it just never
        # reached the model.
        #
        # Written BEFORE the reply gate, and skipped for a slash command for the
        # same reason the log skips one: this window is also what the rolling
        # summary is built from, and a week of bug reports must not become things
        # "the group said".
        own_line = ""
        if seen and text:
            own_line = (f"{speaker}: {quoted} {text}" if quoted
                        else f"{speaker}: {text}")
            self._note_message_time(msg.chat_id, msg.timestamp)
            self.session_store.append(msg.chat_id, own_line)

        # On disk before the relay acks, like the log line it will amend.
        if parts and seen and self.log_messages:
            try:
                self.enricher.defer(
                    uid=message_uid(msg.chat_id, msg.message_id or msg.text[:64]),
                    message_id=msg.message_id, chat_id=msg.chat_id,
                    scope=scope_for_chat(msg.chat_id, self.shared_chats),
                    timestamp=msg.timestamp, log=log_kwargs, text=logged_text,
                    session_line=own_line, parts=parts, payloads=payloads)
            except Exception as exc:  # noqa: BLE001 — the placeholder stays; never lose the message
                logger.warning("could not queue deferred media: %s", exc)

        if not self.should_respond(msg):
            return None

        # "@Kaya" and nothing else is a summons, not an empty message. Dropping
        # it is how the bot looked asleep the day the group became a Community.
        # The stand-in is never logged: the log already has the mention itself.
        if not text and msg.is_group and not msg.media_url:
            text = self.bare_mention_text
        if not text:
            return None

        # ``/clear`` (or ``/limpar``): wipe this chat's recent context so the bot
        # stops fixating on prior turns. Handled before generation; not stored.
        # ``/bug`` and ``/feedback``: recorded, confirmed, never generated on. The
        # collection channel for the listening week — see src/chat/feedback.py.
        parsed = self._parse_command(text)
        if parsed and parsed[0] in ("bug", "feedback"):
            return self._handle_report(msg, parsed[1], speaker, parsed[0])
        if parsed and parsed[0] == "birthday":
            return self._handle_birthday(msg, parsed[1], speaker)

        # An unrecognised command is answered by code, never by the model. The
        # model treats it as an ordinary message and agrees to whatever it asks:
        # "/feature have better update of facts" came back as "Understood. I will
        # prioritize and integrate new information more aggressively", which the
        # bot has no state to keep. Nothing is stored — the memory-log guard above
        # already skipped it, and there is deliberately no pending-capture state
        # that a later message could fall into.
        if parsed and parsed[0] in ("unknown", "help"):
            from src.chat import commands as registry

            where = "group" if msg.is_group else "dm"
            listed = registry.load_lab_yaml(_LAB_YAML)
            if parsed[0] == "help":
                reply = registry.help_text(listed, where, is_owner=False)
            else:
                reply = registry.unknown_reply(text.strip().split()[0], listed, where, is_owner=False)
            self.waha_client.send_text(msg.chat_id, reply)
            return {"chat_id": msg.chat_id, "speaker": speaker, "reply": reply,
                    "user_text": text, "command": parsed[0]}

        # ``/clear`` stays strict — it must be the whole message. The two mistakes
        # are not symmetric: a missed report can be retyped, while a wrongly
        # triggered wipe silently destroys the context of a live conversation.
        if text.strip().lower() in self.clear_commands:
            self.session_store._store(msg.chat_id).clear()
            reply = "Contexto limpo — esqueci as mensagens recentes desta conversa."
            self.waha_client.send_text(msg.chat_id, reply)
            return {"chat_id": msg.chat_id, "speaker": speaker, "reply": reply, "command": "clear"}

        # One line further back, then drop the message being answered: it was
        # appended above, and handing it to the model both as history and as the
        # question is how a turn reads its own message as something already said.
        recent = self.session_store.recent(msg.chat_id, self.history_turns + 1)
        if own_line and recent and recent[-1] == own_line:
            recent = recent[:-1]
        else:
            recent = recent[-self.history_turns:]
        # What long-term memory may this chat see, and from when. `recent` already
        # holds the last turns verbatim, so retrieval is told to skip anything
        # covering the same window rather than inject it twice.
        scope = scope_for_chat(msg.chat_id, self.shared_chats)
        exclude_from = self._session_window_start(msg.chat_id, self._inbound_lines(recent) + 1)
        kwargs = {"scope": scope, "exclude_from": exclude_from}
        if self._responder_takes_chat_id:
            kwargs["chat_id"] = msg.chat_id
        # Older responders (test stubs, the simulators) take no `summary`. Ask the
        # signature rather than catching TypeError, which would swallow a real one
        # raised inside the responder itself.
        if self.summary_writer is not None and self._responder_takes_summary:
            try:
                kwargs["summary"] = self.summary_writer.store.summary_for(msg.chat_id)
            except Exception as exc:  # noqa: BLE001 — a missing summary is not fatal
                logger.warning("could not read the summary for this chat: %s", exc)
        # The article behind a link, for a reply that asks about it. A reply to
        # the message that shared it counts: "@Kaya o que achas disto?" quoting a
        # link is the usual way the question is put. The quoted one is a cache hit.
        link_context = msg.link_context
        if not link_context and msg.quoted_text and self.read_links is not None:
            link_context = "\n\n".join(
                excerpt for _, excerpt in self._read_links(msg.quoted_text, {}) if excerpt)
        if link_context and self._responder_takes_links:
            kwargs["link_context"] = link_context
        late = self.late_note(msg)
        if late and self._responder_takes_late_note:
            kwargs["late_note"] = late
        preempt = not owner_dm
        if self._responder_takes_preempt:
            kwargs["preempt"] = preempt
        asked = f"{quoted}\n{text}" if quoted else text
        return PendingReply(msg=msg, speaker=speaker, text=text, asked=asked,
                            recent=recent, kwargs=kwargs, preempt=preempt)

    def complete(self, pending: PendingReply) -> Optional[Dict[str, Any]]:
        """Generate and deliver the answer to a message ``ingest_event`` accepted."""
        msg, speaker, text = pending.msg, pending.speaker, pending.text
        mode_key = self._mode_key(msg)

        # "…, answer in audio" / "responde em texto" at the END of a message, typed or spoken
        # (2026-11-18). Found in code before the router, which gives one label per message and
        # so either dropped the question or ignored the switch. The instruction alone gets a
        # fixed confirmation and nothing else: it must not re-answer the conversation. With a
        # question in front, the mode switches first and only the question is answered, in
        # the new mode.
        directive = mode_directive.find(text)
        voice_once = False
        if directive is not None:
            if directive.mode == mode_directive.AUDIO_ONCE:
                voice_once = True
            else:
                confirm = self._apply_command(msg.chat_id, directive.mode, mode_key=mode_key, said=text)
                unavailable = confirm == self.command_replies.get("audio_unavailable")
                if not directive.rest or unavailable:
                    if confirm:
                        self._deliver(msg.chat_id, confirm, mode_key=mode_key)
                    if not directive.rest:
                        return {"chat_id": msg.chat_id, "speaker": speaker,
                                "reply": confirm, "command": directive.mode}
            if directive.rest:
                pending.asked = pending.asked[:len(pending.asked) - len(text)] + directive.rest
                text = directive.rest
        if self.send_seen:
            self.waha_client.send_seen(msg.chat_id)
            self.waha_client.start_typing(msg.chat_id)
        if self.enricher is not None:
            # A voice note sent while GPU1 was lent, or the photo being quoted,
            # is heard before the answer; the snapshot is brought up to date.
            # Non-preempting owner DMs never trigger prepare_urgent (which writes
            # kaya_last_active), only resolving lines already filled.
            try:
                if pending.preempt:
                    self.enricher.before_reply(msg.chat_id, msg.reply_to_id or "")
                pending.recent = [line for line in (self.enricher.resolve_line(line)
                                                    for line in pending.recent) if line]
            except Exception as exc:  # noqa: BLE001 — answer with what there is
                logger.warning("could not fill in deferred media before the reply: %s", exc)
        try:
            result = self.responder(pending.asked, speaker, pending.recent, **pending.kwargs)
        finally:
            if self.send_seen:
                self.waha_client.stop_typing(msg.chat_id)

        # The responder returns either a plain string (tests, simulators) or a
        # Reply carrying the routing decision (production). A routed *command* —
        # "responde só em áudio", "esquece o que falámos" — is executed here rather
        # than generated, so the confirmation cannot drift or be refused.
        reply = result if isinstance(result, str) else getattr(result, "text", "")
        route = None if isinstance(result, str) else getattr(result, "route", None)
        citation = "" if isinstance(result, str) else getattr(result, "citation", "")
        telemetry = {} if isinstance(result, str) else getattr(result, "telemetry", {})
        command = getattr(route, "command", None) if route else None

        # A one-off voice request changes only how THIS reply is delivered, so it
        # falls through to normal generation rather than being executed as a
        # state change.
        deliver_as_voice_once = command == "audio_once" or voice_once
        if command == "audio_once":
            command = None
        # A count was answered by generating, not by changing any state — the
        # engine counted the log and the model phrased it. It reaches here as a
        # command only so the routing decision stays visible in the telemetry.
        # A recap and member stats are also answers, generated from the log.
        # Anything else is executed as a state change, and a command with no
        # confirmation line sends nothing: member stats were dropped that way
        # for a day (2026-12-15/16).
        if command in ANSWERED_COMMANDS:
            command = None

        if command == "poll":
            return self._handle_poll(msg, speaker, text,
                                     getattr(result, "poll", None), telemetry)

        if command == "image":
            return self._handle_image_request(msg, speaker, text)
        if command == "poll_status":
            return self._handle_poll_status(msg, speaker, text, telemetry)

        if command:
            reply = self._apply_command(msg.chat_id, command, mode_key=mode_key, said=text)
            if reply:
                # Deliver via the (possibly just-changed) preference, so "passo a
                # responder-te por áudio" arrives as the first voice note.
                self._deliver(msg.chat_id, reply, mode_key=mode_key)
            return {
                "chat_id": msg.chat_id, "speaker": speaker,
                "reply": reply, "command": command,
            }

        if not reply or not reply.strip():
            return None

        # Only the bot's side is persisted here — the asker's line went in above,
        # with every other message the bot saw, before the reply gate.
        self.session_store.append(msg.chat_id, f"Kaya Bot: {reply}")
        if self.reply_ledger is not None:
            self.reply_ledger.record(msg.chat_id, reply, getattr(route, "mode", "") or "")

        # Quote the asker's message in groups so it's clear who the bot answers,
        # and always for a late answer, which would otherwise arrive hours after
        # the question with nothing to say what it is answering.
        reply_to = msg.message_id if (msg.is_group or msg.deferred) else None
        sent, delivered_as, spoken = self._deliver(
            msg.chat_id, reply, reply_to=reply_to,
            force_voice=deliver_as_voice_once, citation=citation, mode_key=mode_key,
        )

        # The model is warm now: whatever media waited for the card goes next.
        if self.enricher is not None:
            self.enricher.kick()

        # Keep this chat's rolling summary current. Queued AFTER delivery and run
        # on a worker that skips when the GPU is busy, because a summary must
        # never cost somebody their next message.
        if self.summary_writer is not None:
            try:
                self.summary_writer.maybe_update(
                    msg.chat_id, self.session_store.recent(msg.chat_id, None))
            except Exception as exc:  # noqa: BLE001 — never break a delivered reply
                logger.warning("summary trigger failed: %s", exc)

        # Remember this sent message so a later 👍/👎 reaction on it can be attributed.
        if self.feedback_enabled:
            self._remember_sent(
                extract_sent_id(sent),
                {
                    "chat_id": msg.chat_id,
                    "user_text": text,
                    "reply": reply,
                    "is_group": msg.is_group,
                    "speaker": speaker,
                    "sent_at": time.time(),
                },
            )

        return {
            "chat_id": msg.chat_id,
            "speaker": speaker,
            "reply": reply,
            "citation": citation,
            "user_text": text,
            "is_group": msg.is_group,
            "deferred": msg.deferred,
            # What medium it actually went out on, and — for a voice note — the
            # exact string Piper was given. Without these the interaction log
            # cannot tell a spoken reply from a written one, let alone show that
            # the sources line was being read aloud.
            "delivered_as": delivered_as,
            "spoken_text": spoken,
            # How the turn was classified and what it retrieved. Merged verbatim
            # into the interaction log so a bad answer can be attributed to the
            # route rather than guessed at from the reply.
            "telemetry": telemetry,
        }

    def _remember_sent(self, message_id: str, info: Dict[str, Any]) -> None:
        """Track a bot-sent message id (bounded LRU) for reaction attribution."""
        if not message_id:
            return
        self.sent_messages[message_id] = info
        self.sent_messages.move_to_end(message_id)
        while len(self.sent_messages) > self.sent_messages_max:
            self.sent_messages.popitem(last=False)

    def owner_jid(self) -> str:
        """Where messages for the maintainer go: KAYA_REPORT_JID, else his own contact.

        Prod had no KAYA_REPORT_JID on 2026-11-19, so the weekly 👤 list would never
        have been sent; his number is already in the contacts, learned from his DMs."""
        if self.report_jid:
            return self.report_jid
        for key, name in self.contacts.items():
            local = str(key).split("@", 1)[0]
            if name == self.maintainer and local.isdigit() and not str(key).endswith("@lid"):
                return _normalize_jid(f"{local}@c.us")
        return ""

    def is_owner_dm(self, msg: "InboundMessage") -> bool:
        """True only for a direct DM from the maintainer (never a group, never another user's DM).

        Owner DMs wait behind any active GPU1 borrower (idea-pipeline's 2-card builder)
        and never touch ``kaya_last_active`` so they cannot interrupt or downgrade builds.
        """
        if msg.is_group or msg.from_me:
            return False
        if self.maintainer and self.resolve_speaker(msg) == self.maintainer:
            return True
        owner = self.owner_jid()
        if not owner:
            return False
        owner_digits = owner.split("@", 1)[0]
        for cand in (msg.chat_id, msg.sender_id):
            norm = _normalize_jid(cand)
            if not norm:
                continue
            if norm == owner:
                return True
            if owner_digits.isdigit() and norm.split("@", 1)[0] == owner_digits:
                return True
        return False

    def called_wrong(self, msg: "InboundMessage") -> Optional[Dict[str, Any]]:
        """A group message calling one of the bot's answers wrong, as a 👎 record.

        Never raises; None for everything else. The answer is the one it replies to,
        or else the bot's last one in that chat within ``CALLED_WRONG_WINDOW``."""
        try:
            if not self.feedback_enabled or not msg.is_group or msg.from_me or not msg.text:
                return None
            if _normalize_jid(msg.sender_id) in self.bot_jids:
                return None
            strong = bool(_CALLED_WRONG_STRONG.search(msg.text))
            weak = bool(_CALLED_WRONG_WEAK.search(msg.text))
            if not (strong or weak):
                return None
            info = self.sent_messages.get(msg.reply_to_id) if msg.reply_to_id else None
            if info is None:
                names_bot = ("kaya" in msg.text.lower()
                             or any(_normalize_jid(m) in self.bot_jids for m in msg.mentioned_ids))
                if not (strong or names_bot):
                    return None
                info = next((i for i in reversed(self.sent_messages.values())
                             if i.get("chat_id") == msg.chat_id), None)
                if info is None or time.time() - float(info.get("sent_at") or 0) > CALLED_WRONG_WINDOW:
                    return None
            return {"chat_id": msg.chat_id, "user_text": info.get("user_text", ""),
                    "reply": info.get("reply", ""), "comment": msg.text[:300],
                    "speaker": self.resolve_speaker(msg)}
        except Exception as exc:  # noqa: BLE001 - a signal, never worth a lost message
            logger.warning("called-wrong check failed: %s", exc)
            return None

    def _log_called_wrong(self, msg: "InboundMessage") -> None:
        found = self.called_wrong(msg)
        if not found:
            return
        try:
            feedback.log_rating(
                source="whatsapp", rating="down", user_message=found["user_text"],
                assistant_response=found["reply"], comment=found["comment"],
                path=feedback.feedback_log_path(self.config), is_group=True,
                kind="called_wrong", speaker=found["speaker"])
        except Exception as exc:  # noqa: BLE001
            logger.warning("called-wrong not logged: %s", exc)

    def _owner_list_reply(self, msg: "InboundMessage") -> Optional[Dict[str, Any]]:
        """The owner's answer to the weekly 👤 list, applied in code; None otherwise."""
        from src.chat.gpu_lock import GpuBusyError
        from src.data.bio_gate import BIO_TAG

        if self.owner_reply_hook is None or msg.is_group or msg.from_me:
            return None
        if not (msg.quoted_text or "").lstrip().startswith(BIO_TAG):
            return None
        if not self.maintainer or self.resolve_speaker(msg) != self.maintainer:
            return None
        text = msg.text
        is_audio = (not text.strip() and bool(msg.media_url)
                    and (msg.media_mimetype or "").startswith("audio/")
                    and self.transcribe is not None)
        if is_audio:
            # While GPU1 is lent, defer voice transcription + apply into the owner DM
            # queue so neither Whisper nor generation drops with GpuBusyError.
            if (self.owner_reply_queue_hook is not None and self.enricher is not None
                    and self.enricher.should_defer()):
                payload = None
                if self.fetch_media is not None:
                    try:
                        payload = self.fetch_media(msg, 16 * 1024 * 1024)
                    except Exception as exc:  # noqa: BLE001
                        logger.warning("weekly list audio download failed: %s", exc)
                audio_info = {"payload": payload, "url": msg.media_url,
                              "mimetype": msg.media_mimetype}
                reply = self.owner_reply_queue_hook(
                    msg.chat_id, msg.message_id or "", "", audio_info)
                try:
                    self.waha_client.send_text(msg.chat_id, reply, reply_to=msg.message_id or None)
                except Exception as exc:  # noqa: BLE001
                    logger.warning("weekly list queue ack not sent: %s", exc)
                return {"chat_id": msg.chat_id, "reply": reply,
                        "command": "bios_queued", "is_group": False}
            # He answers by voice as readily as by text (2026-11-19); never preempt GPU1.
            text = self._media("transcribe", msg.media_url, msg.media_mimetype, urgent=False) or ""
        if not text.strip():
            return None
        command = "bios"
        try:
            reply = self.owner_reply_hook(text)
        except GpuBusyError:
            if self.owner_reply_queue_hook is not None:
                reply = self.owner_reply_queue_hook(
                    msg.chat_id, msg.message_id or "", text, None)
                command = "bios_queued"
            else:
                logger.warning("weekly list answer failed: GpuBusyError (no queue hook)")
                reply = f"{BIO_TAG} That didn't work (GpuBusyError); nothing was changed."
        except Exception as exc:  # noqa: BLE001
            logger.warning("weekly list answer failed: %s", exc)
            reply = f"{BIO_TAG} That didn't work ({type(exc).__name__}); nothing was changed."
        try:
            self.waha_client.send_text(msg.chat_id, reply, reply_to=msg.message_id or None)
        except Exception as exc:  # noqa: BLE001
            logger.warning("weekly list reply not sent: %s", exc)
        return {"chat_id": msg.chat_id, "reply": reply, "command": command, "is_group": False}

    def handle_reaction(self, event: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Resolve a 👍/👎 reaction on one of the bot's replies into a feedback dict.

        Returns ``None`` when feedback is disabled, the event isn't a thumbs reaction,
        the reaction was removed, the reactor is the bot itself, or the target isn't a
        tracked bot message. The caller (server) does the actual feedback logging.
        """
        if not self.feedback_enabled:
            return None
        parsed = parse_waha_reaction(event)
        if parsed is None:
            return None
        rating = reaction_rating(parsed["emoji"])
        if rating is None:
            return None
        if parsed["from_me"] or (parsed["reactor"] and parsed["reactor"] in self.bot_jids):
            return None
        info = self.sent_messages.get(parsed["target_msg_id"])
        if not info:
            return None
        return {
            "chat_id": info.get("chat_id") or parsed["chat_id"],
            "rating": rating,
            "user_text": info.get("user_text", ""),
            "reply": info.get("reply", ""),
            "is_group": bool(info.get("is_group")),
            "reactor": parsed["reactor"],
        }
