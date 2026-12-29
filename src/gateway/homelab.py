"""The owner's ``/homelaboff``, ``/homelaboff_bruteforce``, ``/homelabon``, ``/homelabcycle``, ``/gamingoff``, ``/gamingon``, ``/siteson``, ``/sitesoff``, ``/homelabrc`` and
``/homelabqc`` DMs go to the PC's power listener, not to Kaya.

The GPU PC has no automatic shutdown; Gustavo turns it off by hand, and this
makes that possible from the phone, from anywhere. The gateway is the only
client of the PC's authenticated power listener (lab-infra ``lab-power-listener`` on
:8099), and this tap is where the two are kept apart: a message it claims is
never journaled, never forwarded to the PC's ``/whatsapp/relay``, and never
answered by Kaya.

It claims, in DMs only:

- the owner's ``/homelaboff`` (ask what is running, then confirm),
  the owner's ``/homelaboff_bruteforce`` (ask once, then power off at once, skipping every wait),
  ``/homelabon`` (ask the Pi to send Wake-on-LAN) and ``/homelabrc [home]`` /
  ``/homelabrc stop [home]`` (start or end a Claude Remote Control session, and an Antigravity (agy) one, on
  the PC, in ``~/Desktop`` or ``~``), and ``/homelabqc [home]`` /
  ``/homelabqc stop [home]`` (the same for the Qwen Code Web Shell session);
- the owner's ``yes 1234`` / ``no 1234`` to a sudo request the PC posted
  (``/pc/sudo/request``): a sudo with no terminal waits for that answer;
- the owner's ``yes``/``no`` replies to a pending shutdown question, and his
  ``cancel`` while a shutdown is waiting;
- the tool's own ``🖥️[homelab]`` echoes coming back as ``from_me``, which are
  dropped rather than written into Kaya's DM history.

A confirmation lasts five minutes and belongs to the chat that asked; a
``cancel`` is answered by the PC's listener, which settles the race with the
shutdown script under a lock.
"""
from __future__ import annotations

import asyncio
import logging
import re
import secrets
import time
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Awaitable, Callable, Dict, List, Mapping, Optional, Set, Tuple
from urllib.parse import urlsplit

import httpx

from src.chat.whatsapp_adapter import InboundMessage, _phone_from_alt, dm_allowed
from src.gateway.journal import Journal
from src.gateway.monitor import PcMonitor, PcState

logger = logging.getLogger(__name__)

HOMELAB_TAG = "🖥️[homelab]"
POWER_PORT = 8099
CONFIRM_TTL_SECONDS = 300.0
WAKE_TIMEOUT_SECONDS = 900.0
# A normal wake is up in about a minute (the first magic packet works). Still dark after 3 min
# usually means the PC lost power (cord out, outage): its network card then is not listening,
# and only the power button starts it (2026-11-16: cord pulled mid-shutdown, 7 packets ignored).
WAKE_NUDGE_SECONDS = 180.0
STALE_SECONDS = 300.0
ACTIVE_META_KEY = "homelab_off_chat"
WAKE_REQUEST_NAME = "pc-wake.request"
# /gamingoff (2026-11-18): the Pi's gaming-off-request.path (lab-infra) sees the request, runs
# pi/gaming-off.sh (SSH with a key forced to "shutdown /s /t 60" on the gaming PC) and writes
# the outcome next to it: ok | already | unreachable | error <detail>.
GAMING_REQUEST_NAME = "gaming-off.request"
GAMING_RESULT_NAME = "gaming-off.result"
GAMING_RESULT_WAIT_SECONDS = 25
# /gamingon (2026-12-29): the same hand-over to pi/gaming-on.sh, which sends Wake-on-LAN and answers
# twice: already | sent | error <detail> at once, then up | timeout in the done file (5 min at most).
GAMING_ON_REQUEST_NAME = "gaming-on.request"
GAMING_ON_RESULT_NAME = "gaming-on.result"
GAMING_ON_DONE_NAME = "gaming-on.done"
GAMING_WAKE_TIMEOUT_SECONDS = 420.0
# /siteson and /sitesoff (2026-12-28): lab-audit's night watch on the Pi takes the public sites
# offline by itself when something looks like a break-in; these put them back, or take them down by
# hand. Same hand-over as /gamingoff: a request file, then its one-word answer next to it.
SITES_REQUEST_NAME = "public-sites.request"
SITES_RESULT_NAME = "public-sites.result"
SITES_WORDS = {"sites-on": "open", "sites-off": "close"}
CONFIRM_WORDS = frozenset({"yes", "y", "sim", "s", "confirm", "confirmo"})
CANCEL_WORDS = frozenset({"no", "n", "não", "nao", "cancel", "cancela", "cancelar", "stop", "para"})

ASK_BUSY = ('Running on the PC:\n{items}\n\nKaya goes last: her replies in progress are finished first.\n'
            'Shut down once these finish? Reply "yes" within 5 min, or "no".')
ASK_IDLE = 'Nothing is running besides Kaya.\nShut down now? Reply "yes" within 5 min, or "no".'
NOTES = "\n\nNotes:\n{items}"
BRUTE_ASK = ('Hard shutdown: power off at once, skipping every wait. CI, GPU, Qwen runs and '
             'the audit do not hold it; Kaya finishes any reply in progress first.\n'
             'Shut down now? Reply "yes" within 5 min, or "no".')
BRUTE_ASK_WAITING = ('A shutdown is already waiting for jobs. Hard shutdown: power off now anyway, skipping '
                     'every wait? Kaya finishes any reply in progress first.\n'
                     'Reply "yes" within 5 min, or "no".')
BRUTE_STARTED = "OK. Powering off now. /homelabon wakes it."
ALREADY_WAITING = 'A shutdown is already waiting for jobs. Reply "cancel" to stop it.'
ALREADY_STOPPING = "The PC is already shutting down."
ALREADY_OFF = "The PC is already off. /homelabon wakes it."
UNREACHABLE = "Couldn't reach the PC's power listener ({error}). Nothing was done."
STARTED = "OK. The PC shuts down once it's free; I'll keep you posted here. Reply \"cancel\" to stop."
DECLINED = "OK, the PC stays on."
CANCELLING = "Cancelling…"
TOO_LATE = "Too late to cancel: Kaya is being stopped and the PC is going down."
NOTHING_TO_CANCEL = "Nothing to cancel: no shutdown is running."
CANCEL_FAILED = "Couldn't reach the PC to cancel ({error})."
WAKE_SENT = "Wake-on-LAN sent. I'll tell you when the PC is up."
GAMING_ASK = ('Turn off the gaming PC? Open games and unsaved work close.\n'
              'Reply "yes" within 5 min, or "no".')
