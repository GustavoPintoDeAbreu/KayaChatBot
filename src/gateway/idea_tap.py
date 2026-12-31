"""The owner's ``/idea`` messages go to the idea pipeline, not to Kaya.

The idea pipeline (~/Desktop/idea-pipeline) turns a feature idea sent from the
phone into a planned, implemented draft PR. It talks to its owner over Kaya's
WhatsApp session, because that session is the only one the lab has and must
stay the only one. This tap is where the two are kept apart: a message it
claims is never journaled, never forwarded to the PC, never answered offline
and so never becomes something "the group said" in Kaya's memory.

It claims, in DMs only:

- the owner's ``/idea`` messages (new idea, ``/idea list``, ``/idea pending``, answers);
- the owner's replies that quote one of the pipeline's ``💡[idea-N]`` messages,
  which is how questions get answered;
- the pipeline's own ``💡[idea-`` messages coming back as ``from_me`` echoes,
  which are dropped rather than written into Kaya's DM history.

The quoted body is not always in WAHA's payload, which is why the ``/idea N
<answer>`` form exists as well.

Photos (2026-11-24): a photo sent with a ``/idea`` caption, or an earlier photo the ``/idea`` message
replies to (found in the journal, where Kaya's messages keep their media for a week), goes along
as ``images`` (base64, at most ``MAX_IMAGES``). The pipeline shows them to Claude, or has the local
vision model describe them for a planner that cannot see.

Voice notes (2026-12-31): a voice note that replies to a ``💡[idea-N]`` message goes along as
``audio_b64``, and the pipeline transcribes it. Before that only its (empty) text went, so a spoken
answer got the help text back. ``audio_missing`` says the recording could not be fetched.
"""
from __future__ import annotations

import base64
import logging
from dataclasses import dataclass, field
from typing import Any, Awaitable, Callable, Dict, Mapping, Optional, Sequence, Set, Tuple

import httpx

from src.chat.whatsapp_adapter import InboundMessage, _phone_from_alt

logger = logging.getLogger(__name__)

IDEA_TAG = "💡[idea-"
OFFLINE_TEXT = ("💡 A caixa de ideias está desligada agora; a ideia não foi guardada. "
                "Manda outra vez mais tarde.")
# `/ideas` was dropped on 2026-10-18 (the listing is `/idea list`); it is Kaya's again.
_COMMANDS = ("/idea",)
MAX_IMAGES = 4

Post = Callable[[str, Dict[str, Any], Dict[str, str]], Awaitable[int]]


@dataclass
class IdeaTap:
    """Decides which messages belong to the idea pipeline and hands them over."""

    inbox_url: str
    token: str
    owner_numbers: Set[str]
    post: Optional[Post] = None
    _warned: Set[str] = field(default_factory=set)

    @classmethod
    def from_env(cls, environ: Mapping[str, str]) -> Optional["IdeaTap"]:
        """The tap, or None when IDEA_INBOX_URL is unset (the tap is off)."""
        url = environ.get("IDEA_INBOX_URL", "").rstrip("/")
        if not url:
            return None
        owners = {_phone_from_alt(number.strip().lstrip("+")) for number in
                  environ.get("IDEA_OWNER_NUMBERS", "").split(",") if number.strip()}
        if not owners:
            logger.error("IDEA_INBOX_URL is set but IDEA_OWNER_NUMBERS is empty: the tap claims nothing")
        return cls(url, environ.get("IDEA_INBOX_TOKEN", ""), owners)

    def _is_owner(self, msg: InboundMessage) -> bool:
        """Whether the sender is the owner, however WhatsApp addressed them."""
        candidates = {_phone_from_alt(msg.sender_phone), _phone_from_alt(msg.sender_id)}
        return bool((candidates - {""}) & self.owner_numbers)

    def classify(self, msg: InboundMessage) -> Optional[str]:
        """``"idea"`` to forward, ``"echo"`` to drop, None to leave for Kaya."""
        if msg.is_group:
            return None
        text = (msg.text or "").strip()
        if msg.from_me:
            return "echo" if text.startswith(IDEA_TAG) else None
        if not self._is_owner(msg):
            return None
        first = text.split(maxsplit=1)[0].lower() if text else ""
        if first in _COMMANDS or (msg.quoted_text or "").lstrip().startswith(IDEA_TAG):
            return "idea"
        return None

    def payload(self, msg: InboundMessage, images: Sequence[Tuple[bytes, str]] = (),
                missing: int = 0, audio: bytes = b"", mime: str = "",
                audio_missing: bool = False) -> Dict[str, Any]:
        """What the inbox stores: enough to answer, plus the idea's photos or voice note."""
        body = {"message_id": msg.message_id, "chat_id": msg.chat_id,
                "sender": _phone_from_alt(msg.sender_phone) or _phone_from_alt(msg.sender_id),
                "text": msg.text, "quoted_text": msg.quoted_text,
                "reply_to_id": msg.reply_to_id, "timestamp": msg.timestamp}
        if images:
            body["images"] = [{"b64": base64.b64encode(data).decode("ascii"), "mime": mime}
                              for data, mime in list(images)[:MAX_IMAGES]]
        if missing:
            body["images_missing"] = missing
        if audio:
            body["audio_b64"] = base64.b64encode(audio).decode("ascii")
            body["audio_mime"] = mime or msg.media_mimetype
        if audio_missing:
            body["audio_missing"] = True
        return body

    async def forward(self, msg: InboundMessage, images: Sequence[Tuple[bytes, str]] = (),
                      missing: int = 0, audio: bytes = b"", mime: str = "",
                      audio_missing: bool = False) -> bool:
        """POST the message to the inbox. False when the inbox did not take it."""
        headers = {"X-Idea-Token": self.token} if self.token else {}
        try:
            body = self.payload(msg, images, missing, audio, mime, audio_missing)
            status = await (self.post or _http_post)(f"{self.inbox_url}/ingest", body, headers)
        except (httpx.HTTPError, OSError) as exc:
            logger.warning("idea inbox unreachable for %s: %s", msg.message_id, exc)
            return False
        if status >= 400:
            logger.warning("idea inbox refused %s: HTTP %d", msg.message_id, status)
            return False
        return True

    def should_warn(self, msg: InboundMessage) -> bool:
        """Say "inbox offline" once per message, whatever WAHA redelivers."""
        if msg.message_id in self._warned:
            return False
        if len(self._warned) > 1000:
            self._warned.clear()
        self._warned.add(msg.message_id)
        return True


async def _http_post(url: str, body: Dict[str, Any], headers: Dict[str, str]) -> int:
    """The real POST, with a short timeout: the webhook must not stall on it."""
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.post(url, json=body, headers=headers)
        return response.status_code
