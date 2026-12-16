"""Stats asked in the group's own words: the model plans, code counts.

``member_stats.parse_request`` reads one metric with keyword patterns. On
2026-12-16 "qual é o top 5 de pessoas com mais mensagens e quem escreve os
maiores testamentos em média?" lost its first half, and anything the patterns
never listed ("quem manda mais mensagens ao fim de semana?", "a que horas é que
o grupo fala mais?") could not be answered at all.

So the model reads the question and writes a small JSON plan from fixed building
blocks:
- the base metrics ``member_stats`` counts;
- or a metric of its own: a count (messages, words, or occurrences of terms),
  filters (terms, hours, weekdays, kinds of message, length), a form (total,
  share of each one's messages, per message) and a grouping (member, hour,
  weekday, month, year);
- or one member's card.

Code validates the plan and runs it over the same rows. The model never writes a
number and never writes code: a plan is data, and what it cannot express is
dropped, not guessed. A plan that does not parse falls back to the keyword parser.
Stdlib only, like ``member_stats``.
"""
from __future__ import annotations

import json
import re
import time
from collections import Counter
from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path
from typing import Any, Callable, Dict, Iterable, List, Optional, Sequence, Tuple
from zoneinfo import ZoneInfo

from src.chat import member_stats as ms
from src.chat import tally

MAX_QUERIES = 4
MAX_TERMS = 12
MAX_TOP = 30
MAX_BUCKETS = 31
CONVERSATION_GAP = 3 * 3600
PLAN_TOKENS = 400

# What the planner may ask for, described for it. A "*" marks what only the live
# log has (since the bot started logging): the export before it has no media,
# mentions or replies.
BASE_METRICS = {
    "messages": "messages sent (most active, talks most, spams)",
    "words": "words written in total",
    "avg_words": "average words per message: who writes the longest messages ('testamentos')",
    "photos": "photos sent*",
    "stickers": "stickers sent*",
    "voice": "voice notes sent*",
    "links": "messages with a link",
    "night": "share of their messages sent between midnight and 6 a.m. (night owls)",
    "laughs": "messages laughing (ahah, kkk, lol, 😂)",
    "swears": "swear words",
    "questions": "messages asking a question",
    "mentioned": "times @-mentioned by the others*",
    "replies_received": "replies their messages got*",
    "to_kaya": "times they talked to Kaya*",
}
KINDS = {
    "photo": "a photo*",
    "sticker": "a sticker*",
    "voice": "a voice note*",
    "media": "any photo, sticker, voice note, video or document*",
    "link": "has a link",
    "question": "asks a question",
    "laugh": "laughs (ahah, kkk, lol, 😂)",
    "swear": "has a swear word",
    "emoji": "has an emoji",
    "caps": "written in CAPITALS (shouting)",
    "to_kaya": "talks to Kaya*",
    "conversation_start": "the first message after 3 hours of silence in its chat (starts a conversation)",
}
LIVE_KINDS = {"photo", "sticker", "voice", "media", "to_kaya"}
KIND_LABELS = {
    "photo": "fotos", "sticker": "stickers", "voice": "áudios", "media": "fotos, stickers, áudios ou vídeos",
    "link": "com links", "question": "com perguntas", "laugh": "a rir", "swear": "com palavrões",
    "emoji": "com emojis", "caps": "em maiúsculas", "to_kaya": "para a Kaya", "conversation_start": "que começam uma conversa",
}
# A base metric asked with filters or another grouping is the custom metric that
# means the same: (count, form, kinds, hours).
AS_CUSTOM = {
    "messages": ("messages", "total", [], None),
    "words": ("words", "total", [], None),
    "avg_words": ("words", "per_message", [], None),
    "photos": ("messages", "total", ["photo"], None),
    "stickers": ("messages", "total", ["sticker"], None),
    "voice": ("messages", "total", ["voice"], None),
    "links": ("messages", "total", ["link"], None),
    "laughs": ("messages", "total", ["laugh"], None),
    "swears": ("messages", "total", ["swear"], None),
    "questions": ("messages", "total", ["question"], None),
    "to_kaya": ("messages", "total", ["to_kaya"], None),
    "night": ("messages", "share", [], (0, 6)),
}
BY = ("member", "hour", "weekday", "month", "year")
PERIOD_WORDS = {
    "today": "hoje", "yesterday": "ontem", "this_week": "esta semana", "last_week": "semana passada",
    "this_month": "este mes", "last_month": "mes passado", "this_year": "este ano",
    "last_year": "ano passado",
}
WEEKDAYS = {
    "mon": 0, "monday": 0, "seg": 0, "segunda": 0, "tue": 1, "tuesday": 1, "ter": 1, "terca": 1,
    "wed": 2, "wednesday": 2, "qua": 2, "quarta": 2, "thu": 3, "thursday": 3, "qui": 3, "quinta": 3,
    "fri": 4, "friday": 4, "sex": 4, "sexta": 4, "sat": 5, "saturday": 5, "sab": 5, "sabado": 5,
    "sun": 6, "sunday": 6, "dom": 6, "domingo": 6,
}
_EMOJI = re.compile("[\U0001F300-\U0001FAFF☀-➿]")
_FENCE = re.compile(r"```(?:json)?")


