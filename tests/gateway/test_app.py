"""The Pi gateway's two apps: webhook -> journal, offline reply, media, status."""
import json
import asyncio
import datetime
import sys
from pathlib import Path
from zoneinfo import ZoneInfo

import pytest
import yaml
from fastapi.testclient import TestClient

sys.path.insert(0, str(Path(__file__).parent.parent.parent))

from src.gateway.app import Gateway, GatewaySettings
from src.gateway.autoreply import FAULT_TEXT
from src.gateway.monitor import PcMonitor, PcState

BOT = "351900000000@c.us"
GROUP = "120363000000000000@g.us"
ALICE = "351911111111@c.us"
POWER = {"timezone": "Europe/Lisbon", "wake_time": "07:00", "wol_lead_minutes": 5,
         "shutdown": {"sun": "23:00", "mon": "23:00", "tue": "23:00", "wed": "23:00",
                      "thu": "23:00", "fri": "02:00", "sat": "02:00"}}

_TZ = ZoneInfo("Europe/Lisbon")


def _at(day, hour, minute=0) -> datetime.datetime:
    """October 2026, Europe/Lisbon: Wednesday is the 21st, before the 25th DST change."""
    return datetime.datetime(2026, 10, day, hour, minute, tzinfo=_TZ)


class Clock:
    def __init__(self, start: float = 1_790_000_000.0):
        self.value = start

    def __call__(self) -> float:
        return self.value


