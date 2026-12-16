"""A stats turn answers from the counted block and nothing else.

2026-12-15: "count the messages and shit" routed CMD_COUNT, had no word to count,
and the model invented "o Gil mandou 1070 mensagens". A count with no term about
activity now becomes CMD_STATS; the block is the whole context (no retrieval, no
summary, no web search) and a number the block never gave is logged.
"""
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).parent.parent))

from src.chat import member_stats, router
from src.chat.engine import KayaEngine

GROUP = "351900000000-1500000000@g.us"


class Backend:
    def __init__(self, label, answer="O Gil lidera com 3 mensagens."):
        self.label = label
        self.answer = answer
        self.answer_calls = []

    def generate(self, messages, *, max_new_tokens=None, sampling=None):
        if max_new_tokens is not None and max_new_tokens <= 16:
            return self.label
        self.answer_calls.append({"messages": messages, "max_new_tokens": max_new_tokens})
        return self.answer


class Retriever:
    def __init__(self):
        self.retrieve_all_calls = []

    def named_members(self, text):
        return []

    def extract_query_persons(self, query):
        return []

    def retrieve_all(self, *args, **kwargs):
        self.retrieve_all_calls.append((args, kwargs))
        return "contexto do grupo"

    def retrieve(self, *args, **kwargs):
        return []


@pytest.fixture(autouse=True)
def _counted(monkeypatch):
    from src.chat import web_search

    def no_web(*args, **kwargs):
        raise AssertionError("web search on a stats turn")

    monkeypatch.setattr(web_search, "maybe_web_search", no_web)
    calls = []

    def fake_gather(config, request, scope, **kwargs):
        calls.append({"request": request, "scope": scope, **kwargs})
        return ("Ranking de mensagens:\n1. Gil: 3\n2. Rafa: 2\nUsa estes números tal como estão.",
                {"stats_shape": "ranking", "stats_metric": "messages", "stats_period": "desde sempre"},
                "1. Gil: 3\n2. Rafa: 2")

    monkeypatch.setattr(member_stats, "gather", fake_gather)
    return calls


def make_engine(backend, retriever):
    config = {
        "chat": {
            "router": {"enabled": True, "max_new_tokens": 8, "fallback_mode": "factual"},
            "modes": {"factual": {"retrieval": True, "max_new_tokens": 256, "brevity_hint": "BREVE"}},
            "concurrency": {"acquire_timeout": 5},
        },
        "rag": {"enabled": True},
        "inference": {"max_new_tokens": 768, "max_new_tokens_default": 256, "temperature": 0.8},
        "web_search": {"enabled": False},
        "power": {"timezone": "Europe/Lisbon"},
    }
    return KayaEngine(model=None, tokenizer=None, retriever=retriever, config=config, backend=backend)


def user_turn(backend):
    return backend.answer_calls[0]["messages"][-1]["content"]


def test_a_stats_turn_reads_the_counted_block(_counted):
    backend = Backend("CMD_STATS\nQ: quem são os 3 mais ativos?")
    retriever = Retriever()
    reply = make_engine(backend, retriever).respond(
        "What's the top 3?", "Rafa", [], "sys", scope="shared", chat_id=GROUP, summary="RESUMO")
    assert reply.route.command == router.CMD_STATS
    turn = user_turn(backend)
    assert "1. Gil: 3" in turn
    assert "RESUMO" not in turn and "BREVE" not in turn
    assert retriever.retrieve_all_calls == [] or all(
        call[1].get("retrieval") is False for call in retriever.retrieve_all_calls)
    assert "contexto do grupo" not in turn
    assert backend.answer_calls[0]["max_new_tokens"] >= 400
    assert _counted[0]["request"] == "What's the top 3?"
    assert _counted[0]["query"] == "quem são os 3 mais ativos?"
    assert reply.text == "O Gil lidera com 3 mensagens.\n\n1. Gil: 3\n2. Rafa: 2"
    assert _counted[0]["scope"] == "shared" and _counted[0]["chat_id"] == GROUP


def test_a_count_with_no_word_becomes_stats(_counted):
    backend = Backend("CMD_COUNT\nQ: quantas vezes é que o Gil disse algo no chat?")
    reply = make_engine(backend, Retriever()).respond(
        "Nah like count the messages and shit", "Rafa", [], "sys", scope="shared")
    assert reply.route.command == router.CMD_STATS
    assert "1. Gil: 3" in user_turn(backend)