class PlanError(ValueError):
    """The model's plan cannot be run; the keyword parser answers instead."""


class Unsupported(PlanError):
    """The planner says the question cannot be counted from the log; the reply says so."""


@dataclass
class Query:
    kind: str                                   # ranking | custom | card | overview
    metric: str = "messages"                    # ranking: a base metric
    member: str = ""                            # card
    count: str = "messages"                     # custom: messages | words | terms
    form: str = "total"                         # custom: total | share | per_message
    terms: List[str] = field(default_factory=list)
    hours: Optional[Tuple[int, int]] = None
    weekdays: List[int] = field(default_factory=list)
    kinds: List[str] = field(default_factory=list)
    min_words: Optional[int] = None
    max_words: Optional[int] = None
    by: str = "member"
    members: List[str] = field(default_factory=list)
    order: str = "desc"                         # desc | asc | time
    top: Optional[int] = ms.DEFAULT_TOP
    period: ms.Period = field(default_factory=lambda: ms.Period(None, None, "desde sempre"))
    channel_only: bool = False
    missing: List[str] = field(default_factory=list)

    @property
    def metric_id(self) -> str:
        if self.kind == "custom":
            return f"custom:{self.count}/{self.form}/{self.by}"
        return self.kind if self.kind in ("card", "overview") else self.metric


# --------------------------------------------------------------------------
# The plan
# --------------------------------------------------------------------------

def planner_system(member_names: Sequence[Tuple[str, Sequence[str]]], today: datetime) -> str:
    """The planner's instructions, built from the building blocks above."""
    metrics = "\n".join(f"- {key}: {text}" for key, text in BASE_METRICS.items())
    kinds = "\n".join(f"- {key}: {text}" for key, text in KINDS.items())
    names = ", ".join(name for name, _aliases in member_names) or "(unknown)"
    return f"""You plan answers to a WhatsApp group's questions about its own activity.
Code counts every message of the group's history; you only decide WHAT to count.
Reply with ONE JSON object and nothing else: {{"queries": [ ... ]}}, 1 to {MAX_QUERIES} queries,
one per thing asked. Never write numbers you think are the answer.

Today is {today.strftime('%Y-%m-%d')} ({today.strftime('%A')}). Members: {names}.
"me"/"eu"/"minhas" is the person asking.

A query is ONE of:
1. A base metric ranked across members: {{"metric": "<key>"}}
{metrics}
2. A metric of your own, when no base metric fits:
   {{"count": "messages"|"words"|"terms",
    "where": {{"terms": [words or phrases, with spelling variants],
              "hours": [from, to] (local, to exclusive; [22, 2] wraps midnight),
              "weekdays": ["mon".."sun"], "kinds": [kind, ...],
              "min_words": n, "max_words": n}},
    "as": "total"|"share"|"per_message"|"per_day",
    "by": "member"|"hour"|"weekday"|"month"|"year"}}
   count "terms" counts occurrences of where.terms. as "share" is the % of each one's
   messages that match; "per_message" is average words of the matching messages (count
   words) or occurrences per 100 messages (count terms); "per_day" divides by the days in the
   period. A base metric also takes "as" and "where" (e.g. messages per day). by other than "member" gives the
   whole group's (or the named members') activity per hour, weekday, month or year.
   Kinds:
{kinds}
3. One member's full stats card: {{"card": "<member>"}} (for "stats do X", "as minhas stats").

Optional on any ranking: "top": n (default 5; null = everyone), "order": "desc"|"asc"
(asc = least), or "time" (chronological, for by month/year), "members": [names] (only
these, e.g. comparing two people), "period": "all" (default) | "today" | "yesterday" |
"this_week" | "last_week" | "this_month" | "last_month" | "this_year" | "last_year" | a year
like 2024 | {{"from": "YYYY-MM-DD", "to": "YYYY-MM-DD"}}, "channel": "this" (only when they say
this channel/chat; default the whole community).
Set a period only when the question (or the thread it follows) names one.
* = only counted since the bot started logging.
If something asked cannot be counted from who wrote what and when (reply speed, who is
right, feelings, anything outside the chat), leave it out; if nothing can be counted, reply
{{"queries": [], "unsupported": "<what cannot be counted, in Portuguese>"}}.

Examples:
Q: qual é o top 5 de pessoas com mais mensagens e quem escreve os maiores testamentos em média?
{{"queries": [{{"metric": "messages", "top": 5}}, {{"metric": "avg_words", "top": 3}}]}}
Q: quem é que manda mais mensagens ao fim de semana?
{{"queries": [{{"count": "messages", "where": {{"weekdays": ["sat", "sun"]}}}}]}}
Q: quem é que diz mais bom dia, em percentagem?
{{"queries": [{{"count": "messages", "where": {{"terms": ["bom dia", "bom diaa", "bomdia"]}}, "as": "share"}}]}}
Q: a que horas é que o grupo fala mais?
{{"queries": [{{"count": "messages", "by": "hour", "top": 5}}]}}
Q: em que ano é que falámos mais? e quem falou mais em 2021?
{{"queries": [{{"count": "messages", "by": "year"}}, {{"metric": "messages", "period": 2021}}]}}
Q: como é que a atividade do grupo evoluiu por mês este ano?
{{"queries": [{{"count": "messages", "by": "month", "order": "time", "period": "this_year"}}]}}
Q: quantas mensagens por dia manda cada um?
{{"queries": [{{"metric": "messages", "as": "per_day"}}]}}
Q: quem é que responde mais depressa?
{{"queries": [], "unsupported": "a rapidez das respostas"}}
Q: quem é que fala menos?
{{"queries": [{{"metric": "messages", "order": "asc"}}]}}
Q: Gil vs Rafa, quem manda mais stickers e áudios este ano?
{{"queries": [{{"metric": "stickers", "members": ["Gil", "Rafa"], "period": "this_year"}}, {{"metric": "voice", "members": ["Gil", "Rafa"], "period": "this_year"}}]}}
Q: quem é que começa mais conversas de manhã?
{{"queries": [{{"count": "messages", "where": {{"kinds": ["conversation_start"], "hours": [6, 12]}}}}]}}
Q: stats do Gil
{{"queries": [{{"card": "Gil"}}]}}
Q (after a ranking of messages): e só este mês?
{{"queries": [{{"metric": "messages", "period": "this_month"}}]}}"""


