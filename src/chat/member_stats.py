"""Who talks most, who sends the stickers, who is up at 4 a.m.: counted.

On 2026-12-15 Rafa asked "who's the most active person in the group? count the
messages, what's the top 3?", and Gil asked for the top 5 with numbers. The
router sent it to CMD_COUNT, which counts a *term*; there was none, and the
model wrote "o Gil mandou 1070 mensagens" and a top 3 that the log does not
bear out: counted, both the number and the order were wrong.

So these numbers are computed here, from the same log and export `tally` reads,
and handed to the model as a finished block to phrase. Stdlib only: the gateway
on the Pi imports nothing heavy, and neither should this.
"""
from __future__ import annotations

import json
import math
import re
import time
import unicodedata
from collections import Counter, defaultdict
from dataclasses import dataclass, field
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any, Callable, Dict, Iterable, List, Optional, Sequence, Tuple
from zoneinfo import ZoneInfo

from src.chat import tally
from src.data.message_log import apply_amendments

DEFAULT_TOP = 5
BOT_NAMES = {"kaya bot", "kaya"}

# Metrics only the live log can see: the export before the bot was installed has
# no media markers, no @-mentions and no reply quotes.
LIVE_ONLY = {"photos", "stickers", "voice", "mentioned", "replies_received", "to_kaya"}

LABELS = {
    "messages": "mensagens",
    "words": "palavras",
    "avg_words": "palavras por mensagem (média)",
    "photos": "fotos",
    "stickers": "stickers",
    "voice": "áudios",
    "links": "links",
    "night": "mensagens entre a meia-noite e as 6h",
    "laughs": "mensagens a rir (ahah, kkk, lol, 😂)",
    "swears": "palavrões",
    "questions": "perguntas",
    "mentioned": "vezes que foi marcado com @",
    "replies_received": "respostas que recebeu",
    "to_kaya": "vezes que falou com a Kaya",
}

# Ranked by a share of the member's own messages, not a count: otherwise the
# night owl is always whoever writes most.
SHARE_METRICS = {"night", "avg_words"}

# Most specific first; "messages" is what is left.
_METRIC_PATTERNS: List[Tuple[str, re.Pattern]] = [(key, re.compile(pattern)) for key, pattern in [
    ("to_kaya", r"\b(fala\w*|conversa\w*|talks?|talking|speaks?|chats?)\s+(mais\s+|most\s+)?"
                r"(com|to|with)\s+(a\s+|o\s+|the\s+)?(kaya|bot|ti|contigo|you)\b"),
    ("stickers", r"\bstickers?\b|\bautocolantes?\b"),
    ("voice", r"\baudios?\b|\bvoice( notes?)?\b|\bnotas? de voz\b"),
    ("photos", r"\bfotos?\b|\bfotografias?\b|\bimage(m|ns)\b|\bphotos?\b|\bpics?\b|\bpictures?\b"),
    ("links", r"\blinks?\b"),
    ("night", r"\bnoite\b|\bmadrugada\b|\bnight\b|\bacordad[oa]s?\b|\bnoctivag\w*|\bowl\b|\binsonia\b"),
    # Laughing words ("ahah", "kkk") are not here on purpose: people laugh while
    # asking ("Ahaha… qual é o top 5?"), and that turned a top 5 into a laughs ranking.
    ("laughs", r"\bri(-se)?\b|\brisos?\b|\bri mais\b|\brir\b|\blaugh\w*"),
    ("swears", r"\bpalavroes?\b|\basneiras?\b|\bswear\w*|\bcurs(e|es|ing)\b|\bpalavrao\b"),
    ("questions", r"\bpergunt\w*|\bquestions?\b"),
    ("mentioned", r"\bmarcad[oa]\w*|\bmencionad[oa]\w*|\btagged\b|\bmentioned\b|\bmais @"),
    ("replies_received", r"\brecebe\w* mais respostas\b|\bmais respostas\b|\breplies\b|\bmost replied\b"),
    ("avg_words", r"\btestamento\w*|\bmensagens (mais )?longas\b|\btextos? (mais )?longos?\b|\blongest\b"
                  r"|\bmedia de palavras\b|\bescreve mais por mensagem\b"),
    ("words", r"\bpalavras\b|\bwords\b"),
    # Last, and only where nothing more specific matched the same words: "mensagens
    # mais longas" is avg_words, "top 5 de mensagens e quem escreve testamentos" is both.
    ("messages", r"\bmensage(m|ns)\b|\bmessages?\b|\bmsgs?\b|\bmais ativ\w*|\bmost active\b"),
]]

_RANKING = re.compile(
    r"\btop\b|\branking\b|\bquem (e|é)? ?(que )?(o|a)? ?(mais|menos)\b|\bquem (manda|fala|escreve|envia|"
    r"diz|usa|esta|se ri|ri)\w* mais\b|\bmais ativ\w*|\bmenos ativ\w*|\bmost\b|\bleast\b|\bwho (sends|talks|"
    r"writes|says|swears|laughs)\b|\bspam\w*|\bactive\b|\bativ\w*|\bclassifica\w*|\bpodio\b|\bleaderboard\b"
    r"|\bquem (e|é) que (manda|fala|escreve)")
