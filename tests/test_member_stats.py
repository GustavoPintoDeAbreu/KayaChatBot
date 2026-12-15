"""Member stats are counted from every message, never remembered.

On 2026-12-15 the group asked for the most active members and a top 5 with
numbers. The bot said "Gil 1070" and a top 3 of Gil, Gustavo, Pedro; counted, it
was Gustavo, Gil, Rafa with about six thousand each. These tests pin the counts,
the scope and period boundaries, and the block's refusal to be adjusted.
"""
import json
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

import pytest

sys.path.insert(0, str(Path(__file__).parent.parent))

from src.chat import member_stats

TZ = ZoneInfo("Europe/Lisbon")
GENERAL = "351900000000-1500000000@g.us"
TRIP = "120363000000000002@g.us"
NOW = datetime(2026, 12, 15, 22, 0, tzinfo=TZ)
LIVE_START = int(datetime(2026, 8, 9, 12, 0, tzinfo=TZ).timestamp())


class Resolver:
    ALIASES = {"gil joão": "Gil", "gil": "Gil", "rafa": "Rafa", "rafael": "Rafa",
               "gustavo": "Gustavo", "gugu": "Gustavo", "peter": "Peter"}

    def resolve(self, raw):
        return self.ALIASES.get(raw.lower().strip(), raw)

    def is_member(self, name):
        return name in {"Gil", "Rafa", "Gustavo", "Peter"}


@pytest.fixture(autouse=True)
def _fresh_cache():
    member_stats._CACHE.clear()
    yield
    member_stats._CACHE.clear()


def write_jsonl(path, rows):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8") as handle:
        for row in rows:
            handle.write(json.dumps(row, ensure_ascii=False) + "\n")
        handle.write("{not json\n")
    return path


def live_row(index, sender, text, offset=0, chat=GENERAL, **extra):
    return {"id": f"id{index}", "chat_id": chat, "sender": sender, "text": text,
            "timestamp": LIVE_START + offset, "scope": "shared", **extra}


@pytest.fixture
def history(tmp_path):
    archive = write_jsonl(tmp_path / "export.jsonl", [
        {"timestamp": "2020-03-26T15:33:00", "sender": "Gil João", "text": "ahahah que cena"},
        {"timestamp": "2020-03-26T03:10:00", "sender": "Gil João", "text": "caralho estou acordado?"},
        {"timestamp": "2025-05-01T12:00:00", "sender": "Rafa", "text": "bora jantar"},
        {"timestamp": "2025-05-01T12:01:00", "sender": "+351 912 345 678", "text": "quem sou eu"},
    ])
    live = write_jsonl(tmp_path / "live" / "shared.jsonl", [
        live_row(1, "Gustavo", "[Sticker: um sapo]", 0),
        live_row(2, "Gustavo", "[Imagem: um barco] olhem isto", 60),
        live_row(3, "Rafa", "@Gustavo que barco é esse?", 120, reply_to_text="[Imagem: um barco] olhem isto"),
        live_row(4, "Gil", "@Kaya Bot quem é o mais ativo?", 180),
        live_row(5, "Peter", "kkkk https://example.com", 240, chat=TRIP),
        live_row(6, "Kaya Bot", "sou eu", 300),
        live_row(7, "Rafa", "[Áudio: bora]", 360),
    ])
    write_jsonl(tmp_path / "live" / "dm_abc.jsonl", [
        {"id": "d1", "chat_id": "dm@c.us", "sender": "Gil", "text": "segredo", "timestamp": LIVE_START,
         "scope": "dm_abc"}])
    return {"archive": archive, "log_dir": live.parent}


def config():
    return {"power": {"timezone": "Europe/Lisbon"}, "data": {}}


def compute(history, **kwargs):
    kwargs.setdefault("resolver", Resolver())
    return member_stats.compute(config(), "shared", log_dir=history["log_dir"],
                                archive=history["archive"], **kwargs)