def plan(generate: Callable[[List[Dict[str, str]], int], str], message: str, query: str,
         speaker: str, member_names: Sequence[Tuple[str, Sequence[str]]],
         recent_lines: Optional[Sequence[str]], tz: ZoneInfo,
         now: Optional[datetime] = None) -> Tuple[List[Query], str]:
    """(queries, the model's raw plan) for one question. Raises PlanError."""
    local = (now or datetime.now(tz)).astimezone(tz)
    thread = ""
    if recent_lines:
        thread = "Recent conversation:\n" + "\n".join(list(recent_lines)[-6:]) + "\n\n"
    reading = f"\n(The router read it as: {query})" if query and query.strip() != message.strip() else ""
    asker = f", asked by {speaker}" if speaker else ""
    raw = generate([
        {"role": "system", "content": planner_system(member_names, local)},
        {"role": "user", "content": f"{thread}Question{asker}:\n{message}{reading}"},
    ], PLAN_TOKENS)
    return from_plan(parse_json(raw), member_names, speaker, tz, local), raw or ""


def parse_json(raw: str) -> Any:
    """The first JSON object in the model's reply; fences and chatter around it ignored."""
    text = _FENCE.sub("", raw or "")
    start, end = text.find("{"), text.rfind("}")
    if start < 0 or end <= start:
        raise PlanError("no JSON object")
    try:
        return json.loads(text[start:end + 1])
    except ValueError as exc:
        raise PlanError(f"bad JSON: {exc}") from exc


def from_plan(data: Any, member_names: Sequence[Tuple[str, Sequence[str]]], speaker: str,
              tz: ZoneInfo, now: Optional[datetime] = None) -> List[Query]:
    """Validated queries from a plan (the model's, or a tool caller's). Anything
    outside the building blocks is dropped; a plan with nothing left raises."""
    if isinstance(data, dict):
        items = data.get("queries", [data])
    elif isinstance(data, list):
        items = data
    else:
        raise PlanError("a plan is an object or a list")
    if not isinstance(items, list):
        raise PlanError("queries is not a list")
    if not items and isinstance(data, dict) and data.get("unsupported"):
        raise Unsupported(" ".join(str(data["unsupported"]).split())[:160])
    resolve = _member_lookup(member_names, speaker)
    queries = []
    for item in items[:MAX_QUERIES]:
        if isinstance(item, dict):
            query = _query(item, resolve, tz, now)
            if query is not None:
                queries.append(query)
    if not queries:
        raise PlanError("no usable query")
    return queries


def _member_lookup(member_names: Sequence[Tuple[str, Sequence[str]]], speaker: str):
    table: Dict[str, str] = {}
    for name, aliases in member_names:
        for alias in (name, *aliases):
            table.setdefault(ms._fold(alias).strip(), name)
    selves = {"me", "eu", "mim", "myself", "i", "speaker", "asker"}

    def resolve(raw: Any) -> Tuple[Optional[str], str]:
        text = ms._fold(str(raw or "")).strip()
        if text in selves and speaker:
            return speaker, ""
        if text in table:
            return table[text], ""
        return None, str(raw or "").strip()[:40]
    return resolve


def _int(value: Any, low: int, high: int) -> Optional[int]:
    try:
        number = int(value)
    except (TypeError, ValueError):
        return None
    return number if low <= number <= high else None


def _period(value: Any, tz: ZoneInfo, now: Optional[datetime]) -> ms.Period:
    if value in (None, "", "all", "always", "desde sempre"):
        return ms.Period(None, None, "desde sempre")
    if isinstance(value, dict):
        start = _date(value.get("from"), tz)
        end = _date(value.get("to"), tz)
        if start is None and end is None:
            return ms.Period(None, None, "desde sempre")
        end_ts = end.timestamp() + 86400 if end else None
        label = (f"de {start.strftime('%d/%m/%Y')} a {end.strftime('%d/%m/%Y')}" if start and end else
                 f"desde {start.strftime('%d/%m/%Y')}" if start else f"até {end.strftime('%d/%m/%Y')}")
        return ms.Period(start.timestamp() if start else None, end_ts, label)
    year = _int(value, 2000, 2100)
    if year is not None:
        return ms.parse_period(f"em {year}", tz, now)
    words = PERIOD_WORDS.get(str(value).strip().lower())
    if words:
        return ms.parse_period(words, tz, now)
    raise PlanError(f"unknown period {value!r}")