_TOP_N = re.compile(r"\btop\s*-?\s*(\d{1,2})\b")
_TOP_WORDS = {"tres": 3, "three": 3, "cinco": 5, "five": 5, "dez": 10, "ten": 10}
_TOP_WORD = re.compile(r"\btop\s+(tres|three|cinco|five|dez|ten)\b")
_EVERYONE = re.compile(r"\btodos\b|\btoda a gente\b|\beveryone\b|\beverybody\b|\blista completa\b"
                       r"|\bfull list\b|\bcada um\b|\beach\b")
_SELF = re.compile(r"\b(eu|mim|minhas?|meus?|my|mine)\b|\b(about|for|of)\s+me\b")
_CHANNEL = re.compile(r"\b(neste|deste|nesse|desse|this)\s+(canal|channel)\b|\bnesta conversa\b"
                      r"|\bthis chat\b|\bso (aqui|neste canal)\b")

_MEDIA = re.compile(r"\[(Imagem|Sticker|Áudio|Audio|Documento|Link|V[íi]deo)\b[^\]]*\]")
_PHOTO = re.compile(r"\[Imagem\b")
_STICKER = re.compile(r"\[Sticker\b")
_VOICE = re.compile(r"\[[ÁA]udio\b")
_URL = re.compile(r"https?://\S+")
_LAUGH = re.compile(r"(?:^|\W)(?:a?h(?:a|e){1,}h\w*|(?:ha){2,}\w*|k{3,}\w*|lol+|lmao+|rsrs\w*)(?:\W|$)"
                    r"|😂|🤣|😹")
_SWEAR = re.compile(r"\b(caralh\w*|crl|fod[aei]\w*|fds|merd\w*|putas?|cabr[aã]o\w*|paneleir\w*|cona|"
                    r"fuck\w*|shit\w*|bitch\w*|cunt\w*|motherfuck\w*|asshole\w*)\b")
_MENTION = re.compile(r"@([A-Za-zÀ-ÿ][\wÀ-ÿ'.-]{1,30})")
_WORD = re.compile(r"[a-zà-ÿ][a-zà-ÿ'-]{2,24}")
_NUMBER = re.compile(r"(?<![\d.,])(\d{1,3}(?:[ . ]\d{3})+|\d+)(?:[.,]\d+)?(?![\d])")

# A heading copied from the block or an earlier answer: "*Mensagens*", "Ranking de
# mensagens em maiúsculas:". The lists under it are code's, so it says nothing alone.
_HEADING_LINE = re.compile(r"^\s*(?:\*[^*\n]{0,89}[^*\n.!?]\*:?|(?:Ranking|Top)\b[^\n]{0,120}:)\s*$",
                           re.IGNORECASE)
# "1. 1234", "3) 15h: 987": a numbered row with a number in it, as the lists are.
_NUMBERED_LINE = re.compile(r"^\s*\d{1,2}\s*[.)º]\s+(?=[^\n]*\d)[^\n]{1,80}$")
_LIST_LINE = re.compile(r"^\s*(?:[-•*]\s*)?(?:\d+\s*[.)º]\s*)?\*?[A-ZÀ-Ý][\wÀ-ÿ' .-]{0,30}\*?\s*:\s*\d")

_WEEKDAYS = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"]
_MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto",
           "setembro", "outubro", "novembro", "dezembro"]

_SIGNATURE_STOPWORDS = frozenset("""
que qual quais quem como onde quando porque para pra pro pelo pela com sem sobre dos das nos nas num numa
uma uns umas este esta esse essa isso isto aquilo aquele aquela ele ela eles elas nos voces meu minha teu tua
seu sua nosso nossa mais menos muito muita tudo todos todas cada foi era ser estar tem ter vai vamos ainda
entao agora aqui ali sim nao nem mas mesmo tambem ja so bem bue tipo acho achas sei sabes estou esta estas
tou tas ta tava tive tinha fazer faz fiz dizer diz disse dar deu ver vi vou vais vem vens ir pode podes
posso quer queres quero assim ate depois antes desde hoje ontem amanha dia dias vez vezes coisa coisas
gajo gaja malta pessoal grupo kaya bot aos ao the and you that this for with are was what but not have
just like get got its it's dont don't can i'm im all your out about one they his her she him there
then than when how why who would will know yeah yes yea lol haha ahah ahahah kkk https http www com
www pois porra fds caralho crl foda merda fuck shit mm mesmo
""".split())


@dataclass
class Period:
    start: Optional[float]
    end: Optional[float]
    label: str