GAMING_STARTED = ("OK. The gaming PC turns off in 1 min. It shows a warning first; "
                  "`shutdown /a` on it cancels.")
GAMING_ALREADY_STOPPING = "The gaming PC is already shutting down."
GAMING_ALREADY_OFF = "The gaming PC isn't answering: it's probably already off."
GAMING_FAILED = "Couldn't turn off the gaming PC ({error})."
GAMING_NO_ANSWER = "Asked the Pi to turn off the gaming PC; no answer from it yet."
GAMING_DECLINED = "OK, the gaming PC stays on."
GAMING_WAKE_SENT = "Wake-on-LAN sent to the gaming PC. I'll tell you when it's up."
GAMING_ALREADY_ON = "The gaming PC is already on."
GAMING_ALREADY_WAKING = "Already waking the gaming PC. I'll tell you when it's up."
GAMING_ONLINE = "The gaming PC is on."
GAMING_ON_FAILED = "Couldn't wake the gaming PC ({error})."
GAMING_ON_NO_ANSWER = "Asked the Pi to wake the gaming PC; no answer from it yet."
GAMING_WAKE_TIMEOUT = ("The gaming PC isn't up after 5 min: press its power button. If it had power and was shut "
                       "down normally, check its BIOS: PCIE Devices Power On enabled, Deep Sleep disabled.")
SITES_OPENED = "The public sites are back online."
SITES_CLOSED = "The public sites are offline. WhatsApp still works. Send /siteson to put them back."
SITES_FAILED = "That didn't work ({error}). The public sites may not have changed."
SITES_NO_ANSWER = ("No answer from the night watch on the Pi, so I cancelled the request. "
                   "The public sites are as they were.")
# /homelabcycle (2026-11-25, his request: he will be abroad, and a crash can leave the PC hung on the
# BIOS screen, where nothing in Linux can help). The GPU PC's Shelly plug is switched off with the
# plug's own toggle_after, so it turns itself back on after CYCLE_OFF_SECONDS even if the Pi loses
# it halfway. The PC then starts by itself only with the BIOS AC BACK set to Always On. The one
# switch the lab makes on a plug, always after his yes (the plugs are read-only otherwise).
CYCLE_OFF_SECONDS = 10
CYCLE_ASK = ("Power-cycle the GPU PC? Its plug goes off for {secs} s and back on by itself: whatever "
             "runs is cut like pulling the cord. Use it when the PC is stuck (a frozen screen, the BIOS "
             "screen). Now: {state}, plug {watts}.\n{warning}Reply yes or no.")
CYCLE_ONLINE_WARNING = "⚠️ The PC answers right now: /homelaboff is the clean way, unless it's frozen.\n"
CYCLE_STARTED = ("Plug off; it comes back on by itself in {secs} s. I'll tell you when the PC is up "
                 "(it starts by itself only with the BIOS AC BACK set to Always On).")
CYCLE_FAILED = "Couldn't switch the PC's plug ({error}). Nothing was cut."
CYCLE_NOT_SET = "No plug is set for the PC (HOMELAB_PC_PLUG_URL on the Pi): nothing was cut."
CYCLE_DECLINED = "OK, the PC's plug stays as it is."
CYCLE_NUDGE = ("Power is back but the PC isn't answering after 3 min. If the BIOS AC BACK is not "
               "Always On, it waits for its button; try /homelabcycle once more, or wait.")
ALREADY_ON = "The PC is already on."
WAKE_FAILED = "Couldn't ask the Pi to send Wake-on-LAN ({error})."
PC_ONLINE = "The PC is on and Kaya is answering."
WAKE_TIMEOUT = "The PC isn't up after 15 min. Check the power and the BIOS Wake-on-LAN setting."
WAKE_NUDGE = ("Still asleep after 3 min. If it lost power since the last /homelaboff (a power cut, the "
              "plug or cord off), Wake-on-LAN can't reach it: press its power button. I keep trying until 15 min.")
# /homelabon reads the PC's plug first (2026-12-17: the plug was switched off overnight, the card
# stopped listening and nobody said so). Standby ~2.7 W = the network card listens for Wake-on-LAN
# (armed by a clean shutdown); ~1.8 W = it lost power since, and only the button starts it.
# The same threshold as labwatch's pc_wol_armed_watts. Reading only: nothing here switches the plug.
WOL_ARMED_WATTS = 2.2
WAKE_SENT_UNARMED = ("Wake-on-LAN sent, but the PC lost power since its last shutdown (standby {watts:.1f} W; "
                     "it listens at ~2.7 W), so it can't hear it: press its power button.")
# /homelabrc and /homelabon also hand over an Antigravity CLI (agy) session (2026-12-21, lab-infra /agy/*):
# agy has no per-session link, so the line is its Remote Control web app and the machine to pick there.
AGY_STARTED = "Antigravity session {name}: {url}{machine}"
AGY_MACHINE = " (machine {machine})"
AGY_STOPPED = "{name} stopped."
AGY_FAILED = "No Antigravity session ({error})."
RC_STARTED = "Claude session {name} is up: {url}"
RC_STARTED_NO_LINK = "Claude session {name} is starting. Open it from the Claude app → Code."
RC_ALREADY = "{name} is already running. /homelabrc stop{suffix} ends it."
RC_STOPPED = "{name} stopped."
RC_NOT_RUNNING = "No {name} session is running."
RC_FAILED = "Couldn't start {name} ({error})."
RC_PC_OFF = "The PC is off. /homelabon wakes it, then try again."
QC_STARTED = "Qwen session {name} is up: {url}\nToken: {token}"
QC_STARTED_NO_LINK = "Qwen session {name} is starting. Open it in your browser at the tailnet URL (qcode)."
QC_ALREADY = "{name} is already running. /homelabqc stop{suffix} ends it."
QC_STOPPED = "{name} stopped."
QC_NOT_RUNNING = "No {name} session is running."
QC_FAILED = "Couldn't start {name} ({error})."
QC_PC_OFF = "The PC is off. /homelabon wakes it, then try again."
# /homelabon also hands back a Claude session in ~/Desktop (the owner's wish, 2026-10-22): the boot
# starts one (lab-infra lab-power-rc-autostart); this makes sure it runs and sends its link.
SESSION_LINK = "Claude session {name}: {url}"
SESSION_STARTING = "Claude session {name} is starting. Open it from the Claude app → Code."
SESSION_FAILED = "No Claude session ({error}). /homelabrc starts one."
SESSION_DIR = "desktop"
SESSION_ATTEMPTS = 3
SESSION_RETRY_SECONDS = 20.0
SUDO_TTL_SECONDS = 600.0
SUDO_ASK = ("sudo on the PC:\n{command}\nin {cwd}, from {origin}\n\n"
            'Reply "yes {code}" to allow it, "no {code}" to refuse (10 min).')