def _date(value: Any, tz: ZoneInfo) -> Optional[datetime]:
    if not value:
        return None
    try:
        return datetime.strptime(str(value)[:10], "%Y-%m-%d").replace(tzinfo=tz)
    except ValueError as exc:
        raise PlanError(f"bad date {value!r}") from exc


def _top(item: Dict[str, Any]) -> Optional[int]:
    if "top" in item and item["top"] is None:
        return None
    top = _int(item.get("top", ms.DEFAULT_TOP), 1, 100)
    return min(top, MAX_TOP) if top is not None else ms.DEFAULT_TOP


def _query(item: Dict[str, Any], resolve, tz: ZoneInfo, now: Optional[datetime]) -> Optional[Query]:
    try:
        period = _period(item.get("period"), tz, now)
    except PlanError:
        return None
    channel_only = str(item.get("channel") or "").lower() in ("this", "here", "aqui", "este")
    if item.get("card"):
        name, unknown = resolve(item["card"])
        return Query(kind="card", member=name or "", period=period, channel_only=channel_only,
                     missing=[unknown] if unknown else [])
    members, missing = [], []
    for raw in item.get("members") or []:
        name, unknown = resolve(raw)
        if name and name not in members:
            members.append(name)
        elif unknown:
            missing.append(unknown)
    order = str(item.get("order") or "desc").lower()
    order = order if order in ("desc", "asc", "time") else "desc"
    by = str(item.get("by") or "member").lower()
    by = by if by in BY else "member"
    base = dict(top=_top(item), members=members, order=order, period=period,
                channel_only=channel_only, missing=missing, by=by)
    where = item.get("where") if isinstance(item.get("where"), dict) else {}
    filters = _filters(where)
    metric = str(item.get("metric") or "").strip()
    asked_form = str(item.get("as") or "").lower()
    if metric:
        if metric in KINDS and metric not in BASE_METRICS:
            # A kind named as a metric ("emoji"): count the messages of that kind.
            filters["kinds"] = sorted(set(filters["kinds"]) | {metric})
            metric = ""
        elif metric not in BASE_METRICS:
            return None
    if metric:
        reshaped = asked_form in ("share", "per_day") or (asked_form == "per_message" and metric != "messages")
        if not any(filters.values()) and by == "member" and not reshaped:
            base.pop("by")
            return Query(kind="ranking", metric=metric, **base)
        if metric not in AS_CUSTOM:
            # Mentions and replies come from other rows: no filters on them.
            base.pop("by")
            return Query(kind="ranking", metric=metric, **base)
        count, form, kinds, hours = AS_CUSTOM[metric]
        if asked_form in ("share", "per_day", "per_message") and form == "total":
            form = asked_form if not (asked_form == "share" and count != "messages") else "per_message"
        filters["kinds"] = sorted(set(filters["kinds"]) | set(kinds))
        filters["hours"] = filters["hours"] or hours
        return Query(kind="custom", count=count, form=form, **filters, **base)
    count = str(item.get("count") or "messages").lower()
    if count not in ("messages", "words", "terms"):
        return None
    if count == "terms" and not filters["terms"]:
        return None
    form = str(item.get("as") or "total").lower()
    form = form if form in ("total", "share", "per_message", "per_day") else "total"
    if form == "share" and count != "messages":
        form = "per_message"
    return Query(kind="custom", count=count, form=form, **filters, **base)


def _filters(where: Dict[str, Any]) -> Dict[str, Any]:
    terms = []
    for term in where.get("terms") or []:
        folded = " ".join(ms._fold(str(term)).split())[:40]
        if folded and folded not in terms:
            terms.append(folded)
    hours = None
    raw_hours = where.get("hours")
    if isinstance(raw_hours, (list, tuple)) and len(raw_hours) == 2:
        start, end = _int(raw_hours[0], 0, 24), _int(raw_hours[1], 0, 24)
        if start is not None and end is not None and start != end:
            hours = (start % 24, end % 24 if end != 24 else 24)
    weekdays = []
    for day in where.get("weekdays") or []:
        number = _int(day, 0, 6) if isinstance(day, int) else WEEKDAYS.get(ms._fold(str(day))[:9])
        if number is None:
            number = WEEKDAYS.get(ms._fold(str(day))[:3])
        if number is not None and number not in weekdays:
            weekdays.append(number)
    kinds = [kind for kind in (where.get("kinds") or []) if kind in KINDS]
    return {"terms": terms[:MAX_TERMS], "hours": hours, "weekdays": sorted(weekdays),
            "kinds": sorted(set(kinds)), "min_words": _int(where.get("min_words"), 0, 10000),
            "max_words": _int(where.get("max_words"), 0, 10000)}


# --------------------------------------------------------------------------
# Counting a custom metric, message by message
# --------------------------------------------------------------------------

