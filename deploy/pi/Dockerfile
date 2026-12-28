# The Pi gateway: torch-free, arm64, a few MB of Python. Built on the Pi itself
# (scripts/deploy_pi.sh), so no cross-building.
FROM python:3.12-slim
# Debian's security fixes since the base image was built (zlib CVE-2026-85091 sat here for
# days). scripts/deploy_pi.sh passes the ISO week, so this layer is rebuilt at most weekly.
ARG APT_REFRESH=unset
RUN echo "apt refresh: $APT_REFRESH" && apt-get update && apt-get -y upgrade \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY --from=ghcr.io/astral-sh/uv:0.12.19 /uv /bin/uv
COPY deploy/pi/requirements.txt /tmp/requirements.txt
RUN uv pip install --python /usr/local/bin/python3 --no-cache -r /tmp/requirements.txt
# Only what the gateway imports: the gateway package and the few pure modules of
# the chat bridge it shares addressing and parsing with. tests/gateway/
# test_torch_free.py keeps that set honest.
COPY src/gateway src/gateway
COPY src/chat/whatsapp_adapter.py src/chat/stt.py src/chat/waha_client.py \
     src/chat/documents.py src/chat/feedback.py src/chat/memory.py src/chat/response_utils.py \
     src/chat/scope.py src/chat/channels.py src/chat/birthdays.py \
     src/chat/poll_votes.py src/chat/static_assets.py src/chat/enrichment.py src/chat/showcase_metrics.py \
     src/chat/mode_directive.py src/chat/commands.py src/chat/
COPY src/chat/static/landing.html src/chat/static/landing.html
COPY src/chat/static/showcase src/chat/static/showcase
COPY src/chat/static/ui src/chat/static/ui
COPY src/data/message_log.py src/data/bio_gate.py src/data/fact_meta.py src/data/
COPY config.yaml config.yaml
# The command registry's baked copy (src/gateway/help_tap.py), for when the hub is down.
COPY lab.yaml lab.yaml
ENV PYTHONUNBUFFERED=1 GATEWAY_CONFIG=/app/config.yaml GATEWAY_LANDING_HTML=/app/src/chat/static/landing.html \
    GATEWAY_ASSETS_DIR=/app/src/chat/static/showcase GATEWAY_UI_DIR=/app/src/chat/static/ui
CMD ["python", "-m", "src.gateway.app"]
