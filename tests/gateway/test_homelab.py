"""The owner's /homelaboff and /homelabon DMs go to the PC's power listener, not Kaya."""
import asyncio
import sys
from pathlib import Path
from urllib.parse import urlsplit

import httpx
import pytest
import yaml
from fastapi.testclient import TestClient

sys.path.insert(0, str(Path(__file__).parent.parent.parent))

from src.gateway.app import Gateway, GatewaySettings
from src.gateway.homelab import (
    AGY_FAILED, AGY_MACHINE, AGY_STARTED, AGY_STOPPED,
    ALREADY_OFF, ALREADY_ON, ALREADY_STOPPING, ALREADY_WAITING, ASK_BUSY, ASK_IDLE, BRUTE_ASK, BRUTE_ASK_WAITING,
    BRUTE_STARTED,
    CANCEL_FAILED, CANCELLING, DECLINED, HOMELAB_TAG, NOTHING_TO_CANCEL, PC_ONLINE,
    QC_ALREADY, QC_FAILED, QC_NOT_RUNNING, QC_PC_OFF, QC_STARTED, QC_STARTED_NO_LINK, QC_STOPPED, QC_USAGE,
    RC_ALREADY, RC_FAILED, RC_NOT_RUNNING, RC_PC_OFF, RC_STARTED, RC_STARTED_NO_LINK, RC_STOPPED,
    RC_USAGE, SESSION_FAILED, SESSION_LINK, SESSION_STARTING, STARTED, SUDO_ALLOWED, SUDO_ASK, SUDO_REFUSED, SUDO_TTL_SECONDS, TOO_LATE, UNREACHABLE, WAKE_FAILED, WAKE_NUDGE, WAKE_SENT, WAKE_TIMEOUT,
    HomelabPower,
    CYCLE_NOT_SET, CYCLE_NUDGE, CYCLE_OFF_SECONDS, CYCLE_ONLINE_WARNING, CYCLE_STARTED, WAKE_NUDGE_SECONDS,
    WAKE_SENT_UNARMED,
    GAMING_ASK, GAMING_STARTED, GAMING_ALREADY_STOPPING, GAMING_ALREADY_OFF,
    GAMING_FAILED, GAMING_NO_ANSWER, GAMING_DECLINED,
    GAMING_ALREADY_ON, GAMING_ALREADY_WAKING, GAMING_ON_FAILED, GAMING_ON_NO_ANSWER, GAMING_ONLINE,
    GAMING_WAKE_SENT, GAMING_WAKE_TIMEOUT, GAMING_WAKE_TIMEOUT_SECONDS,
    SITES_CLOSED, SITES_FAILED, SITES_NO_ANSWER, SITES_OPENED)
from src.gateway.monitor import PcMonitor, PcState

BOT = "351900000000@c.us"
OWNER = "351922222222@c.us"
OWNER_LID = "64622145081581@lid"
ALICE = "351911111111@c.us"
GROUP = "120363000000000000@g.us"
RC_URL = "https://claude.ai/code/session_01QfLguPaAQUGmXdHNVgK5pw"
QC_URL = "https://pc.tail3b4bfd.ts.net/qcode"
QC_TOKEN = "qc-token-123"


class Clock:
    def __init__(self, start: float = 1_790_000_000.0):
        self.value = start

    def __call__(self) -> float:
        return self.value


class FakePc:
    """The PC's power listener, by hand: one (status, body) per path."""

    def __init__(self):
        self.calls = []
        self.status_by_path = {
            "/power/status": (200, {"busy": [], "notes": [], "manual": "idle"}),
            "/power/off": (202, {"started": True}),
            "/power/off-bruteforce": (202, {"started": True}),
            "/power/cancel": (200, {"cancelled": True}),
            "/rc/start": (200, {"started": True, "name": "homelab-home", "url": RC_URL}),
            "/rc/stop": (200, {"stopped": True}),
            "/qc/start": (200, {"started": True, "name": "qwen-home", "url": QC_URL, "token": QC_TOKEN}),
            "/qc/stop": (200, {"stopped": True}),
            # a listener without the agy session (lab-infra before 2026-12-21): the reply says nothing of it
            "/agy/start": (404, {"error": "not found"}),
            "/agy/stop": (404, {"error": "not found"}),
        }
        self.raises = False

    async def __call__(self, method, url, headers):
        if self.raises:
            raise httpx.ConnectError("refused")
        path = urlsplit(url).path
        self.calls.append((method, url, headers))
        return self.status_by_path[path]


@pytest.fixture
def rig(tmp_path):
    config = tmp_path / "config.yaml"
    config.write_text(yaml.safe_dump({
        "whatsapp": {"group": {"respond_on_mention": True, "respond_on_reply": True},
                     "whitelist": {"enabled": True, "allowed": ["351911111111", "351922222222"]}},
        "power": {"timezone": "Europe/Lisbon", "wake_time": "07:00", "wol_lead_minutes": 5,
                  "shutdown": {day: "23:00" for day in ("sun", "mon", "tue", "wed", "thu", "fri", "sat")}},
    }))
    landing = tmp_path / "landing.html"
    landing.write_text("<html>kaya</html>")
    settings = GatewaySettings.from_env({
        "GATEWAY_DATA_DIR": str(tmp_path / "data"), "GATEWAY_CONFIG": str(config),
        "GATEWAY_LANDING_HTML": str(landing), "GATEWAY_WHITELIST": str(tmp_path / "none.json"),
        "KAYA_RELAY_TOKEN": "relay", "KAYA_WAHA_API_KEY": "waha-key",
        "KAYA_WHATSAPP_WEBHOOK_TOKEN": "hook",
    })
    clock = Clock()
    monitor = PcMonitor(settings.pc_url, now=clock, probe=lambda: PcState.ONLINE)
    monitor.observe(PcState.ONLINE)
    sent = []
    homelab = HomelabPower.from_env({
        "HOMELAB_OWNER_NUMBERS": "+351922222222",
        "KAYA_PC_URL": "http://192.168.1.149:7860",
        "KAYA_RELAY_TOKEN": "relay",
    })
    pc = FakePc()
    homelab.call = pc
    gateway = Gateway(settings, monitor=monitor, now=clock, homelab=homelab,
                      send_text=lambda chat, text, reply_to=None: sent.append((chat, text, reply_to)))
    return gateway, clock, monitor, sent, pc, homelab


def _message(message_id, body, *, chat=OWNER, sender=None, from_me=False, timestamp=1_790_000_000, alt=None,
             quoting=None):
    payload = {"id": message_id, "from": chat, "body": body, "timestamp": timestamp,
               "fromMe": from_me, "notifyName": "Gustavo"}
    if quoting is not None:
        payload["replyTo"] = {"id": "q1", "participant": BOT, "body": quoting}
    if chat.endswith("@g.us"):
        payload["participant"] = sender or OWNER
    if alt:
        payload["_data"] = {"key": {"remoteJidAlt": alt, "participantAlt": alt}}
    return {"event": "message", "me": {"id": BOT}, "payload": payload}


def _post(gateway, event):
    return TestClient(gateway.internal_app).post("/waha/webhook", json=event,
                                                 headers={"X-Webhook-Token": "hook"}).json()


def test_off_without_owner_numbers_is_off():
    assert HomelabPower.from_env({}) is None
    homelab = HomelabPower.from_env({"HOMELAB_OWNER_NUMBERS": "351922222222",
                                     "KAYA_RELAY_TOKEN": "relay"})
    assert homelab.pc_power_url == "http://192.168.1.149:8099"
    homelab = HomelabPower.from_env({"HOMELAB_OWNER_NUMBERS": "351922222222",
                                     "HOMELAB_PC_POWER_URL": "http://10.0.0.5:9999/",
                                     "KAYA_RELAY_TOKEN": "relay"})
    assert homelab.pc_power_url == "http://10.0.0.5:9999"


