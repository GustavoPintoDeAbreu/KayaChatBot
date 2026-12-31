"""The Raspberry Pi gateway: Kaya's always-on front door.

WAHA posts every WhatsApp event here. The gateway journals it, downloads its
media at once (WAHA deletes media 180 s after receipt), sends the offline reply
when the PC is really off, and wakes the forwarder that delivers events to the
PC's ``/whatsapp/relay`` in order. It also serves the public showcase page, its
images (``/assets/<name>``), the "Get in touch" form (``POST /contact``) and ``/status``. See deploy/pi/README.md.

Two listeners, on purpose: the public one (showcase page, its images, the contact form and a reduced status) is
the only thing the Cloudflare tunnel reaches; the internal one (webhook, media,
going-down) is bound to the LAN and firewalled to the PC.

This module must never import torch or the model stack; the Pi cannot run it and
tests/gateway/test_torch_free.py fails if it tries.

    python -m src.gateway.app
"""
from __future__ import annotations

import asyncio
import datetime
import hashlib
import hmac
import json
import logging
import os
import time
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Awaitable, Callable, Dict, List, Mapping, Optional, Set, Tuple
from urllib.parse import parse_qs, urlsplit

import httpx
import yaml
from fastapi import FastAPI, Header, HTTPException, Request
from fastapi.responses import FileResponse, HTMLResponse, JSONResponse

from src.chat import static_assets
from src.chat import showcase_metrics
from src.chat.stt import rewrite_media_url
from src.chat.whatsapp_adapter import (
    InboundMessage,
    _normalize_jid,
    _phone_from_alt,
    is_addressed,
    parse_waha_message,
)
from src.gateway.autoreply import OfflineResponder
from src.gateway.early_wake import EarlyWake
from src.gateway.forwarder import Forwarder
from src.gateway.birthdays import BirthdayGreeter
from src.gateway.homelab import HomelabPower
from src.gateway.assistant_tap import ASLEEP_TEXT, AssistantTap, handback_event
from src.gateway.idea_tap import OFFLINE_TEXT as IDEA_OFFLINE_TEXT, IdeaTap
from src.gateway.help_tap import HELP_TAG, HelpTap
from src.gateway.contact import (ContactNotifier, ContactThrottle, check_proof, clean_contact_fields,
                                 is_honeypot, make_proof, proof_key, render_thanks)
from src.chat.poll_votes import (POLL_VOTE_EVENTS, POLL_VOTE_FAILED_EVENTS,
                                 parse_waha_poll_vote)
from src.gateway.journal import Journal
from src.gateway.monitor import PcMonitor, PcState
from src.gateway.schedule import PowerSchedule
from src.gateway.visits import VisitLog

logger = logging.getLogger(__name__)

# poll.vote and its failed twin are journaled (and forwarded to the PC, which
# records the vote) but never auto-replied: see src/chat/poll_votes.py.
_EVENT_TYPES = (("message", "message.reaction", "reaction")
                + POLL_VOTE_EVENTS + POLL_VOTE_FAILED_EVENTS)
_POLL_EVENTS = POLL_VOTE_EVENTS + POLL_VOTE_FAILED_EVENTS
# A message older than this on arrival is WAHA replaying its own backlog after a
# reconnect, not something somebody just sent: never auto-replied or deferred.
_BACKLOG_SECONDS = 300


def _same(given: str, expected: str) -> bool:
    """A token check that takes the same time however much of the token is right."""
    return hmac.compare_digest(given.encode(), expected.encode())

