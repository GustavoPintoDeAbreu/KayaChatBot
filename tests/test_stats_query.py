"""Stats the group asks in its own words: the model plans, code counts.

On 2026-12-16 "qual é o top 5 de pessoas com mais mensagens e quem escreve os
maiores testamentos em média?" lost its first half to a one-metric keyword parser,
and questions the patterns never listed had no answer at all. These tests pin the
plan's building blocks (validated, never trusted), what each one counts on rows
checked by hand, the multi-list block, and the fallbacks when the plan is bad.
"""
import json
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

import pytest

sys.path.insert(0, str(Path(__file__).parent.parent))

from src.chat import member_stats, stats_query
from src.chat.stats_query import PlanError, Unsupported

TZ = ZoneInfo("Europe/Lisbon")
GENERAL = "351900000000-1500000000@g.us"
TRIP = "120363000000000002@g.us"
NOW = datetime(2026, 12, 16, 12, 0, tzinfo=TZ)
NAMES = [("Gil", ["gil", "gilão"]), ("Rafa", ["rafa"]), ("Gustavo", ["gugu"]), ("Peter", [])]


class Resolver:
    def resolve(self, raw):
        return {"gil joão": "Gil"}.get(raw.lower().strip(), raw)

    def is_member(self, name):
        return name in {"Gil", "Rafa", "Gustavo", "Peter"}


@pytest.fixture(autouse=True)
def _fresh_caches():
    member_stats._CACHE.clear()
    stats_query._CACHE.clear()
    yield
    member_stats._CACHE.clear()
    stats_query._CACHE.clear()


def at(*parts):
    return int(datetime(*parts, tzinfo=TZ).timestamp())


def write_jsonl(path, rows):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("".join(json.dumps(row, ensure_ascii=False) + "\n" for row in rows), encoding="utf-8")
    return path


@pytest.fixture
def history(tmp_path):
    # 2024-03-02 is a Saturday, 2024-03-04 a Monday, 2025-06-01 a Sunday,
    # 2026-08-10 a Monday, 2026-08-15 a Saturday, 2026-09-01 a Tuesday.
    archive = write_jsonl(tmp_path / "export.jsonl", [
        {"timestamp": "2024-03-02T09:00:00", "sender": "Gil João", "text": "bom dia malta"},
        {"timestamp": "2024-03-02T09:05:00", "sender": "Rafa", "text": "BOM DIA CRL"},
        {"timestamp": "2024-03-04T23:30:00", "sender": "Gustavo", "text": "alguém acordado? 😂"},
        {"timestamp": "2025-06-01T15:00:00", "sender": "Gil João", "text": "bom dia? já é tarde"},
    ])
    live = [
        {"id": "a", "chat_id": GENERAL, "sender": "Rafa", "text": "bom dia", "timestamp": at(2026, 8, 10, 10, 0)},
        {"id": "b", "chat_id": GENERAL, "sender": "Gustavo", "text": "[Sticker: sapo]",
         "timestamp": at(2026, 8, 10, 10, 1)},
        {"id": "c", "chat_id": GENERAL, "sender": "Gil", "text": "isto foi dito em voz alta",
         "timestamp": at(2026, 8, 10, 10, 2), "media": "audio"},
        {"id": "d", "chat_id": GENERAL, "sender": "Kaya Bot", "text": "bom dia a todos",
         "timestamp": at(2026, 8, 10, 10, 3)},
        {"id": "e", "chat_id": TRIP, "sender": "Peter", "text": "olá", "timestamp": at(2026, 8, 15, 14, 0)},
    ]
    for index in range(5):
        for offset, sender in enumerate(("Gil", "Rafa")):
            live.append({"id": f"f{index}{sender}", "chat_id": GENERAL, "sender": sender, "text": "ok",
                         "timestamp": at(2026, 9, 1, 20, 2 * index + offset)})
    write_jsonl(tmp_path / "live" / "shared.jsonl", [{**row, "scope": "shared"} for row in live])
    members = tmp_path / "members.json"
    members.write_text(json.dumps([{"name": name, "aliases": aliases} for name, aliases in NAMES]),
                       encoding="utf-8")
    return {"archive": archive, "log_dir": tmp_path / "live", "members": members}


def config(history=None):
    data = {"group_members_file": str(history["members"])} if history else {}
    return {"power": {"timezone": "Europe/Lisbon"}, "data": data}


def plan(data, speaker="Rafa"):
    return stats_query.from_plan(data, NAMES, speaker, TZ, NOW)


def counted(history, item):
    rows, _since = stats_query.records(config(), "shared", resolver=Resolver(),
                                       log_dir=history["log_dir"], archive=history["archive"])
    query = plan({"queries": [item]})[0]
    return stats_query.run(rows, query), query