@dataclass
class Request:
    metric: str = "messages"
    metrics: List[str] = field(default_factory=list)
    metric_named: bool = False
    ranking: bool = False
    top: Optional[int] = DEFAULT_TOP
    top_named: bool = False
    members: List[str] = field(default_factory=list)
    period: Period = field(default_factory=lambda: Period(None, None, "desde sempre"))
    channel_only: bool = False


@dataclass
class MemberRow:
    messages: int = 0
    words: int = 0
    photos: int = 0
    stickers: int = 0
    voice: int = 0
    links: int = 0
    night: int = 0
    laughs: int = 0
    swears: int = 0
    questions: int = 0
    mentioned: int = 0
    replies_received: int = 0
    to_kaya: int = 0
    first: Optional[float] = None
    last: Optional[float] = None
    hours: Counter = field(default_factory=Counter)
    weekdays: Counter = field(default_factory=Counter)
    tokens: Counter = field(default_factory=Counter)

    def value(self, metric: str) -> float:
        if metric == "avg_words":
            return self.words / self.messages if self.messages else 0.0
        if metric == "night":
            return self.night / self.messages if self.messages else 0.0
        return float(getattr(self, metric))


@dataclass
class Stats:
    members: Dict[str, MemberRow]
    others: int
    live_since: Optional[float]
    history_since: Optional[float]
    total_messages: int
    # Voice notes are marked in the log only since 2026-12-16 (``media: audio``).
    voice_since: Optional[float] = None


def _fold(text: str) -> str:
    decomposed = unicodedata.normalize("NFD", (text or "").lower())
    return "".join(ch for ch in decomposed if unicodedata.category(ch) != "Mn")


def _timezone(config: Dict[str, Any]) -> ZoneInfo:
    return ZoneInfo(((config.get("power") or {}).get("timezone")) or "Europe/Lisbon")


def _epoch(value: Any, tz: ZoneInfo) -> Optional[float]:
    """Live rows carry epoch seconds; the export carries naive local ISO times."""
    if value is None or value == "":
        return None
    if isinstance(value, (int, float)):
        return float(value / 1000 if value > 1e12 else value)
    try:
        parsed = datetime.fromisoformat(str(value))
    except ValueError:
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=tz)
    return parsed.timestamp()


# --------------------------------------------------------------------------
# Reading the request
# --------------------------------------------------------------------------

def parse_period(text: str, tz: ZoneInfo, now: Optional[datetime] = None) -> Period:
    """The period a request names, as epoch bounds. All of history when none."""
    folded = _fold(text)
    local = (now or datetime.now(tz)).astimezone(tz)
    today = local.replace(hour=0, minute=0, second=0, microsecond=0)

    def span(start: datetime, end: datetime, label: str) -> Period:
        return Period(start.timestamp(), end.timestamp(), label)

    if re.search(r"\bhoje\b|\btoday\b", folded):
        return span(today, local, "hoje")
    if re.search(r"\bontem\b|\byesterday\b", folded):
        return span(today - timedelta(days=1), today, "ontem")
    if re.search(r"\bsemana passada\b|\blast week\b", folded):
        monday = today - timedelta(days=today.weekday())
        return span(monday - timedelta(days=7), monday, "a semana passada")
    if re.search(r"\besta semana\b|\bthis week\b|\bultimos (7|sete) dias\b|\blast 7 days\b", folded):
        return span(today - timedelta(days=6), local, "os últimos 7 dias")
    if re.search(r"\bmes passado\b|\blast month\b", folded):
        first = today.replace(day=1)
        previous = (first - timedelta(days=1)).replace(day=1)
        return span(previous, first, f"{_MONTHS[previous.month - 1]} de {previous.year}")
    if re.search(r"\beste mes\b|\bthis month\b|\bultimo mes\b|\blast 30 days\b", folded):
        return span(today.replace(day=1), local, f"{_MONTHS[today.month - 1]} de {today.year}")
    if re.search(r"\bano passado\b|\blast year\b", folded):
        year = today.year - 1
        return span(today.replace(year=year, month=1, day=1),
                    today.replace(month=1, day=1), f"{year}")
    if re.search(r"\beste ano\b|\bthis year\b", folded):
        return span(today.replace(month=1, day=1), local, f"{today.year}")
    # "em 2024", "in 2024", "no ano de 2024"; never "desde março de 2020", which
    # is the bot's own "since" note coming back in a rewrite.
    year_match = re.search(r"\b(?:em|in|no ano de|ano de|ano|during|durante|year)\s+(20[12]\d)\b", folded)
    if year_match:
        year = int(year_match.group(1))
        start = today.replace(year=year, month=1, day=1)
        return span(start, start.replace(year=year + 1), f"{year}")
    return Period(None, None, "desde sempre")