@dataclass(slots=True)
class Record:
    sender: str
    ts: float
    hour: int
    weekday: int
    month: str
    year: int
    text: str
    words: int
    kinds: frozenset
    live: bool


_CACHE: Dict[Tuple, Tuple[float, Tuple[List[Record], Optional[float]]]] = {}


def records(config: Dict[str, Any], scope: str = "shared", chat_id: Optional[str] = None,
            resolver: Any = None, log_dir: Optional[Path] = None,
            archive: Any = "default") -> Tuple[List[Record], Optional[float]]:
    """Every member's message as a record, and when the live log starts.

    Same rows, scope and senders as ``member_stats.compute``; a conversation start
    is read over every row of the chat, the bot's and non-members' included,
    before they are dropped.
    """
    tz = ms._timezone(config)
    scope = scope or "shared"
    if archive == "default":
        archive = tally.archive_path(config) if scope == "shared" else None
    files = [*tally._iter_log_files(scope, log_dir), archive, ms._members_path(config)]
    key = (ms._file_key(files), scope, chat_id, id(resolver) if resolver is not None else None)
    cached = _CACHE.get(key)
    if cached and time.time() - cached[0] < ms._CACHE_SECONDS:
        return cached[1]
    if resolver is None:
        resolver = tally.load_resolver(config)
    live, exported, first_chat = ms.scoped_rows(config, scope, chat_id, log_dir, archive)
    canonical, is_member = ms.identity(resolver)
    result: List[Record] = []
    last_in_chat: Dict[str, float] = {}
    for row, is_live in [*((row, False) for row in exported), *((row, True) for row in live)]:
        ts = ms._epoch(row.get("timestamp"), tz)
        if ts is None:
            continue
        chat = str(row.get("chat_id") or first_chat or "export") if is_live else str(first_chat or "export")
        previous = last_in_chat.get(chat)
        last_in_chat[chat] = ts
        sender = canonical(str(row.get("sender") or ""))
        if not is_member(sender):
            continue
        text = str(row.get("text") or "")
        bare = ms._MEDIA.sub(" ", text)
        folded = ms._fold(bare)
        kinds = set()
        if previous is None or ts - previous >= CONVERSATION_GAP:
            kinds.add("conversation_start")
        if ms._URL.search(text):
            kinds.add("link")
        if "?" in ms._URL.sub(" ", bare):
            kinds.add("question")
        if ms._LAUGH.search(folded) or ms._LAUGH.search(bare):
            kinds.add("laugh")
        if ms._SWEAR.search(folded):
            kinds.add("swear")
        if _EMOJI.search(bare):
            kinds.add("emoji")
        letters = [char for char in ms._URL.sub(" ", bare) if char.isalpha()]
        if len(letters) >= 4 and sum(char.isupper() for char in letters) >= 0.8 * len(letters):
            kinds.add("caps")
        if is_live:
            if ms._PHOTO.search(text):
                kinds.add("photo")
            if ms._STICKER.search(text):
                kinds.add("sticker")
            if row.get("media") == "audio" or ms._VOICE.search(text):
                kinds.add("voice")
            if ms._MEDIA.search(text) or row.get("media"):
                kinds.add("media")
            if "@kaya" in ms._fold(text) or row.get("reply_to_bot"):
                kinds.add("to_kaya")
        local = datetime.fromtimestamp(ts, tz)
        result.append(Record(sender=sender, ts=ts, hour=local.hour, weekday=local.weekday(),
                             month=f"{local.year}-{local.month:02d}", year=local.year,
                             text=f" {' '.join(folded.split())} ", words=len(bare.split()),
                             kinds=frozenset(kinds), live=is_live))
    live_since = ms._epoch(live[0].get("timestamp"), tz) if live else None
    if len(_CACHE) > 8:
        _CACHE.clear()
    _CACHE[key] = (time.time(), (result, live_since))
    return result, live_since


def _term_patterns(terms: Iterable[str]) -> List[re.Pattern]:
    return [re.compile(rf"(?<![\w]){re.escape(term)}(?![\w])") for term in terms]


def _in_hours(hour: int, hours: Optional[Tuple[int, int]]) -> bool:
    if not hours:
        return True
    start, end = hours
    return start <= hour < end if start < end else (hour >= start or hour < end)


def _bucket(record: Record, by: str) -> Any:
    return {"member": record.sender, "hour": record.hour, "weekday": record.weekday,
            "month": record.month, "year": record.year}[by]


@dataclass
class Tally:
    """Per member or time bucket: all messages in the period, those matching, the amount."""
    base: Counter = field(default_factory=Counter)
    matched: Counter = field(default_factory=Counter)
    amount: Counter = field(default_factory=Counter)
    history_since: Optional[float] = None
    days: float = 1.0

    def value(self, key: Any, query: Query) -> float:
        if query.form == "total":
            return float(self.amount[key])
        if query.form == "per_day":
            return self.amount[key] / self.days
        if query.form == "share":
            return self.matched[key] / self.base[key] if self.base[key] else 0.0
        if query.count == "words":
            return self.amount[key] / self.matched[key] if self.matched[key] else 0.0
        return 100.0 * self.amount[key] / self.base[key] if self.base[key] else 0.0


