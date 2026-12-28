"""Who asked the public site for what: one JSON line per request, on the Pi only (2026-12-28).

uvicorn's own log shows only the tunnel's address and is lost on every deploy, so after a break-in
attempt there was nothing to look back at. This file lives in the data volume and is capped at
``KEEP`` files of ``MAX_BYTES`` (about a month); the oldest lines fall off. Never sent anywhere.
"""
from __future__ import annotations

import json
import logging
from logging.handlers import RotatingFileHandler
from pathlib import Path

from fastapi import Request

MAX_BYTES = 2_000_000
KEEP = 5


class VisitLog:
    def __init__(self, path: str):
        Path(path).parent.mkdir(parents=True, exist_ok=True)
        self._handler = RotatingFileHandler(path, maxBytes=MAX_BYTES, backupCount=KEEP - 1,
                                            encoding="utf-8", delay=True)

    def add(self, request: Request, status: int, now: float) -> None:
        line = json.dumps({
            "ts": round(now, 1),
            "ip": (request.headers.get("cf-connecting-ip")
                   or (request.client.host if request.client else ""))[:45],
            "method": request.method[:10], "path": str(request.url.path)[:300], "status": status,
            "agent": request.headers.get("user-agent", "")[:200]}, ensure_ascii=True)
        self._handler.handle(logging.LogRecord("visits", logging.INFO, "", 0, line, None, None))