def parse_request(text: str, speaker: str, member_names: Sequence[Tuple[str, Sequence[str]]],
                  tz: ZoneInfo, now: Optional[datetime] = None) -> Request:
    """What is being asked: which metric, who, how many, which period."""
    folded = _fold(text)
    request = Request(period=parse_period(text, tz, now))
    found: List[Tuple[int, str]] = []
    taken: List[Tuple[int, int]] = []
    for key, pattern in _METRIC_PATTERNS:
        for match in pattern.finditer(folded):
            span = match.span()
            if any(span[0] < end and start < span[1] for start, end in taken):
                continue
            taken.append(span)
            if key not in [name for _pos, name in found]:
                found.append((span[0], key))
    specific = [key for _pos, key in sorted(found) if key != "messages"]
    if specific:
        # "Messages" alongside a specific metric is a second question only when it
        # was asked as one: "quem manda mais stickers nas mensagens" is not two.
        both = "messages" in [key for _pos, key in found] and re.search(r"\b(e|and)\b", (text or "").lower())
        request.metrics = sorted({*specific, *(["messages"] if both else [])},
                                 key=lambda key: next(pos for pos, name in found if name == key))
        request.metric, request.metric_named = request.metrics[0], True
    elif found:
        request.metrics, request.metric = ["messages"], "messages"
    request.ranking = bool(_RANKING.search(folded)) or request.metric_named
    top = _TOP_N.search(folded)
    word = _TOP_WORD.search(folded)
    if top:
        request.top = max(1, min(int(top.group(1)), 30))
        request.ranking = request.top_named = True
    elif word:
        request.top = _TOP_WORDS[word.group(1)]
        request.ranking = request.top_named = True
    if _EVERYONE.search(folded) and not (top or word):
        request.top = None
        request.ranking = request.top_named = True
    request.channel_only = bool(_CHANNEL.search(folded))
    named: List[str] = []
    for name, aliases in member_names:
        for alias in {name, *aliases}:
            if alias and re.search(rf"(?<!\w){re.escape(_fold(alias))}\b", folded):
                named.append(name)
                break
    if speaker and _SELF.search(folded) and speaker not in named:
        named.append(speaker)
    request.members = [name for name in named if _fold(name) not in BOT_NAMES]
    return request


def merge_requests(message: Request, rewrite: Request) -> Request:
    """The message decides; the router's rewrite only fills what it leaves open.

    The rewrite carries the thread: after a top 3, "stats do Gil" was rewritten
    with the ranking words still in it and came back as a ranking. So the shape
    comes from the message when the message has one, and a follow-up with none
    ("e o top 5?" has one, "só tens o meu?" has none) borrows it from the rewrite.
    """
    merged = Request(**{**message.__dict__})
    if not merged.metric_named and rewrite.metric_named:
        merged.metric, merged.metrics, merged.metric_named = rewrite.metric, list(rewrite.metrics), True
    if merged.period.start is None and rewrite.period.start is not None:
        merged.period = rewrite.period
    if not merged.members and not merged.ranking:
        merged.members = list(rewrite.members)
    if not merged.top_named and rewrite.top_named:
        merged.top, merged.top_named = rewrite.top, True
    if not merged.ranking and not merged.members:
        merged.ranking = rewrite.ranking
    merged.channel_only = message.channel_only or rewrite.channel_only
    return merged


def strip_lists(text: str) -> str:
    """The model's prose without the list lines and headings it copied: those are
    code's to write (``attach_listing``), and a number in a dropped line never
    reached the group, so it is not checked either."""
    kept = [line for line in (text or "").split("\n")
            if not _LIST_LINE.match(line) and not _HEADING_LINE.match(line)
            and not _NUMBERED_LINE.match(line)]
    return re.sub(r"\n{3,}", "\n\n", "\n".join(kept)).strip()


def attach_listing(text: str, listing: str) -> str:
    """The model's sentences, then the counted list, written by code.

    On the live model a "top 3" came back padded with invented "Ricky: 0" lines and
    a night-owl list out of order: the list is the one part that must be exact, so
    the model does not write it. Any list lines it wrote anyway are dropped.
    """
    if not listing:
        return text
    prose = strip_lists(text)
    return f"{prose}\n\n{listing}" if prose else listing


def asks_for_activity(text: str) -> bool:
    """Whether a count request with no term is about messages or activity.

    The safety net for CMD_COUNT: "count the messages and shit" names no word to
    count, and the model answered it with an invented 1070.
    """
    folded = _fold(text)
    if any(pattern.search(folded) for _key, pattern in _METRIC_PATTERNS):
        return True
    return bool(re.search(r"\bmensage\w*|\bmessages?\b|\btexts?\b|\bmsgs?\b|\bativ\w*|\bactive\b"
                          r"|\bspam\w*|\bquem (fala|escreve|manda) mais\b|\btop\s*\d", folded))


# --------------------------------------------------------------------------
# Counting
# --------------------------------------------------------------------------

def _rows(config: Dict[str, Any], scope: str, log_dir: Optional[Path],
          archive: Optional[Path]) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
    live: List[Dict[str, Any]] = []
    for path in tally._iter_log_files(scope, log_dir):
        live.extend(apply_amendments(list(tally._read_jsonl(path))))
    exported = list(tally._read_jsonl(archive)) if archive and Path(archive).exists() else []
    return live, exported