class TestCounting:
    def test_counts_live_and_export_with_aliases_folded(self, history):
        stats = compute(history)
        assert {name: row.messages for name, row in stats.members.items()} == {
            "Gil": 3, "Rafa": 3, "Gustavo": 2, "Peter": 1}

    def test_non_members_and_the_bot_are_not_listed(self, history):
        stats = compute(history)
        assert "+351 912 345 678" not in stats.members and "Kaya Bot" not in stats.members
        assert stats.others == 1

    def test_media_mentions_replies_and_kaya(self, history):
        stats = compute(history)
        assert stats.members["Gustavo"].stickers == 1 and stats.members["Gustavo"].photos == 1
        assert stats.members["Rafa"].voice == 1
        assert stats.members["Gustavo"].mentioned == 1
        assert stats.members["Gustavo"].replies_received == 1
        assert stats.members["Gil"].to_kaya == 1
        assert stats.members["Peter"].links == 1

    def test_laughs_swears_questions_and_night(self, history):
        gil = compute(history).members["Gil"]
        assert gil.laughs == 1 and gil.swears == 1 and gil.questions == 2 and gil.night == 1
        assert compute(history).members["Peter"].laughs == 1

    def test_media_descriptions_are_not_counted_as_words(self, history):
        assert compute(history).members["Gustavo"].words == 2

    def test_a_dm_counts_only_its_own_file(self, history):
        stats = member_stats.compute(config(), "dm_abc", log_dir=history["log_dir"],
                                     resolver=Resolver())
        assert {name: row.messages for name, row in stats.members.items()} == {"Gil": 1}

    def test_a_channel_keeps_its_own_messages(self, history):
        trip = compute(history, chat_id=TRIP)
        assert {name: row.messages for name, row in trip.members.items()} == {"Peter": 1}
        general = compute(history, chat_id=GENERAL)
        assert general.members["Gil"].messages == 3

    def test_a_period_bounds_the_count(self, history):
        period = member_stats.parse_period("em 2025", TZ, NOW)
        stats = compute(history, period=period)
        assert {name: row.messages for name, row in stats.members.items()} == {"Rafa": 1}

    def test_ranking_orders_by_value_then_name(self, history):
        assert member_stats.ranking(compute(history), "messages")[:2] == [("Gil", 3.0), ("Rafa", 3.0)]


class TestParsing:
    NAMES = [("Gil", ["gil", "gilão"]), ("Rafa", ["rafa", "rafael"]), ("Gustavo", ["gugu"])]

    def parse(self, text, speaker="Rafa"):
        return member_stats.parse_request(text, speaker, self.NAMES, TZ, NOW)

    @pytest.mark.parametrize("text,top", [
        ("What's the top 3?", 3), ("Qual é o top 5 e diz o número de mensagens de cada um", 5),
        ("quem é o mais ativo?", 5), ("dá-me a lista de todos", None), ("top três", 3)])
    def test_top_n(self, text, top):
        request = self.parse(text)
        assert request.ranking and request.top == top

    @pytest.mark.parametrize("text,metric", [
        ("quem manda mais stickers?", "stickers"), ("quem é que diz mais palavrões?", "swears"),
        ("quem está acordado de noite?", "night"), ("who talks to the bot the most?", "to_kaya"),
        ("quem manda mais áudios", "voice"), ("who's the most active?", "messages"),
        ("Ahaha não tava à espera. Qual é o top 5 de mensagens?", "messages"),
        ("quem é que se ri mais?", "laughs")])
    def test_metric(self, text, metric):
        assert self.parse(text).metric == metric

    def test_members_and_self(self):
        assert self.parse("stats do gilão").members == ["Gil"]
        assert self.parse("e as minhas stats?").members == ["Rafa"]
        assert self.parse("diz-me o top 5").members == []

    @pytest.mark.parametrize("text,label", [
        ("este ano", "2026"), ("hoje", "hoje"), ("em 2024", "2024"), ("este mês", "dezembro de 2026"),
        ("quem é o mais ativo?", "desde sempre"),
        ("top 5 desde que começámos em março de 2020", "desde sempre")])
    def test_period(self, text, label):
        assert member_stats.parse_period(text, TZ, NOW).label == label

    @pytest.mark.parametrize("text", ["count the messages and shit", "quem manda mais mensagens",
                                      "quem é que diz mais palavrões?"])
    def test_activity_without_a_term(self, text):
        assert member_stats.asks_for_activity(text)

    def test_a_word_question_is_not_activity(self):
        assert not member_stats.asks_for_activity("quantas vezes disseram xpto?")


