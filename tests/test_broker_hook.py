"""ensure_model_loaded against a mocked llama-swap broker, and Whisper's idle unload."""
import sys
from pathlib import Path

import pytest
import requests

sys.path.insert(0, str(Path(__file__).parent.parent))

from src.chat import stt
from src.chat.inference_backend import broker_target, ensure_model_loaded


class _Resp:
    def __init__(self, payload=None):
        self._payload = payload or {}

    def json(self):
        return self._payload

    def raise_for_status(self):
        return None


def _config(tmp_path, url):
    return {"inference": {"gguf": {"server_url": url},
                          "broker": {"evict_before_use": ["big", "qwen-impl-g1"],
                                     "activity_file": str(tmp_path / "active")}}}


def test_broker_target_parses_upstream_urls():
    assert broker_target("http://llm-broker:8080/upstream/kaya") == ("http://llm-broker:8080", "kaya")
    assert broker_target("http://llm-broker:8080/upstream/kaya/") == ("http://llm-broker:8080", "kaya")
    assert broker_target("http://llama:8080") is None


def test_plain_llama_server_only_records_activity(tmp_path, monkeypatch):
    monkeypatch.delenv("KAYA_LLAMA_URL", raising=False)
    calls = []
    monkeypatch.setattr(requests, "get", lambda *a, **k: calls.append(a) or _Resp())
    ensure_model_loaded(_config(tmp_path, "http://llama:8080"))
    assert calls == []
    assert (tmp_path / "active").read_text().strip().isdigit()


def test_broker_evicts_borrowers_then_loads(tmp_path, monkeypatch):
    monkeypatch.delenv("KAYA_LLAMA_URL", raising=False)
    gets, posts = [], []

    def fake_get(url, **kwargs):
        gets.append(url)
        if url.endswith("/running"):
            return _Resp({"running": [{"model": "big", "state": "ready"}]})
        return _Resp()

    monkeypatch.setattr(requests, "get", fake_get)
    monkeypatch.setattr(requests, "post", lambda url, **k: posts.append(url) or _Resp())
    ensure_model_loaded(_config(tmp_path, "http://b:8080/upstream/kaya"))
    assert posts == ["http://b:8080/api/models/unload/big"]
    assert gets[-1] == "http://b:8080/upstream/kaya/health"


def test_borrower_patterns_cover_every_gpu1_model(tmp_path, monkeypatch):
    monkeypatch.delenv("KAYA_LLAMA_URL", raising=False)
    posts = []
    running = ["kaya", "qwen-impl", "qwen-uncensored-g1", "qwen-impl-g1"]

    def fake_get(url, **kwargs):
        if url.endswith("/running"):
            return _Resp({"running": [{"model": m, "state": "ready"} for m in running]})
        return _Resp()

    config = _config(tmp_path, "http://b:8080/upstream/kaya")
    config["inference"]["broker"]["evict_before_use"] = ["big", "qwen-long", "*-g1"]
    monkeypatch.setattr(requests, "get", fake_get)
    monkeypatch.setattr(requests, "post", lambda url, **k: posts.append(url) or _Resp())
    ensure_model_loaded(config)
    # Both GPU1 borrowers go; the GPU0 coder and Kaya herself stay.
    assert posts == ["http://b:8080/api/models/unload/qwen-impl-g1",
                     "http://b:8080/api/models/unload/qwen-uncensored-g1"]


def test_broker_failure_never_raises(tmp_path, monkeypatch):
    monkeypatch.delenv("KAYA_LLAMA_URL", raising=False)

    def boom(*args, **kwargs):
        raise requests.ConnectionError("down")

    monkeypatch.setattr(requests, "get", boom)
    ensure_model_loaded(_config(tmp_path, "http://b:8080/upstream/kaya"))


def test_whisper_unload_drops_the_model(monkeypatch):
    monkeypatch.setattr(stt, "_model", object())
    stt.unload()
    assert stt._model is None