def scoped_rows(config: Dict[str, Any], scope: str, chat_id: Optional[str],
                log_dir: Optional[Path], archive: Optional[Path]
                ) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]], Optional[str]]:
    """(live rows, export rows, the general chat's id) for one scope and channel.

    Groups only in the shared scope: a DM line that slipped into the shared file
    is nobody's stat. The export belongs to the general group, the chat the live
    log starts in, so another channel gets no export rows.
    """
    live, exported = _rows(config, scope, log_dir, archive)
    if scope == "shared":
        live = [row for row in live if str(row.get("chat_id") or "").endswith("@g.us")]
    live.sort(key=lambda row: float(row.get("timestamp") or 0))
    first_chat = live[0].get("chat_id") if live else None
    if chat_id:
        live = [row for row in live if row.get("chat_id") == chat_id]
        if chat_id != first_chat:
            exported = []
    return live, exported, first_chat


def identity(resolver: Any):
    """(canonical name, is a member) for raw sender names."""
    def canonical(raw: str) -> str:
        name = (raw or "").strip()
        if resolver is not None and name:
            name = resolver.resolve(name)
        return name

    def is_member(name: str) -> bool:
        if not name or _fold(name) in BOT_NAMES:
            return False
        if resolver is None:
            return not re.fullmatch(r"[+\d\s()-]+", name)
        return resolver.is_member(name)

    return canonical, is_member


_CACHE: Dict[Tuple, Tuple[float, Stats]] = {}
_CACHE_SECONDS = 600


def _file_key(paths: Iterable[Optional[Path]]) -> Tuple:
    key = []
    for path in paths:
        try:
            stat = Path(path).stat() if path else None
        except OSError:
            stat = None
        key.append((str(path), stat.st_size if stat else 0, stat.st_mtime if stat else 0))
    return tuple(key)


def compute(config: Dict[str, Any], scope: str = "shared", period: Optional[Period] = None,
            chat_id: Optional[str] = None, resolver: Any = None,
            log_dir: Optional[Path] = None, archive: Any = "default") -> Stats:
    """Every member's numbers over the scope's history, within ``period``.

    The shared scope adds the pre-bot export; a DM counts only its own file, the
    same isolation rule as ``tally``. ``chat_id`` keeps one channel; the export
    belongs to the general group, the chat the live log starts in.
    """
    tz = _timezone(config)
    scope = scope or "shared"
    if archive == "default":
        archive = tally.archive_path(config) if scope == "shared" else None
    period = period or Period(None, None, "desde sempre")
    files = [*tally._iter_log_files(scope, log_dir), archive, _members_path(config)]
    cache_key = (_file_key(files), scope, period.start, period.end, chat_id,
                 id(resolver) if resolver is not None else None)
    cached = _CACHE.get(cache_key)
    if cached and time.time() - cached[0] < _CACHE_SECONDS:
        return cached[1]
    if resolver is None:
        resolver = tally.load_resolver(config)

    live, exported, _first_chat = scoped_rows(config, scope, chat_id, log_dir, archive)
    canonical, is_member = identity(resolver)

    members: Dict[str, MemberRow] = defaultdict(MemberRow)
    others = 0
    history_since: Optional[float] = None
    live_since = _epoch(live[0].get("timestamp"), tz) if live else None
    voice_since = next((_epoch(row.get("timestamp"), tz) for row in live if row.get("media")), None)

    def in_period(ts: Optional[float]) -> bool:
        return ts is not None and (period.start is None or ts >= period.start) and (
            period.end is None or ts < period.end)

    # The reply quote is the parent's first words; the log's reply ids are
    # WhatsApp's short ids and cannot be mapped back to a row, so the parent is
    # found by its text, newest first, in the same chat.
    parents: Dict[Tuple[str, str], str] = {}

    def absorb(row: Dict[str, Any], live_row: bool) -> None:
        nonlocal others, history_since
        ts = _epoch(row.get("timestamp"), tz)
        sender = canonical(str(row.get("sender") or ""))
        text = str(row.get("text") or "")
        if live_row:
            parents[(row.get("chat_id") or "", _fold(text)[:40])] = sender
        if not in_period(ts) or not sender or _fold(sender) in BOT_NAMES:
            return
        history_since = ts if history_since is None else min(history_since, ts)
        if not is_member(sender):
            others += 1
            return
        stats = members[sender]
        stats.messages += 1
        bare = _MEDIA.sub(" ", text)
        bare_folded = _fold(bare)
        tokens = _WORD.findall(bare_folded)
        stats.words += len(bare.split())
        stats.links += 1 if _URL.search(text) else 0
        stats.laughs += 1 if _LAUGH.search(bare_folded) or _LAUGH.search(bare) else 0
        stats.swears += len(_SWEAR.findall(bare_folded))
        stats.questions += 1 if "?" in _URL.sub(" ", bare) else 0
        local = datetime.fromtimestamp(ts, tz)
        stats.hours[local.hour] += 1
        stats.weekdays[local.weekday()] += 1
        stats.night += 1 if local.hour < 6 else 0
        stats.first = ts if stats.first is None else min(stats.first, ts)
        stats.last = ts if stats.last is None else max(stats.last, ts)
        stats.tokens.update(token for token in tokens if "http" not in token)
        if live_row:
            stats.photos += 1 if _PHOTO.search(text) else 0
            stats.stickers += 1 if _STICKER.search(text) else 0
            stats.voice += 1 if row.get("media") == "audio" or _VOICE.search(text) else 0
            if "@kaya" in _fold(text) or row.get("reply_to_bot"):
                stats.to_kaya += 1
            for raw in set(_MENTION.findall(text)):
                target = canonical(raw)
                if target != sender and is_member(target):
                    members[target].mentioned += 1
            quoted = row.get("reply_to_text")
            if quoted and not row.get("reply_to_bot"):
                parent = parents.get((row.get("chat_id") or "", _fold(str(quoted))[:40]))
                if parent and parent != sender and is_member(parent):
                    members[parent].replies_received += 1

    for row in exported:
        absorb(row, live_row=False)
    for row in live:
        absorb(row, live_row=True)

    result = Stats(members=dict(members), others=others, live_since=live_since,
                   history_since=history_since, voice_since=voice_since,
                   total_messages=sum(row.messages for row in members.values()) + others)
    if len(_CACHE) > 32:
        _CACHE.clear()
    _CACHE[cache_key] = (time.time(), result)
    return result