SUDO_ALLOWED = "Allowed: {command}"
SUDO_REFUSED = "Refused: {command}"
SUDO_REPLY = re.compile(r"^(yes|y|sim|s|ok|no|n|não|nao)(?:\s+(\d{4}))?$")
SUDO_QUOTED_CODE = re.compile(r'sudo on the PC:.*"yes (\d{4})"', re.DOTALL)
SUDO_YES = frozenset({"yes", "y", "sim", "s", "ok"})
RC_DIRS = {"": "desktop", "desk": "desktop", "desktop": "desktop", "home": "home", "~": "home"}
RC_USAGE = "Usage: /homelabrc [home] to start, /homelabrc stop [home] to end. No argument means ~/Desktop."
QC_USAGE = "Usage: /homelabqc [home] to start, /homelabqc stop [home] to end. No argument means ~/Desktop."

Call = Callable[[str, str, Dict[str, str]], Awaitable[Tuple[int, Dict[str, Any]]]]


async def _http_call(method: str, url: str, headers: Dict[str, str]) -> Tuple[int, Dict[str, Any]]:
    """The real request. 30 s: the PC's report runs a few checks, one of them sleeps 5 s."""
    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.request(method, url, headers=headers)
    try:
        body = response.json()
    except ValueError:
        body = {}
    if not isinstance(body, dict):
        body = {}
    return response.status_code, body


def _normalize_word(text: str) -> str:
    """Whole message, lower-cased, stripped of spaces and trailing '.!'."""
    return (text or "").strip().lower().rstrip(".!").strip()