def render(history, data, channel_only=False):
    queries = plan(data)

    def stats_for(query):
        return member_stats.compute(config(), "shared", query.period, resolver=Resolver(),
                                    log_dir=history["log_dir"], archive=history["archive"])

    def records_for(query):
        return stats_query.records(config(), "shared", resolver=Resolver(),
                                   log_dir=history["log_dir"], archive=history["archive"])

    return stats_query.render(queries, stats_for, records_for, TZ)


class TestPlan:
    def test_a_base_metric_and_several_queries(self):
        queries = plan({"queries": [{"metric": "messages", "top": 5}, {"metric": "avg_words", "top": 3}]})
        assert [(query.kind, query.metric, query.top) for query in queries] == [
            ("ranking", "messages", 5), ("ranking", "avg_words", 3)]

    def test_at_most_four_queries(self):
        assert len(plan({"queries": [{"metric": "messages"}] * 9})) == stats_query.MAX_QUERIES

    def test_anything_outside_the_blocks_is_dropped(self):
        queries = plan({"queries": [{"metric": "vibes"}, {"count": "feelings"}, {"metric": "links"},
                                    {"count": "terms", "where": {}}]})
        assert [query.metric for query in queries] == ["links"]

    def test_a_plan_with_nothing_usable_raises(self):
        with pytest.raises(PlanError):
            plan({"queries": [{"metric": "vibes"}]})
        with pytest.raises(PlanError):
            plan("top 5")

    def test_unsupported_says_what(self):
        with pytest.raises(Unsupported, match="rapidez"):
            plan({"queries": [], "unsupported": "a rapidez das respostas"})

    def test_members_are_resolved_and_me_is_the_speaker(self):
        query = plan({"queries": [{"metric": "stickers", "members": ["gilão", "me", "Zé"]}]}, speaker="Rafa")[0]
        assert query.members == ["Gil", "Rafa"] and query.missing == ["Zé"]

    def test_a_card(self):
        assert plan({"queries": [{"card": "gugu"}]})[0].member == "Gustavo"

    @pytest.mark.parametrize("period,label", [
        ("this_year", "2026"), (2024, "2024"), ("last_month", "novembro de 2026"), ("all", "desde sempre"),
        ({"from": "2026-01-01", "to": "2026-01-31"}, "de 01/01/2026 a 31/01/2026")])
    def test_periods(self, period, label):
        assert plan({"queries": [{"metric": "messages", "period": period}]})[0].period.label == label

    def test_a_bad_period_drops_the_query(self):
        with pytest.raises(PlanError):
            plan({"queries": [{"metric": "messages", "period": "the good old days"}]})

    def test_filters_are_normalised(self):
        query = plan({"queries": [{"count": "terms", "where": {
            "terms": ["Bom Dia", "bom dia", ""], "hours": [22, 2], "weekdays": ["sat", "Domingo", 0, "xyz"],
            "kinds": ["caps", "nonsense"]}}]})[0]
        assert query.terms == ["bom dia"] and query.hours == (22, 2)
        assert query.weekdays == [0, 5, 6] and query.kinds == ["caps"]

    def test_a_base_metric_with_filters_becomes_its_custom_twin(self):
        query = plan({"queries": [{"metric": "voice", "where": {"hours": [22, 6]}}]})[0]
        assert (query.kind, query.count, query.form, query.kinds, query.hours) == (
            "custom", "messages", "total", ["voice"], (22, 6))
        longest = plan({"queries": [{"metric": "avg_words", "where": {"weekdays": ["sat"]}}]})[0]
        assert (longest.count, longest.form) == ("words", "per_message")

    def test_a_kind_named_as_a_metric_counts_that_kind(self):
        query = plan({"queries": [{"metric": "emoji"}]})[0]
        assert (query.kind, query.kinds) == ("custom", ["emoji"])

    def test_per_day_on_a_base_metric(self):
        query = plan({"queries": [{"metric": "messages", "as": "per_day"}]})[0]
        assert (query.kind, query.form) == ("custom", "per_day")


@pytest.mark.parametrize("raw", [
    '```json\n{"queries": [{"metric": "messages"}]}\n```',
    'Claro! {"queries": [{"metric": "messages"}]} espero que ajude',
])
def test_parse_json_reads_through_fences_and_chatter(raw):
    assert stats_query.parse_json(raw) == {"queries": [{"metric": "messages"}]}


@pytest.mark.parametrize("raw", ["", "o Gil tem 1070 mensagens", '{"queries": [}'])
def test_parse_json_refuses_garbage(raw):
    with pytest.raises(PlanError):
        stats_query.parse_json(raw)