def run(rows: Sequence[Record], query: Query) -> Tally:
    patterns = _term_patterns(query.terms)
    start, end = query.period.start, query.period.end
    result = Tally()
    for record in rows:
        if (start is not None and record.ts < start) or (end is not None and record.ts >= end):
            continue
        if query.by != "member" and query.members and record.sender not in query.members:
            continue
        result.history_since = record.ts if result.history_since is None else min(result.history_since, record.ts)
        key = _bucket(record, query.by)
        result.base[key] += 1
        if not _in_hours(record.hour, query.hours):
            continue
        if query.weekdays and record.weekday not in query.weekdays:
            continue
        if query.kinds and not all(kind in record.kinds for kind in query.kinds):
            continue
        if query.min_words is not None and record.words < query.min_words:
            continue
        if query.max_words is not None and record.words > query.max_words:
            continue
        hits = 0
        if patterns:
            hits = sum(len(pattern.findall(record.text)) for pattern in patterns)
            if not hits:
                continue
        result.matched[key] += 1
        result.amount[key] += (1 if query.count == "messages" else
                               record.words if query.count == "words" else hits)
    if query.form == "per_day":
        first = start if start is not None else result.history_since
        last = min(end, time.time()) if end is not None else time.time()
        result.days = max(1.0, (last - first) / 86400) if first is not None else 1.0
    return result


# --------------------------------------------------------------------------
# Writing a custom metric's section
# --------------------------------------------------------------------------

def describe(query: Query) -> str:
    """What a custom query counted, in words, written by code from the plan."""
    if query.count == "terms":
        what = "vezes que disse " + " / ".join(f"«{term}»" for term in query.terms)
    else:
        what = "palavras" if query.count == "words" else "mensagens"
        media = [KIND_LABELS[kind] for kind in query.kinds if kind in LIVE_KINDS - {"to_kaya"}]
        kinds = [KIND_LABELS[kind] for kind in query.kinds if kind not in LIVE_KINDS - {"to_kaya"}]
        if media and query.count == "messages":
            what = " e ".join(media)
        elif media:
            kinds = media + kinds
        if kinds:
            what += " " + " e ".join(kinds)
        if query.terms:
            what += " com " + " / ".join(f"«{term}»" for term in query.terms)
    if query.hours:
        what += f" entre as {query.hours[0]}h e as {query.hours[1]}h"
    if query.weekdays:
        if query.weekdays == [5, 6]:
            what += " ao fim de semana"
        elif query.weekdays == [0, 1, 2, 3, 4]:
            what += " em dias de semana"
        else:
            what += " à " + ", ".join(ms._WEEKDAYS[day] for day in query.weekdays)
    if query.min_words is not None:
        what += f" com {query.min_words} palavras ou mais"
    if query.max_words is not None:
        what += f" com {query.max_words} palavras ou menos"
    if query.form == "share":
        what = f"percentagem de {what}" + (" (das mensagens de cada um)" if query.by == "member" else "")
    elif query.form == "per_day":
        what += " por dia"
    elif query.form == "per_message":
        what = ("média de palavras por mensagem" + (f", nas {what}" if what != "palavras" else "")
                if query.count == "words" else f"{what}, por cada 100 mensagens")
    grouping = {"hour": " por hora do dia", "weekday": " por dia da semana", "month": " por mês",
                "year": " por ano"}.get(query.by, "")
    return what + grouping


def _key_label(key: Any, by: str) -> str:
    if by == "hour":
        return f"{key}h–{(key + 1) % 24}h"
    if by == "weekday":
        return ms._WEEKDAYS[key]
    if by == "month":
        year, month = str(key).split("-")
        return f"{ms._MONTHS[int(month) - 1]} de {year}"
    return str(key)


def _value_text(tally_: Tally, key: Any, query: Query) -> str:
    if query.form == "per_day":
        return f"{ms._decimal(tally_.value(key, query))} por dia ({int(tally_.amount[key])} em {int(round(tally_.days))} dias)"
    if query.form == "total":
        unit = {"messages": "", "words": "", "terms": " vezes"}[query.count]
        return f"{int(tally_.amount[key])}{unit}"
    if query.form == "share":
        return (f"{ms._pct(tally_.matched[key], tally_.base[key])} "
                f"({tally_.matched[key]} de {tally_.base[key]})")
    if query.count == "words":
        return f"{ms._decimal(tally_.value(key, query))} ({tally_.matched[key]} mensagens)"
    return f"{ms._decimal(tally_.value(key, query))} ({int(tally_.amount[key])} vezes em {tally_.base[key]} mensagens)"