def test_whisper_idle_timer_respects_zero(monkeypatch):
    monkeypatch.setattr(stt, "_unload_timer", None)
    stt._schedule_unload({"chat": {"audio": {"whisper_idle_unload_minutes": 0}}})
    assert stt._unload_timer is None
    stt._schedule_unload({"chat": {"audio": {"whisper_idle_unload_minutes": 5}}})
    assert stt._unload_timer is not None
    stt._unload_timer.cancel()


def test_ollama_behind_the_broker_is_warmed_with_a_generate(tmp_path, monkeypatch):
    monkeypatch.setenv("KAYA_INFERENCE_BACKEND", "ollama")
    monkeypatch.setenv("KAYA_OLLAMA_URL", "http://b:8080/upstream/kaya")
    monkeypatch.setenv("KAYA_OLLAMA_MODEL", "gemma4:12b-it-q8_0")
    posts = []
    monkeypatch.setattr(requests, "get", lambda url, **k: _Resp({"running": []}))
    monkeypatch.setattr(requests, "post", lambda url, **k: posts.append((url, k.get("json"))) or _Resp())
    ensure_model_loaded(_config(tmp_path, "http://unused:8080"))
    assert posts == [("http://b:8080/upstream/kaya/api/generate", {"model": "gemma4:12b-it-q8_0"})]


def test_one_chat_payload_serves_both_runtimes(monkeypatch):
    from src.chat.inference_backend import openai_chat_fields, resolve_server_url

    monkeypatch.setenv("KAYA_INFERENCE_BACKEND", "ollama")
    monkeypatch.setenv("KAYA_OLLAMA_URL", "http://ollama:11434")
    monkeypatch.setenv("KAYA_LLAMA_URL", "http://llama:8080")
    fields = openai_chat_fields({})
    assert fields["reasoning_effort"] == "none"
    assert fields["chat_template_kwargs"] == {"enable_thinking": False}
    assert resolve_server_url({}) == "http://ollama:11434"
    monkeypatch.setenv("KAYA_INFERENCE_BACKEND", "gguf")
    assert resolve_server_url({}) == "http://llama:8080"


def test_ollama_keep_alive_is_sent_as_a_number():
    from src.chat.inference_backend import OllamaBackend

    assert OllamaBackend(None, "http://o", "m", keep_alive="-1").keep_alive == -1
    assert OllamaBackend(None, "http://o", "m", keep_alive="30m").keep_alive == "30m"


def test_broker_calls_name_kaya_in_the_user_agent(tmp_path, monkeypatch):
    """labwatch attributes broker traffic by User-Agent; a bare python-requests is anonymous."""
    monkeypatch.delenv("KAYA_LLAMA_URL", raising=False)
    seen = []

    def fake(url, **kwargs):
        seen.append((kwargs.get("headers") or {}).get("User-Agent"))
        return _Resp({"running": []})

    monkeypatch.setattr(requests, "get", fake)
    monkeypatch.setattr(requests, "post", fake)
    ensure_model_loaded(_config(tmp_path, "http://b:8080/upstream/kaya"))
    assert seen and set(seen) == {"kaya"}