class TestCounting:
    def test_weekend_messages(self, history):
        tally, query = counted(history, {"count": "messages", "where": {"weekdays": ["sat", "sun"]}})
        assert dict(tally.amount) == {"Gil": 2, "Rafa": 1, "Peter": 1}

    def test_a_term_in_the_morning(self, history):
        tally, _query = counted(history, {"count": "messages", "where": {"terms": ["bom dia"], "hours": [6, 12]}})
        assert dict(tally.amount) == {"Gil": 1, "Rafa": 2}

    def test_a_term_as_a_share_of_each_ones_messages(self, history):
        tally, query = counted(history, {"count": "messages", "where": {"terms": ["bom dia"]}, "as": "share"})
        assert tally.value("Gil", query) == pytest.approx(2 / 8)
        assert tally.value("Rafa", query) == pytest.approx(2 / 7)
        assert stats_query.custom_lines(tally, query) == ["1. Rafa: 28,6 % (2 de 7)", "2. Gil: 25,0 % (2 de 8)"]

    def test_the_bot_never_counts(self, history):
        tally, _query = counted(history, {"count": "terms", "where": {"terms": ["bom dia"]}})
        assert "Kaya Bot" not in tally.base and sum(tally.amount.values()) == 4

    def test_conversation_starts(self, history):
        tally, _query = counted(history, {"count": "messages", "where": {"kinds": ["conversation_start"]}})
        assert dict(tally.amount) == {"Gil": 3, "Gustavo": 1, "Rafa": 1, "Peter": 1}

    def test_caps_emoji_and_voice(self, history):
        assert dict(counted(history, {"metric": "caps"})[0].amount) == {"Rafa": 1}
        assert dict(counted(history, {"metric": "emoji"})[0].amount) == {"Gustavo": 1}
        assert dict(counted(history, {"count": "messages", "where": {"kinds": ["voice"]}})[0].amount) == {"Gil": 1}

    def test_by_year_chronological_names_the_peak(self, history):
        tally, query = counted(history, {"count": "messages", "by": "year", "order": "time"})
        assert stats_query.custom_lines(tally, query) == ["2024: 3", "2025: 1", "2026: 14"]
        assert stats_query.peak_line(tally, query) == "O máximo foi 2026: 14."

    def test_the_least_first(self, history):
        tally, query = counted(history, {"count": "messages", "order": "asc", "top": 2})
        assert stats_query.custom_lines(tally, query) == ["1. Peter: 1", "2. Gustavo: 2"]

    def test_a_comparison_keeps_the_overall_places(self, history):
        tally, query = counted(history, {"count": "messages", "members": ["Peter", "Gil"]})
        assert stats_query.custom_lines(tally, query) == ["1. Gil: 8", "4. Peter: 1"]


class TestBlock:
    def test_two_questions_two_lists_written_by_code(self, history):
        block, shape, listing = render(history, {"queries": [{"metric": "messages", "top": 2},
                                                             {"metric": "avg_words", "top": 1}]})
        assert shape == "multi"
        assert listing.split("\n") == ["*Mensagens*", "1. Gil: 8, 44,4 % do grupo", "2. Rafa: 7, 38,9 % do grupo",
                                       "", "*Palavras por mensagem (média)*", "1. Gil: 2,4 (8 mensagens)"]
        assert "uma por pergunta" in block and "não os alteres" in block

    def test_a_custom_list_has_a_title_from_code(self, history):
        _block, shape, listing = render(history, {"queries": [
            {"count": "messages", "where": {"weekdays": ["sat", "sun"]}}]})
        assert shape == "ranking" and listing.startswith("*Mensagens ao fim de semana*\n1. Gil: 2")

    def test_nothing_counted_says_so(self, history):
        block, shape, listing = render(history, {"queries": [{"metric": "messages", "period": 2021}]})
        assert shape == "empty" and listing == "" and "não inventes números" in block

    def test_an_unknown_name_is_said(self, history):
        block, _shape, _listing = render(history, {"queries": [{"metric": "messages", "members": ["Zé", "Gil"]}]})
        assert "Não há nenhum membro com este nome: Zé" in block

    def test_voice_notes_are_counted_since_they_were_marked(self, history):
        block, _shape, _listing = render(history, {"queries": [{"metric": "voice"}]})
        assert "os áudios só são contados desde 10/08/2026" in block

    def test_a_card_and_a_list(self, history):
        block, shape, listing = render(history, {"queries": [{"card": "Gil"}, {"metric": "night"}]})
        assert shape == "card+lists" and "Ficha do Gil:" in block and "Ficha" not in listing