def test_homelaboff_lists_what_is_running_and_asks(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/power/status"] = (200, {"busy": ["a CI job is running", "a GPU is 90% busy"],
                                                "notes": ["Kaya is finishing 1 reply"], "manual": "idle"})
    assert _post(gateway, _message("h1", "/homelaboff")) == {"homelab": "off-asked"}
    assert gateway.journal.pending_count() == 0
    method, url, headers = pc.calls[0]
    assert method == "GET" and url == "http://192.168.1.149:8099/power/status"
    assert headers == {"X-Relay-Token": "relay"}
    chat, text, reply_to = sent[0]
    assert chat == OWNER and reply_to == "h1"
    expected = (f"{HOMELAB_TAG} " + ASK_BUSY.format(items="- a CI job is running\n- a GPU is 90% busy")
                + "\n\nNotes:\n- Kaya is finishing 1 reply")
    assert text == expected


def test_nothing_running_still_asks(rig):
    gateway, _, _, sent, _, _ = rig
    assert _post(gateway, _message("h2", "/homelaboff")) == {"homelab": "off-asked"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + ASK_IDLE


def test_notes_are_listed(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/power/status"] = (200, {"busy": [], "notes": ["kernel 7.0.0-35 has no nvidia module"],
                                                "manual": "idle"})
    assert _post(gateway, _message("h3", "/homelaboff")) == {"homelab": "off-asked"}
    assert ASK_IDLE in sent[0][1] and "kernel 7.0.0-35 has no nvidia module" in sent[0][1]


def test_yes_starts_the_shutdown(rig):
    gateway, _, _, sent, pc, homelab = rig
    _post(gateway, _message("h4", "/homelaboff"))
    assert _post(gateway, _message("h5", "yes")) == {"homelab": "off-started"}
    assert pc.calls[1][0] == "POST" and pc.calls[1][1].endswith("/power/off")
    assert homelab.active_chat() == OWNER
    assert sent[1][1] == f"{HOMELAB_TAG} " + STARTED


def test_yes_with_nothing_pending_goes_to_kaya(rig):
    gateway, _, _, sent, _, _ = rig
    result = _post(gateway, _message("h6", "yes"))
    assert "seq" in result and sent == []


def test_confirmation_expires(rig):
    gateway, clock, _, sent, _, _ = rig
    _post(gateway, _message("h7", "/homelaboff"))
    clock.value += 301
    result = _post(gateway, _message("h8", "yes", timestamp=int(clock.value)))
    assert "seq" in result and len(sent) == 1


def test_no_keeps_the_pc_on(rig):
    gateway, _, _, sent, pc, _ = rig
    _post(gateway, _message("h9", "/homelaboff"))
    assert _post(gateway, _message("h10", "no")) == {"homelab": "off-declined"}
    assert sent[1][1] == f"{HOMELAB_TAG} " + DECLINED
    assert [call[0] for call in pc.calls] == ["GET"]


def test_cancel_while_waiting(rig):
    gateway, _, _, sent, pc, homelab = rig
    pc.status_by_path["/power/status"] = (200, {"busy": [], "notes": [], "manual": "waiting"})
    _post(gateway, _message("h11", "/homelaboff"))
    assert homelab.active_chat() == OWNER
    assert _post(gateway, _message("h12", "cancel")) == {"homelab": "cancel-requested"}
    assert pc.calls[1][0] == "POST" and pc.calls[1][1].endswith("/power/cancel")
    assert sent[1][1] == f"{HOMELAB_TAG} " + CANCELLING