@pytest.fixture
def rig(tmp_path):
    config = tmp_path / "config.yaml"
    config.write_text(yaml.safe_dump({
        "whatsapp": {"group": {"respond_on_mention": True, "respond_on_reply": True},
                     "whitelist": {"enabled": True, "allowed": ["351911111111"]}},
        "power": POWER,
    }))
    landing = tmp_path / "landing.html"
    landing.write_text("<html>kaya</html>")
    assets = tmp_path / "assets"
    assets.mkdir()
    (assets / "demo.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg"></svg>')
    (assets / "notes.txt").write_text("x")
    settings = GatewaySettings.from_env({
        "GATEWAY_DATA_DIR": str(tmp_path / "data"), "GATEWAY_CONFIG": str(config),
        "GATEWAY_LANDING_HTML": str(landing), "GATEWAY_WHITELIST": str(tmp_path / "none.json"),
        "GATEWAY_ASSETS_DIR": str(assets),
        "KAYA_RELAY_TOKEN": "relay", "KAYA_WAHA_API_KEY": "waha-key",
        "KAYA_WHATSAPP_WEBHOOK_TOKEN": "hook",
    })
    clock = Clock()
    monitor = PcMonitor(settings.pc_url, now=clock, probe=lambda: PcState.ONLINE)
    monitor.observe(PcState.ONLINE)
    sent, fetched = [], {"fail": False}

    async def fetch_media(url):
        if fetched["fail"]:
            raise OSError("gone")
        return b"OggS-bytes", "audio/ogg"

    gateway = Gateway(settings, monitor=monitor, now=clock,
                      send_text=lambda chat, text, reply_to=None: sent.append((chat, text, reply_to)),
                      fetch_media=fetch_media)
    return gateway, clock, monitor, sent, fetched


def _message(message_id, *, chat=GROUP, sender=ALICE, body="olá", mention=False, media=None,
             timestamp=1_790_000_000):
    payload = {"id": message_id, "from": chat, "body": body, "timestamp": timestamp,
               "notifyName": "Alice", "mentionedIds": [BOT] if mention else []}
    if chat.endswith("@g.us"):
        payload["participant"] = sender
    if media:
        payload.update({"hasMedia": True, "media": media})
    return {"event": "message", "me": {"id": BOT}, "payload": payload}


def _post(gateway, event, token="hook"):
    client = TestClient(gateway.internal_app)
    return client.post("/waha/webhook", json=event, headers={"X-Webhook-Token": token})


def test_a_mention_is_journaled_as_addressed_once(rig):
    gateway, *_ = rig
    first = _post(gateway, _message("m1", mention=True)).json()
    assert first["addressed"] is True
    assert _post(gateway, _message("m1", mention=True)).json() == {"duplicate": True}
    assert gateway.journal.pending_count() == 1


def test_plain_chatter_is_journaled_but_not_addressed(rig):
    gateway, *_ = rig
    assert _post(gateway, _message("m2")).json()["addressed"] is False
    assert gateway.journal.get(1).event["payload"]["body"] == "olá"


def test_voice_note_bytes_are_kept_even_when_the_fetch_fails(rig):
    gateway, _, _, _, fetched = rig
    media = {"url": "http://localhost:3000/api/files/default/v.oga", "mimetype": "audio/ogg"}
    seq = _post(gateway, _message("v1", body="", media=media)).json()["seq"]
    stored = gateway.journal.get(seq)
    assert stored.media_status == "stored"
    assert Path(stored.media_path).read_bytes() == b"OggS-bytes"
    fetched["fail"] = True
    seq = _post(gateway, _message("v2", body="", media=media)).json()["seq"]
    assert gateway.journal.get(seq).media_status == "failed"


def test_offline_reply_only_when_the_pc_is_really_off(rig):
    gateway, clock, monitor, sent, _ = rig
    _post(gateway, _message("d1", chat=ALICE))
    assert sent == []
    monitor.observe(PcState.OFFLINE)
    clock.value += 120
    _post(gateway, _message("d2", chat=ALICE, timestamp=int(clock.value)))
    _post(gateway, _message("d3", chat=ALICE, timestamp=int(clock.value)))
    assert len(sent) == 1
    chat, text, reply_to = sent[0]
    assert chat == ALICE and reply_to == "d2" and text == FAULT_TEXT


def test_webhook_token_is_enforced(rig):
    gateway, *_ = rig
    assert _post(gateway, _message("x"), token="wrong").status_code == 401


def test_media_endpoint_checks_key_and_name(rig):
    gateway, *_ = rig
    media = {"url": "http://localhost:3000/api/files/default/v.oga", "mimetype": "audio/ogg"}
    seq = _post(gateway, _message("v3", body="", media=media)).json()["seq"]
    client = TestClient(gateway.internal_app)
    assert client.get(f"/media/{seq}/v.oga").status_code == 401
    assert client.get(f"/media/{seq}/other.oga", headers={"X-Api-Key": "waha-key"}).status_code == 404
    ok = client.get(f"/media/{seq}/v.oga", headers={"X-Api-Key": "waha-key"})
    assert ok.status_code == 200 and ok.content == b"OggS-bytes"


def test_going_down_needs_the_relay_token(rig):
    gateway, _, monitor, _, _ = rig
    client = TestClient(gateway.internal_app)
    assert client.post("/pc/going-down").status_code == 401
    assert client.post("/pc/going-down", headers={"X-Relay-Token": "relay"}).json() == {"ok": True}
    assert monitor.state is PcState.GOING_DOWN


def test_going_down_with_wake_at_schedules_an_early_wake(rig):
    gateway, clock, monitor, _, _ = rig
    clock.value = _at(21, 23, 30).timestamp()
    client = TestClient(gateway.internal_app)
    body = client.post("/pc/going-down", json={"wake_at": int(_at(22, 3, 0).timestamp())},
                       headers={"X-Relay-Token": "relay"}).json()
    assert body == {"ok": True, "wake_at": int(_at(22, 3, 0).timestamp())}
    assert gateway.early_wake.pending() == _at(22, 3, 0).timestamp()
    assert monitor.state is PcState.GOING_DOWN


def test_going_down_without_a_body_clears_the_early_wake(rig):
    gateway, clock, _, _, _ = rig
    clock.value = _at(21, 23, 30).timestamp()
    client = TestClient(gateway.internal_app)
    client.post("/pc/going-down", json={"wake_at": int(_at(22, 3, 0).timestamp())},
                headers={"X-Relay-Token": "relay"})
    assert gateway.early_wake.pending() is not None
    body = client.post("/pc/going-down", headers={"X-Relay-Token": "relay"}).json()
    assert body == {"ok": True}
    assert gateway.early_wake.pending() is None


def test_going_down_with_a_bad_body_still_announces(rig):
    gateway, clock, monitor, _, _ = rig
    clock.value = _at(21, 23, 30).timestamp()
    client = TestClient(gateway.internal_app)
    response = client.post("/pc/going-down", content="not json",
                           headers={"X-Relay-Token": "relay",
                                    "Content-Type": "application/json"})
    assert response.status_code == 200
    assert response.json() == {"ok": True}
    assert monitor.state is PcState.GOING_DOWN


def test_early_wake_is_in_the_internal_status_only(rig):
    gateway, clock, _, _, _ = rig
    clock.value = _at(21, 23, 30).timestamp()
    client = TestClient(gateway.internal_app)
    client.post("/pc/going-down", json={"wake_at": int(_at(22, 3, 0).timestamp())},
                headers={"X-Relay-Token": "relay"})
    internal = TestClient(gateway.internal_app).get("/status").json()
    assert internal["early_wake"] == _at(22, 3, 0).isoformat()
    assert TestClient(gateway.public_app).get("/status").status_code == 404


@pytest.fixture(autouse=True)
def _no_labwatch(monkeypatch):
    """The showcase injection reads labwatch's LAN feed; no test may reach it."""
    import src.chat.showcase_metrics as sm

    monkeypatch.setattr(sm, "fetch_public", lambda *a, **k: None)


def test_public_app_serves_the_page_and_no_status(rig):
    """2026-10-27: /status left the public app (it told anyone when the PC was on)."""
    gateway, *_ = rig
    client = TestClient(gateway.public_app)
    assert "kaya" in client.get("/").text
    assert client.get("/status").status_code == 404
    assert client.get("/docs").status_code == 404
    assert client.post("/waha/webhook", json={}).status_code in (404, 405)
    assert TestClient(gateway.internal_app).get("/status").json()["pc_online"] is True


def test_public_app_injects_showcase_data(rig):
    """The page carries labwatch's numbers by the time it is served: the fetch happens in the
    server, so a browser never needs the LAN (the autouse fixture stands in for that feed)."""
    gateway, *_ = rig
    text = TestClient(gateway.public_app).get("/").text
    assert "window.KAYA_SHOWCASE" in text
    assert "kaya" in text


def test_public_responses_carry_security_headers(rig):
    gateway, *_ = rig
    page = Path(gateway.settings.landing_html)
    page.write_text("<html><style>p{}</style><script>var a=1;</script><p>kaya</p></html>")
    client = TestClient(gateway.public_app)
    for response in (client.get("/"), client.get("/assets/demo.svg"), client.get("/nope")):
        assert response.headers["strict-transport-security"].startswith("max-age=")
        assert response.headers["x-frame-options"] == "DENY"
        assert response.headers["referrer-policy"] == "no-referrer"
        assert response.headers["x-content-type-options"] == "nosniff"
    csp = client.get("/").headers["content-security-policy"]
    import base64, hashlib
    digest = base64.b64encode(hashlib.sha256(b"var a=1;").digest()).decode()
    assert f"script-src 'self' 'sha256-{digest}'" in csp and "frame-ancestors 'none'" in csp
    assert "'unsafe-inline'" not in csp
    assert client.get("/assets/demo.svg").headers["content-security-policy"].startswith("default-src 'none'")


def test_public_app_serves_showcase_assets(rig):
    gateway, *_ = rig
    client = TestClient(gateway.public_app)
    ok = client.get("/assets/demo.svg")
    assert ok.status_code == 200
    assert ok.headers["content-type"].startswith("image/svg+xml")
    assert ok.headers["x-content-type-options"] == "nosniff"
    assert "default-src 'none'" in ok.headers["content-security-policy"]
    assert "<svg" in ok.text


def test_public_app_serves_showcase_scripts(rig):
    gateway, *_ = rig
    (Path(gateway.settings.assets_dir) / "demo.js").write_text("console.log(1)")
    client = TestClient(gateway.public_app)
    ok = client.get("/assets/demo.js")
    assert ok.status_code == 200
    assert ok.headers["content-type"].startswith("text/javascript")
    assert ok.headers["content-security-policy"] == "default-src 'none'"
    assert ok.headers["x-content-type-options"] == "nosniff"


def test_public_app_refuses_other_asset_names(rig):
    gateway, *_ = rig
    client = TestClient(gateway.public_app)
    for name in ("missing.svg", "notes.txt", "Demo.svg", ".hidden.svg",
                 "..%2Fconfig.yaml"):
        assert client.get(f"/assets/{name}").status_code == 404, name


def test_assets_are_not_on_the_internal_app(rig):
    gateway, *_ = rig
    client = TestClient(gateway.internal_app)
    assert client.get("/assets/demo.svg").status_code == 404


def test_settings_default_assets_dir():
    assert GatewaySettings.from_env({}).assets_dir == "src/chat/static/showcase"


def test_background_tasks_start_and_stop(rig):
    gateway, *_ = rig

    async def cycle():
        await gateway.start_background()
        await asyncio.sleep(0.05)
        await asyncio.wait_for(gateway.stop_background(), timeout=10)

    asyncio.run(cycle())


# ── poll votes (2026-10-15) ──────────────────────────────────────────────────
# poll.vote and its failed twin are journaled (and forwarded to the PC, which
# records the vote) but never auto-replied. The chat comes from the poll's own
# "from", not the envelope's "from", which is empty for a vote.
def _poll_vote(voter=ALICE, chat=GROUP, poll_id="true_" + GROUP + "_key1",
               options=("sim",), timestamp=1_790_000_000, event="poll.vote"):
    return {
        "event": event,
        "me": {"id": BOT},
        "payload": {
            "poll": {"id": poll_id, "fromMe": True, "from": chat},
            "vote": {"participant": voter, "to": chat,
                     "selectedOptions": list(options), "fromMe": False,
                     "timestamp": timestamp * 1000},
        },
    }


def test_poll_vote_is_journaled_with_chat_and_voter(rig):
    gateway, *_ = rig
    result = _post(gateway, _poll_vote()).json()
    assert result["addressed"] is False
    entry = gateway.journal.get(result["seq"])
    assert entry.event_type == "poll.vote"
    assert entry.chat_id == GROUP
    assert entry.sender_id == ALICE
    assert entry.wa_ts == 1_790_000_000
    assert gateway.journal.pending_count() == 1


def test_poll_vote_double_delivery_is_one_row(rig):
    """WAHA delivers every event twice; the duplicate can differ in envelope
    fields, so the dedup key hashes the payload, not the whole event."""
    gateway, *_ = rig
    first = _post(gateway, _poll_vote()).json()
    assert "seq" in first
    # same payload, a different envelope (the "me" field differs)
    duplicate = _poll_vote()
    duplicate["me"] = {"id": BOT, "session": "reconnect"}
    assert _post(gateway, duplicate).json() == {"duplicate": True}
    assert gateway.journal.pending_count() == 1


def test_poll_vote_never_gets_offline_reply(rig):
    gateway, clock, monitor, sent, _ = rig
    monitor.observe(PcState.OFFLINE)
    clock.value += 120
    _post(gateway, _poll_vote(timestamp=int(clock.value)))
    assert sent == []


def test_poll_vote_failed_is_journaled(rig):
    """The failed twin has no voter to record, but it is still a poll event:
    it is journaled, not dropped as an unknown type."""
    gateway, *_ = rig
    result = _post(gateway, _poll_vote(event="poll.vote.failed")).json()
    assert "seq" in result
    assert result["addressed"] is False
    entry = gateway.journal.get(result["seq"])
    assert entry.event_type == "poll.vote.failed"


def test_reaction_double_delivery_is_one_row(rig):
    """The payload-hash dedup is poll-only: a reaction carries a message id, so it
    is deduped by that id, not by a payload hash. Two identical reaction events
    (same target message id) collapse to one row."""
    gateway, *_ = rig
    event = {
        "event": "message.reaction",
        "me": {"id": BOT},
        "payload": {"id": "react-1", "from": GROUP, "participant": ALICE,
                    "reaction": {"text": "👍", "messageId": "target-msg-1"},
                    "timestamp": 1_790_000_000},
    }
    first = _post(gateway, event).json()
    assert "seq" in first
    assert _post(gateway, event).json() == {"duplicate": True}
    assert gateway.journal.pending_count() == 1


def test_public_requests_are_kept_with_the_visitors_address(rig):
    gateway, *_ = rig
    client = TestClient(gateway.public_app)
    client.get("/", headers={"cf-connecting-ip": "203.0.113.7", "user-agent": "scan\nner"})
    client.get("/.env", headers={"cf-connecting-ip": "203.0.113.7"})
    TestClient(gateway.internal_app).get("/status")
    lines = (Path(gateway.settings.data_dir) / "visits.log").read_text().splitlines()
    rows = [json.loads(line) for line in lines]
    assert [(r["ip"], r["path"], r["status"]) for r in rows] == [
        ("203.0.113.7", "/", 200), ("203.0.113.7", "/.env", 404)]


def test_public_app_serves_the_other_versions(rig, tmp_path):
    """/portrait, /metro and /house are the same site: live numbers, a fresh form token, the
    page's own policy; anything else at that depth is a 404."""
    gateway, *_ = rig
    ui = tmp_path / "ui"
    ui.mkdir()
    page = '<html><style>p{{}}</style><body>{}<input value="PROOF-TOKEN"></body></html>'
    (ui / "metro.html").write_text(page.format("english"))
    (ui / "metro-pt.html").write_text(page.format("portuguese"))
    (ui / "metro-0a1b2c3d.js").write_text("console.log(1)")
    (ui / "font-0a1b2c3d.woff2").write_bytes(b"wOF2")
    (ui / "build.json").write_text("{}")
    gateway.settings.ui_dir = str(ui)
    client = TestClient(gateway.public_app)
    for path, word in (("/metro", "english"), ("/pt/metro", "portuguese")):
        response = client.get(path)
        assert response.status_code == 200 and word in response.text
        assert "window.KAYA_SHOWCASE" in response.text and "PROOF-TOKEN" not in response.text
        policy = response.headers["content-security-policy"]
        assert "font-src 'self'" in policy and "'unsafe-inline'" not in policy
        assert response.headers["x-frame-options"] == "DENY"
    script, font = client.get("/ui/metro-0a1b2c3d.js"), client.get("/ui/font-0a1b2c3d.woff2")
    assert script.headers["content-type"].startswith("text/javascript")
    assert font.headers["content-type"] == "font/woff2"
    assert "immutable" in script.headers["cache-control"]
    for path in ("/house", "/pt/house", "/talk", "/pt/nope", "/ui/build.json", "/ui/metro.html", "/metro/x"):
        assert client.get(path).status_code == 404, path
    assert TestClient(gateway.internal_app).get("/metro").status_code == 404