class TestGather:
    def gather(self, history, text, generate=None, **kwargs):
        return member_stats.gather(config(history), text, "shared", speaker="Rafa", resolver=Resolver(),
                                   log_dir=history["log_dir"], archive=history["archive"],
                                   generate=generate, now=NOW, **kwargs)

    def test_the_models_plan_is_used(self, history):
        seen = []

        def generate(messages, max_new_tokens):
            seen.append(messages)
            return '{"queries": [{"metric": "messages", "top": 1}, {"metric": "caps"}]}'

        _block, meta, listing = self.gather(history, "top 1 e quem grita mais?", generate,
                                            recent_lines=["Gil: bora ver stats"], query="top 1 de mensagens")
        assert meta["stats_plan"] == "model" and meta["stats_queries"] == 2 and meta["stats_custom"] == 1
        assert "*Mensagens em maiúsculas*\n1. Rafa: 1" in listing
        system, user = seen[0][0]["content"], seen[0][1]["content"]
        assert "Members: Gil, Rafa, Gustavo, Peter" in system and "Today is 2026-12-16" in system
        assert "Gil: bora ver stats" in user and "asked by Rafa" in user and "top 1 de mensagens" in user

    def test_a_bad_plan_falls_back_to_the_parser(self, history):
        _block, meta, listing = self.gather(history, "top 2 de mensagens", lambda *_args: "não sei")
        assert meta["stats_plan"] == "parser" and meta["stats_plan_error"] == "PlanError"
        assert listing.startswith("1. Gil: 8")

    def test_a_failing_model_falls_back_too(self, history):
        def broken(*_args):
            raise TimeoutError("broker")

        _block, meta, _listing = self.gather(history, "top 2", broken)
        assert meta["stats_plan"] == "parser" and meta["stats_plan_error"] == "TimeoutError"

    def test_an_uncountable_question_is_said_to_be(self, history):
        block, meta, listing = self.gather(
            history, "quem responde mais depressa?",
            lambda *_args: '{"queries": [], "unsupported": "a rapidez das respostas"}')
        assert meta["stats_plan"] == "unsupported" and listing == ""
        assert "a rapidez das respostas" in block and "sem inventar números" in block

    def test_a_tool_plan(self, history):
        _block, meta, listing = self.gather(history, "x", plan={"queries": [{"metric": "emoji"}]})
        assert meta["stats_plan"] == "tool" and "1. Gustavo: 1" in listing


class TestParserReadsEveryMetric:
    def parse(self, text):
        return member_stats.parse_request(text, "Rafa", NAMES, TZ, NOW)

    def test_both_halves_of_the_question(self):
        request = self.parse("qual é o top 5 de pessoas com mais mensagens e quem escreve os maiores "
                             "testamentos em média?")
        assert request.metrics == ["messages", "avg_words"] and request.top == 5

    @pytest.mark.parametrize("text,metrics", [
        ("quem manda mais stickers nas mensagens?", ["stickers"]),
        ("quem manda as mensagens mais longas?", ["avg_words"]),
        ("top 5 de mensagens", ["messages"]),
        ("quem manda mais stickers e quem diz mais palavrões?", ["stickers", "swears"]),
    ])
    def test_one_metric_per_thing_asked(self, text, metrics):
        assert self.parse(text).metrics == metrics


def test_a_voice_note_is_marked_in_the_log_and_survives_its_fill(tmp_path):
    from src.data.message_log import MessageLog, apply_amendments

    log = MessageLog(str(tmp_path))
    log.append(chat_id=GENERAL, message_id="v1", sender="Gil", text="[Áudio: (ainda por ouvir)]",
               timestamp=1, scope="shared", media="audio")
    log.amend(chat_id=GENERAL, message_id="v1", sender="Gil", text="bora jantar", timestamp=1, scope="shared")
    rows = [json.loads(line) for line in (tmp_path / "shared.jsonl").read_text().splitlines()]
    merged = list(apply_amendments(rows))
    assert merged[0]["text"] == "bora jantar" and merged[0]["media"] == "audio"


@pytest.mark.parametrize("text,prose", [
    ("O Rafa grita mais.\n\nRanking de mensagens em maiúsculas:\n\n*Mensagens*\n1. Rafa: 77", "O Rafa grita mais."),
    ("O Gustavo lidera.\n*O Gustavo é imparável!*", "O Gustavo lidera.\n*O Gustavo é imparável!*"),
    ("Top 5 de quem fala mais:\nGil: 3\nO Gil manda.", "O Gil manda."),
    ("O pico é às 15h.\n\n1. 1234\n2. 1111\n\nBora.", "O pico é às 15h.\n\nBora."),
    ("1. O Gil fala mais\n2. O Rafa ri-se mais", "1. O Gil fala mais\n2. O Rafa ri-se mais"),
])
def test_copied_lists_and_headings_are_dropped_and_prose_kept(text, prose):
    assert member_stats.strip_lists(text) == prose


def test_a_number_in_a_dropped_list_is_not_flagged():
    from src.chat import member_stats as ms

    prose = ms.strip_lists("O Gil lidera com 4321.\n10. Peter: 19")
    assert ms.unverified_numbers(prose, "1. Gil: 4321") == []