class TestBlock:
    def block(self, history, text, speaker="Rafa"):
        request = member_stats.parse_request(text, speaker, TestParsing.NAMES, TZ, NOW)
        stats = compute(history, period=request.period)
        block, shape, _listing = member_stats.format_block(stats, request, TZ)
        return block, shape

    def test_ranking_has_exact_numbers_and_the_contract(self, history):
        block, shape = self.block(history, "top 3 de quem fala mais")
        assert shape == "ranking"
        assert "1. Gil: 3" in block and "2. Rafa: 3" in block and "3. Gustavo: 2" in block
        assert "Peter" not in block
        assert "não os alteres" in block and "sem roast" in block

    def test_a_named_member_outside_the_top_is_still_shown(self, history):
        block, _shape = self.block(history, "top 1, e o gugu?")
        assert "1. Gil: 3" in block and "3. Gustavo: 2" in block and "2. Rafa" not in block

    def test_a_card_for_a_named_member(self, history):
        block, shape = self.block(history, "stats do Gil")
        assert shape == "card" and "Ficha do Gil:" in block
        assert "- mensagens: 3 (1.º de 4" in block
        assert "primeira mensagem: 26/03/2020" in block

    def test_live_only_metrics_say_since_when(self, history):
        block, _shape = self.block(history, "quem manda mais stickers?")
        assert "1. Gustavo: 1" in block and "só são contados desde 09/08/2026" in block

    def test_an_overview_has_highlights(self, history):
        block, shape = self.block(history, "estatísticas do grupo")
        assert shape == "overview" and "Destaques:" in block and "mais stickers: Gustavo" in block

    def test_an_empty_period_says_so(self, history):
        block, shape = self.block(history, "quem é o mais ativo em 2021?")
        assert shape == "empty" and "não inventes números" in block


def test_gather_never_raises(tmp_path, monkeypatch):
    def broken(*args, **kwargs):
        raise OSError("disk gone")

    monkeypatch.setattr(member_stats, "compute", broken)
    block, meta, listing = member_stats.gather(config(), "top 5", "shared", log_dir=tmp_path)
    assert block == member_stats.UNREADABLE and meta == {"stats_error": "OSError"} and listing == ""


def test_signature_words_skip_stopwords_and_names(history):
    stats = compute(history)
    for _index in range(5):
        stats.members["Rafa"].tokens.update(["lelelel", "que", "gil"])
    words = member_stats.signature_words(stats, "Rafa", exclude=["Gil"])
    assert words[0] == "lelelel" and "que" not in words and "gil" not in words


@pytest.mark.parametrize("reply,unverified", [
    ("O Gustavo tem 6 152 mensagens, o Gil 5901.", []),
    ("O Gil mandou 1070 mensagens.", ["1070"]),
    ("Top 3, o Rafa em 3.º com 5178", []),
])
def test_unverified_numbers(reply, unverified):
    block = "1. Gustavo: 6152\n2. Gil: 5901\n3. Rafa: 5178"
    assert member_stats.unverified_numbers(reply, block) == unverified


class TestMerge:
    NAMES = TestParsing.NAMES

    def merged(self, message, rewrite, speaker="Gil"):
        parse = lambda text: member_stats.parse_request(text, speaker, self.NAMES, TZ, NOW)  # noqa: E731
        return member_stats.merge_requests(parse(message), parse(rewrite))

    def test_the_message_shape_wins_over_the_thread(self):
        request = self.merged("stats do Gil", "estatísticas do Gil no ranking do top 3")
        assert request.members == ["Gil"] and not request.ranking

    def test_a_bare_follow_up_borrows_from_the_rewrite(self):
        request = self.merged("Sim, mas diz o número das do top 3", "número de mensagens do Gustavo e do Rafa")
        assert request.ranking and request.top == 3
        request = self.merged("só tens o meu?", "qual é o top 5 de mensagens?", speaker="")
        assert request.ranking and request.top == 5

    def test_a_period_in_the_rewrite_is_kept(self):
        assert self.merged("e quem manda mais stickers?", "stickers este ano").period.label == "2026"


class TestListing:
    def test_the_list_is_written_by_code_and_the_models_list_dropped(self):
        text = "O Gustavo lidera.\n\n1. Gustavo: 6128\n2. Gil: 5901\n6. Ricky: 0\nRei do chat."
        out = member_stats.attach_listing(text, "1. Gustavo: 6128\n2. Gil: 5901")
        assert out == "O Gustavo lidera.\n\nRei do chat.\n\n1. Gustavo: 6128\n2. Gil: 5901"

    def test_no_listing_leaves_the_text_alone(self):
        assert member_stats.attach_listing("Gil: 3 fotos", "") == "Gil: 3 fotos"

    def test_a_ranking_block_returns_its_listing(self, history):
        request = member_stats.parse_request("top 2", "Rafa", TestParsing.NAMES, TZ, NOW)
        _block, shape, listing = member_stats.format_block(compute(history), request, TZ)
        assert shape == "ranking" and listing.splitlines()[0].startswith("1. Gil: 3")
        assert len(listing.splitlines()) == 2