def ranking(stats: Stats, metric: str) -> List[Tuple[str, float]]:
    """Members sorted on one metric, highest first, ties by name.

    A share metric needs enough messages to mean anything: one message at 3 a.m.
    is not a night owl.
    """
    floor = 0
    if metric in SHARE_METRICS:
        total = sum(row.messages for row in stats.members.values())
        floor = 30 if total > 3000 else 5
    rows = [(name, row.value(metric)) for name, row in stats.members.items()
            if row.messages >= max(floor, 1)]
    return sorted(rows, key=lambda item: (-item[1], item[0]))


def signature_words(stats: Stats, member: str, limit: int = 5,
                    exclude: Iterable[str] = ()) -> List[str]:
    """The words this member uses far more than everyone else (log-odds, smoothed)."""
    mine = stats.members.get(member)
    if not mine or not mine.tokens:
        return []
    rest: Counter = Counter()
    for name, row in stats.members.items():
        if name != member:
            rest.update(row.tokens)
    banned = {_fold(word) for word in exclude} | _SIGNATURE_STOPWORDS
    mine_total = sum(mine.tokens.values())
    rest_total = sum(rest.values()) or 1
    vocabulary = len(set(mine.tokens) | set(rest)) or 1
    minimum = max(3, min(15, mine_total // 2000))
    scored = []
    for word, count in mine.tokens.items():
        if count < minimum or word in banned or len(word) < 3:
            continue
        mine_rate = (count + 0.5) / (mine_total + 0.5 * vocabulary)
        rest_rate = (rest[word] + 0.5) / (rest_total + 0.5 * vocabulary)
        scored.append((math.log(mine_rate / rest_rate), count, word))
    scored.sort(key=lambda item: (-item[0], -item[1], item[2]))
    return [word for _, _, word in scored[:limit]]


# --------------------------------------------------------------------------
# Writing the block
# --------------------------------------------------------------------------

def _pct(part: float, whole: float) -> str:
    if not whole:
        return "0 %"
    return f"{100.0 * part / whole:.1f} %".replace(".", ",")


def _decimal(value: float) -> str:
    return f"{value:.1f}".replace(".", ",")


def _day(ts: Optional[float], tz: ZoneInfo) -> str:
    return datetime.fromtimestamp(ts, tz).strftime("%d/%m/%Y") if ts else "?"


def _format_value(metric: str, row: MemberRow) -> str:
    if metric == "avg_words":
        return f"{_decimal(row.value(metric))} ({row.messages} mensagens)"
    if metric == "night":
        return f"{_pct(row.night, row.messages)} das mensagens dele ({row.night})"
    if metric in ("laughs", "questions"):
        return f"{int(row.value(metric))} ({_pct(row.value(metric), row.messages)} das mensagens dele)"
    return str(int(row.value(metric)))


def _place(stats: Stats, metric: str, member: str) -> str:
    order = [name for name, _ in ranking(stats, metric)]
    if member not in order:
        return ""
    return f"{order.index(member) + 1}.º de {len(order)}"


def _period_line(stats: Stats, period: Period, tz: ZoneInfo, channel: str) -> str:
    since = f", desde {_day(stats.history_since, tz)}" if period.start is None and stats.history_since else ""
    where = f" no canal «{channel}»" if channel else " em toda a comunidade"
    return f"Período: {period.label}{since}{where}."


def _awards(stats: Stats) -> List[str]:
    lines = []
    for metric, title in (("stickers", "mais stickers"), ("photos", "mais fotos"),
                          ("voice", "mais áudios"), ("night", "mais noctívago"),
                          ("laughs", "ri-se mais"), ("swears", "mais palavrões"),
                          ("avg_words", "mensagens mais longas"), ("mentioned", "mais marcado"),
                          ("to_kaya", "fala mais com a Kaya")):
        order = ranking(stats, metric)
        if not order or not order[0][1]:
            continue
        name = order[0][0]
        lines.append(f"- {title}: {name}, {_format_value(metric, stats.members[name])}")
    return lines


def _card(stats: Stats, member: str, tz: ZoneInfo, exclude: Sequence[str] = ()) -> List[str]:
    row = stats.members[member]
    total = sum(other.messages for other in stats.members.values())
    hour = row.hours.most_common(1)[0][0] if row.hours else None
    weekday = row.weekdays.most_common(1)[0][0] if row.weekdays else None
    lines = [f"Ficha do {member}:",
             f"- mensagens: {row.messages} ({_place(stats, 'messages', member)}, "
             f"{_pct(row.messages, total)} do grupo)",
             f"- palavras: {row.words}, média de {_decimal(row.value('avg_words'))} por mensagem "
             f"({_place(stats, 'avg_words', member)} nas mensagens mais longas)"]
    for metric in ("stickers", "photos", "voice", "links", "laughs", "swears", "questions",
                   "night", "mentioned", "replies_received", "to_kaya"):
        place = _place(stats, metric, member) if row.value(metric) else ""
        lines.append(f"- {LABELS[metric]}: {_format_value(metric, row)}"
                     + (f" ({place})" if place else ""))
    if hour is not None:
        lines.append(f"- hora mais ativa: {hour}h; dia mais ativo: {_WEEKDAYS[weekday]}")
    lines.append(f"- primeira mensagem: {_day(row.first, tz)}; última: {_day(row.last, tz)}")
    signature = signature_words(stats, member, exclude=[*stats.members, *exclude])
    if signature:
        lines.append("- palavras que usa muito mais do que os outros: " + ", ".join(signature))
    return lines


INSTRUCTION = (
    "Usa estes números tal como estão: não os arredondes, não os alteres e não "
    "acrescentes membros nem números que não estejam aqui (nem os de respostas "
    "anteriores). Dá o que foi pedido e "
    "acaba com UM comentário curto e simpático sobre o que mais salta à vista, sem "
    "roast a não ser que o peçam. Se te disserem que estão errados, diz que foram "
    "contados mensagem a mensagem a partir do histórico completo."
)
SHAPE_HINTS = {
    "ranking": ("O ranking é acrescentado automaticamente por baixo da tua resposta: não o "
                "escrevas nem faças uma lista, e não repitas na frase os números dos outros. "
                "Escreve só uma ou duas frases: quem ou o que lidera (com o número) e um comentário."),
    "overview": ("O ranking é acrescentado automaticamente por baixo da tua resposta: não o "
                 "escrevas nem faças uma lista. Escreve duas ou três frases: quem lidera e dois "
                 "ou três destaques, com os números."),
    "card": ("Não listes a ficha toda: escolhe os 4 a 6 números que mais dizem sobre a pessoa "
             "e conta-os numa conversa curta, com o lugar no grupo quando ajudar."),
}
UNCOUNTABLE = ("Pediram uma estatística que não se conta a partir do histórico ({what}): só sei "
               "quem escreveu o quê e quando. Diz isso numa frase, sem inventar números, e sugere "
               "o que dá para contar (mensagens, palavras, stickers, horas, dias, palavras ditas).")
UNREADABLE = ("Não foi possível contar as mensagens agora. Diz que não conseguiste "
              "contar, em vez de dares um número.")


def format_block(stats: Stats, request: Request, tz: ZoneInfo, channel: str = "",
                 aliases: Sequence[str] = ()) -> Tuple[str, str, str]:
    """The block for the model, the shape it took (card, ranking, overview, multi,
    empty), and the list lines the reply ends with, for one parsed request."""
    from src.chat import stats_query

    return stats_query.render(stats_query.from_request(request), lambda _query: stats,
                              lambda _query: ([], stats.live_since), tz, channel=channel,
                              aliases=aliases)


def gather(config: Dict[str, Any], request_text: str, scope: Optional[str],
           chat_id: Optional[str] = None, speaker: str = "", resolver: Any = None,
           log_dir: Optional[Path] = None, archive: Any = "default", channel_name: str = "",
           channel_only: Optional[bool] = None, query: str = "",
           now: Optional[datetime] = None,
           generate: Optional[Callable[[List[Dict[str, str]], int], str]] = None,
           recent_lines: Optional[Sequence[str]] = None,
           plan: Any = None) -> Tuple[str, Dict[str, Any], str]:
    """(block, telemetry, listing) for one stats turn.

    What to count comes from, in order: ``plan`` (a tool caller's JSON plan), the
    model through ``generate`` (``stats_query.plan``: it may ask for several
    metrics or build one of its own), or the keyword parser, which reads the
    message and lets the router's rewrite ``query`` fill only what the message
    leaves open (``merge_requests``). A plan that does not hold falls back to the
    parser. Never raises: a failure returns the instruction to say the count
    failed, never an empty block."""
    from src.chat import stats_query

    tz = _timezone(config)
    scope = scope or "shared"
    if log_dir is None:
        configured = Path((config.get("whatsapp") or {}).get("message_log_dir") or "data/live_messages")
        log_dir = configured if configured.is_absolute() else tally.BASE_DIR / configured
    telemetry: Dict[str, Any] = {}
    try:
        names = _member_names(config)
        queries: List[Any] = []
        source = "parser"
        if plan is not None:
            try:
                queries, source = stats_query.from_plan(plan, names, speaker, tz, now), "tool"
            except stats_query.Unsupported as exc:
                telemetry.update({"stats_plan": "unsupported", "stats_shape": "unsupported"})
                return (UNCOUNTABLE.format(what=str(exc) or "isso"), telemetry, "")
            except stats_query.PlanError as exc:
                telemetry["stats_plan_error"] = str(exc)[:160]
        elif generate is not None:
            try:
                queries, raw = stats_query.plan(generate, request_text, query, speaker, names,
                                                recent_lines, tz, now)
                source = "model"
                telemetry["stats_plan_raw"] = raw[:600]
            except stats_query.Unsupported as exc:
                telemetry.update({"stats_plan": "unsupported", "stats_shape": "unsupported"})
                return (UNCOUNTABLE.format(what=str(exc) or "isso"), telemetry, "")
            except Exception as exc:  # noqa: BLE001 — a bad plan falls back to the parser
                print(f"⚠️  stats plan unusable ({type(exc).__name__}: {exc}); using the parser")
                telemetry["stats_plan_error"] = type(exc).__name__
        if not queries:
            request = parse_request(request_text, speaker, names, tz, now)
            if query:
                request = merge_requests(request, parse_request(query, speaker, names, tz, now))
            queries = stats_query.from_request(request)
        if channel_only is not None:
            for item in queries:
                item.channel_only = channel_only

        def stats_for(item: Any) -> Stats:
            return compute(config, scope, item.period, chat_id=chat_id if item.channel_only else None,
                           resolver=resolver, log_dir=log_dir, archive=archive)

        def records_for(item: Any):
            return stats_query.records(config, scope, chat_id if item.channel_only else None,
                                       resolver=resolver, log_dir=log_dir, archive=archive)

        block, shape, listing = stats_query.render(
            queries, stats_for, records_for, tz,
            channel=channel_name if any(item.channel_only for item in queries) else "",
            aliases=[alias for _name, group in names for alias in group])
    except Exception as exc:  # noqa: BLE001 — a failed count must not drop the reply
        print(f"⚠️  member stats failed: {exc}")
        return UNREADABLE, {"stats_error": type(exc).__name__, **telemetry}, ""
    members = sorted({name for item in queries for name in [*item.members, item.member] if name})
    telemetry.update({
        "stats_shape": shape, "stats_metric": ",".join(item.metric_id for item in queries),
        "stats_period": queries[0].period.label, "stats_members": members,
        "stats_top": queries[0].top, "stats_plan": source, "stats_queries": len(queries),
        "stats_custom": sum(1 for item in queries if item.kind == "custom"),
    })
    return block, telemetry, listing


def _members_path(config: Dict[str, Any]) -> Path:
    raw = (config.get("data", {}) or {}).get("group_members_file") or "data/group_members.json"
    path = Path(raw)
    return path if path.is_absolute() else tally.BASE_DIR / raw


def _member_names(config: Dict[str, Any]) -> List[Tuple[str, List[str]]]:
    """(name, aliases) for each member; ambiguous aliases are left out, since a
    stats question saying "caramelo" is more likely about sweets than Daniel."""
    try:
        data = json.loads(_members_path(config).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return []
    members = data if isinstance(data, list) else data.get("members", [])
    ambiguous = {_fold(alias) for alias in ((config.get("rag") or {}).get("ambiguous_aliases") or [])}
    return [(member["name"], [alias for alias in member.get("aliases", [])
                              if _fold(alias) not in ambiguous and len(alias) >= 3])
            for member in members if member.get("name")]


def unverified_numbers(reply: str, block: str) -> List[str]:
    """Numbers of 10 or more in the reply that the block never gave.

    The reply is the model's; the block is the count. A number that is only in
    the reply was made up, which is exactly the 2026-12-15 failure.
    """
    def numbers(text: str) -> set:
        found = set()
        for match in _NUMBER.finditer(text or ""):
            digits = re.sub(r"[ . ]", "", match.group(1))
            if digits.isdigit():
                found.add(int(digits))
        return found

    given = numbers(block)
    return sorted(str(value) for value in numbers(reply) - given if value >= 10)