def custom_lines(tally_: Tally, query: Query) -> List[str]:
    """The ranked (or chronological) lines of a custom query; [] when nothing matched."""
    keys = list(tally_.base)
    if query.by == "member" and query.form != "total":
        total = sum(tally_.base.values())
        floor = 30 if total > 3000 else 5
        keys = [key for key in keys if tally_.base[key] >= floor]
    if query.order != "asc":
        keys = [key for key in keys if tally_.amount[key] or tally_.matched[key]]
    if not keys:
        return []
    chronological = query.order == "time" and query.by != "member" and len(keys) <= MAX_BUCKETS
    if chronological:
        ordered = sorted(keys)
    else:
        sign = 1 if query.order == "asc" else -1
        ordered = sorted(keys, key=lambda key: (sign * tally_.value(key, query), str(key)))
    places = {key: index for index, key in enumerate(ordered, start=1)}
    if query.by == "member" and query.members:
        shown = [key for key in ordered if key in query.members]
    elif chronological:
        shown = ordered
    else:
        limit = query.top if query.top is not None else MAX_BUCKETS
        shown = ordered[:min(limit, MAX_BUCKETS)]
    lines = []
    for key in shown:
        place = "" if chronological else f"{places[key]}. "
        label = key if query.by == "member" else _key_label(key, query.by)
        lines.append(f"{place}{label}: {_value_text(tally_, key, query)}")
    return lines


def peak_line(tally_: Tally, query: Query) -> str:
    """For a chronological list, which bucket was highest, so "which year" is answered."""
    if query.by == "member" or not tally_.base:
        return ""
    best = max(tally_.base, key=lambda key: (tally_.value(key, query), str(key)))
    return f"O máximo foi {_key_label(best, query.by)}: {_value_text(tally_, best, query)}."


def needs_live_note(query: Query) -> bool:
    return any(kind in LIVE_KINDS for kind in query.kinds)


# --------------------------------------------------------------------------
# From the keyword parser, and writing the block
# --------------------------------------------------------------------------

def from_request(request: "ms.Request") -> List[Query]:
    """The keyword parser's reading as queries: the fallback when there is no plan."""
    common = dict(period=request.period, channel_only=request.channel_only)
    if request.members and not request.ranking:
        return [Query(kind="card", member=name, **common) for name in request.members]
    if not request.ranking and not request.metric_named:
        return [Query(kind="overview", top=request.top, members=list(request.members),
                      order="extra", **common)]
    return [Query(kind="ranking", metric=metric, top=request.top, members=list(request.members),
                  order="extra", **common) for metric in (request.metrics or [request.metric])]


ORDER_NOTES = {
    "night": " (ordenado pela percentagem das mensagens de cada um, não pelo total; só quem tem "
             "mensagens suficientes)",
    "avg_words": " (só quem tem mensagens suficientes)",
}


def _title(query: Query, header_period: str) -> str:
    if query.kind == "custom":
        title = describe(query)
    else:
        title = ms.LABELS[query.metric]
    if query.order == "asc":
        title += (", de quem tem menos para quem tem mais" if query.by == "member"
                  else ", do menor para o maior")
    if query.members and query.order != "extra" and query.by == "member":
        title += ": " + ", ".join(query.members)
    if query.period.label != header_period:
        title += f" ({query.period.label})"
    return title[0].upper() + title[1:]


def base_lines(stats: "ms.Stats", query: Query) -> List[str]:
    """A base metric ranked: top N (plus anyone named, for the parser), only the
    members named (a comparison), or from the bottom."""
    metric = query.metric
    order = ms.ranking(stats, metric)
    if query.order == "asc":
        order = sorted(order, key=lambda item: (item[1], item[0]))
    elif metric != "messages":
        order = [item for item in order if item[1]]
    if not order:
        return []
    total = sum(row.value(metric) for row in stats.members.values()) if metric == "messages" else 0
    if query.members and query.order != "extra":
        shown = set(query.members)
    else:
        shown = {name for name, _value in (order if query.top is None else order[:query.top])}
        shown |= set(query.members)
    lines = []
    for place, (name, _value) in enumerate(order, start=1):
        if name not in shown:
            continue
        row = stats.members[name]
        share = f", {ms._pct(row.value(metric), total)} do grupo" if total else ""
        lines.append(f"{place}. {name}: {ms._format_value(metric, row)}{share}")
    return lines


SHAPE_HINTS = {
    **ms.SHAPE_HINTS,
    "multi": ("As listas são acrescentadas automaticamente por baixo da tua resposta, uma por "
              "pergunta: não as escrevas nem faças listas. Escreve duas a quatro frases que "
              "respondam a cada parte do pedido (quem lidera em cada uma, só com o número dele, sem "
              "repetir os dos outros) e um comentário."),
    "card+lists": ("As listas são acrescentadas automaticamente por baixo da tua resposta: não as "
                   "escrevas. Da ficha, escolhe os números que respondem ao pedido e conta-os numa "
                   "conversa curta."),
}