def test_non_preempting_owner_dm_never_evicts_or_touches_activity_file(tmp_path, monkeypatch):
    """Owner DMs wait for GPU1 borrowers instead of evicting them or writing kaya_last_active."""
    from src.chat import inference_backend

    monkeypatch.delenv("KAYA_LLAMA_URL", raising=False)
    monkeypatch.delenv("KAYA_GPU1_LENT", raising=False)
    monkeypatch.setattr(inference_backend, "_lent_cache", {"at": 0.0, "value": False})
    posts, gets = [], []
    running = ["qwen4-long-g1"]

    def fake_get(url, **kwargs):
        gets.append(url)
        if url.endswith("/running"):
            return _Resp({"running": [{"model": m, "state": "ready"} for m in running]})
        return _Resp()

    config = _config(tmp_path, "http://b:8080/upstream/kaya")
    config["inference"]["broker"]["evict_before_use"] = ["*-g1"]
    monkeypatch.setattr(requests, "get", fake_get)
    monkeypatch.setattr(requests, "post", lambda url, **k: posts.append(url) or _Resp())

    # While GPU1 is lent to qwen4-long-g1: returns False, zero unloads, no activity file written.
    assert ensure_model_loaded(config, urgent=True, preempt=False) is False
    assert posts == []
    assert not (tmp_path / "active").exists()

    # Once GPU1 is free: loads Kaya cleanly, still without writing kaya_last_active.
    running[:] = []
    monkeypatch.setattr(inference_backend, "_lent_cache", {"at": 0.0, "value": False})
    assert ensure_model_loaded(config, urgent=True, preempt=False) is True
    assert posts == []
    assert gets[-1] == "http://b:8080/upstream/kaya/health"
    assert not (tmp_path / "active").exists()


def test_adapter_marks_only_owner_dm_as_non_preempting(tmp_path):
    """Group chats (even from Gustavo) and DMs from other people keep preempt=True;
    only Gustavo's direct DM gets preempt=False."""
    from src.chat.waha_client import MockWahaClient
    from src.chat.whatsapp_adapter import WhatsAppAdapter

    seen_preempt = []

    def responder(msg, speaker, recent, preempt=True, **kw):
        seen_preempt.append((speaker, preempt))
        return "ok"

    cfg = {
        "chat": {"maintainer": "Gustavo"},
        "whatsapp": {
            "sessions_dir": str(tmp_path / "sess"),
            "prefs_dir": str(tmp_path / "prefs"),
            "message_log_dir": str(tmp_path / "logs"),
            "contacts": {"351911111111@c.us": "Gustavo", "646000000@lid": "Gustavo",
                         "351922222222@c.us": "Rafa"},
            "report_to": "351911111111@c.us",
            "send_seen": False,
            "group": {"respond_on_mention": True, "respond_on_reply": True},
            "whitelist": {"enabled": False},
        },
    }
    adapter = WhatsAppAdapter(responder, MockWahaClient(), cfg)

    def _ev(mid, chat, sender, body, participant=None, mentioned=None):
        payload = {"id": mid, "from": chat, "body": body, "fromMe": False, "timestamp": 2000}
        if participant:
            payload["participant"] = participant
        if mentioned:
            payload["_data"] = {"Info": {"Message": {"extendedTextMessage": {"contextInfo": {"mentionedJid": mentioned}}}}}
            payload["mentionedIds"] = mentioned
        return {"event": "message", "me": {"id": "351900000000@c.us"}, "payload": payload}

    # 1. Owner DM (@c.us and @lid) -> preempt=False
    p_owner = adapter.ingest_event(_ev("m1", "351911111111@c.us", "351911111111@c.us", "ola kaya"))
    assert p_owner is not None and p_owner.preempt is False
    assert p_owner.kwargs["preempt"] is False
    p_owner_lid = adapter.ingest_event(_ev("m1b", "646000000@lid", "646000000@lid", "ola kaya lid"))
    assert p_owner_lid is not None and p_owner_lid.preempt is False

    # 2. Friend DM -> preempt=True
    p_friend = adapter.ingest_event(_ev("m2", "351922222222@c.us", "351922222222@c.us", "ola kaya"))
    assert p_friend is not None and p_friend.preempt is True
    assert p_friend.kwargs["preempt"] is True

    # 3. Group message (even sent by Gustavo!) -> preempt=True
    p_group = adapter.ingest_event(_ev("m3", "120363000@g.us", "351911111111@c.us", "@Kaya diz ai",
                                       participant="351911111111@c.us",
                                       mentioned=["351900000000@c.us"]))
    assert p_group is not None and p_group.preempt is True
    assert p_group.kwargs["preempt"] is True
