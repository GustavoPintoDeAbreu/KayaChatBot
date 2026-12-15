"""
Sender identity resolution for WhatsApp message extraction.

Maps raw sender names from WhatsApp exports to canonical group member names
using a priority chain:

  1. Config manual overrides (highest priority — handles raw sender strings
     that cannot be matched by name tokens alone).
  2. Exact alias match (case-insensitive).
  3. Token match — each whitespace-delimited word in the sender name is
     checked against all member aliases.  Handles full names like
     "João Gil" (token "Gil" → member "Gil") or
     "Rafael Beirão Chamusca" (token "Chamusca" → member "Chamusca").
  4. If no member match is found the original sender name is returned so
     that non-group participants are preserved as-is.
"""

import json
from pathlib import Path
from typing import Dict, Optional, Set


class SenderResolver:
    """Resolve raw sender names to canonical group member names."""

    def __init__(
        self,
        members_file: Path,
        sender_aliases: Optional[Dict[str, str]] = None,
    ):
        """
        Parameters
        ----------
        members_file:
            Path to ``group_members.json``.
        sender_aliases:
            Manual override map — key is the raw sender name exactly as it
            appears in the source data, value is the canonical member name
            (e.g. ``"Gil João"`` → ``"Gil"``).  Keys are matched
            case-sensitively against the raw sender string.
        """
        self._overrides: Dict[str, str] = sender_aliases or {}
        self._canonical_names: Set[str] = set()
        # alias_lowercase → canonical_name  (built from group_members.json)
        self._alias_lookup: Dict[str, str] = {}
        self._load_members(members_file)

    # ------------------------------------------------------------------
    # Internal helpers
    # ------------------------------------------------------------------

    def _load_members(self, members_file: Path) -> None:
        with open(members_file, "r", encoding="utf-8") as fh:
            data = json.load(fh)
        # Support both plain list format and {"members": [...]} dict format
        members_list = data if isinstance(data, list) else data.get("members", [])
        for member in members_list:
            name: str = member["name"]
            self._canonical_names.add(name)
            # Canonical name itself as a lookup token
            self._alias_lookup[name.lower()] = name
            for alias in member.get("aliases", []):
                self._alias_lookup[alias.lower()] = name

    # ------------------------------------------------------------------
    # Public API
    # ------------------------------------------------------------------

    def resolve(self, raw_sender: str) -> str:
        """
        Resolve *raw_sender* to a canonical member name.

        Returns
        -------
        str
            The canonical member name when a match is found, otherwise the
            *raw_sender* string unchanged (non-group participants are
            preserved for context).
        """
        if not raw_sender:
            return raw_sender

        # 1. Config override
        if raw_sender in self._overrides:
            return self._overrides[raw_sender]

        # 2. Exact alias match (case-insensitive, stripped)
        sender_lower = raw_sender.lower().strip()
        if sender_lower in self._alias_lookup:
            return self._alias_lookup[sender_lower]

        # 3. Token match — each word of the name checked against aliases
        tokens = sender_lower.split()
        matches: Set[str] = set()
        for token in tokens:
            if token in self._alias_lookup:
                matches.add(self._alias_lookup[token])

        if len(matches) == 1:
            # Unambiguous single-member match
            return matches.pop()

        # 4. A display name the chat export cut short: "Ricardo Alber" is the
        #    alias "ricardo alberto". Only a multi-word name long enough not to be
        #    a coincidence, and only when it starts exactly one member's alias.
        if not matches and " " in sender_lower and len(sender_lower) >= 8:
            prefixed = {name for alias, name in self._alias_lookup.items()
                        if alias.startswith(sender_lower)}
            if len(prefixed) == 1:
                return prefixed.pop()

        # Ambiguous (multiple members match) or no tokens matched — return
        # the raw name so non-member senders are preserved as-is.
        return raw_sender

    def is_member(self, name: str) -> bool:
        """Return True if *name* is a known canonical group member (case-insensitive)."""
        name_lower = name.lower()
        return any(n.lower() == name_lower for n in self._canonical_names)

    def unresolved_senders(self, log_dir) -> Dict[str, int]:
        """Sender names in the message logs that resolve to no member.

        A sender the resolver cannot place is a mapping waiting to be added, and
        until it is, that person's messages are invisible to RAG person-filtering
        and would become a phantom profile the moment anything extracts facts.
        "Tomas Carnall" sat in that state for months with no symptom.

        Reports; never changes behaviour. Genuine outsiders show up here too,
        which is the point — the list is short enough to eyeball.
        """
        import json as _json
        from collections import Counter
        from pathlib import Path as _Path

        directory = _Path(log_dir)
        if not directory.exists():
            return {}

        counts: Counter = Counter()
        for path in sorted(directory.glob("*.jsonl")):
            try:
                with open(path, "r", encoding="utf-8") as handle:
                    for line in handle:
                        sender = (_json.loads(line) or {}).get("sender", "")
                        if sender and not self.is_member(self.resolve(sender)):
                            counts[sender] += 1
            except Exception:  # noqa: BLE001 — a startup hint is never worth a crash
                continue
        return dict(counts)