@dataclass
class GatewaySettings:
    """Everything the gateway reads from its environment."""

    data_dir: str
    config_path: str
    landing_html: str
    whitelist_path: str
    birthday_chat: str
    pc_url: str
    relay_token: str
    waha_url: str
    waha_api_key: str
    waha_session: str
    webhook_token: str
    media_base_url: str
    public_port: int
    internal_port: int
    max_media_bytes: int
    # The PC's power schedule: lab-infra's power.yaml, mounted read-only (since 2026-10-22).
    power_path: str = "/lab-infra/power.yaml"
    # The showcase page's images, served by the public app at /assets/<name>.
    assets_dir: str = "src/chat/static/showcase"
    # The page's other versions (/portrait, /metro, /house) and their files at /ui/<name>.
    ui_dir: str = "src/chat/static/ui"
    # The "Get in touch" form (POST /contact): WhatsApp is the zero-config channel — the DM is
    # derived from IDEA_OWNER_NUMBERS (GATEWAY_CONTACT_CHAT overrides it) — so nothing new has to
    # be filled. Email is the optional extra; the owner's own address (CONTACT_EMAIL_TO) stays a
    # server-side secret, never on the page. An empty host turns that channel off.
    contact_chat: str = ""
    contact_owner_numbers: Tuple[str, ...] = ()
    contact_smtp_host: str = ""
    contact_smtp_port: int = 587
    contact_smtp_user: str = ""
    contact_smtp_password: str = ""
    contact_email_to: str = ""
    contact_email_from: str = ""

    @classmethod
    def from_env(cls, environ: Optional[Mapping[str, str]] = None) -> "GatewaySettings":
        """Read the settings, with the defaults the Pi deployment uses."""
        env = os.environ if environ is None else environ
        return cls(
            data_dir=env.get("GATEWAY_DATA_DIR", "/data"),
            config_path=env.get("GATEWAY_CONFIG", "config.yaml"),
            landing_html=env.get("GATEWAY_LANDING_HTML", "src/chat/static/landing.html"),
            whitelist_path=env.get("GATEWAY_WHITELIST", "/config/whatsapp_whitelist.json"),
            birthday_chat=env.get("GATEWAY_BIRTHDAY_CHAT", "").strip(),
            pc_url=env.get("KAYA_PC_URL", "http://192.168.1.149:7860").rstrip("/"),
            relay_token=env.get("KAYA_RELAY_TOKEN", ""),
            waha_url=env.get("KAYA_WAHA_URL", "http://waha:3000").rstrip("/"),
            waha_api_key=env.get("KAYA_WAHA_API_KEY", ""),
            waha_session=env.get("KAYA_WAHA_SESSION", "default"),
            webhook_token=env.get("KAYA_WHATSAPP_WEBHOOK_TOKEN", ""),
            media_base_url=env.get("GATEWAY_MEDIA_BASE_URL", "http://192.168.1.238:8088").rstrip("/"),
            public_port=int(env.get("GATEWAY_PUBLIC_PORT", "8080")),
            internal_port=int(env.get("GATEWAY_INTERNAL_PORT", "8088")),
            max_media_bytes=int(float(env.get("GATEWAY_MAX_MEDIA_MB", "50")) * 1024 * 1024),
            power_path=env.get("GATEWAY_POWER_FILE", "/lab-infra/power.yaml"),
            assets_dir=env.get("GATEWAY_ASSETS_DIR", "src/chat/static/showcase"),
            ui_dir=env.get("GATEWAY_UI_DIR", "src/chat/static/ui"),
            contact_chat=env.get("GATEWAY_CONTACT_CHAT", "").strip(),
            contact_owner_numbers=tuple(
                n.strip() for n in (env.get("CONTACT_OWNER_NUMBERS")
                                    or env.get("IDEA_OWNER_NUMBERS", "")).split(",") if n.strip()),
            contact_smtp_host=env.get("CONTACT_SMTP_HOST", "").strip(),
            contact_smtp_port=int(env.get("CONTACT_SMTP_PORT", "587")),
            contact_smtp_user=env.get("CONTACT_SMTP_USER", ""),
            contact_smtp_password=env.get("CONTACT_SMTP_PASSWORD", ""),
            contact_email_to=env.get("CONTACT_EMAIL_TO", "").strip(),
            contact_email_from=env.get("CONTACT_EMAIL_FROM", "").strip(),
        )


def power_config(path: str, config: Mapping[str, Any]) -> Dict[str, Any]:
    """The PC's power schedule from lab-infra's power.yaml (the lab owns it since 2026-10-22);
    config.yaml's ``power:`` block (Kaya's timezone only now) when the file is not mounted."""
    try:
        with open(path, encoding="utf-8") as handle:
            data = yaml.safe_load(handle) or {}
    except OSError:
        data = {}
    # The key being present is what counts: `wake_time:` empty is the manual-only schedule (2026-11-06),
    # and must not fall through to config.yaml's block, whose default wake would promise 07:00.
    if isinstance(data, dict) and "wake_time" in data:
        return data
    logger.warning("no power schedule at %s: assuming manual-only (the offline reply promises no time)", path)
    fallback = dict(config.get("power") or {})
    if "wake_time" not in fallback:     # config.yaml has only the timezone: never default to a 07:00 wake
        fallback.update(wake_time=None, shutdown={})
    return fallback