def test_a_count_of_a_word_stays_a_count(_counted, monkeypatch):
    from types import SimpleNamespace
    from src.chat import web_search

    monkeypatch.setattr(web_search, "maybe_web_search",
                        lambda *args, **kwargs: SimpleNamespace(used=False, answer=""))
    backend = Backend("CMD_COUNT")
    reply = make_engine(backend, Retriever()).respond(
        'quantas vezes disseram "xpto"?', "Rafa", [], "sys", scope="shared")
    assert reply.route.command == router.CMD_COUNT
    assert _counted == []


def test_an_invented_number_is_logged():
    backend = Backend("CMD_STATS", answer="O Gil mandou 1070 mensagens, o Rafa 2.")
    reply = make_engine(backend, Retriever()).respond("top 5", "Rafa", [], "sys", scope="shared")
    assert reply.telemetry["stats_numbers_unverified"] == ["1070"]
    assert reply.telemetry["stats_shape"] == "ranking"


def test_true_numbers_pass():
    backend = Backend("CMD_STATS", answer="O Gil lidera com 3, o Rafa tem 2.")
    reply = make_engine(backend, Retriever()).respond("top 5", "Rafa", [], "sys", scope="shared")
    assert reply.telemetry["stats_numbers_unverified"] == []


def test_the_ranking_is_written_by_code_whatever_the_model_lists():
    """On the live model a top 3 came back cut at the asker's own line ("Rafa: 2",
    which clean_response takes for a new turn) and, once allowed to list, padded
    with invented "Ricky: 0" lines. The list is code's; the model's is dropped."""
    answer = "Aqui vai:\n1. Gil: 3\nRafa: 2\n3. Ricky: 0\nO Gil vive aqui."
    reply = make_engine(Backend("CMD_STATS", answer=answer), Retriever()).respond(
        "top 3", "Rafa", [], "sys", scope="shared")
    assert reply.text == "Aqui vai:\nO Gil vive aqui.\n\n1. Gil: 3\n2. Rafa: 2"


class Planner(Backend):
    """The live order of calls: the router (short), the stats plan, the reply."""

    def __init__(self, label, plan, answer="O Gil lidera."):
        super().__init__(label, answer)
        self.plan = plan
        self.plan_calls = []

    def generate(self, messages, *, max_new_tokens=None, sampling=None):
        if messages[0]["content"].startswith("You plan answers"):
            self.plan_calls.append({"messages": messages, "sampling": sampling})
            return self.plan
        return super().generate(messages, max_new_tokens=max_new_tokens, sampling=sampling)


def test_the_model_plans_what_to_count(tmp_path, monkeypatch):
    """2026-12-16: "o top 5 de mensagens e quem escreve os maiores testamentos?" lost its
    first half to the one-metric parser. The model now plans both; code counts both."""
    calls = {}

    def fake_gather(config, request, scope, **kwargs):
        calls.update(kwargs)
        raw = kwargs["generate"]([{"role": "system", "content": "You plan answers…"},
                                  {"role": "user", "content": request}], 400)
        assert raw.startswith("{")
        return ("Ranking de mensagens:\n1. Gil: 3\nRanking de palavras por mensagem (média):\n1. Rafa: 9,5",
                {"stats_shape": "multi", "stats_plan": "model"},
                "*Mensagens*\n1. Gil: 3\n\n*Palavras por mensagem (média)*\n1. Rafa: 9,5")

    monkeypatch.setattr(member_stats, "gather", fake_gather)
    backend = Planner("CMD_STATS", '{"queries": [{"metric": "messages"}, {"metric": "avg_words"}]}')
    reply = make_engine(backend, Retriever()).respond(
        "top 5 de mensagens e quem escreve os maiores testamentos?", "Rafa", ["Gil: bora"], "sys",
        scope="shared", chat_id=GROUP)
    assert backend.plan_calls[0]["sampling"]["temperature"] == 0.0
    assert calls["recent_lines"] == ["Gil: bora"]
    assert reply.telemetry["stats_plan"] == "model"
    assert reply.text.endswith("*Palavras por mensagem (média)*\n1. Rafa: 9,5")


def test_a_count_with_no_word_is_planned_as_stats(_counted):
    backend = Backend("CMD_COUNT")
    reply = make_engine(backend, Retriever()).respond(
        "quem é que escreve mais em maiúsculas?", "Rafa", [], "sys", scope="shared")
    assert reply.route.command == router.CMD_STATS
    assert _counted[0]["generate"] is not None


def test_the_planner_can_be_switched_off(_counted):
    engine = make_engine(Backend("CMD_STATS"), Retriever())
    engine.config["chat"]["stats"] = {"planner": False}
    engine.respond("top 5", "Rafa", [], "sys", scope="shared")
    assert _counted[0]["generate"] is None