@dataclass
class HomelabPower:
    """Claims the owner's power DMs and drives the PC's power listener."""

    owner_numbers: Set[str]
    pc_power_url: str
    token: str
    call: Optional[Call] = None
    pause: Callable[[float], Awaitable[None]] = asyncio.sleep   # the wait between session retries
    _seen: Set[str] = field(default_factory=set)
    _pending: Dict[str, float] = field(default_factory=dict)      # chat_id -> asked at
    _pending_bruteforce: Dict[str, float] = field(default_factory=dict)  # chat_id -> asked at
    _pending_gaming: Dict[str, float] = field(default_factory=dict)  # chat_id -> asked at (/gamingoff)
    _gaming_waking: Dict[str, float] = field(default_factory=dict)   # chat_id -> asked at (/gamingon)
    plug_url: str = ""                                               # the GPU PC's Shelly plug
    plug_status_url: str = ""         # the same plug, read only (/homelabon's standby check)
    _pending_cycle: Dict[str, float] = field(default_factory=dict)   # chat_id -> asked at (/homelabcycle)
    _cycling: Set[str] = field(default_factory=set)                  # chats waiting after a power-cycle
    _waking: Dict[str, float] = field(default_factory=dict)       # chat_id -> requested at
    _nudged: Set[str] = field(default_factory=set)                # chats told to press the button
    _journal: Optional[Journal] = None
    _monitor: Optional[PcMonitor] = None
    _send: Optional[Callable[[str, str, Optional[str]], Any]] = None
    _wake_request: Optional[Path] = None
    _gaming_request: Optional[Path] = None
    _gaming_on_request: Optional[Path] = None
    _now: Callable[[], float] = time.time
    _sudo: Dict[str, Dict[str, Any]] = field(default_factory=dict)  # request id -> request

    @classmethod
    def from_env(cls, environ: Mapping[str, str]) -> Optional["HomelabPower"]:
        """The tap, or None when HOMELAB_OWNER_NUMBERS is unset (the feature is off)."""
        owners = {_phone_from_alt(number.strip().lstrip("+")) for number in
                  environ.get("HOMELAB_OWNER_NUMBERS", "").split(",") if number.strip()}
        if not owners:
            return None
        url = environ.get("HOMELAB_PC_POWER_URL", "").rstrip("/")
        if not url:
            pc_host = urlsplit(environ.get("KAYA_PC_URL", "http://192.168.1.149:7860")).hostname
            url = f"http://{pc_host}:{POWER_PORT}"
        token = environ.get("KAYA_RELAY_TOKEN", "")
        if not token:
            logger.error("HOMELAB_OWNER_NUMBERS is set but KAYA_RELAY_TOKEN is empty: "
                         "the PC's power listener will refuse every call")
        plug_url = environ.get("HOMELAB_PC_PLUG_URL", "").rstrip("/")
        # Read-only: HOMELAB_PC_PLUG_STATUS_URL lets /homelabon read the plug without enabling
        # /homelabcycle (which needs HOMELAB_PC_PLUG_URL and the BIOS AC BACK = Always On).
        status_url = environ.get("HOMELAB_PC_PLUG_STATUS_URL", "").rstrip("/") or plug_url
        return cls(owners, url, token, plug_url=plug_url, plug_status_url=status_url)

    def attach(self, *, journal: Journal, monitor: PcMonitor,
               send_text: Callable[[str, str, Optional[str]], Any],
               data_dir: str, now: Callable[[], float]) -> None:
        self._journal = journal
        self._monitor = monitor
        self._send = send_text
        self._wake_request = Path(data_dir) / WAKE_REQUEST_NAME
        self._gaming_request = Path(data_dir) / GAMING_REQUEST_NAME
        self._gaming_on_request = Path(data_dir) / GAMING_ON_REQUEST_NAME
        self._sites_request = Path(data_dir) / SITES_REQUEST_NAME
        self._now = now

    def _is_owner(self, msg: InboundMessage) -> bool:
        return dm_allowed(msg, True, self.owner_numbers)

    def active_chat(self) -> str:
        return self._journal.get_meta(ACTIVE_META_KEY, "") if self._journal else ""

    def _set_active(self, chat_id: str) -> None:
        if self._journal:
            self._journal.set_meta(ACTIVE_META_KEY, chat_id)

    def default_chat(self) -> str:
        return f"{sorted(self.owner_numbers)[0]}@c.us"

    def classify(self, msg: InboundMessage) -> Optional[str]:
        """``"off"``/``"on"``/``"rc"``/``"sudo"``/``"confirm"``/``"decline"``/``"cancel"``/``"echo"``,
        ``"off-bruteforce"``/``"confirm-bruteforce"``, or None to leave the message to Kaya."""
        if msg.is_group:
            return None
        text = (msg.text or "").strip()
        if msg.from_me:
            return "echo" if text.startswith(HOMELAB_TAG) else None
        if not self._is_owner(msg):
            return None
        first = text.split(maxsplit=1)[0].lower() if text else ""
        if first == "/homelaboff":
            return "off"
        if first == "/homelaboff_bruteforce":
            return "off-bruteforce"
        if first == "/homelabon":
            return "on"
        if first == "/gamingoff":
            return "gaming-off"
        if first == "/gamingon":
            return "gaming-on"
        if first == "/siteson":
            return "sites-on"
        if first == "/sitesoff":
            return "sites-off"
        if first == "/homelabcycle":
            return "cycle"
        if first == "/homelabrc":
            return "rc"
        if first == "/homelabqc":
            return "qc"
        if self._sudo_match(msg) is not None:
            return "sudo"
        word = _normalize_word(msg.text)
        asked = self._pending.get(msg.chat_id)
        if asked is not None and self._now() - asked <= CONFIRM_TTL_SECONDS:
            if word in CONFIRM_WORDS:
                return "confirm"
            if word in CANCEL_WORDS:
                return "decline"
        cycle_asked = self._pending_cycle.get(msg.chat_id)
        if cycle_asked is not None and self._now() - cycle_asked <= CONFIRM_TTL_SECONDS:
            if word in CONFIRM_WORDS:
                return "confirm-cycle"
            if word in CANCEL_WORDS:
                return "decline-cycle"
        gaming_asked = self._pending_gaming.get(msg.chat_id)
        if gaming_asked is not None and self._now() - gaming_asked <= CONFIRM_TTL_SECONDS:
            if word in CONFIRM_WORDS:
                return "confirm-gaming"
            if word in CANCEL_WORDS:
                return "decline-gaming"
        brute_asked = self._pending_bruteforce.get(msg.chat_id)
        if brute_asked is not None and self._now() - brute_asked <= CONFIRM_TTL_SECONDS:
            if word in CONFIRM_WORDS:
                return "confirm-bruteforce"
            if word in CANCEL_WORDS:
                return "decline"
        if word in CANCEL_WORDS and self.active_chat():
            return "cancel"
        return None

    async def handle(self, msg: InboundMessage, kind: str) -> Dict[str, Any]:
        if kind == "echo":
            return {"homelab": "echo"}
        if msg.message_id in self._seen:
            return {"homelab": "duplicate"}
        if len(self._seen) > 1000:
            self._seen.clear()
        self._seen.add(msg.message_id)
        if msg.timestamp is not None and self._now() - msg.timestamp > STALE_SECONDS:
            return {"homelab": "stale"}
        if kind == "off":
            return await self._off(msg)
        if kind == "gaming-off":
            self._pending_gaming[msg.chat_id] = self._now()
            await asyncio.to_thread(self._say, msg.chat_id, GAMING_ASK, msg.message_id)
            return {"homelab": "gaming-asked"}
        if kind == "gaming-on":
            return await self._gaming_on(msg)
        if kind == "decline-gaming":
            self._pending_gaming.pop(msg.chat_id, None)
            await asyncio.to_thread(self._say, msg.chat_id, GAMING_DECLINED, msg.message_id)
            return {"homelab": "gaming-declined"}
        if kind == "confirm-gaming":
            return await self._gaming_off(msg)
        if kind in SITES_WORDS:
            return await self._sites(msg, SITES_WORDS[kind])
        if kind == "cycle":
            return await self._cycle_ask(msg)
        if kind == "decline-cycle":
            self._pending_cycle.pop(msg.chat_id, None)
            await asyncio.to_thread(self._say, msg.chat_id, CYCLE_DECLINED, msg.message_id)
            return {"homelab": "cycle-declined"}
        if kind == "confirm-cycle":
            return await self._cycle(msg)
        if kind == "off-bruteforce":
            return await self._off_bruteforce(msg)
        if kind == "confirm":
            return await self._confirm(msg)
        if kind == "confirm-bruteforce":
            return await self._confirm_bruteforce(msg)
        if kind == "decline":
            return await self._decline(msg)
        if kind == "cancel":
            return await self._cancel(msg)
        if kind == "on":
            return await self._on(msg)
        if kind == "rc":
            return await self._rc(msg)
        if kind == "qc":
            return await self._qc(msg)
        if kind == "sudo":
            return await self._sudo_answer(msg)
        return {"homelab": "ignored"}

    def _say(self, chat_id: str, text: str, reply_to: Optional[str] = None) -> bool:
        try:
            self._send(chat_id, f"{HOMELAB_TAG} {text}", reply_to)
            return True
        except Exception:  # noqa: BLE001 — a failed send must not lose the flow
            logger.exception("homelab reply to %s failed", chat_id)
            return False

    def _headers(self) -> Dict[str, str]:
        return {"X-Relay-Token": self.token}

    async def _request(self, method: str, path: str) -> Tuple[int, Dict[str, Any]]:
        return await (self.call or _http_call)(method, f"{self.pc_power_url}{path}", self._headers())

    async def _off(self, msg: InboundMessage) -> Dict[str, Any]:
        try:
            status, body = await self._request("GET", "/power/status")
        except (httpx.HTTPError, OSError) as exc:
            if self._monitor.state in (PcState.OFFLINE, PcState.GOING_DOWN):
                await asyncio.to_thread(self._say, msg.chat_id, ALREADY_OFF, msg.message_id)
                return {"homelab": "off-already"}
            await asyncio.to_thread(self._say, msg.chat_id, UNREACHABLE.format(error=type(exc).__name__),
                                    msg.message_id)
            return {"homelab": "off-unreachable"}
        if status != 200:
            if self._monitor.state in (PcState.OFFLINE, PcState.GOING_DOWN):
                await asyncio.to_thread(self._say, msg.chat_id, ALREADY_OFF, msg.message_id)
                return {"homelab": "off-already"}
            await asyncio.to_thread(self._say, msg.chat_id, UNREACHABLE.format(error=f"HTTP {status}"),
                                    msg.message_id)
            return {"homelab": "off-unreachable"}
        manual = body.get("manual")
        if manual == "waiting":
            self._set_active(msg.chat_id)
            await asyncio.to_thread(self._say, msg.chat_id, ALREADY_WAITING, msg.message_id)
            return {"homelab": "off-waiting"}
        if manual == "stopping":
            await asyncio.to_thread(self._say, msg.chat_id, ALREADY_STOPPING, msg.message_id)
            return {"homelab": "off-stopping"}
        busy = body.get("busy") or []
        notes = body.get("notes") or []
        if busy:
            text = ASK_BUSY.format(items="\n".join(f"- {reason}" for reason in busy))
        else:
            text = ASK_IDLE
        if notes:
            text += NOTES.format(items="\n".join(f"- {note}" for note in notes))
        self._pending_bruteforce.pop(msg.chat_id, None)
        self._pending[msg.chat_id] = self._now()
        await asyncio.to_thread(self._say, msg.chat_id, text, msg.message_id)
        return {"homelab": "off-asked"}

    async def _off_bruteforce(self, msg: InboundMessage) -> Dict[str, Any]:
        try:
            status, body = await self._request("GET", "/power/status")
        except (httpx.HTTPError, OSError) as exc:
            if self._monitor.state in (PcState.OFFLINE, PcState.GOING_DOWN):
                await asyncio.to_thread(self._say, msg.chat_id, ALREADY_OFF, msg.message_id)
                return {"homelab": "offbrute-already"}
            await asyncio.to_thread(self._say, msg.chat_id, UNREACHABLE.format(error=type(exc).__name__),
                                    msg.message_id)
            return {"homelab": "offbrute-unreachable"}
        if status != 200:
            if self._monitor.state in (PcState.OFFLINE, PcState.GOING_DOWN):
                await asyncio.to_thread(self._say, msg.chat_id, ALREADY_OFF, msg.message_id)
                return {"homelab": "offbrute-already"}
            await asyncio.to_thread(self._say, msg.chat_id, UNREACHABLE.format(error=f"HTTP {status}"),
                                    msg.message_id)
            return {"homelab": "offbrute-unreachable"}
        manual = body.get("manual")
        if manual == "waiting":
            # The hard off exists for exactly this: a /homelaboff stuck waiting (28 Oct 2026).
            self._pending.pop(msg.chat_id, None)
            self._pending_bruteforce[msg.chat_id] = self._now()
            await asyncio.to_thread(self._say, msg.chat_id, BRUTE_ASK_WAITING, msg.message_id)
            return {"homelab": "offbrute-asked"}
        if manual == "stopping":
            await asyncio.to_thread(self._say, msg.chat_id, ALREADY_STOPPING, msg.message_id)
            return {"homelab": "offbrute-stopping"}
        self._pending.pop(msg.chat_id, None)
        self._pending_bruteforce[msg.chat_id] = self._now()
        await asyncio.to_thread(self._say, msg.chat_id, BRUTE_ASK, msg.message_id)
        return {"homelab": "offbrute-asked"}

    async def _confirm(self, msg: InboundMessage) -> Dict[str, Any]:
        self._pending.pop(msg.chat_id, None)
        try:
            status, _ = await self._request("POST", "/power/off")
        except (httpx.HTTPError, OSError) as exc:
            await asyncio.to_thread(self._say, msg.chat_id, UNREACHABLE.format(error=type(exc).__name__),
                                    msg.message_id)
            return {"homelab": "off-unreachable"}
        if status == 202:
            self._set_active(msg.chat_id)
            await asyncio.to_thread(self._say, msg.chat_id, STARTED, msg.message_id)
            return {"homelab": "off-started"}
        if status == 409:
            await asyncio.to_thread(self._say, msg.chat_id, ALREADY_WAITING, msg.message_id)
            return {"homelab": "off-waiting"}
        await asyncio.to_thread(self._say, msg.chat_id, UNREACHABLE.format(error=f"HTTP {status}"),
                                msg.message_id)
        return {"homelab": "off-unreachable"}

    async def _confirm_bruteforce(self, msg: InboundMessage) -> Dict[str, Any]:
        self._pending_bruteforce.pop(msg.chat_id, None)
        try:
            status, _ = await self._request("POST", "/power/off-bruteforce")
        except (httpx.HTTPError, OSError) as exc:
            await asyncio.to_thread(self._say, msg.chat_id, UNREACHABLE.format(error=type(exc).__name__),
                                    msg.message_id)
            return {"homelab": "offbrute-unreachable"}
        if status == 202:
            self._set_active(msg.chat_id)
            await asyncio.to_thread(self._say, msg.chat_id, BRUTE_STARTED, msg.message_id)
            return {"homelab": "offbrute-started"}
        if status == 409:
            # The listener refuses only while the PC is already stopping.
            await asyncio.to_thread(self._say, msg.chat_id, ALREADY_STOPPING, msg.message_id)
            return {"homelab": "offbrute-stopping"}
        await asyncio.to_thread(self._say, msg.chat_id, UNREACHABLE.format(error=f"HTTP {status}"),
                                msg.message_id)
        return {"homelab": "offbrute-unreachable"}

    async def _decline(self, msg: InboundMessage) -> Dict[str, Any]:
        self._pending.pop(msg.chat_id, None)
        self._pending_bruteforce.pop(msg.chat_id, None)
        await asyncio.to_thread(self._say, msg.chat_id, DECLINED, msg.message_id)
        return {"homelab": "off-declined"}

    async def _cancel(self, msg: InboundMessage) -> Dict[str, Any]:
        try:
            status, body = await self._request("POST", "/power/cancel")
        except (httpx.HTTPError, OSError) as exc:
            await asyncio.to_thread(self._say, msg.chat_id, CANCEL_FAILED.format(error=type(exc).__name__),
                                    msg.message_id)
            return {"homelab": "cancel-failed"}
        if status == 200:
            await asyncio.to_thread(self._say, msg.chat_id, CANCELLING, msg.message_id)
            return {"homelab": "cancel-requested"}
        if status == 409:
            if body.get("reason") == "too late":
                await asyncio.to_thread(self._say, msg.chat_id, TOO_LATE, msg.message_id)
                return {"homelab": "cancel-too-late"}
            self._set_active("")
            await asyncio.to_thread(self._say, msg.chat_id, NOTHING_TO_CANCEL, msg.message_id)
            return {"homelab": "cancel-none"}
        await asyncio.to_thread(self._say, msg.chat_id, CANCEL_FAILED.format(error=f"HTTP {status}"),
                                msg.message_id)
        return {"homelab": "cancel-failed"}

    async def _on(self, msg: InboundMessage) -> Dict[str, Any]:
        if self._monitor.state is PcState.ONLINE:
            line = await self._session_line()
            await asyncio.to_thread(self._say, msg.chat_id, f"{ALREADY_ON}\n{line}", msg.message_id)
            return {"homelab": "on-already"}
        try:
            self._wake_request.write_text(str(self._now()))
        except OSError as exc:
            await asyncio.to_thread(self._say, msg.chat_id, WAKE_FAILED.format(error=type(exc).__name__),
                                    msg.message_id)
            return {"homelab": "on-failed"}
        self._waking[msg.chat_id] = self._now()
        self._nudged.discard(msg.chat_id)
        watts = await self._standby_watts()
        if watts is not None and watts < WOL_ARMED_WATTS:
            self._nudged.add(msg.chat_id)        # told already: no 3-min "press the button" again
            await asyncio.to_thread(self._say, msg.chat_id, WAKE_SENT_UNARMED.format(watts=watts),
                                    msg.message_id)
            return {"homelab": "on-unarmed"}
        await asyncio.to_thread(self._say, msg.chat_id, WAKE_SENT, msg.message_id)
        return {"homelab": "on-requested"}

    async def _standby_watts(self) -> Optional[float]:
        """The PC plug's draw over the last two whole minutes (aenergy.by_minute, mWh each), else its
        instant reading; None when no plug is set, it can't be read, or its switch is off."""
        if not self.plug_status_url:
            return None
        try:
            status, body = await (self.call or _http_call)(
                "GET", f"{self.plug_status_url}/rpc/Switch.GetStatus?id=0", {})
            if status != 200 or not body.get("output", True):
                return None
            # by_minute[0] is the minute still running; [1] and [2] are whole minutes
            minutes = [float(v) for v in ((body.get("aenergy") or {}).get("by_minute") or [])[1:3]]
            if minutes and all(v > 0 for v in minutes):
                return sum(minutes) / len(minutes) * 60 / 1000      # mWh per minute -> W
            return float(body["apower"])
        except (httpx.HTTPError, OSError, KeyError, TypeError, ValueError, AttributeError):
            return None

    async def _plug(self, method: str) -> Tuple[int, Dict[str, Any]]:
        return await (self.call or _http_call)("GET", f"{self.plug_url}/rpc/{method}", {})

    async def _cycle_ask(self, msg: InboundMessage) -> Dict[str, Any]:
        if not self.plug_url:
            await asyncio.to_thread(self._say, msg.chat_id, CYCLE_NOT_SET, msg.message_id)
            return {"homelab": "cycle-not-set"}
        try:
            status, body = await self._plug("Switch.GetStatus?id=0")
            watts = f"{float(body['apower']):.0f} W" if status == 200 else "unreadable"
            if status == 200 and not body.get("output", True):
                watts += " (switched off)"
        except (httpx.HTTPError, OSError, KeyError, TypeError, ValueError):
            watts = "unreachable"
        online = self._monitor.state is PcState.ONLINE
        state = {PcState.ONLINE: "the PC answers", PcState.APP_DOWN: "the PC answers but Kaya doesn't",
                 PcState.GOING_DOWN: "the PC is shutting down"}.get(self._monitor.state,
                                                                    "the PC doesn't answer")
        self._pending_cycle[msg.chat_id] = self._now()
        await asyncio.to_thread(self._say, msg.chat_id, CYCLE_ASK.format(
            secs=CYCLE_OFF_SECONDS, state=state, watts=watts,
            warning=CYCLE_ONLINE_WARNING if online else ""), msg.message_id)
        return {"homelab": "cycle-asked"}

    async def _cycle(self, msg: InboundMessage) -> Dict[str, Any]:
        """Off now, back on by the plug itself after CYCLE_OFF_SECONDS; then watch the PC come up."""
        self._pending_cycle.pop(msg.chat_id, None)
        try:
            status, body = await self._plug(
                f"Switch.Set?id=0&on=false&toggle_after={CYCLE_OFF_SECONDS}")
        except (httpx.HTTPError, OSError) as exc:
            await asyncio.to_thread(self._say, msg.chat_id, CYCLE_FAILED.format(error=type(exc).__name__),
                                    msg.message_id)
            return {"homelab": "cycle-failed"}
        if status != 200:
            await asyncio.to_thread(self._say, msg.chat_id, CYCLE_FAILED.format(error=f"HTTP {status}"),
                                    msg.message_id)
            return {"homelab": "cycle-failed"}
        logger.warning("homelab: GPU PC plug power-cycled on the owner's yes")
        self._waking[msg.chat_id] = self._now()
        self._nudged.discard(msg.chat_id)
        self._cycling.add(msg.chat_id)
        await asyncio.to_thread(self._say, msg.chat_id, CYCLE_STARTED.format(secs=CYCLE_OFF_SECONDS),
                                msg.message_id)
        return {"homelab": "cycled"}

    async def _gaming_off(self, msg: InboundMessage) -> Dict[str, Any]:
        """Ask the Pi to turn the gaming PC off, then report what its script found."""
        self._pending_gaming.pop(msg.chat_id, None)
        result = self._gaming_request.with_name(GAMING_RESULT_NAME)
        try:
            result.unlink(missing_ok=True)
            self._gaming_request.write_text(str(self._now()))
        except OSError as exc:
            await asyncio.to_thread(self._say, msg.chat_id, GAMING_FAILED.format(error=type(exc).__name__),
                                    msg.message_id)
            return {"homelab": "gaming-failed"}
        outcome = await self._wait_result(result)
        word, _, detail = outcome.partition(" ")
        line = {"ok": GAMING_STARTED, "already": GAMING_ALREADY_STOPPING,
                "unreachable": GAMING_ALREADY_OFF}.get(word)
        if line is None:
            line = GAMING_FAILED.format(error=detail or word) if word else GAMING_NO_ANSWER
        await asyncio.to_thread(self._say, msg.chat_id, line, msg.message_id)
        return {"homelab": f"gaming-{word or 'no-answer'}"}

    async def _gaming_on(self, msg: InboundMessage) -> Dict[str, Any]:
        """Ask the Pi to wake the gaming PC; ``tick`` reports when it is up (or never came)."""
        self._pending_gaming.pop(msg.chat_id, None)       # a later "yes" must not turn it off again
        if self._gaming_waking:
            self._gaming_waking.setdefault(msg.chat_id, self._now())
            await asyncio.to_thread(self._say, msg.chat_id, GAMING_ALREADY_WAKING, msg.message_id)
            return {"homelab": "gaming-on-waking"}
        result = self._gaming_on_request.with_name(GAMING_ON_RESULT_NAME)
        try:
            result.unlink(missing_ok=True)
            result.with_name(GAMING_ON_DONE_NAME).unlink(missing_ok=True)
            self._gaming_on_request.write_text(str(self._now()))
        except OSError as exc:
            await asyncio.to_thread(self._say, msg.chat_id, GAMING_ON_FAILED.format(error=type(exc).__name__),
                                    msg.message_id)
            return {"homelab": "gaming-on-failed"}
        outcome = await self._wait_result(result)
        word, _, detail = outcome.partition(" ")
        line = {"sent": GAMING_WAKE_SENT, "already": GAMING_ALREADY_ON, "": GAMING_ON_NO_ANSWER}.get(
            word, GAMING_ON_FAILED.format(error=detail or word))
        await asyncio.to_thread(self._say, msg.chat_id, line, msg.message_id)
        if word == "sent":
            self._gaming_waking[msg.chat_id] = self._now()
        return {"homelab": f"gaming-on-{word or 'no-answer'}"}

    def _gaming_tick(self) -> None:
        """Tell the chats waiting on /gamingon how it ended."""
        if not self._gaming_waking:
            return
        try:
            done = self._gaming_on_request.with_name(GAMING_ON_DONE_NAME).read_text().strip()
        except OSError:
            done = ""
        for chat, asked in list(self._gaming_waking.items()):
            if done or self._now() - asked > GAMING_WAKE_TIMEOUT_SECONDS:
                del self._gaming_waking[chat]
                self._say(chat, GAMING_ONLINE if done == "up" else GAMING_WAKE_TIMEOUT)

    async def _wait_result(self, result: Path) -> str:
        """What the Pi's side wrote, or "" when nothing came in time."""
        for _ in range(GAMING_RESULT_WAIT_SECONDS):
            await self.pause(1)
            try:
                outcome = result.read_text().strip()
            except OSError:
                continue
            if outcome:
                return outcome
        return ""

    async def _sites(self, msg: InboundMessage, word: str) -> Dict[str, Any]:
        """Ask the Pi's night watch to open or close the public sites. No confirmation: both undo
        each other with one message."""
        result = self._sites_request.with_name(SITES_RESULT_NAME)
        try:
            result.unlink(missing_ok=True)
            self._sites_request.write_text(word)
            outcome = await self._wait_result(result)
            if not outcome:       # never leave an "open" lying around for a later start of the watch
                self._sites_request.unlink(missing_ok=True)
        except OSError as exc:
            await asyncio.to_thread(self._say, msg.chat_id, SITES_FAILED.format(error=type(exc).__name__),
                                    msg.message_id)
            return {"homelab": "sites-failed"}
        line = {"opened": SITES_OPENED, "closed": SITES_CLOSED, "": SITES_NO_ANSWER}.get(
            outcome, SITES_FAILED.format(error=outcome))
        await asyncio.to_thread(self._say, msg.chat_id, line, msg.message_id)
        return {"homelab": f"sites-{outcome or 'no-answer'}"}

    async def _rc(self, msg: InboundMessage) -> Dict[str, Any]:
        words = (msg.text or "").strip().lower().split()[1:]
        stop = bool(words) and words[0] == "stop"
        if stop:
            words = words[1:]
        target = RC_DIRS.get(words[0] if words else "")
        if target is None or len(words) > 1:
            await asyncio.to_thread(self._say, msg.chat_id, RC_USAGE, msg.message_id)
            return {"homelab": "rc-usage"}
        name = f"homelab-{target}"
        action = "stop" if stop else "start"
        try:
            status, body = await self._request("POST", f"/rc/{action}?dir={target}")
        except (httpx.HTTPError, OSError) as exc:
            if self._monitor.state in (PcState.OFFLINE, PcState.GOING_DOWN):
                await asyncio.to_thread(self._say, msg.chat_id, RC_PC_OFF, msg.message_id)
                return {"homelab": "rc-pc-off"}
            await asyncio.to_thread(self._say, msg.chat_id, UNREACHABLE.format(error=type(exc).__name__),
                                    msg.message_id)
            return {"homelab": "rc-unreachable"}
        if stop:
            if status == 200:
                text, result = RC_STOPPED.format(name=name), "rc-stopped"
            elif status == 404:
                text, result = RC_NOT_RUNNING.format(name=name), "rc-not-running"
            else:
                text, result = UNREACHABLE.format(error=f"HTTP {status}"), "rc-failed"
        elif status == 200 and body.get("url"):
            text, result = RC_STARTED.format(name=name, url=body["url"]), "rc-started"
        elif status == 200:
            text, result = RC_STARTED_NO_LINK.format(name=name), "rc-started"
        elif status == 409:
            suffix = " home" if target == "home" else ""
            text, result = RC_ALREADY.format(name=name, suffix=suffix), "rc-already"
        else:
            error = body.get("error") or f"HTTP {status}"
            text, result = RC_FAILED.format(name=name, error=error), "rc-failed"
        agy = await self._agy_line(action, target)
        if agy:
            text = f"{text}\n{agy}"
        await asyncio.to_thread(self._say, msg.chat_id, text, msg.message_id)
        return {"homelab": result}

    async def _agy_line(self, action: str, target: str) -> str:
        """The Antigravity line under a /homelabrc or /homelabon reply; "" when there is nothing to say
        (a listener without /agy, or a stop with no session). Never raises: Claude's reply comes first."""
        name = f"agy-{target}"
        try:
            status, body = await self._request("POST", f"/agy/{action}?dir={target}")
        except (httpx.HTTPError, OSError):
            return ""             # the PC is unreachable: Claude's line already says so
        if status == 404 and body.get("error") == "not found":
            return ""
        if action == "stop":
            return AGY_STOPPED.format(name=name) if status == 200 else ""
        if status in (200, 409) and body.get("url"):
            machine = AGY_MACHINE.format(machine=body["machine"]) if body.get("machine") else ""
            return AGY_STARTED.format(name=name, url=body["url"], machine=machine)
        error = (str(body.get("error") or f"HTTP {status}").strip().splitlines() or ["?"])[-1][:120]
        return AGY_FAILED.format(error=error)

    async def _qc(self, msg: InboundMessage) -> Dict[str, Any]:
        words = (msg.text or "").strip().lower().split()[1:]
        stop = bool(words) and words[0] == "stop"
        if stop:
            words = words[1:]
        target = RC_DIRS.get(words[0] if words else "")
        if target is None or len(words) > 1:
            await asyncio.to_thread(self._say, msg.chat_id, QC_USAGE, msg.message_id)
            return {"homelab": "qc-usage"}
        name = f"qwen-{target}"
        action = "stop" if stop else "start"
        try:
            status, body = await self._request("POST", f"/qc/{action}?dir={target}")
        except (httpx.HTTPError, OSError) as exc:
            if self._monitor.state in (PcState.OFFLINE, PcState.GOING_DOWN):
                await asyncio.to_thread(self._say, msg.chat_id, QC_PC_OFF, msg.message_id)
                return {"homelab": "qc-pc-off"}
            await asyncio.to_thread(self._say, msg.chat_id, UNREACHABLE.format(error=type(exc).__name__),
                                    msg.message_id)
            return {"homelab": "qc-unreachable"}
        if stop:
            if status == 200:
                text, result = QC_STOPPED.format(name=name), "qc-stopped"
            elif status == 404:
                text, result = QC_NOT_RUNNING.format(name=name), "qc-not-running"
            else:
                text, result = UNREACHABLE.format(error=f"HTTP {status}"), "qc-failed"
        elif status == 200 and body.get("url"):
            text = QC_STARTED.format(name=name, url=body["url"], token=body.get("token") or "")
            result = "qc-started"
        elif status == 200:
            text, result = QC_STARTED_NO_LINK.format(name=name), "qc-started"
        elif status == 409:
            # Already running: the listener returns the URL (and token) so he can still connect.
            if body.get("url"):
                text = QC_STARTED.format(name=name, url=body["url"], token=body.get("token") or "")
            else:
                suffix = " home" if target == "home" else ""
                text = QC_ALREADY.format(name=name, suffix=suffix)
            result = "qc-already"
        else:
            error = body.get("error") or f"HTTP {status}"
            text, result = QC_FAILED.format(name=name, error=error), "qc-failed"
        await asyncio.to_thread(self._say, msg.chat_id, text, msg.message_id)
        return {"homelab": result}

    async def _session_line(self, attempts: int = 1) -> str:
        """Make sure the ~/Desktop session runs and say where it is. A 409 is the session the boot
        already started (the listener sends its link); a failure right after boot is retried, since
        the boot's own start may still be running."""
        claude = await self._claude_session_line(attempts)
        agy = await self._agy_line("start", SESSION_DIR)
        return f"{claude}\n{agy}" if agy else claude

    async def _claude_session_line(self, attempts: int) -> str:
        name = f"homelab-{SESSION_DIR}"
        error = ""
        for attempt in range(attempts):
            if attempt:
                await self.pause(SESSION_RETRY_SECONDS)
            try:
                status, body = await self._request("POST", f"/rc/start?dir={SESSION_DIR}")
            except (httpx.HTTPError, OSError) as exc:
                error = type(exc).__name__
                continue
            if status in (200, 409):
                url = body.get("url")
                return SESSION_LINK.format(name=name, url=url) if url else SESSION_STARTING.format(name=name)
            error = (str(body.get("error") or f"HTTP {status}").strip().splitlines() or ["?"])[-1][:120]
        return SESSION_FAILED.format(error=error)

    async def announce_online(self, chat: str) -> None:
        """The PC asked for with /homelabon is up: say so, with its Claude session."""
        line = await self._session_line(SESSION_ATTEMPTS)
        await asyncio.to_thread(self._say, chat, f"{PC_ONLINE}\n{line}")

    def _expire_sudo(self) -> None:
        for request in self._sudo.values():
            if request["status"] == "pending" and self._now() - request["asked"] > SUDO_TTL_SECONDS:
                request["status"] = "expired"
        done = [key for key, request in self._sudo.items()
                if self._now() - request["asked"] > 4 * SUDO_TTL_SECONDS]
        for key in done:
            del self._sudo[key]

    def _sudo_match(self, msg: InboundMessage) -> Optional[Tuple[str, bool]]:
        """(request id, allowed) for "yes 1234", or a bare "yes" quoting the request."""
        match = SUDO_REPLY.match(_normalize_word(msg.text))
        if not match:
            return None
        code = match.group(2)
        if code is None:
            quoted = SUDO_QUOTED_CODE.search(msg.quoted_text or "")
            if not quoted or HOMELAB_TAG not in msg.quoted_text:
                return None
            code = quoted.group(1)
        self._expire_sudo()
        for key, request in self._sudo.items():
            if request["status"] == "pending" and request["code"] == code:
                return key, match.group(1) in SUDO_YES
        return None

    def sudo_request(self, command: str, cwd: str, origin: str) -> str:
        """Ask the owner to allow one sudo; returns the id the PC polls."""
        self._expire_sudo()
        pending = {request["code"] for request in self._sudo.values() if request["status"] == "pending"}
        code = f"{secrets.randbelow(9000) + 1000}"
        while code in pending:
            code = f"{secrets.randbelow(9000) + 1000}"
        key = secrets.token_urlsafe(12)
        self._sudo[key] = {"code": code, "command": command, "status": "pending", "asked": self._now()}
        self._say(self.default_chat(), SUDO_ASK.format(command=command, cwd=cwd or "?",
                                                         origin=origin or "?", code=code))
        return key

    def sudo_status(self, key: str) -> Optional[str]:
        self._expire_sudo()
        request = self._sudo.get(key)
        return request["status"] if request else None

    async def _sudo_answer(self, msg: InboundMessage) -> Dict[str, Any]:
        found = self._sudo_match(msg)
        if found is None:
            return {"homelab": "sudo-unknown"}
        key, allowed = found
        request = self._sudo[key]
        request["status"] = "approved" if allowed else "denied"
        template = SUDO_ALLOWED if allowed else SUDO_REFUSED
        await asyncio.to_thread(self._say, msg.chat_id, template.format(command=request["command"]),
                                msg.message_id)
        return {"homelab": "sudo-approved" if allowed else "sudo-denied"}

    def relay_update(self, text: str, final: bool) -> bool:
        """Deliver one update from the PC's shutdown script to the owner's chat."""
        chat = self.active_chat() or self.default_chat()
        sent = self._say(chat, text)
        if final:
            self._set_active("")
        return sent

    def tick(self) -> List[str]:
        """Expire what is due; returns the chats whose /homelabon wake just came up (``watch``
        announces them with their Claude session)."""
        self._gaming_tick()
        online = []
        for chat, started in list(self._waking.items()):
            if self._monitor.state is PcState.ONLINE:
                online.append(chat)
                del self._waking[chat]
                self._nudged.discard(chat)
                self._cycling.discard(chat)
            elif self._now() - started > WAKE_TIMEOUT_SECONDS:
                self._say(chat, WAKE_TIMEOUT)
                del self._waking[chat]
                self._nudged.discard(chat)
                self._cycling.discard(chat)
            elif (self._now() - started > WAKE_NUDGE_SECONDS and chat not in self._nudged
                  and self._monitor.state in (PcState.OFFLINE, PcState.GOING_DOWN)):
                # not APP_DOWN: it answers and is booting. GOING_DOWN stays until the PC answers
                # again, so after a /homelaboff it means off (2026-12-17: no nudge all morning)
                self._say(chat, CYCLE_NUDGE if chat in self._cycling else WAKE_NUDGE)
                self._nudged.add(chat)
        stale = [chat for chat, asked in self._pending.items()
                 if self._now() - asked > CONFIRM_TTL_SECONDS]
        for chat in stale:
            del self._pending[chat]
        brute_stale = [chat for chat, asked in self._pending_bruteforce.items()
                       if self._now() - asked > CONFIRM_TTL_SECONDS]
        for chat in brute_stale:
            del self._pending_bruteforce[chat]
        for chat in [c for c, asked in self._pending_cycle.items() if self._now() - asked > CONFIRM_TTL_SECONDS]:
            del self._pending_cycle[chat]
        return online

    async def watch(self, stop: asyncio.Event, interval: float = 10.0) -> None:
        """Report wake results and drop expired confirmations until *stop* is set."""
        while not stop.is_set():
            for chat in await asyncio.to_thread(self.tick):
                # its own task: a retry after boot must not hold up the other checks
                asyncio.create_task(self.announce_online(chat))
            try:
                await asyncio.wait_for(stop.wait(), timeout=interval)
            except asyncio.TimeoutError:
                pass