def test_cancel_too_late(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/power/status"] = (200, {"busy": [], "notes": [], "manual": "waiting"})
    _post(gateway, _message("h13", "/homelaboff"))
    pc.status_by_path["/power/cancel"] = (409, {"reason": "too late"})
    assert _post(gateway, _message("h14", "cancel")) == {"homelab": "cancel-too-late"}
    assert sent[1][1] == f"{HOMELAB_TAG} " + TOO_LATE


def test_cancel_with_nothing_running_clears_the_state(rig):
    gateway, _, _, sent, pc, homelab = rig
    pc.status_by_path["/power/status"] = (200, {"busy": [], "notes": [], "manual": "waiting"})
    _post(gateway, _message("h15", "/homelaboff"))
    pc.status_by_path["/power/cancel"] = (409, {"reason": "not running"})
    assert _post(gateway, _message("h16", "cancel")) == {"homelab": "cancel-none"}
    assert sent[1][1] == f"{HOMELAB_TAG} " + NOTHING_TO_CANCEL
    assert homelab.active_chat() == ""
    result = _post(gateway, _message("h16b", "cancel"))
    assert "seq" in result and len(sent) == 2


def test_unreachable_pc_does_nothing(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.raises = True
    assert _post(gateway, _message("h17", "/homelaboff")) == {"homelab": "off-unreachable"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + UNREACHABLE.format(error="ConnectError")
    assert gateway.journal.pending_count() == 0
    result = _post(gateway, _message("h17b", "yes"))
    assert "seq" in result and len(sent) == 1


def test_off_when_already_off(rig):
    gateway, _, monitor, sent, pc, _ = rig
    pc.raises = True
    monitor.observe(PcState.OFFLINE)
    assert _post(gateway, _message("h18", "/homelaboff")) == {"homelab": "off-already"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + ALREADY_OFF


def test_already_waiting(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/power/status"] = (200, {"busy": [], "notes": [], "manual": "waiting"})
    assert _post(gateway, _message("h19", "/homelaboff")) == {"homelab": "off-waiting"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + ALREADY_WAITING


def test_already_stopping(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/power/status"] = (200, {"busy": [], "notes": [], "manual": "stopping"})
    assert _post(gateway, _message("h20", "/homelaboff")) == {"homelab": "off-stopping"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + ALREADY_STOPPING


def test_only_the_owner_in_a_dm(rig):
    gateway, _, _, sent, _, _ = rig
    result = _post(gateway, _message("h21", "/homelaboff", chat=ALICE))
    assert "seq" in result and sent == []


def test_owner_behind_a_lid(rig):
    gateway, _, _, sent, _, _ = rig
    event = _message("h22", "/homelaboff", chat=OWNER_LID, alt="351922222222@s.whatsapp.net")
    assert _post(gateway, event) == {"homelab": "off-asked"}
    assert sent[0][0] == OWNER_LID


def test_a_group_message_is_never_tapped(rig):
    gateway, _, _, sent, _, _ = rig
    result = _post(gateway, _message("h23", "/homelaboff", chat=GROUP, sender=OWNER))
    assert "seq" in result and sent == []


def test_duplicate_delivery_is_handled_once(rig):
    gateway, _, _, sent, pc, _ = rig
    assert _post(gateway, _message("h24", "/homelaboff")) == {"homelab": "off-asked"}
    assert _post(gateway, _message("h24", "/homelaboff")) == {"homelab": "duplicate"}
    assert len(sent) == 1 and len(pc.calls) == 1


def test_stale_backlog_is_ignored(rig):
    gateway, clock, _, sent, pc, _ = rig
    stale = int(clock.value) - 400
    assert _post(gateway, _message("h25", "/homelaboff", timestamp=stale)) == {"homelab": "stale"}
    assert sent == [] and pc.calls == []


def test_own_echo_is_dropped(rig):
    gateway, _, _, sent, pc, _ = rig
    assert _post(gateway, _message("h26", f"{HOMELAB_TAG} {ASK_IDLE}", from_me=True)) == {"homelab": "echo"}
    assert sent == [] and pc.calls == [] and gateway.journal.pending_count() == 0


def test_homelabon_requests_wake_and_reports_online_with_a_claude_session(rig):
    gateway, clock, monitor, sent, pc, homelab = rig
    monitor.observe(PcState.OFFLINE)
    assert _post(gateway, _message("h27", "/homelabon")) == {"homelab": "on-requested"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + WAKE_SENT
    request = Path(gateway.settings.data_dir) / "pc-wake.request"
    assert request.exists()
    monitor.observe(PcState.ONLINE)
    assert homelab.tick() == [OWNER]
    assert OWNER not in homelab._waking and len(sent) == 1
    # the boot already started the session: the listener answers 409 with its link
    pc.status_by_path["/rc/start"] = (409, {"started": False, "name": "homelab-desktop", "url": RC_URL})
    asyncio.run(homelab.announce_online(OWNER))
    link = SESSION_LINK.format(name="homelab-desktop", url=RC_URL)
    assert sent[1][1] == f"{HOMELAB_TAG} {PC_ONLINE}\n{link}"
    assert pc.calls[-2][1].endswith("/rc/start?dir=desktop")
    assert pc.calls[-1][1].endswith("/agy/start?dir=desktop")


def test_homelabon_retries_the_session_right_after_boot(rig):
    _, _, _, sent, pc, homelab = rig
    waits = []

    async def pause(seconds):
        waits.append(seconds)
        pc.status_by_path["/rc/start"] = (200, {"started": True, "name": "homelab-desktop", "url": None})
    homelab.pause = pause
    pc.status_by_path["/rc/start"] = (500, {"started": False, "error": "Unit claude-rc-desktop.service exists"})
    asyncio.run(homelab.announce_online(OWNER))
    assert waits == [20.0]
    assert sent[-1][1].endswith(SESSION_STARTING.format(name="homelab-desktop"))
    pc.status_by_path["/rc/start"] = (500, {"started": False, "error": "line one\nno user manager"})

    async def no_luck(seconds):
        waits.append(seconds)
    homelab.pause = no_luck
    asyncio.run(homelab.announce_online(OWNER))
    assert waits == [20.0, 20.0, 20.0]
    assert sent[-1][1].endswith(SESSION_FAILED.format(error="no user manager"))


def test_homelabon_when_already_on_starts_or_finds_the_session(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/rc/start"] = (200, {"started": True, "name": "homelab-desktop", "url": RC_URL})
    assert _post(gateway, _message("h28", "/homelabon")) == {"homelab": "on-already"}
    assert sent[0][1] == f"{HOMELAB_TAG} {ALREADY_ON}\n" + SESSION_LINK.format(name="homelab-desktop", url=RC_URL)
    pc.raises = True
    assert _post(gateway, _message("h28b", "/homelabon")) == {"homelab": "on-already"}
    assert sent[1][1] == f"{HOMELAB_TAG} {ALREADY_ON}\n" + SESSION_FAILED.format(error="ConnectError")


def test_homelabon_times_out(rig):
    gateway, clock, monitor, sent, _, homelab = rig
    monitor.observe(PcState.OFFLINE)
    _post(gateway, _message("h29", "/homelabon"))
    clock.value += 901
    homelab.tick()
    assert sent[1][1] == f"{HOMELAB_TAG} " + WAKE_TIMEOUT
    assert OWNER not in homelab._waking


def test_homelabon_says_press_the_button_once_after_3_min(rig):
    gateway, clock, monitor, sent, _, homelab = rig
    monitor.observe(PcState.OFFLINE)
    _post(gateway, _message("h29n", "/homelabon"))
    clock.value += 170
    homelab.tick()
    assert len(sent) == 1                                   # a normal wake takes about a minute
    clock.value += 20
    homelab.tick()
    assert sent[1][1] == f"{HOMELAB_TAG} " + WAKE_NUDGE
    clock.value += 60
    homelab.tick()
    assert len(sent) == 2                                   # once
    monitor.observe(PcState.ONLINE)                         # he pressed it
    assert homelab.tick() == [OWNER] and len(sent) == 2 and OWNER not in homelab._nudged


def test_no_nudge_while_the_pc_is_booting(rig):
    gateway, clock, monitor, sent, _, homelab = rig
    monitor.observe(PcState.OFFLINE)
    _post(gateway, _message("h29b", "/homelabon"))
    monitor.observe(PcState.APP_DOWN)                       # it answers: booting, Kaya not up yet
    clock.value += 200
    homelab.tick()
    assert len(sent) == 1


def test_power_update_needs_the_token(rig):
    gateway, *_ = rig
    client = TestClient(gateway.internal_app)
    assert client.post("/pc/power/update", json={"text": "x"}).status_code == 401
    assert client.post("/pc/power/update", json={"text": "x"},
                       headers={"X-Relay-Token": "wrong"}).status_code == 401


def test_power_update_goes_to_the_active_chat(rig):
    gateway, _, _, sent, pc, homelab = rig
    _post(gateway, _message("h30", "/homelaboff"))
    _post(gateway, _message("h31", "yes"))
    client = TestClient(gateway.internal_app)
    assert client.post("/pc/power/update", json={"text": "Waiting for:\n- a CI job is running"},
                       headers={"X-Relay-Token": "relay"}).json() == {"ok": True, "sent": True}
    chat, text, _ = sent[2]
    assert chat == OWNER and text == f"{HOMELAB_TAG} Waiting for:\n- a CI job is running"
    assert homelab.active_chat() == OWNER
    assert client.post("/pc/power/update", json={"text": "Powering off now.", "final": True},
                       headers={"X-Relay-Token": "relay"}).json() == {"ok": True, "sent": True}
    assert homelab.active_chat() == ""


def test_power_update_without_a_request_goes_to_the_owner_dm(rig):
    gateway, _, _, sent, _, _ = rig
    client = TestClient(gateway.internal_app)
    assert client.post("/pc/power/update", json={"text": "hello"},
                       headers={"X-Relay-Token": "relay"}).json() == {"ok": True, "sent": True}
    assert sent[0][0] == "351922222222@c.us"


def test_power_update_is_404_when_homelab_is_off(tmp_path):
    config = tmp_path / "config.yaml"
    config.write_text(yaml.safe_dump({
        "whatsapp": {"whitelist": {"enabled": True, "allowed": ["351922222222"]}},
        "power": {"timezone": "Europe/Lisbon", "wake_time": "07:00", "wol_lead_minutes": 5, "shutdown": {}},
    }))
    settings = GatewaySettings.from_env({
        "GATEWAY_DATA_DIR": str(tmp_path / "data"), "GATEWAY_CONFIG": str(config),
        "GATEWAY_WHITELIST": str(tmp_path / "none.json"), "KAYA_RELAY_TOKEN": "relay",
        "KAYA_WHATSAPP_WEBHOOK_TOKEN": "hook",
    })
    monitor = PcMonitor(settings.pc_url, probe=lambda: PcState.ONLINE)
    monitor.observe(PcState.ONLINE)
    gateway = Gateway(settings, monitor=monitor,
                      send_text=lambda chat, text, reply_to=None: None)
    client = TestClient(gateway.internal_app)
    assert client.post("/pc/power/update", json={"text": "x"},
                       headers={"X-Relay-Token": "relay"}).status_code == 404


def test_background_tasks_include_the_watcher(rig):
    gateway, *_ = rig

    async def cycle():
        await gateway.start_background()
        await asyncio.sleep(0.05)
        await asyncio.wait_for(gateway.stop_background(), timeout=10)

    asyncio.run(cycle())


def test_homelabrc_starts_a_session_in_desktop_by_default(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/rc/start"] = (200, {"started": True, "name": "homelab-desktop", "url": RC_URL})
    assert _post(gateway, _message("r1", "/homelabrc")) == {"homelab": "rc-started"}
    method, url, headers = pc.calls[0]
    assert method == "POST" and url == "http://192.168.1.149:8099/rc/start?dir=desktop"
    assert headers == {"X-Relay-Token": "relay"}
    assert sent == [(OWNER, f"{HOMELAB_TAG} " + RC_STARTED.format(name="homelab-desktop", url=RC_URL), "r1")]
    assert gateway.journal.pending_count() == 0


@pytest.mark.parametrize("text,target", [("/homelabrc desk", "desktop"), ("/homelabrc Desktop", "desktop"),
                                         ("/HomelabRC home", "home"), ("/homelabrc ~", "home")])
def test_homelabrc_picks_the_directory(rig, text, target):
    gateway, _, _, _, pc, _ = rig
    assert _post(gateway, _message("r2", text)) == {"homelab": "rc-started"}
    assert pc.calls[0][1].endswith(f"/rc/start?dir={target}")


def test_homelabrc_without_a_link_still_names_the_session(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/rc/start"] = (200, {"started": True, "name": "homelab-desktop", "url": None})
    assert _post(gateway, _message("r3", "/homelabrc desk")) == {"homelab": "rc-started"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + RC_STARTED_NO_LINK.format(name="homelab-desktop")


def test_homelabrc_already_running(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/rc/start"] = (409, {"started": False, "name": "homelab-desktop"})
    assert _post(gateway, _message("r4", "/homelabrc")) == {"homelab": "rc-already"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + RC_ALREADY.format(name="homelab-desktop", suffix="")
    pc.status_by_path["/rc/start"] = (409, {"started": False, "name": "homelab-home"})
    assert _post(gateway, _message("r4b", "/homelabrc home")) == {"homelab": "rc-already"}
    assert sent[1][1] == f"{HOMELAB_TAG} " + RC_ALREADY.format(name="homelab-home", suffix=" home")


def test_homelabrc_failure_carries_the_error(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/rc/start"] = (500, {"started": False, "error": "workspace not trusted"})
    assert _post(gateway, _message("r5", "/homelabrc home")) == {"homelab": "rc-failed"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + RC_FAILED.format(name="homelab-home",
                                                              error="workspace not trusted")


def test_homelabrc_stop(rig):
    gateway, _, _, sent, pc, _ = rig
    assert _post(gateway, _message("r6", "/homelabrc stop")) == {"homelab": "rc-stopped"}
    assert pc.calls[0][0] == "POST" and pc.calls[0][1].endswith("/rc/stop?dir=desktop")
    assert sent[0][1] == f"{HOMELAB_TAG} " + RC_STOPPED.format(name="homelab-desktop")
    pc.status_by_path["/rc/stop"] = (404, {"stopped": False})
    assert _post(gateway, _message("r7", "/homelabrc stop home")) == {"homelab": "rc-not-running"}
    assert pc.calls[2][1].endswith("/rc/stop?dir=home")
    assert sent[1][1] == f"{HOMELAB_TAG} " + RC_NOT_RUNNING.format(name="homelab-home")


@pytest.mark.parametrize("text", ["/homelabrc /etc", "/homelabrc desk extra", "/homelabrc stop nowhere"])
def test_homelabrc_bad_arguments_get_usage_and_touch_nothing(rig, text):
    gateway, _, _, sent, pc, _ = rig
    assert _post(gateway, _message("r8", text)) == {"homelab": "rc-usage"}
    assert pc.calls == []
    assert sent[0][1] == f"{HOMELAB_TAG} " + RC_USAGE


def test_homelabrc_when_the_pc_is_off_or_unreachable(rig):
    gateway, _, monitor, sent, pc, _ = rig
    pc.raises = True
    assert _post(gateway, _message("r9", "/homelabrc")) == {"homelab": "rc-unreachable"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + UNREACHABLE.format(error="ConnectError")
    monitor.observe(PcState.OFFLINE)
    assert _post(gateway, _message("r10", "/homelabrc")) == {"homelab": "rc-pc-off"}
    assert sent[1][1] == f"{HOMELAB_TAG} " + RC_PC_OFF


def test_homelabrc_from_anyone_else_goes_to_kaya(rig):
    gateway, _, _, sent, pc, _ = rig
    result = _post(gateway, _message("r11", "/homelabrc", chat=ALICE))
    assert "seq" in result and pc.calls == [] and sent == []
    result = _post(gateway, _message("r12", "/homelabrc", chat=GROUP, sender=OWNER))
    assert "seq" in result and pc.calls == []


def test_homelabqc_starts_a_session_in_desktop_by_default(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/qc/start"] = (200, {"started": True, "name": "qwen-desktop",
                                            "url": QC_URL, "token": QC_TOKEN})
    assert _post(gateway, _message("q1", "/homelabqc")) == {"homelab": "qc-started"}
    method, url, headers = pc.calls[0]
    assert method == "POST" and url == "http://192.168.1.149:8099/qc/start?dir=desktop"
    assert headers == {"X-Relay-Token": "relay"}
    assert sent == [(OWNER, f"{HOMELAB_TAG} " + QC_STARTED.format(name="qwen-desktop",
                                                                  url=QC_URL, token=QC_TOKEN), "q1")]
    assert gateway.journal.pending_count() == 0


@pytest.mark.parametrize("text,target", [("/homelabqc desk", "desktop"), ("/homelabqc Desktop", "desktop"),
                                         ("/HomelabQC home", "home"), ("/homelabqc ~", "home")])
def test_homelabqc_picks_the_directory(rig, text, target):
    gateway, _, _, _, pc, _ = rig
    assert _post(gateway, _message("q2", text)) == {"homelab": "qc-started"}
    assert pc.calls[0][1].endswith(f"/qc/start?dir={target}")


def test_homelabqc_without_a_link_still_names_the_session(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/qc/start"] = (200, {"started": True, "name": "qwen-desktop", "url": None})
    assert _post(gateway, _message("q3", "/homelabqc desk")) == {"homelab": "qc-started"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + QC_STARTED_NO_LINK.format(name="qwen-desktop")


def test_homelabqc_already_running(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/qc/start"] = (409, {"started": False, "name": "qwen-desktop"})
    assert _post(gateway, _message("q4", "/homelabqc")) == {"homelab": "qc-already"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + QC_ALREADY.format(name="qwen-desktop", suffix="")
    pc.status_by_path["/qc/start"] = (409, {"started": False, "name": "qwen-home"})
    assert _post(gateway, _message("q4b", "/homelabqc home")) == {"homelab": "qc-already"}
    assert sent[1][1] == f"{HOMELAB_TAG} " + QC_ALREADY.format(name="qwen-home", suffix=" home")


def test_homelabqc_already_running_returns_the_link(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/qc/start"] = (409, {"started": False, "name": "qwen-desktop",
                                            "url": QC_URL, "token": QC_TOKEN})
    assert _post(gateway, _message("q4c", "/homelabqc")) == {"homelab": "qc-already"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + QC_STARTED.format(name="qwen-desktop",
                                                               url=QC_URL, token=QC_TOKEN)


def test_homelabqc_failure_carries_the_error(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/qc/start"] = (500, {"started": False, "error": "POWER_QC_TOKEN is empty"})
    assert _post(gateway, _message("q5", "/homelabqc home")) == {"homelab": "qc-failed"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + QC_FAILED.format(name="qwen-home",
                                                              error="POWER_QC_TOKEN is empty")


def test_homelabqc_stop(rig):
    gateway, _, _, sent, pc, _ = rig
    assert _post(gateway, _message("q6", "/homelabqc stop")) == {"homelab": "qc-stopped"}
    assert pc.calls[0][0] == "POST" and pc.calls[0][1].endswith("/qc/stop?dir=desktop")
    assert sent[0][1] == f"{HOMELAB_TAG} " + QC_STOPPED.format(name="qwen-desktop")
    pc.status_by_path["/qc/stop"] = (404, {"stopped": False})
    assert _post(gateway, _message("q7", "/homelabqc stop home")) == {"homelab": "qc-not-running"}
    assert pc.calls[1][1].endswith("/qc/stop?dir=home")
    assert sent[1][1] == f"{HOMELAB_TAG} " + QC_NOT_RUNNING.format(name="qwen-home")


@pytest.mark.parametrize("text", ["/homelabqc /etc", "/homelabqc desk extra", "/homelabqc stop nowhere"])
def test_homelabqc_bad_arguments_get_usage_and_touch_nothing(rig, text):
    gateway, _, _, sent, pc, _ = rig
    assert _post(gateway, _message("q8", text)) == {"homelab": "qc-usage"}
    assert pc.calls == []
    assert sent[0][1] == f"{HOMELAB_TAG} " + QC_USAGE


def test_homelabqc_when_the_pc_is_off_or_unreachable(rig):
    gateway, _, monitor, sent, pc, _ = rig
    pc.raises = True
    assert _post(gateway, _message("q9", "/homelabqc")) == {"homelab": "qc-unreachable"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + UNREACHABLE.format(error="ConnectError")
    monitor.observe(PcState.OFFLINE)
    assert _post(gateway, _message("q10", "/homelabqc")) == {"homelab": "qc-pc-off"}
    assert sent[1][1] == f"{HOMELAB_TAG} " + QC_PC_OFF


def test_homelabqc_from_anyone_else_goes_to_kaya(rig):
    gateway, _, _, sent, pc, _ = rig
    result = _post(gateway, _message("q11", "/homelabqc", chat=ALICE))
    assert "seq" in result and pc.calls == [] and sent == []
    result = _post(gateway, _message("q12", "/homelabqc", chat=GROUP, sender=OWNER))
    assert "seq" in result and pc.calls == []


def _sudo_request(gateway, token="relay", **body):
    payload = {"command": "sudo -A deploy/power/install.sh", "cwd": "/home/gustavo/Desktop/KayaChatBot",
               "origin": "bash ← claude"}
    payload.update(body)
    return TestClient(gateway.internal_app).post("/pc/sudo/request", json=payload,
                                                 headers={"X-Relay-Token": token})


def _sudo_status(gateway, key, token="relay"):
    return TestClient(gateway.internal_app).get(f"/pc/sudo/{key}", headers={"X-Relay-Token": token})


def _code(text):
    return text.split('"yes ')[1].split('"')[0]


def test_sudo_request_needs_the_token(rig):
    gateway, _, _, sent, _, _ = rig
    assert _sudo_request(gateway, token="wrong").status_code == 401
    assert _sudo_request(gateway, command="").status_code == 400
    assert _sudo_status(gateway, "nope").status_code == 404
    assert sent == []


def test_sudo_yes_with_the_code_approves_it(rig):
    gateway, _, _, sent, _, _ = rig
    key = _sudo_request(gateway).json()["id"]
    chat, text, _ = sent[0]
    code = _code(text)
    assert chat == OWNER and text == f"{HOMELAB_TAG} " + SUDO_ASK.format(
        command="sudo -A deploy/power/install.sh", cwd="/home/gustavo/Desktop/KayaChatBot",
        origin="bash ← claude", code=code)
    assert _sudo_status(gateway, key).json() == {"status": "pending"}
    assert _post(gateway, _message("s1", f"Yes {code}")) == {"homelab": "sudo-approved"}
    assert _sudo_status(gateway, key).json() == {"status": "approved"}
    assert sent[1][1] == f"{HOMELAB_TAG} " + SUDO_ALLOWED.format(command="sudo -A deploy/power/install.sh")
    assert gateway.journal.pending_count() == 0


def test_sudo_no_refuses_and_a_wrong_code_goes_to_kaya(rig):
    gateway, _, _, sent, _, _ = rig
    key = _sudo_request(gateway).json()["id"]
    code = _code(sent[0][1])
    wrong = "0000" if code != "0000" else "1111"
    assert "seq" in _post(gateway, _message("s2", f"yes {wrong}"))
    assert _sudo_status(gateway, key).json() == {"status": "pending"}
    assert _post(gateway, _message("s3", f"no {code}")) == {"homelab": "sudo-denied"}
    assert _sudo_status(gateway, key).json() == {"status": "denied"}
    assert sent[-1][1] == f"{HOMELAB_TAG} " + SUDO_REFUSED.format(command="sudo -A deploy/power/install.sh")
    assert "seq" in _post(gateway, _message("s4", f"yes {code}"))


def test_sudo_only_the_owner_can_answer(rig):
    gateway, _, _, sent, _, _ = rig
    key = _sudo_request(gateway).json()["id"]
    code = _code(sent[0][1])
    assert "seq" in _post(gateway, _message("s5", f"yes {code}", chat=ALICE))
    assert "seq" in _post(gateway, _message("s6", f"yes {code}", chat=GROUP, sender=OWNER))
    assert _sudo_status(gateway, key).json() == {"status": "pending"}


def test_sudo_request_expires(rig):
    gateway, clock, _, sent, _, _ = rig
    key = _sudo_request(gateway).json()["id"]
    code = _code(sent[0][1])
    clock.value += SUDO_TTL_SECONDS + 1
    assert _sudo_status(gateway, key).json() == {"status": "expired"}
    assert "seq" in _post(gateway, _message("s7", f"yes {code}", timestamp=int(clock.value)))
    assert _sudo_status(gateway, key).json() == {"status": "expired"}


def test_sudo_bare_yes_quoting_the_request_approves_it(rig):
    gateway, _, _, sent, _, _ = rig
    key = _sudo_request(gateway).json()["id"]
    asked = sent[0][1]
    assert _post(gateway, _message("q2", "Yes", quoting=asked)) == {"homelab": "sudo-approved"}
    assert _sudo_status(gateway, key).json() == {"status": "approved"}


def test_sudo_bare_no_quoting_the_request_refuses_it(rig):
    gateway, _, _, sent, _, _ = rig
    key = _sudo_request(gateway).json()["id"]
    assert _post(gateway, _message("q3", "não", quoting=sent[0][1])) == {"homelab": "sudo-denied"}
    assert _sudo_status(gateway, key).json() == {"status": "denied"}


def test_a_bare_yes_without_a_quote_or_quoting_something_else_is_not_sudo(rig):
    gateway, _, _, sent, _, _ = rig
    key = _sudo_request(gateway).json()["id"]
    code = _code(sent[0][1])
    assert "seq" in _post(gateway, _message("q4", "yes"))
    assert "seq" in _post(gateway, _message("q5", "yes", quoting=f'sudo on the PC: "yes {code}"'))
    assert _sudo_status(gateway, key).json() == {"status": "pending"}


def test_homelaboff_bruteforce_asks_then_yes_powers_off_at_once(rig):
    gateway, _, _, sent, pc, homelab = rig
    pc.status_by_path["/power/status"] = (200, {"busy": ["a CI job is running", "a GPU is 90% busy"],
                                                "notes": ["Kaya is finishing 1 reply"], "manual": "idle"})
    assert _post(gateway, _message("b1", "/homelaboff_bruteforce")) == {"homelab": "offbrute-asked"}
    assert pc.calls[0] == ("GET", "http://192.168.1.149:8099/power/status", {"X-Relay-Token": "relay"})
    assert sent[0] == (OWNER, f"{HOMELAB_TAG} " + BRUTE_ASK, "b1")
    assert "a CI job is running" not in sent[0][1]
    assert _post(gateway, _message("b2", "yes")) == {"homelab": "offbrute-started"}
    assert pc.calls[1][0] == "POST" and pc.calls[1][1].endswith("/power/off-bruteforce")
    assert homelab.active_chat() == OWNER
    assert sent[1] == (OWNER, f"{HOMELAB_TAG} " + BRUTE_STARTED, "b2")


def test_homelaboff_bruteforce_yes_with_nothing_pending_goes_to_kaya(rig):
    gateway, _, _, sent, _, _ = rig
    result = _post(gateway, _message("b3", "yes"))
    assert "seq" in result and sent == []


def test_homelaboff_bruteforce_no_keeps_the_pc_on(rig):
    gateway, _, _, sent, pc, _ = rig
    _post(gateway, _message("b4", "/homelaboff_bruteforce"))
    assert _post(gateway, _message("b5", "no")) == {"homelab": "off-declined"}
    assert sent[1][1] == f"{HOMELAB_TAG} " + DECLINED
    assert [call[0] for call in pc.calls] == ["GET"]
    assert "seq" in _post(gateway, _message("b6", "yes"))


def test_homelaboff_bruteforce_confirmation_expires(rig):
    gateway, clock, _, sent, _, _ = rig
    _post(gateway, _message("b7", "/homelaboff_bruteforce"))
    clock.value += 301
    result = _post(gateway, _message("b8", "yes", timestamp=int(clock.value)))
    assert "seq" in result and len(sent) == 1


def test_homelaboff_bruteforce_unreachable_pc_does_nothing(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.raises = True
    assert _post(gateway, _message("b9", "/homelaboff_bruteforce")) == {"homelab": "offbrute-unreachable"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + UNREACHABLE.format(error="ConnectError")


def test_homelaboff_bruteforce_when_already_off(rig):
    gateway, _, monitor, sent, pc, _ = rig
    pc.raises = True
    monitor.observe(PcState.OFFLINE)
    assert _post(gateway, _message("b10", "/homelaboff_bruteforce")) == {"homelab": "offbrute-already"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + ALREADY_OFF


def test_homelaboff_bruteforce_overrides_a_waiting_shutdown(rig):
    """28 Oct 2026: /homelaboff waited an hour; the hard off is for exactly that."""
    gateway, _, _, sent, pc, homelab = rig
    pc.status_by_path["/power/status"] = (200, {"busy": [], "notes": [], "manual": "waiting"})
    assert _post(gateway, _message("b11", "/homelaboff_bruteforce")) == {"homelab": "offbrute-asked"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + BRUTE_ASK_WAITING
    assert _post(gateway, _message("b11y", "yes")) == {"homelab": "offbrute-started"}
    assert pc.calls[-1][0] == "POST" and pc.calls[-1][1].endswith("/power/off-bruteforce")
    assert homelab.active_chat() == OWNER


def test_homelaboff_bruteforce_yes_while_already_stopping(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/power/off-bruteforce"] = (409, {"started": False, "phase": "stopping"})
    _post(gateway, _message("b15", "/homelaboff_bruteforce"))
    assert _post(gateway, _message("b16", "yes")) == {"homelab": "offbrute-stopping"}
    assert sent[-1][1] == f"{HOMELAB_TAG} " + ALREADY_STOPPING


def test_homelaboff_bruteforce_already_stopping(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/power/status"] = (200, {"busy": [], "notes": [], "manual": "stopping"})
    assert _post(gateway, _message("b12", "/homelaboff_bruteforce")) == {"homelab": "offbrute-stopping"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + ALREADY_STOPPING


def test_homelaboff_bruteforce_only_the_owner_in_a_dm(rig):
    gateway, _, _, sent, pc, _ = rig
    result = _post(gateway, _message("b13", "/homelaboff_bruteforce", chat=ALICE))
    assert "seq" in result and sent == [] and pc.calls == []


def test_homelaboff_bruteforce_from_a_group_is_never_tapped(rig):
    gateway, _, _, sent, pc, _ = rig
    result = _post(gateway, _message("b14", "/homelaboff_bruteforce", chat=GROUP, sender=OWNER))
    assert "seq" in result and sent == [] and pc.calls == []


def test_homelaboff_bruteforce_ask_clears_a_normal_pending(rig):
    gateway, _, _, sent, pc, _ = rig
    _post(gateway, _message("b15", "/homelaboff"))
    assert _post(gateway, _message("b16", "/homelaboff_bruteforce")) == {"homelab": "offbrute-asked"}
    assert _post(gateway, _message("b17", "yes")) == {"homelab": "offbrute-started"}
    assert pc.calls[2][0] == "POST" and pc.calls[2][1].endswith("/power/off-bruteforce")


def test_a_normal_homelaboff_ask_clears_a_bruteforce_pending(rig):
    gateway, _, _, sent, pc, _ = rig
    _post(gateway, _message("b18", "/homelaboff_bruteforce"))
    assert _post(gateway, _message("b19", "/homelaboff")) == {"homelab": "off-asked"}
    assert _post(gateway, _message("b20", "yes")) == {"homelab": "off-started"}
    assert pc.calls[2][0] == "POST" and pc.calls[2][1].endswith("/power/off")


# ── /gamingoff (2026-11-18): the Pi turns the gaming PC off over SSH ─────────────────────────
def _pi_answers(homelab, outcome):
    """Stand in for the Pi's path unit: on the first wait, take the request and write the outcome."""
    async def pause(_seconds):
        request = homelab._gaming_request
        if outcome is not None and request.exists():
            request.unlink()
            request.with_name("gaming-off.result").write_text(outcome + "\n")
    homelab.pause = pause


@pytest.mark.parametrize("outcome, line, kind", [
    ("ok", GAMING_STARTED, "gaming-ok"),
    ("already", GAMING_ALREADY_STOPPING, "gaming-already"),
    ("unreachable", GAMING_ALREADY_OFF, "gaming-unreachable"),
    ("error ssh exit 255", GAMING_FAILED.format(error="ssh exit 255"), "gaming-error"),
    (None, GAMING_NO_ANSWER, "gaming-no-answer"),
])
def test_gamingoff_asks_then_the_pi_turns_it_off(rig, outcome, line, kind):
    gateway, _, _, sent, pc, homelab = rig
    _pi_answers(homelab, outcome)
    assert _post(gateway, _message("g1", "/gamingoff")) == {"homelab": "gaming-asked"}
    assert sent[-1][1] == f"{HOMELAB_TAG} " + GAMING_ASK
    assert _post(gateway, _message("g2", "yes")) == {"homelab": kind}
    assert sent[-1][1] == f"{HOMELAB_TAG} " + line
    assert pc.calls == [], "the GPU PC is never asked to power off"


def test_gamingoff_no_keeps_it_on_and_requests_nothing(rig):
    gateway, _, _, sent, _, homelab = rig
    _post(gateway, _message("g3", "/gamingoff"))
    assert _post(gateway, _message("g4", "no")) == {"homelab": "gaming-declined"}
    assert sent[-1][1] == f"{HOMELAB_TAG} " + GAMING_DECLINED
    assert not homelab._gaming_request.exists()


def test_gamingoff_confirmation_expires(rig):
    gateway, clock, _, sent, _, homelab = rig
    _post(gateway, _message("g5", "/gamingoff"))
    clock.value += 301
    result = _post(gateway, _message("g6", "yes", timestamp=int(clock.value)))
    assert "seq" in result and not homelab._gaming_request.exists()


def test_gamingoff_is_the_owners_only(rig):
    gateway, _, _, sent, _, _ = rig
    result = _post(gateway, _message("g7", "/gamingoff", chat="351911111111@c.us"))
    assert "seq" in result and sent == []


# ── /gamingon (2026-12-29): the Pi wakes the gaming PC, then says how it ended ───────────────
def _pi_wakes(homelab, outcome):
    async def pause(_seconds):
        request = homelab._gaming_on_request
        if outcome is not None and request.exists():
            request.unlink()
            request.with_name("gaming-on.result").write_text(outcome + "\n")
    homelab.pause = pause


@pytest.mark.parametrize("outcome, line, kind", [
    ("sent", GAMING_WAKE_SENT, "gaming-on-sent"),
    ("already", GAMING_ALREADY_ON, "gaming-on-already"),
    ("error no such tool", GAMING_ON_FAILED.format(error="no such tool"), "gaming-on-error"),
    (None, GAMING_ON_NO_ANSWER, "gaming-on-no-answer"),
])
def test_gamingon_asks_the_pi_and_says_what_it_did(rig, outcome, line, kind):
    gateway, _, _, sent, pc, homelab = rig
    _pi_wakes(homelab, outcome)
    assert _post(gateway, _message("w1", "/gamingon")) == {"homelab": kind}
    assert sent[-1][1] == f"{HOMELAB_TAG} " + line and pc.calls == []
    assert bool(homelab._gaming_waking) is (outcome == "sent")


@pytest.mark.parametrize("done, later, line", [
    ("up", 40, GAMING_ONLINE), ("timeout", 305, GAMING_WAKE_TIMEOUT),
    (None, GAMING_WAKE_TIMEOUT_SECONDS + 1, GAMING_WAKE_TIMEOUT),
])
def test_gamingon_reports_the_end_once(rig, done, later, line):
    gateway, clock, _, sent, _, homelab = rig
    homelab._gaming_on_request.with_name("gaming-on.done").write_text("up\n")     # the last time's
    _pi_wakes(homelab, "sent")
    _post(gateway, _message("w2", "/gamingon"))
    homelab.tick()
    assert len(sent) == 1, "nothing to report yet"
    assert _post(gateway, _message("w3", "/gamingon")) == {"homelab": "gaming-on-waking"}
    assert sent[-1][1] == f"{HOMELAB_TAG} " + GAMING_ALREADY_WAKING
    clock.value += later
    if done:
        homelab._gaming_on_request.with_name("gaming-on.done").write_text(done + "\n")
    homelab.tick()
    homelab.tick()
    assert [text for _, text, _ in sent[2:]] == [f"{HOMELAB_TAG} " + line]


def test_gamingon_drops_a_pending_gamingoff(rig):
    gateway, _, _, _, _, homelab = rig
    _pi_wakes(homelab, "already")
    _post(gateway, _message("w4", "/gamingoff"))
    _post(gateway, _message("w5", "/gamingon"))
    assert "seq" in _post(gateway, _message("w6", "yes")) and not homelab._gaming_request.exists()


def test_gamingon_is_the_owners_only(rig):
    gateway, _, _, sent, _, homelab = rig
    assert "seq" in _post(gateway, _message("w7", "/gamingon", chat="351911111111@c.us"))
    assert sent == [] and not homelab._gaming_on_request.exists()


# ── /siteson, /sitesoff (2026-12-28): the Pi's night watch opens and closes the public sites ──
@pytest.mark.parametrize("command, asked, answer, line, kind", [
    ("/siteson", "open", "opened", SITES_OPENED, "sites-opened"),
    ("/sitesoff", "close", "closed", SITES_CLOSED, "sites-closed"),
    ("/siteson", "open", "error", SITES_FAILED.format(error="error"), "sites-error"),
    ("/siteson", "open", None, SITES_NO_ANSWER, "sites-no-answer"),
])
def test_the_sites_switch(rig, command, asked, answer, line, kind):
    gateway, _, _, sent, pc, homelab = rig
    seen = []

    async def pause(_seconds):
        request = homelab._sites_request
        if answer is not None and request.exists():
            seen.append(request.read_text())
            request.unlink()
            request.with_name("public-sites.result").write_text(answer + "\n")
    homelab.pause = pause
    assert _post(gateway, _message("s1", command)) == {"homelab": kind}
    assert sent[-1][1] == f"{HOMELAB_TAG} " + line and pc.calls == []
    assert seen == ([asked] if answer else [])
    assert not homelab._sites_request.exists()        # an unanswered "open" must not wait for later


def test_the_sites_switch_is_the_owners_only(rig):
    gateway, _, _, sent, _, homelab = rig
    result = _post(gateway, _message("s2", "/siteson", chat="351911111111@c.us"))
    assert "seq" in result and sent == [] and not homelab._sites_request.exists()


# ── /homelabcycle (2026-11-25): power-cycle a stuck PC through its Shelly plug ────────────────
class FakePlug:
    """The GPU PC's Shelly plug RPC: what was asked, and its status."""

    def __init__(self, apower=118.4):
        self.calls = []
        self.apower = apower

    async def __call__(self, method, url, headers):
        self.calls.append(url)
        if "Switch.GetStatus" in url:
            return 200, {"id": 0, "output": True, "apower": self.apower}
        return 200, {"was_on": True}


def _with_plug(homelab, plug=None):
    plug = plug or FakePlug()
    pc = homelab.call
    homelab.plug_url = "http://plug.test"

    async def call(method, url, headers):
        return await (plug if url.startswith("http://plug.test") else pc)(method, url, headers)
    homelab.call = call
    return plug


def test_cycle_asks_with_the_state_then_cuts_with_the_plugs_own_timer(rig):
    gateway, clock, monitor, sent, pc, homelab = rig
    plug = _with_plug(homelab)
    monitor.observe(PcState.OFFLINE)
    assert _post(gateway, _message("c1", "/homelabcycle")) == {"homelab": "cycle-asked"}
    ask = sent[-1][1]
    assert "the PC doesn't answer" in ask and "118 W" in ask and "⚠️" not in ask
    assert plug.calls == ["http://plug.test/rpc/Switch.GetStatus?id=0"]
    assert _post(gateway, _message("c2", "yes")) == {"homelab": "cycled"}
    assert plug.calls[-1] == f"http://plug.test/rpc/Switch.Set?id=0&on=false&toggle_after={CYCLE_OFF_SECONDS}"
    assert sent[-1][1] == f"{HOMELAB_TAG} " + CYCLE_STARTED.format(secs=CYCLE_OFF_SECONDS)
    assert pc.calls == [], "the PC itself is never asked anything"
    clock.value += WAKE_NUDGE_SECONDS + 1
    homelab.tick()
    assert sent[-1][1] == f"{HOMELAB_TAG} " + CYCLE_NUDGE
    monitor.observe(PcState.ONLINE)
    assert homelab.tick() == [OWNER], "announced like /homelabon when it comes up"


def test_cycle_warns_when_the_pc_answers_and_no_cuts_nothing(rig):
    gateway, _, _, sent, _, homelab = rig
    plug = _with_plug(homelab)
    _post(gateway, _message("c3", "/homelabcycle"))
    assert CYCLE_ONLINE_WARNING.strip() in sent[-1][1]
    assert _post(gateway, _message("c4", "no")) == {"homelab": "cycle-declined"}
    assert all("Switch.Set" not in url for url in plug.calls)


def test_cycle_confirmation_expires(rig):
    gateway, clock, _, _, _, homelab = rig
    plug = _with_plug(homelab)
    _post(gateway, _message("c5", "/homelabcycle"))
    clock.value += 301
    homelab.tick()
    _post(gateway, _message("c6", "yes", timestamp=int(clock.value)))
    assert all("Switch.Set" not in url for url in plug.calls)


def test_cycle_without_a_plug_cuts_nothing(rig):
    gateway, _, _, sent, _, _ = rig
    assert _post(gateway, _message("c7", "/homelabcycle")) == {"homelab": "cycle-not-set"}
    assert sent[-1][1] == f"{HOMELAB_TAG} " + CYCLE_NOT_SET


def test_cycle_is_owner_dm_only(rig):
    gateway, _, _, sent, _, homelab = rig
    plug = _with_plug(homelab)
    assert "seq" in _post(gateway, _message("c8", "/homelabcycle", chat=ALICE))
    assert "seq" in _post(gateway, _message("c9", "/homelabcycle", chat=GROUP, sender=OWNER))
    assert plug.calls == []


# ── /homelabon reads the plug (2026-12-17): a card that lost power can't hear Wake-on-LAN ─────
class StandbyPlug:
    """The PC plug while the PC is off: by_minute[0] is the minute still running (mWh)."""

    def __init__(self, minute_mwh=30.0, output=True, status=200):
        self.calls = []
        self.minute_mwh, self.output, self.status = minute_mwh, output, status

    async def __call__(self, method, url, headers):
        self.calls.append(url)
        assert "Switch.GetStatus" in url                    # read only: never Set/Toggle
        return self.status, {"id": 0, "output": self.output, "apower": 9.9,
                             "aenergy": {"by_minute": [5.0, self.minute_mwh, self.minute_mwh]}}


def _with_status_plug(homelab, plug):
    pc = homelab.call
    homelab.plug_status_url = "http://plug.test"

    async def call(method, url, headers):
        return await (plug if url.startswith("http://plug.test") else pc)(method, url, headers)
    homelab.call = call
    return plug


def test_status_url_is_read_only_and_does_not_enable_cycle():
    homelab = HomelabPower.from_env({"HOMELAB_OWNER_NUMBERS": "+351922222222", "KAYA_RELAY_TOKEN": "relay",
                                     "HOMELAB_PC_PLUG_STATUS_URL": "http://plug.test/"})
    assert homelab.plug_status_url == "http://plug.test" and homelab.plug_url == ""
    both = HomelabPower.from_env({"HOMELAB_OWNER_NUMBERS": "+351922222222", "KAYA_RELAY_TOKEN": "relay",
                                  "HOMELAB_PC_PLUG_URL": "http://cycle.test"})
    assert both.plug_status_url == "http://cycle.test"


def test_homelabon_says_press_the_button_when_the_card_lost_power(rig):
    gateway, clock, monitor, sent, _, homelab = rig
    plug = _with_status_plug(homelab, StandbyPlug(minute_mwh=30.0))   # 30 mWh/min = 1.8 W
    monitor.observe(PcState.OFFLINE)
    assert _post(gateway, _message("w1", "/homelabon")) == {"homelab": "on-unarmed"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + WAKE_SENT_UNARMED.format(watts=1.8)
    assert (Path(gateway.settings.data_dir) / "pc-wake.request").exists()   # still tried
    assert plug.calls == ["http://plug.test/rpc/Switch.GetStatus?id=0"]
    clock.value += 200
    homelab.tick()
    assert len(sent) == 1                                   # said once, no 3-min nudge on top


@pytest.mark.parametrize("plug", [StandbyPlug(minute_mwh=45.0),        # 2.7 W: armed
                                  StandbyPlug(minute_mwh=30.0, output=False),   # plug off: no reading
                                  StandbyPlug(status=500)])
def test_homelabon_keeps_the_normal_reply_when_armed_or_unreadable(rig, plug):
    gateway, _, monitor, sent, _, homelab = rig
    _with_status_plug(homelab, plug)
    monitor.observe(PcState.OFFLINE)
    assert _post(gateway, _message("w2", "/homelabon")) == {"homelab": "on-requested"}
    assert sent[0][1] == f"{HOMELAB_TAG} " + WAKE_SENT


def test_homelabon_nudges_after_a_homelaboff_too(rig):
    """The PC announced going down; the state stays GOING_DOWN until it answers again."""
    gateway, clock, monitor, sent, _, homelab = rig
    monitor.announce_going_down()
    monitor.observe(PcState.OFFLINE)
    assert monitor.state is PcState.GOING_DOWN
    _post(gateway, _message("w3", "/homelabon"))
    clock.value += 190
    homelab.tick()
    assert sent[1][1] == f"{HOMELAB_TAG} " + WAKE_NUDGE


AGY_URL = "https://antigravity.google.com/remote"


def test_homelabrc_also_starts_the_antigravity_session(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/rc/start"] = (200, {"started": True, "name": "homelab-desktop", "url": RC_URL})
    pc.status_by_path["/agy/start"] = (200, {"started": True, "name": "agy-desktop", "url": AGY_URL,
                                             "machine": "homelab-pc"})
    assert _post(gateway, _message("g1", "/homelabrc")) == {"homelab": "rc-started"}
    assert [urlsplit(c[1]).path for c in pc.calls] == ["/rc/start", "/agy/start"]
    assert pc.calls[1][1].endswith("/agy/start?dir=desktop")
    claude = RC_STARTED.format(name="homelab-desktop", url=RC_URL)
    agy = AGY_STARTED.format(name="agy-desktop", url=AGY_URL, machine=AGY_MACHINE.format(machine="homelab-pc"))
    assert sent[0][1] == f"{HOMELAB_TAG} {claude}\n{agy}"
    pc.status_by_path["/agy/start"] = (409, {"started": False, "name": "agy-home", "url": AGY_URL, "machine": None})
    _post(gateway, _message("g2", "/homelabrc home"))
    assert sent[1][1].endswith("\n" + AGY_STARTED.format(name="agy-home", url=AGY_URL, machine=""))


def test_homelabrc_agy_failure_never_hides_the_claude_link(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/rc/start"] = (200, {"started": True, "name": "homelab-desktop", "url": RC_URL})
    pc.status_by_path["/agy/start"] = (500, {"started": False, "error": "line\nnot signed in"})
    assert _post(gateway, _message("g3", "/homelabrc")) == {"homelab": "rc-started"}
    assert sent[0][1] == (f"{HOMELAB_TAG} " + RC_STARTED.format(name="homelab-desktop", url=RC_URL)
                          + "\n" + AGY_FAILED.format(error="not signed in"))


def test_homelabrc_stop_ends_both(rig):
    gateway, _, _, sent, pc, _ = rig
    pc.status_by_path["/agy/stop"] = (200, {"stopped": True})
    assert _post(gateway, _message("g4", "/homelabrc stop")) == {"homelab": "rc-stopped"}
    assert [urlsplit(c[1]).path for c in pc.calls] == ["/rc/stop", "/agy/stop"]
    assert sent[0][1] == (f"{HOMELAB_TAG} " + RC_STOPPED.format(name="homelab-desktop") + "\n"
                          + AGY_STOPPED.format(name="agy-desktop"))
    pc.status_by_path["/agy/stop"] = (404, {"stopped": False})
    _post(gateway, _message("g5", "/homelabrc stop"))
    assert sent[1][1] == f"{HOMELAB_TAG} " + RC_STOPPED.format(name="homelab-desktop")


def test_homelabon_hands_over_both_sessions(rig):
    _, _, _, sent, pc, homelab = rig
    pc.status_by_path["/rc/start"] = (409, {"started": False, "name": "homelab-desktop", "url": RC_URL})
    pc.status_by_path["/agy/start"] = (409, {"started": False, "name": "agy-desktop", "url": AGY_URL,
                                             "machine": "homelab-pc"})
    asyncio.run(homelab.announce_online(OWNER))
    link = SESSION_LINK.format(name="homelab-desktop", url=RC_URL)
    agy = AGY_STARTED.format(name="agy-desktop", url=AGY_URL, machine=AGY_MACHINE.format(machine="homelab-pc"))
    assert sent[-1][1] == f"{HOMELAB_TAG} {PC_ONLINE}\n{link}\n{agy}"