def render(queries: Sequence[Query], stats_for: Callable[[Query], "ms.Stats"],
           records_for: Callable[[Query], Tuple[List[Record], Optional[float]]],
           tz: ZoneInfo, channel: str = "", aliases: Sequence[str] = ()) -> Tuple[str, str, str]:
    """(block, shape, listing) for every query of a turn. The lists are code's: the
    reply ends with them, and the block tells the model not to write them."""
    first = queries[0]
    first_stats = stats_for(first)
    header = ("Estatísticas do grupo, contadas mensagem a mensagem a partir do histórico (não "
              "estimadas). " + ms._period_line(first_stats, first.period, tz, channel))
    sections: List[Tuple[Query, str, List[str], List[str]]] = []
    live_labels: List[str] = []
    live_since: Optional[float] = first_stats.live_since
    unknown: List[str] = []
    absent: List[str] = []
    for query in queries:
        unknown.extend(name for name in query.missing if name not in unknown)
        title = _title(query, first.period.label) if query.kind != "card" else ""
        if query.kind == "custom":
            rows, since = records_for(query)
            live_since = live_since or since
            tally_ = run(rows, query)
            lines = custom_lines(tally_, query)
            extra = []
            if lines and query.form == "total" and query.by == "member":
                extra.append(f"Total do grupo: {int(sum(tally_.amount.values()))}.")
            if lines and query.by != "member":
                extra.append(peak_line(tally_, query))
            if needs_live_note(query) and (_before(query.period, since) or "voice" in query.kinds):
                live_labels.extend(KIND_LABELS[kind] for kind in query.kinds if kind in LIVE_KINDS)
            sections.append((query, title, lines, extra))
            continue
        stats = stats_for(query)
        if query.kind == "card":
            if query.member and query.member in stats.members:
                sections.append((query, "", [], ms._card(stats, query.member, tz, exclude=aliases)))
                if _before(query.period, stats.live_since):
                    live_labels.extend(ms.LABELS[metric] for metric in ms.LIVE_ONLY)
                live_labels.append(ms.LABELS["voice"])
            elif query.member:
                absent.append(query.member)
            continue
        named_absent = [name for name in query.members if name not in stats.members]
        absent.extend(name for name in named_absent if name not in absent)
        lines = base_lines(stats, query)
        extra = []
        if lines and query.metric == "messages" and query.kind == "ranking" and not (
                query.members and query.order != "extra"):
            members_total = sum(row.messages for row in stats.members.values())
            extra.append(f"Total: {members_total} mensagens de {len(stats.members)} membros.")
        if query.kind == "overview":
            awards = ms._awards(stats)
            if awards:
                extra.extend(["Destaques:", *awards])
            if _before(query.period, stats.live_since):
                live_labels.extend(ms.LABELS[m] for m in ("stickers", "photos", "voice", "mentioned", "to_kaya"))
        elif query.metric == "voice" or (query.metric in ms.LIVE_ONLY
                                         and _before(query.period, stats.live_since)):
            live_labels.append(ms.LABELS[query.metric])
        sections.append((query, title, lines, extra))

    listed = [section for section in sections if section[0].kind != "card"]
    cards = [section for section in sections if section[0].kind == "card"]
    if not any(lines or (query.kind == "card" and extra) for query, _t, lines, extra in sections):
        missing = f" Sem mensagens neste período: {', '.join(absent)}." if absent else ""
        return (f"{header}\nNão há mensagens que contem para isto neste período.{missing} Diz isso "
                "numa frase e não inventes números.", "empty", "")

    titled = len(listed) > 1 or any(query.kind == "custom" for query, *_ in listed)
    parts, listing = [header], []
    for query, title, lines, extra in sections:
        if query.kind == "card":
            parts.extend(extra)
            continue
        note = ORDER_NOTES.get(query.metric, "") if query.kind != "custom" else (
            " (só quem tem mensagens suficientes)" if query.form in ("share", "per_message")
            and query.by == "member" else "")
        parts.append(f"Ranking de {title[0].lower() + title[1:]}{note}:" if query.by == "member"
                     else f"{title}:")
        if lines:
            parts.extend(lines)
            if listing:
                listing.append("")
            if titled:
                listing.append(f"*{title}*")
            listing.extend(lines)
        else:
            parts.append("Nada a contar aqui neste período: diz isso, sem inventar números.")
        parts.extend(extra)
    if absent:
        parts.append(f"Sem mensagens neste período: {', '.join(absent)}.")
    if unknown:
        parts.append(f"Não há nenhum membro com este nome: {', '.join(unknown)}. Diz isso.")
    labels = list(dict.fromkeys(live_labels))
    voice = [label for label in labels if label == ms.LABELS["voice"] or label == KIND_LABELS["voice"]]
    labels = [label for label in labels if label not in voice]
    if labels and live_since:
        parts.append(f"Atenção: {', '.join(labels)} só são contados desde {ms._day(live_since, tz)} "
                     "(antes disso o histórico não os guardou); diz isso se os mencionares.")
    if voice:
        since = first_stats.voice_since
        parts.append(f"Atenção: os áudios só são contados desde {ms._day(since, tz)}; diz isso se os "
                     "mencionares." if since else
                     "Atenção: os áudios ainda não são contados (o histórico só os marca a partir de "
                     "agora): não dês números de áudios e diz isso se os pedirem.")
    if cards and not listed:
        shape = "card"
    elif cards:
        shape = "card+lists"
    elif len(listed) > 1:
        shape = "multi"
    else:
        shape = "overview" if listed[0][0].kind == "overview" else "ranking"
    parts.append(f"{SHAPE_HINTS.get(shape, '')} {ms.INSTRUCTION}".strip())
    return "\n".join(parts), shape, "\n".join(listing)


def _before(period: "ms.Period", live_since: Optional[float]) -> bool:
    """Whether the period reaches back before the live log began."""
    return bool(live_since) and (period.start is None or period.start < live_since)