class Gateway:
    """Journal, monitor, forwarder and offline responder behind two small apps."""

    def __init__(self, settings: GatewaySettings, *, journal: Optional[Journal] = None,
                 monitor: Optional[PcMonitor] = None,
                 send_text: Optional[Callable[[str, str, Optional[str]], Any]] = None,
                 fetch_media: Optional[Callable[[str], Awaitable[Tuple[bytes, str]]]] = None,
                 idea_tap: Optional[IdeaTap] = None,
                 homelab: Optional[HomelabPower] = None,
                 assistant_tap: Optional[AssistantTap] = None,
                 help_tap: Optional[HelpTap] = None,
                 send_mentions: Optional[Callable[[str, str, list], Any]] = None,
                 fetch_birthdays: Optional[Callable[[], Optional[Dict[str, Any]]]] = None,
                 now: Callable[[], float] = time.time) -> None:
        self.settings = settings
        self.idea_tap = idea_tap
        self.homelab = homelab
        self.assistant_tap = assistant_tap
        self.help_tap = help_tap
        self._now = now
        with open(settings.config_path, encoding="utf-8") as handle:
            config = yaml.safe_load(handle) or {}
        wcfg = config.get("whatsapp") or {}
        group = wcfg.get("group") or {}
        whitelist = wcfg.get("whitelist") or {}
        self._respond_on_mention = bool(group.get("respond_on_mention", True))
        self._respond_on_reply = bool(group.get("respond_on_reply", True))
        self._whitelist_enabled = bool(whitelist.get("enabled", False))
        self._whitelist_numbers = self._load_whitelist(whitelist.get("allowed") or [])
        self.schedule = PowerSchedule.from_config(power_config(settings.power_path, config))

        self.journal = journal or Journal(f"{settings.data_dir}/journal.sqlite3",
                                          f"{settings.data_dir}/media")
        self.monitor = monitor or PcMonitor(settings.pc_url)
        self._send_text = send_text or self._waha_send_text()
        self._fetch_media = fetch_media or self._download_media
        self.forwarder = Forwarder(self.journal, self.monitor, pc_url=settings.pc_url,
                                   relay_token=settings.relay_token,
                                   media_base_url=settings.media_base_url, now=now)
        self.responder = OfflineResponder(self.journal, self._send_text, self.schedule,
                                          self.monitor, now=now)
        self.early_wake = EarlyWake(self.journal, self.monitor, self.schedule,
                                    settings.data_dir, now=now)
        self.contact_notifier = ContactNotifier(
            send_text=self._send_text, contact_chat=settings.contact_chat,
            owner_numbers=settings.contact_owner_numbers,
            smtp_host=settings.contact_smtp_host, smtp_port=settings.contact_smtp_port,
            smtp_user=settings.contact_smtp_user, smtp_password=settings.contact_smtp_password,
            email_to=settings.contact_email_to, email_from=settings.contact_email_from)
        self.contact_throttle = ContactThrottle()
        # The form's proof token is signed with a secret the Pi already carries (the relay token),
        # so enabling the form needs no new configuration anywhere.
        self.contact_proof_key = proof_key(settings.relay_token)
        self.contact_stats: Dict[str, int] = {"sent": 0, "dropped_proof": 0,
                                              "dropped_honeypot": 0, "dropped_throttle": 0,
                                              "rejected": 0}
        if homelab:
            homelab.attach(journal=self.journal, monitor=self.monitor, send_text=self._send_text,
                           data_dir=settings.data_dir, now=now)
        self.birthdays: Optional[BirthdayGreeter] = None
        if settings.birthday_chat and ((config.get("chat") or {}).get("birthdays") or {}).get("enabled"):
            self.birthdays = BirthdayGreeter(
                chat_id=settings.birthday_chat, data_dir=settings.data_dir, config=config,
                journal=self.journal, send_text=send_mentions or self._waha_send_mentions(),
                fetch_roster=fetch_birthdays or self._fetch_birthdays,
                timezone=self.schedule.timezone, now=now)
        self._bot_jids: Set[str] = set(json.loads(self.journal.get_meta("bot_jids", "[]")))
        self._stop = asyncio.Event()
        self._tasks: list = []
        if not settings.relay_token:
            logger.error("KAYA_RELAY_TOKEN is unset: events are journaled but the PC will refuse them")

        self.public_app = self._build_public_app()
        self.internal_app = self._build_internal_app()

    def _load_whitelist(self, configured: list) -> Set[str]:
        """The DM whitelist: config.yaml plus the gitignored runtime file."""
        numbers = list(configured)
        whitelist_file = Path(self.settings.whitelist_path)
        if whitelist_file.exists():
            numbers.extend(json.loads(whitelist_file.read_text(encoding="utf-8")).get("allowed", []))
        return {_phone_from_alt(str(number)) for number in numbers if number}

    def _waha_send_text(self) -> Callable[[str, str, Optional[str]], Any]:
        """WAHA's sendText, imported lazily so tests never need httpx.Client."""
        from src.chat.waha_client import WahaClient

        client = WahaClient(self.settings.waha_url, self.settings.waha_session,
                            self.settings.waha_api_key)
        return lambda chat_id, text, reply_to=None: client.send_text(chat_id, text, reply_to=reply_to)

    def _waha_send_mentions(self) -> Callable[[str, str, list], Any]:
        """WAHA's sendText with tagged members, for the birthday line."""
        from src.chat.waha_client import WahaClient

        client = WahaClient(self.settings.waha_url, self.settings.waha_session,
                            self.settings.waha_api_key)
        return lambda chat_id, text, mentions: client.send_text(chat_id, text, mentions=mentions)

    def _fetch_birthdays(self) -> Optional[Dict[str, Any]]:
        """The PC's birthday roster, or None when the PC does not answer."""
        response = httpx.get(f"{self.settings.pc_url}/whatsapp/relay/birthdays",
                             headers={"X-Relay-Token": self.settings.relay_token}, timeout=5)
        response.raise_for_status()
        return response.json().get("members")

    async def _download_media(self, url: str) -> Tuple[bytes, str]:
        """Fetch a media file from WAHA now, before WAHA deletes it."""
        headers = {"X-Api-Key": self.settings.waha_api_key} if self.settings.waha_api_key else {}
        async with httpx.AsyncClient(timeout=60, follow_redirects=True, headers=headers) as client:
            response = await client.get(rewrite_media_url(url, self.settings.waha_url))
            response.raise_for_status()
            if len(response.content) > self.settings.max_media_bytes:
                raise ValueError(f"media larger than {self.settings.max_media_bytes} bytes")
            return response.content, response.headers.get("content-type", "")

    def _learn_bot_ids(self, event: Dict[str, Any]) -> None:
        """Remember the bot's own ids from the envelope, as the adapter does."""
        me = event.get("me") or {}
        found = {_normalize_jid(me.get(key)) for key in ("id", "lid")} - {""}
        if not found <= self._bot_jids:
            self._bot_jids |= found
            self.journal.set_meta("bot_jids", json.dumps(sorted(self._bot_jids)))

    async def handle_webhook(self, event: Dict[str, Any], *, taps: bool = True) -> Dict[str, Any]:
        """Journal one WAHA event, fetch its media, maybe reply offline, wake the forwarder.

        ``taps=False`` (a message the assistant handed back) skips the idea, homelab, help and
        assistant taps: it is Kaya's by then."""
        event_type = event.get("event")
        if event_type not in _EVENT_TYPES:
            return {"ignored": event_type}
        self._learn_bot_ids(event)
        payload = event.get("payload") or {}
        message_id = str(payload.get("id") or "")
        if event_type in _POLL_EVENTS:
            # Poll votes carry no message id, and WAHA's duplicate delivery can
            # differ in envelope fields (me, session), so hash the payload, not
            # the whole event: the duplicate collapses, a changed vote (new
            # timestamp) does not.
            dedup_key = (f"{event_type}:"
                         + hashlib.sha256(json.dumps(payload, sort_keys=True).encode()).hexdigest())
        else:
            # A message or reaction normally carries a message id; one without it
            # (a malformed event) falls back to hashing the whole event, so a
            # second distinct event is not dropped as a duplicate for good.
            dedup_key = (f"{event_type}:{message_id}" if message_id else f"{event_type}:"
                         + hashlib.sha256(json.dumps(event, sort_keys=True).encode()).hexdigest())
        now = self._now()

        msg = None
        if event_type == "message":
            msg = parse_waha_message(event)
            if msg is None:
                return {"ignored": "unparseable"}
            if taps:
                routed = (await self._route_idea(msg) or await self._route_homelab(msg)
                          or await self._route_help(msg) or await self._route_assistant(msg, event))
                if routed is not None:
                    return routed
            chat_id, sender_id, wa_ts = msg.chat_id, msg.sender_id, msg.timestamp
            addressed = is_addressed(msg, self._bot_jids, self._respond_on_mention,
                                     self._respond_on_reply, self._whitelist_enabled,
                                     self._whitelist_numbers)
        else:
            vote = parse_waha_poll_vote(event) if event_type in _POLL_EVENTS else None
            if vote is not None:
                chat_id, sender_id = vote.chat_id, vote.voter_id
                wa_ts = vote.timestamp
            else:
                chat_id = str(payload.get("from") or "")
                sender_id = str(payload.get("participant") or payload.get("from") or "")
                timestamp = payload.get("timestamp")
                wa_ts = timestamp if isinstance(timestamp, int) else None
            addressed = False
        backlog = wa_ts is not None and now - wa_ts > _BACKLOG_SECONDS

        seq = self.journal.append(event, dedup_key=dedup_key, event_type=event_type,
                                  chat_id=chat_id, sender_id=sender_id, message_id=message_id,
                                  wa_ts=wa_ts, received_at=now, addressed=addressed,
                                  backlog=backlog)
        if seq is None:
            return {"duplicate": True}

        if msg is not None and msg.media_url:
            try:
                data, mime = await self._fetch_media(msg.media_url)
                name = msg.media_filename or Path(urlsplit(msg.media_url).path).name or "media"
                self.journal.attach_media(seq, data, name, mime or msg.media_mimetype)
            except Exception as exc:  # noqa: BLE001 — a lost file must not lose the message
                logger.warning("media for seq=%d not stored: %s", seq, exc)
                self.journal.mark_media_failed(seq, str(exc))

        entry = self.journal.get(seq)
        if entry is not None:
            await asyncio.to_thread(self.responder.maybe_reply, entry)
        self.forwarder.wake()
        return {"seq": seq, "addressed": addressed}

    async def _route_idea(self, msg: InboundMessage) -> Optional[Dict[str, Any]]:
        """Hand an idea-pipeline message to its inbox; None leaves it to Kaya."""
        kind = self.idea_tap.classify(msg) if self.idea_tap else None
        if kind is None:
            return None
        if kind == "echo":
            return {"idea": "echo"}
        images, missing = await self._idea_images(msg)
        audio, mime, audio_missing = b"", "", False
        if AssistantTap.is_voice(msg):
            try:
                audio, mime = await self._fetch_media(msg.media_url)
            except Exception as exc:  # noqa: BLE001 - it still goes, the pipeline asks for it again
                logger.warning("idea: voice note %s not fetched: %s", msg.message_id, exc)
            audio_missing = not audio
        if await self.idea_tap.forward(msg, images, missing, audio, mime, audio_missing):
            return {"idea": "forwarded"}
        if self.idea_tap.should_warn(msg):
            await asyncio.to_thread(self._send_text, msg.chat_id, IDEA_OFFLINE_TEXT, msg.message_id)
        return {"idea": "inbox-offline"}

    async def _idea_images(self, msg: InboundMessage) -> Tuple[List[Tuple[bytes, str]], int]:
        """The photos an /idea message brings: its own (a photo with an /idea caption, fetched now,
        before WAHA deletes it) and the one it replies to (from the journal). ``missing`` counts
        a photo that was there but could not be fetched."""
        images: List[Tuple[bytes, str]] = []
        missing = 0
        if msg.media_url and (msg.media_mimetype or "").lower().startswith("image/"):
            try:
                data, mime = await self._fetch_media(msg.media_url)
                images.append((data, mime or msg.media_mimetype))
            except Exception as exc:  # noqa: BLE001 - the idea still goes, the pipeline says a photo is missing
                logger.warning("idea: photo %s not fetched: %s", msg.message_id, exc)
                missing += 1
        found = self.journal.media_for_message(msg.reply_to_id) if msg.reply_to_id else None
        if found and found[1].lower().startswith("image/"):
            try:
                images.append((Path(found[0]).read_bytes(), found[1]))
            except OSError as exc:
                logger.warning("idea: quoted photo %s unreadable: %s", msg.reply_to_id, exc)
                missing += 1
        return images, missing

    async def _route_assistant(self, msg: InboundMessage, event: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Hand the owner's DM to the lab assistant's inbox; None leaves it to Kaya
        (also when the inbox is down, so Kaya still answers)."""
        kind = self.assistant_tap.classify(msg) if self.assistant_tap else None
        if kind is None:
            return None
        if kind == "echo":
            return {"assistant": "echo"}
        audio, mime = b"", ""
        if self.assistant_tap.is_voice(msg):
            try:
                audio, mime = await self._fetch_media(msg.media_url)
            except Exception as exc:  # noqa: BLE001 — without the audio it is Kaya's voice note
                logger.warning("assistant: voice note %s not fetched: %s", msg.message_id, exc)
                return None
        if not await self.assistant_tap.forward(msg, event, audio, mime):
            return None
        if self.monitor.state is not PcState.ONLINE and self.assistant_tap.should_warn(msg):
            await asyncio.to_thread(self._send_text, msg.chat_id, ASLEEP_TEXT, msg.message_id)
        return {"assistant": "forwarded"}

    async def _route_homelab(self, msg: InboundMessage) -> Optional[Dict[str, Any]]:
        """The owner's /homelaboff and /homelabon, and their replies; None leaves it to Kaya."""
        kind = self.homelab.classify(msg) if self.homelab else None
        if kind is None:
            return None
        return await self.homelab.handle(msg, kind)

    async def _route_help(self, msg: InboundMessage) -> Optional[Dict[str, Any]]:
        """/help in a group or the owner's DM, and the owner's unknown /word: answered by
        the Pi from the command registry (no PC needed)."""
        kind = (await asyncio.to_thread(self.help_tap.classify, msg)) if self.help_tap else None
        if kind is None:
            return None
        if kind == "echo":
            return {"help": "echo"}
        text = await asyncio.to_thread(self.help_tap.reply_text, msg, kind)
        await asyncio.to_thread(self._send_text, msg.chat_id, f"{HELP_TAG} {text}", msg.message_id)
        return {"help": "sent" if kind == "help" else "unknown"}

    def status(self) -> Dict[str, Any]:
        """PC state, the schedule, and the journal's size."""
        now = datetime.datetime.fromtimestamp(self._now(), self.schedule.timezone)
        next_wake = self.schedule.next_wake(now)   # None = manual-only: nothing wakes the PC
        return {
            "pc": self.monitor.state.value,
            "pc_online": self.monitor.state is PcState.ONLINE,
            "next_wake": next_wake.isoformat() if next_wake else None,
            "next_wake_hhmm": next_wake.strftime("%H:%M") if next_wake else None,
            "scheduled_on": self.schedule.is_scheduled_on(now),
            "outage": self.responder.outage(),
            "journal": self.journal.stats(),
            "birthdays": self.birthdays.status() if self.birthdays else None,
            "early_wake": (datetime.datetime.fromtimestamp(pending, self.schedule.timezone).isoformat()
                           if (pending := self.early_wake.pending()) is not None else None),
            # LAN-only like the rest of this payload: what the form saw, so spam is visible
            # without anything public leaking it.
            "contact": self.contact_stats,
        }

    def _build_public_app(self) -> FastAPI:
        """What the internet sees: the showcase page and its images, with security headers."""
        app = FastAPI(title="Kaya", docs_url=None, redoc_url=None, openapi_url=None)
        visits = VisitLog(f"{self.settings.data_dir}/visits.log")

        @app.middleware("http")
        async def security_headers(request: Request, call_next):
            try:
                response = await call_next(request)
            except Exception:
                visits.add(request, 500, self._now())
                raise
            visits.add(request, response.status_code, self._now())
            for key, value in static_assets.SECURITY_HEADERS.items():
                response.headers.setdefault(key, value)
            return response

        def serve(page: Optional[Path]) -> HTMLResponse:
            """A page of the site, with this week's numbers and a fresh form token in it."""
            if page is None or not page.exists():
                raise HTTPException(status_code=404)
            html = page.read_text(encoding="utf-8")
            view = showcase_metrics.build_view(showcase_metrics.fetch_public())
            html = showcase_metrics.inject(html, view)
            # The form's proof token is minted per serve: only whoever fetched the page has one
            # to echo back, and the CSP below hashes the final html, so it stays valid.
            html = html.replace('value="PROOF-TOKEN"',
                                f'value="{make_proof(self.contact_proof_key, self._now())}"')
            return HTMLResponse(html, headers={"Content-Security-Policy": static_assets.page_csp(html)})

        @app.get("/", response_class=HTMLResponse)
        def landing() -> HTMLResponse:
            return serve(Path(self.settings.landing_html))

        @app.get("/ui/{name}")
        def ui_asset(name: str) -> FileResponse:
            path = static_assets.asset_path(self.settings.ui_dir, name)
            if path is None:
                raise HTTPException(status_code=404)
            return FileResponse(path, media_type=static_assets.media_type(path),
                                headers={**static_assets.headers_for(path),
                                         "Cache-Control": static_assets.UI_CACHE})

        @app.get("/assets/{name}")
        def asset(name: str) -> FileResponse:
            path = static_assets.asset_path(self.settings.assets_dir, name)
            if path is None:
                raise HTTPException(status_code=404)
            return FileResponse(path, media_type=static_assets.media_type(path),
                                headers=static_assets.headers_for(path))

        @app.post("/contact")
        async def contact(request: Request):
            """The "Get in touch" form: relay a visitor's note to the owner (WhatsApp + email).

            A plain HTML form posts here (the page's CSP allows form-action 'self'). Every submit
            must carry the proof token the page minted when it was served and show at least three
            seconds of dwell, so a curl loop or a replayed page has nothing to post; on top of that
            a filled honeypot and an over-eager same-IP submit answer the thank-you silently, so a
            bot is not tipped off. A genuinely empty submission is a 400. Delivery itself is best-effort.
            """
            thanks_headers = {"Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'"}
            # The Pi image is stdlib plus four pinned deps, and starlette's form parser needs
            # python-multipart, which is not one of them — so the urlencoded body is decoded here.
            body = await request.body()
            if len(body) > 32_768:
                raise HTTPException(status_code=400, detail="body too large")
            form = {key: values[-1] for key, values in
                    parse_qs(body.decode("utf-8", "ignore")).items()}
            ip = (request.headers.get("cf-connecting-ip")
                  or request.headers.get("x-forwarded-for", "").split(",")[0].strip()
                  or (request.client.host if request.client else ""))
            # The throttle records every submit, whatever it decides below: a bot hammering the
            # route burns its own budget even when its notes are dropped for other reasons.
            allowed = self.contact_throttle.allow(ip, self._now())
            if not check_proof(self.contact_proof_key, form.get("proof", ""), self._now()):
                self.contact_stats["dropped_proof"] += 1
                return HTMLResponse(render_thanks(), headers=thanks_headers)
            if is_honeypot(form):
                self.contact_stats["dropped_honeypot"] += 1
                return HTMLResponse(render_thanks(), headers=thanks_headers)
            fields = clean_contact_fields(form)
            if fields is None:
                self.contact_stats["rejected"] += 1
                raise HTTPException(status_code=400, detail="missing field")
            if not allowed:
                self.contact_stats["dropped_throttle"] += 1
                return HTMLResponse(render_thanks(), headers=thanks_headers)
            self.contact_stats["sent"] += 1
            await asyncio.to_thread(self.contact_notifier.notify,
                                    fields["name"], fields["email"], fields["message"])
            lang = "pt" if request.headers.get("accept-language", "").lower().startswith("pt") else "en"
            return HTMLResponse(render_thanks(lang), headers=thanks_headers)

        @app.get("/pt/{version}", response_class=HTMLResponse)
        def version_pt(version: str) -> HTMLResponse:
            return serve(static_assets.ui_page(self.settings.ui_dir, version, "pt"))

        @app.get("/{version}", response_class=HTMLResponse)
        def version_en(version: str) -> HTMLResponse:
            return serve(static_assets.ui_page(self.settings.ui_dir, version))

        # No /status here since 2026-10-27: the page never read it, and it told anyone when the
        # PC was on. The LAN listener still serves it.
        return app

    def _build_internal_app(self) -> FastAPI:
        """What the LAN sees: WAHA's webhook, media for the PC, the shutdown notice
        (with an optional early wake), and the power updates the PC's shutdown
        script posts while it waits."""
        app = FastAPI(title="Kaya gateway", docs_url=None, redoc_url=None, openapi_url=None)
        settings = self.settings

        @app.post("/waha/webhook")
        async def webhook(request: Request, x_webhook_token: str = Header(default="")):
            if settings.webhook_token and not _same(x_webhook_token, settings.webhook_token):
                raise HTTPException(status_code=401, detail="invalid webhook token")
            return await self.handle_webhook(await request.json())

        @app.post("/assistant/handback")
        async def assistant_handback(request: Request, x_relay_token: str = Header(default="")):
            """The lab assistant decided a message is Kaya's: journal it as the owner's text DM."""
            if not settings.relay_token or not _same(x_relay_token, settings.relay_token):
                raise HTTPException(status_code=401, detail="invalid relay token")
            body = await request.json()
            event, text = body.get("event") or {}, str(body.get("text") or "").strip()
            msg = parse_waha_message(event) if event.get("event") == "message" else None
            if msg is None or not text or self.assistant_tap is None or msg.is_group \
                    or not self.assistant_tap._is_owner(msg):
                raise HTTPException(status_code=400, detail="not an owner DM")
            return await self.handle_webhook(handback_event(event, text, self._now()), taps=False)

        @app.get("/media/{seq}/{name}")
        def media(seq: int, name: str, x_api_key: str = Header(default="")):
            if settings.waha_api_key and x_api_key != settings.waha_api_key:
                raise HTTPException(status_code=401, detail="invalid api key")
            entry = self.journal.get(seq)
            if (entry is None or entry.media_status != "stored"
                    or Path(entry.media_path).name != name):
                raise HTTPException(status_code=404)
            return FileResponse(entry.media_path, media_type=entry.media_mime or None)

        @app.post("/pc/going-down")
        async def going_down(request: Request, x_relay_token: str = Header(default="")):
            if not settings.relay_token or not _same(x_relay_token, settings.relay_token):
                raise HTTPException(status_code=401, detail="invalid relay token")
            # The PC may add the early wake it chose ({"wake_at": epoch}); a bad
            # body must never stop the going-down notice itself.
            wake_at = None
            raw = await request.body()
            if raw.strip():
                try:
                    body = json.loads(raw)
                except ValueError:
                    logger.warning("going-down body is not JSON, no early wake")
                else:
                    if isinstance(body, dict):
                        wake_at = body.get("wake_at")
            self.monitor.announce_going_down()
            honoured = self.early_wake.accept(wake_at)
            return {"ok": True, **({"wake_at": int(honoured)} if honoured is not None else {})}

        @app.post("/pc/degraded")
        def degraded(x_relay_token: str = Header(default="")):
            if not settings.relay_token or not _same(x_relay_token, settings.relay_token):
                raise HTTPException(status_code=401, detail="invalid relay token")
            self.monitor.mark_degraded()
            return {"ok": True}

        @app.post("/pc/power/update")
        async def power_update(request: Request, x_relay_token: str = Header(default="")):
            if not settings.relay_token or not _same(x_relay_token, settings.relay_token):
                raise HTTPException(status_code=401, detail="invalid relay token")
            if self.homelab is None:
                raise HTTPException(status_code=404)
            body = await request.json()
            text = str(body.get("text") or "").strip()
            if not text:
                raise HTTPException(status_code=400)
            sent = await asyncio.to_thread(self.homelab.relay_update, text, bool(body.get("final")))
            return {"ok": True, "sent": sent}

        @app.post("/pc/sudo/request")
        async def sudo_request(request: Request, x_relay_token: str = Header(default="")):
            if not settings.relay_token or not _same(x_relay_token, settings.relay_token):
                raise HTTPException(status_code=401, detail="invalid relay token")
            if self.homelab is None:
                raise HTTPException(status_code=404)
            body = await request.json()
            command = str(body.get("command") or "").strip()[:400]
            if not command:
                raise HTTPException(status_code=400)
            key = await asyncio.to_thread(self.homelab.sudo_request, command,
                                          str(body.get("cwd") or "")[:200], str(body.get("origin") or "")[:200])
            return {"id": key}

        @app.get("/pc/sudo/{key}")
        def sudo_status(key: str, x_relay_token: str = Header(default="")):
            if not settings.relay_token or not _same(x_relay_token, settings.relay_token):
                raise HTTPException(status_code=401, detail="invalid relay token")
            status = self.homelab.sudo_status(key) if self.homelab else None
            if status is None:
                raise HTTPException(status_code=404)
            return {"status": status}

        @app.get("/status")
        def internal_status():
            return self.status()

        @app.get("/health")
        def health():
            return {"ok": True}

        return app

    async def start_background(self) -> None:
        """Start the PC monitor, the forwarder, the early-wake watcher, and the homelab watcher."""
        self._stop.clear()
        self._tasks = [asyncio.create_task(self.monitor.run(self._stop)),
                       asyncio.create_task(self.forwarder.run(self._stop)),
                       asyncio.create_task(self.early_wake.watch(self._stop))]
        if self.homelab:
            self._tasks.append(asyncio.create_task(self.homelab.watch(self._stop)))
        if self.birthdays:
            self._tasks.append(asyncio.create_task(self.birthdays.watch(self._stop)))

    async def stop_background(self) -> None:
        """Stop them and wait."""
        self._stop.set()
        self.forwarder.wake()
        await asyncio.gather(*self._tasks, return_exceptions=True)

    async def serve(self) -> None:
        """Run both listeners until cancelled."""
        import uvicorn

        await self.start_background()
        servers = [
            uvicorn.Server(uvicorn.Config(self.public_app, host="0.0.0.0",
                                          port=self.settings.public_port, log_level="info")),
            uvicorn.Server(uvicorn.Config(self.internal_app, host="0.0.0.0",
                                          port=self.settings.internal_port, log_level="info")),
        ]
        try:
            await asyncio.gather(*(server.serve() for server in servers))
        finally:
            await self.stop_background()


def main() -> None:
    """Entry point for the container."""
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
    logging.getLogger("httpx").setLevel(logging.WARNING)
    asyncio.run(Gateway(GatewaySettings.from_env(), idea_tap=IdeaTap.from_env(os.environ),
                        homelab=HomelabPower.from_env(os.environ),
                        assistant_tap=AssistantTap.from_env(os.environ),
                        help_tap=HelpTap.from_env(os.environ)).serve())


if __name__ == "__main__":
    main()
