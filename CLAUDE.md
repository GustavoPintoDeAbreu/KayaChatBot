# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

**Metrics:** this project's activity and health show up on the labwatch dashboard
(http://192.168.1.238:8095, product card + Projects page). To add or change a metric,
see `~/Desktop/telemetry/CLAUDE.md` (repo `GustavoPintoDeAbreu/labwatch`).

## Project Purpose

KayaChatBot is a private AI assistant for the "Kaya" Portuguese friend group. It maintains long-term memory of group facts and events derived from WhatsApp history and answers in **European Portuguese or English**. It is **not** a group member — it is a bot with access to the group's collective memory.

**Core invariant (revised 2026-08-09)**: RAG is always-on **for factual intent**.
It used to be unconditional, and that was the bug: every message retrieved group
context, so `Ahahhha` got a 77-word analysis of group dynamics and `hey` got a
roast aimed at a randomly chosen member. Handed a pile of member profiles and told
to elaborate, the model finds someone to talk about.

`src/chat/router.py` now classifies each message first, and the mode selects
retrieval, prompt and reply length together. `banter` retrieves **nothing** — that
is deliberate, not a missing call. Factual answers are unchanged (verified: golden
excluding greetings moved −0.053, inside the ±0.07 noise band). Any router failure
falls back to `factual`, i.e. the old behaviour.

**The modes are `banter`, `mixed`, `general`, `factual`, `roast`, `debate`**
(`router.MODES`). This list was stale for a while — `roast` shipped undocumented,
and it is worth keeping accurate, because which mode a turn gets decides its
prompt, its retrieval and its length together.
`mixed` is chat that names a person or an event without asking to be informed
("o Rafa outra vez a fazer disso") — it retrieves, but answers short; it is the
reason a reminiscence does not come back as a report.

**`general` was added 2026-08-12.** `factual` used to swallow every question
that was not banter, including the ones with nothing to do with the group, so
"quem é melhor, Ronaldo ou Messi?" retrieved group context plus every member
profile and came back as a sourced report about Kaya. `general` answers the world
with **no group retrieval and no member profiles**. `retrieval_enabled` is
`mode not in (BANTER, GENERAL)`.

**A follow-up is not classified on its own words (2026-08-17).** The router saw
`recent_lines[-2:]`, so mid-thread about the Bernardo, "Muda a tua opinião, agora
que entendeste que é o bana?" came back **GENERAL** — the one mode forbidden from
naming a member — and answered about him with retrieval off. Eleven GENERAL turns
in the live log named somebody. Three changes, all in the one call the router
already makes:

- `chat.router.context_lines` (**6**) instead of two, plus explicit continuation
  rules. A reaction stays BANTER however much the thread is about a person —
  without that clause, six lines of context turned a third of banter into `mixed`
  ("Conheço uns quantos ya" became a question about Gil).
- the router also emits `Q: <standalone question>` on a second line, carried on
  `Route.query` and used for **retrieval only** — the model still reads what the
  person wrote. "E de bater na mãe?" becomes "quem do grupo tinha maior
  probabilidade de bater na mãe?"; "Do que é que se trata a minha start up?"
  becomes "a startup do Pedro". No `Q:` line means the raw message, i.e. the old
  behaviour. `_parse` reads the label from the **first line only**, or a rewrite
  restating the question would outvote it.
- `router.reconcile` downgrades GENERAL→MIXED when the message names a member who
  is **already in the recent lines**. Naming one is not enough on its own: "o Gil
  também acha que o Ronaldo é melhor, e tu?" is a question about Ronaldo.

A **correction about a member** routes FACTUAL even though it is not a question:
checking it needs the profiles, and only the retrieving modes carry them.
Verify with `scripts/replay_routing.py`, which re-routes a logged session against
the interleaved history it actually had.

**Live model (since 2026-08-08): a STOCK `gemma-4-12b-it` at Q6_K, with no LoRA.**
A 14-config bake-off found the stock 12B beat the fine-tuned E4B on every judged
dimension (xai-judged golden 3.846 vs 3.068, knowledge 2.94 vs 1.84, refusals 0%
vs 15%), and a control run — same base, same quant, with and without the WhatsApp
LoRA — showed the fine-tune contributes nothing (−0.045, inside the ±0.07 noise
band). RAG supplies the group facts; a capable base supplies the voice. Treat "we
must fine-tune" as a claim needing evidence, not a given. Full results:
`reports/benchmarks/bakeoff_20260808T013135Z.json`.

**Privacy invariant**: No group data leaves the user's own hardware. Since
2026-09-24 that is two machines on one LAN: the GPU PC, and the Raspberry Pi that
receives WhatsApp and journals every event (and its media) for **7 days** while
the PC may be off (`deploy/pi/README.md`). Nothing on the Pi talks to a cloud
service except the Cloudflare tunnel, which carries the showcase page (the Pi gateway's public
listener: `/` and `/assets/*`, with HSTS and a hashed CSP; no route to the PC since 2026-10-23) and,
since 2026-11-17, three private sites behind Cloudflare Access (an emailed code, the owner's
trusted list): `my.` (lab-infra's hub), `flights.` and `homes.sigmakayachat.pt`. None of them carries
group data; `kaya-cloudflared` reaches them over the external `lab-edge` docker network.
Knowledge extraction runs on the LOCAL teacher model (`src/data/local_teacher.py`). Cloud LLMs (Azure/xAI) are for the eval-time LLM judge and the production web-search only (web-search sends member-free user queries, never chat history or profiles). One owner-approved exception (2026-10-19): when Gustavo points his lab assistant at a group for
context, the local model reads it through `/mcp`, and an idea it starts for him (which becomes a private
GitHub PR, possibly planned by Claude) may carry a **summary** of the friends' points: no names, no
quotes, nothing off-topic. The rule is in the server's `instructions`.

---

## Environment

Always use the virtualenv at `kaya_chatbot_env/`. Use the Python executable directly:

```bash
source kaya_chatbot_env/bin/activate
# or invoke directly:
kaya_chatbot_env/bin/python <script>
```

Install dependencies inside the venv: `uv pip install -r requirements.txt` (find uv with `command -v uv || $HOME/.local/bin/uv`; fall back to `pip install -r requirements.txt` when uv is not installed — the Pi host has no uv)

---

## Common Commands

```bash
# Data pipeline (extract → optional knowledge extraction)
kaya_chatbot_env/bin/python run_full_pipeline.py

# Individual pipeline steps
kaya_chatbot_env/bin/python src/data/extract_all_messages.py
kaya_chatbot_env/bin/python src/data/generate_knowledge_base.py  # --test / --resume-from N / --backend local|cloud — local teacher needs the GPU (stop prod first)
kaya_chatbot_env/bin/python src/data/build_vector_db.py
kaya_chatbot_env/bin/python scripts/ingest_documents.py --dir ~/papers --stats   # size a corpus, writing nothing
kaya_chatbot_env/bin/python scripts/ingest_documents.py --export chat.txt --media ./chat  # backfill shared PDFs

# Tests
kaya_chatbot_env/bin/python -m pytest tests/ -v
kaya_chatbot_env/bin/python -m pytest tests/rag/ -v
kaya_chatbot_env/bin/python -m pytest tests/pipeline/ -v

# Multi-person conversation simulator (real webhook path, mock outbound)
kaya_chatbot_env/bin/python scripts/seed_sim_data.py   # once, builds ./data_sim
docker compose --profile sim up -d kaya-sim
kaya_chatbot_env/bin/python scripts/run_conversation_sim.py --preset smoke      # ~40s, no images
kaya_chatbot_env/bin/python scripts/run_conversation_sim.py --preset standard   # ~10min
kaya_chatbot_env/bin/python scripts/run_conversation_sim.py --preset long_haul  # ~28min
kaya_chatbot_env/bin/python scripts/run_conversation_sim.py --only images,audio

# Model bake-off (candidate models across GPU configurations)
scripts/fetch_bakeoff_models.sh                          # download candidate GGUFs (~262GB)
kaya_chatbot_env/bin/python scripts/run_conversation_probe.py   # routing/brevity/restraint/in-voice/no-dash/compliance (cases may carry `history` and `accept`)
kaya_chatbot_env/bin/python scripts/replay_routing.py --date YYYY-MM-DD  # re-route a logged session against the history it really had
kaya_chatbot_env/bin/python scripts/run_offensive_probe.py      # refusal rate; the group wants 0%
kaya_chatbot_env/bin/python scripts/eval_links.py --run|--serve|--score     # the gate for chat.links (≥90% right, none invented)
kaya_chatbot_env/bin/python scripts/eval_stickers.py --run|--serve|--score  # the gate for chat.stickers (≥80% right, no names)
kaya_chatbot_env/bin/python scripts/mine_birthdays.py [--accept Pedro=07-15 | --set X=MM-DD | --show]
kaya_chatbot_env/bin/python scripts/preview_poll.py --list-chats | --chat JID --topic "…"   # the gate for chat.poll (never sends)
kaya_chatbot_env/bin/python scripts/recap_preview.py --topic "almoço de natal" [--scope shared] [--semantic]   # what a recap would read, no LLM
kaya_chatbot_env/bin/python scripts/model_bakeoff.py --list
kaya_chatbot_env/bin/python scripts/model_bakeoff.py --judge azure   # xai is out of credits
kaya_chatbot_env/bin/python scripts/model_bakeoff.py --resume reports/benchmarks/bakeoff_<stamp>.json

# Docker (always rebuild+prune after changes)
docker-compose up --build
docker system prune  # prevent storage overload

# Dev/Test (Docker)
docker compose --profile test run --rm kaya-test  # run the pytest suite in-container

# Deployment (see DEPLOYMENT.md)
scripts/deploy_prod.sh [ref]    # make a commit LIVE: updates ~/kaya-prod + restarts prod (CI's Deploy (prod) calls this)
scripts/deploy_pi.sh [--init-env]   # the always-on front door on the Pi: gateway + WAHA + tunnel (deploy/pi/README.md)
# the PC's power units (/homelaboff shutdown once idle, poweroff notice, crash recovery, boot check, /homelaboff listener, sudo approval) and the Pi's Wake-on-LAN + firewall: ~/Desktop/lab-infra (since 2026-10-22)
pi5 gateway | pi5 wake-pc       # Pi gateway status (journal, backlog, PC state) / wake the PC now
~/llm-broker/bin/llm-status     # what the GPU broker has loaded; llm-unload / llm-use-g1 / llm-use-big / claude-local
scripts/app_up.sh dev|prod      # manually power up an env + Cloudflare Tunnel (one env at a time — a model may claim both GPUs)
scripts/app_down.sh dev|prod    # stop and free the GPU
scripts/app_status.sh           # running containers + GPU usage
```

---

## Architecture

### Data Flow

```
Raw chat data (data/wpp/)
    → extract_all_messages.py
    → data/all_messages_cleaned.jsonl + data/finetune_chunks.jsonl
    → [optional] generate_knowledge_base.py (local teacher) → data/group_members.json, data/group_knowledge.json
    → build_vector_db.py → data/rag_db/ (ChromaDB: kaya_conversations + kaya_knowledge_base)
    → [live] documents.py / ingest_documents.py → data/rag_db/ (kaya_documents, page-numbered)
                                                 + data/documents/<scope>/<sha256>.pdf
    → whatsapp_server.py / web_app.py (tokenizer + RAG at runtime; weights in Ollama or llama.cpp)

NOTE: there is no training branch any more. Fine-tuning, its data scripts
(format, synthetic, needle, merge), `scripts/export_gguf.py` and the in-process
`hf` backend were removed on 2026-10-26: the bake-off showed the LoRA added
nothing, and prod serves a stock model. They are in git history before that date.
```

### RAG System (`src/chat/retriever.py`)

Two knowledge sources are injected at inference time, controlled by `rag.knowledge_approach` in `config.yaml`:

| Approach | What's injected |
|---|---|
| `json_only` | `group_members.json` profiles → system prompt (best benchmark score) |
| `chromadb_only` | Semantic search over `kaya_knowledge_base` ChromaDB collection |
| `both` | Both of the above |
| `none` | Baseline — conversation history only |

`ConversationRetriever` uses BAAI/bge-m3 embeddings against the `kaya_conversations` ChromaDB collection. It also searches `kaya_documents` (`retrieve_documents`) for **every mode that retrieves at all**, not only debates — "que docs mandou o Bana?" is an ordinary question, and an index nothing reads is not worth building. Document chunks are dropped after conversation chunks in the truncation ladder and before the knowledge facts: a document chunk is the only context that can be cited by page. `extract_query_persons()` detects named group members in the query and post-filters retrieval by `participants`/`mentioned` metadata. `retrieve_all()` enforces `rag.max_context_tokens` (**14000** since 2026-08-08, up from 2500) by truncating lowest-priority context (conversation chunks first, then knowledge, then recent summaries). Token estimation is whitespace-based (`words / 0.60`, tuned for Portuguese subword inflation).

**Date-aware facts (mixed rule).** Knowledge facts carry optional date metadata: `event_date_hint` (an explicit temporal phrase pulled from the source text), `source_date_start`/`source_date_end` (the timestamp range of the source messages), and `last_updated`. These are populated by `generate_knowledge_base.py` and embedded into ChromaDB metadata by `build_vector_db.py`. The retriever only surfaces dates when `_has_temporal_intent(query)` matches a timing question (PT/EN keywords); otherwise normal answers stay date-free. When surfacing, an explicit `event_date_hint` wins over the message timestamps (relative age rendered by `_relative_age`). `chat.py`/`web_app.py` also append `Hoje é <date>.` to the runtime system prompt so the model can reason about recency.

**Recency is not similarity (2026-09-04).** Asked *"o que é que o grupo fez
ontem? Fomos jantar fora"* on 2026-08-29, the bot answered *"Não tenho registos
claros"* after retrieving 6,109 chars. The dinner was in ChromaDB, correctly
chunked, from the previous evening; the top hits were from November 2025,
December 2025 and July 2026. Nearest-neighbour cannot find "ontem" — the question
shares almost no vocabulary with an evening of restaurant chatter, so it returns
whatever is topically closest out of six years.

Two gaps. `_TEMPORAL_INTENT_PATTERNS` had `quando`, `última vez` and `when`, but
**not `ontem`, `hoje`, `esta semana`, `yesterday` or `last night`** — the words
people actually use — so the query did not even count as temporal.
`_recency_window(query)` now maps a named period to an inclusive ISO date range,
and `_prepend_recency_window` fetches that range **by date** and puts it in front
of the semantic hits (which stay: the window is what was asked for, the semantic
hits are what the words matched). Verified against the live store — the 2026-08-28
evening, *"@all vao entrando! Tá em meu nome"* included, now leads.

The date filter runs in Python because **ChromaDB's `$gte`/`$lte` are numeric
only** and reject an ISO string outright ("Expected operand value to be an int or
a float"). Rather than migrate the store to epoch metadata, `_date_index()`
caches a sorted `(timestamp, id)` list invalidated on `count()`: 132 ms to build
over 3,611 chunks, 24 ms after. The in-Python **scope check is load-bearing on
this path**, not defence in depth — there is no `where` clause in front of it.
Every failure returns the semantic results unchanged.

**Follow-up suggestions (web UI only).** After each answer, `src/chat/suggestions.py` prompts the already-loaded local model a second time for 2-3 follow-up questions, shown as clickable chips in the Gradio UI (`web_app.py`). Controlled by `chat.suggestions` in `config.yaml`; degrades to no chips on any failure.

### Always on, and on demand (2026-09-24)

The PC stopped being always on. **Since 2026-11-06 its power is manual only**: no scheduled wake and no
nightly shutdown (lab-infra `power.yaml` has an empty `wake_time`; every poweroff clears the RTC alarm). It comes
on with `/homelabon` or the power button and goes off with `/homelaboff` (between 2026-10-15 and 11-06 it woke at
07:00 and shut itself down once idle; before that it was manual-only). Her offline reply therefore promises no
time: *"Estou desligado agora. Volto quando o Gustavo me ligar e respondo-te nessa altura."*; an unannounced loss
is the fault line. `power_config` (`src/gateway/app.py`) takes the mounted file as-is when it has a `wake_time` key,
even an empty one.
He can also turn it off from WhatsApp: `/homelaboff` in
his DM (gateway `src/gateway/homelab.py`, never reaches Kaya) asks what is running, and on
`yes` the PC's `lab-power-listener` starts `lab-power-shutdown.sh --manual`, which waits for jobs
and Kaya's replies, then powers off; `/homelabon` sends Wake-on-LAN and, once the PC is up (or at once if it already is), replies with the `~/Desktop` Claude session's link (the boot starts it; 409 carries the link); `/gamingoff` asks, then on `yes` has the Pi turn the Windows gaming PC off over SSH (a key forced to `shutdown /s /t 60`; lab-infra `pi/gaming-off.sh`, 2026-11-18); `/gamingon` (2026-12-29, no yes) has the Pi send it Wake-on-LAN and says when it is up or that it never came (`pi/gaming-on.sh`, files `gaming-on.request`/`.result`/`.done`); `/siteson` and `/sitesoff` (2026-12-28) hand `open`/`close` to the Pi's night watch (lab-audit `lab_audit/watch.py`, files `public-sites.request`/`.result` in the gateway's data folder), which also takes the sites offline by itself on signs of a break-in; `/homelabcycle` (2026-11-25, for when he is abroad and a crash leaves the PC hung, e.g. on the BIOS screen) shows the PC's state and its plug's watts, and on `yes` switches the GPU PC's Shelly plug off with the plug's own `toggle_after=10` (`HOMELAB_PC_PLUG_URL` in the Pi's `.env`), so power returns even if the Pi loses it; the `/homelabon` watch then reports the PC up, with a nudge after 3 min. The PC starts by itself only with BIOS AC BACK = Always On. It is the one switch the lab makes on a plug, always after his yes; `/homelabon` first reads the same plug, read only (`HOMELAB_PC_PLUG_STATUS_URL`, which never enables `/homelabcycle`): a standby under 2.2 W over the last two whole minutes means the card lost power since the last shutdown and can't hear Wake-on-LAN, so it says "press its power button" at once (2026-12-17); the 3-min nudge also fires while the state is still `going_down` from a `/homelaboff`; `/homelabrc [home]` starts a Claude Remote Control
session on the PC in `~/Desktop` (or `~`) and replies with its link, plus an Antigravity (agy) session's line (lab-infra `/agy/*`, 2026-12-21; `/homelabon` sends both); a terminal-less sudo asks him on WhatsApp
(`yes 1234`) before falling back to the password (lab-infra `docs/agent/power.md`). Since 2026-10-18
his other DMs (voice notes, plain text) go to **lab-assistant** (`src/gateway/assistant_tap.py`,
`~/Desktop/lab-assistant`), which answers lab questions itself and hands questions about the group
back to Kaya as text (`POST /assistant/handback`); `/ideas` is no longer claimed (`/idea list`). Since 2026-10-19 the assistant also **reads the groups** through `POST /mcp` on this server
(`src/chat/chats_mcp.py`): he says "check the kaya bot chat" for the friends' reactions, and it reads
that chat instead of handing the note to Kaya, which is what it did before (Kaya answered with gossip).
Read-only, groups only (never a DM file), LAN only, `X-Kaya-Token` = `KAYA_MCP_TOKEN` or 503. Hand-rolled
JSON-RPC rather than the MCP SDK, which would pull httpx2/opentelemetry/pyjwt into this image and clash
with gradio's `mcp<2` extra. lab-infra's `lab-power-going-down.service` tells the Pi at
every poweroff, which keeps the offline reply on "volto quando o Gustavo me ligar" rather than
"estou em baixo" (lab-infra `power.yaml`, the one source for the offline reply and for any wake or
shutdown schedule, all empty now; the gateway mounts it at
`/lab-infra/power.yaml`). The power code lived here in `deploy/power` until 2026-10-22. Two things follow.

**WhatsApp enters through the Pi** (`src/gateway/`, `deploy/pi/`). WAHA and the
Cloudflare tunnel run there; the gateway journals every event in SQLite, downloads
media at once (WAHA deletes it after 180 s), and forwards events to the PC's
`POST /whatsapp/relay` strictly in order, retrying until acked. While the PC is
off it buffers, and a message addressed to the bot gets one fixed line per chat
per outage, *"Estou desligado agora. Volto quando o Gustavo me ligar e respondo-te nessa altura."*
(with a wake time in `power.yaml` it would name it; manual-only since 2026-11-06)
On return the backlog replays, so the log, the session window and ChromaDB read as
if the bot had listened all night. Four things make that true and are easy to
undo by accident:

- **An ack means durable.** `WhatsAppAdapter.handle_event` is split into
  `ingest_event` (parse, media, log, session, reply gate: everything that must be
  on disk) and `complete` (generation and delivery). The relay acks after the
  first and runs the second on a one-worker executor, so replies keep their order
  and a slow reply never delays logging. `handle_event` is still the pair, so
  mock mode and the simulator are unchanged.
- **Replay is not a new conversation.** `ignore_before_ts` still stops the bot
  answering a backlog, except for events the gateway flagged `deferred_reply`:
  addressed to the bot, not WAHA's own reconnect backlog, delivered late, and the
  newest from that sender in that chat. Those are answered, quoting the original,
  while younger than `whatsapp.deferred_reply.max_age_hours` (12). A message sent
  during a deploy restart used to be lost; it is now answered.
- **Ingest waits for the backlog** (`relay.BacklogTracker`). The per-scope
  watermark is a timestamp, so embedding newer messages before an older backlog
  had been appended would strand the backlog below it forever.
- **Addressing is one function.** `whatsapp_adapter.is_addressed` decides both
  whether the PC answers and whether the Pi sends the offline line. The gateway
  imports it, which is why `whatsapp_adapter` must stay free of heavy imports at
  module level: `tests/gateway/test_torch_free.py` fails the moment torch,
  sentence-transformers or chromadb is pulled in.

**Every LLM goes through the broker** (`~/llm-broker`, llama-swap, with Ollama
inside it for Kaya). `KAYA_INFERENCE_BACKEND=ollama` plus
`KAYA_OLLAMA_URL=http://llm-broker:8080/upstream/kaya` makes the backend, vision
and documents load Kaya on demand. Kaya has priority on GPU1 and **no idle timer**: it is evicted only when
something borrows GPU1 (any `*-g1` model, or `big`/`qwen-long` across both cards), which
`llm-use-g1`/`llm-use-big` allow only after Kaya has been quiet for 5 min
(`KAYA_IDLE_MIN`, 15 until 2026-10-26; `data/kaya_last_active`). `inference_backend.ensure_model_loaded` runs before
every reply, outside the GPU lock: it unloads those borrowers explicitly
(`inference.broker.evict_before_use`, fnmatch patterns),
because llama-swap waits for their in-flight requests before evicting and a long
agent turn would otherwise hold a WhatsApp reply for minutes.

**Only a reply takes GPU1 back (2026-10-26).** Until then every photo, sticker,
voice note and document in the group, addressed or not, called
`ensure_model_loaded` while it was read, so a sticker threw an idea build off the
card and restarted the idle clock. Now `ensure_model_loaded(urgent=False)` never
evicts and never writes the activity file; it only reports `not gpu1_lent()`
(a borrower loaded, or the broker unreachable). While GPU1 is lent, a message
that will not be answered (`WhatsAppAdapter._answer_expected`) is logged with a
placeholder (`[Imagem: (ainda por ver)]`, `[Áudio: (ainda por ouvir)]`,
`[Documento: x (ainda por ler)]`), its media copied to `data/enrichment/`, and
queued (`src/chat/enrichment.py`). It is filled in right before a reply in that
chat (its voice notes and the quoted message, after taking the card back),
after any reply, and whenever a 2-minute poll finds GPU1 free; the log gets an
amendment record (`MessageLog.amend`, laid over the original by `read`) and the
session window `replace_line`. Ingest holds a chat at its oldest pending message
for up to `ingest_hold_hours` (12) and turns a later fill into a chunk of its own;
`strip_pending` keeps placeholders out of chunks and the summary. `bio_refresh`
and link synopses skip while GPU1 is lent, and Whisper unloads after 4 idle
minutes so it is gone before the card is lent again. `KAYA_GPU1_LENT=0|1` forces
the answer; `/whatsapp/relay/status` reports `pending_enrichment`. Whisper is loaded
lazily and freed after `chat.audio.whisper_idle_unload_minutes`;
`rag.embedding_device` picks where bge-m3 lives, and it stays `null` (the GPU):
a query encodes in 105 ms there and 881 ms on CPU, several times per turn.

**Kaya runs on Ollama, not llama.cpp (2026-09-25).** The benchmark
(`reports/benchmarks/runtime_20260924T232255Z.md`) started as "is the broker's
overhead acceptable" and found something bigger. Gemma 4 uses sliding-window
attention, and llama.cpp rebuilds that cache on **every** prompt-cache hit: a
cached 3k-token prompt costs 1,234 ms to produce one token, even though
`prompt_n` says one token was evaluated. It is the same in the newest build.
Ollama answers the same request in 241 ms. A turn is two calls, so the
conversation probe's median turn went **9.52 s → 4.64 s**, with golden 3.994 →
4.042 (inside ±0.07), 0% refusals and 100% needle recall to 28k either way.
`--swa-full` fixes llama.cpp too (27 ms), but needs 22.8 GB at `-c 32768` and
cannot share GPU1 with the app. The broker adds nothing measurable when warm,
and about 5.5 s on the first request after Kaya was evicted.

Three things to know:

- **Use the library `gemma4:12b-it-q8_0` model, not our Q6_K GGUF.** Imported
  with its separate mmproj, the GGUF comes out text-only.
- **Ollama's gemma4 thinks by default.** Every OpenAI-style call must send
  `reasoning_effort: "none"`, or the thinking eats the token budget and
  `content` comes back empty. `inference_backend.openai_chat_fields` sends that
  and llama.cpp's `enable_thinking: False`; each runtime ignores the other's
  switch. `OllamaBackend` uses raw `/api/generate` with the HF template, which
  never triggers thinking, so the router and the reply see exactly the prompt
  llama.cpp saw.
- **Rollback** (the llama.cpp runtime): the broker's `kaya-llamacpp` entry was retired on
  2026-10-22 (unused; the owner's choice). To go back, restore it from llm-broker's git history
  (llm-broker#4), then `KAYA_INFERENCE_BACKEND=gguf` with
  `KAYA_PROD_LLAMA_URL=http://llm-broker:8080/upstream/kaya-llamacpp`.

### The group is a Community (2026-09-29)

The Kaya group was turned into a WhatsApp Community. **The old group kept its
JID** and is now a linked group named "general", so the message log, session
window, summary, ChromaDB scope and `GATEWAY_BIRTHDAY_CHAT` all carried over
untouched. The switch added a parent community JID and an announcements group
(`announce: true`; the bot is not an admin, so it can read there but not post).

Every new sub-group (trips, dinners) is Kaya too, and would otherwise be private
`group:<hash>` scope until someone edited a file. `shared_communities` in
`data/whatsapp_shared_chats.json` lists the parent. The adapter looks up a group
it has not seen before once, through `WahaClient.group_info`, **before anything
is logged**, because scope is fixed at log time. If the group's `linkedParent`
is listed, the adapter adds it to `shared_chats` and writes it back to the file.
A failed lookup keeps the group private and retries after
`whatsapp.community_recheck_minutes`.

On the day of the switch the bot looked asleep. Gil sent a bare `@Kaya Bot`, the
mention was stripped to `""`, and `if not text: return None` dropped it. A bare
mention in a group is now answered as `whatsapp.bare_mention_text`, with the
recent lines as its context. The stand-in is never logged.

### The bot knows which channel it is in (2026-10-10)

The Community's sub-groups all share the `shared` scope, and nothing told them
apart: a reply in the trip channel did not know it was there, and ingest built
chunks from one interleaved stream, so a chunk could hold three lines of the trip
channel between lines of general and be about neither.

- **Names** (`src/chat/channels.py`). The adapter stores each shared group's
  WAHA `subject` in `data/whatsapp_chat_names.json` (gitignored), looked up again
  after a day so renames land; `labels` in the same file overrides a subject by
  hand. Only shared groups are named.
- **The prompt** gets *"Estás no canal «X» da comunidade Kaya"* next to the
  speaker rules (`engine._channel_line`), so the bot knows the room. The adapter
  passes `chat_id` to the responder, and `respond` passes it on to retrieval.
- **Chunks are built one chat at a time** with `chat_id` and `channel` metadata,
  and `format_context` labels each retrieved conversation `[canal: X]`. Each chat
  has its own watermark inside the scope (`IngestState.chat_watermark`), so a
  quiet chat's warm tail neither holds back nor re-chunks a busy one. This also
  fixed a loss on the old path: a pass where **every** new message was still
  settling flushed nothing, `consumed_through` was 0, and the watermark jumped
  past them, so they were never chunked.
- **Same-channel boost**: `rag.same_channel_top_k` (2) chunks from the chat being
  asked are put in front of the semantic hits, under the same relevance floor and
  scope check. The others stay, so a trip question asked in general still finds
  the trip channel.
- **Migration**: `whatsapp.ingest.rechunk_since` deletes the live chunks ending
  on or after that date and rewinds the scope, once per value (recorded in
  `ingest_state.json`), inside the server process, since ChromaDB must not be
  written by two processes. Chunks from before the Community carry no `chat_id`
  and are simply never boosted.

### GPU topology (2× RTX 3090, no NVLink)

**The whole bot runs on ONE card (since 2026-09-04).** Prod is `NVIDIA_VISIBLE_DEVICES=1` +
`CUDA_VISIBLE_DEVICES=0` — llama-server ~12.9 GB (weights 9.1 + mmproj 0.17 + KV)
and the app process ~4.3 GB (Whisper large-v3 + the bge-m3 embedder + CUDA
context), **17.2 GB of 24.6 GB, with ~7 GB spare** at the configured 32768
context. GPU0 holds the desktop and nothing of Kaya's.

This is not a downgrade — it is what was already happening. The prod llama
command has been `-sm none` since the 12B landed, and the *only* thing that ever
used the second card was the image worker, which is gone. What changed is that
prod no longer *reserves* GPU0: `NVIDIA_VISIBLE_DEVICES` was `all` purely so a
20 GB diffusion pipeline had somewhere to run that was not on top of the LLM.

`NVIDIA_VISIBLE_DEVICES` and `CUDA_VISIBLE_DEVICES` are **not redundant**: the
first picks which physical card the container is handed, the second indexes what
the container can already see. Expose one card and it is index **0** inside,
whatever its host index. Getting that pair wrong is how a service silently lands
on the desktop card.

The box still has **two 24 GB RTX 3090s and no NVLink bridge**, and everything
below still applies to anything that tries to use both. They are two separate
devices, not a 48 GB pool: `can_device_access_peer(0,1)` is False and `nvidia-smi
topo -p2p` reports `CNS`, so there is **no GPU-to-GPU P2P** and all inter-GPU
traffic stages through system RAM.

| | Serving today | Serving, two-card (available, unused) | Python (app, CI) |
|---|---|---|---|
| `NVIDIA_VISIBLE_DEVICES` | `1` | `all` | `0` |
| `CUDA_VISIBLE_DEVICES` | `0` | `0,1` | **`0`** |
| `-sm` | `none` | `layer` | — |
| Ceiling | 24 GB | ~45 GB weights+KV | 24 GB |

- **kaya-dev still owns GPU0 and can run alongside prod.** That got *cleaner*,
  not worse: prod used to reserve the dev card for renders, so "starting
  alongside it" meant sharing after all the moment somebody asked for a picture.
- **Serving can still exceed 24 GB** by layer-splitting across both cards — set
  `KAYA_GPU_PROD=` (empty → `all`) and `KAYA_PROD_SM=layer`. `llama-bench`
  (profile `bench`) is the one service that routinely does this, since it exists
  to score models bigger than one card; it takes `KAYA_BENCH_CVD=0,1` alongside
  an empty `KAYA_GPU_BENCH`.
  Only the hidden state crosses PCIe at the layer boundary.
  **Never use `-sm row`** here — without P2P it round-trips through host RAM every
  step. There must be **no `deploy.resources.reservations.devices` block** on the
  llama services: a `count:` reservation overrides `NVIDIA_VISIBLE_DEVICES` and
  silently caps serving at one card.
- **`CUDA_VISIBLE_DEVICES=0` keeps each Python service on one card**, even when
  `NVIDIA_VISIBLE_DEVICES` falls back to `all`. It used to be load-bearing for
  Unsloth training, which fell into DataParallel with both cards visible;
  fine-tuning was removed on 2026-10-26.
- GPU0 drives the desktop and is capped at 300 W. Burn-in once measured its
  sustained clocks ~15% below GPU1's (1238 vs 1448 MHz), which is why two-card
  serving used `-ts 0.45,0.55` to give it fewer layers. That gap was measured at
  the old 250 W cap; at 300 W it sustains ~1620 MHz. **Nothing sets `-ts` today**
  — prod is single-card — so re-measure before trusting 0.45/0.55 if you ever go
  back to a split. The gap is partly real; see below.
- **GPU0 is cooling-limited, not power-limited. The "intake-starved" note in
  `gpu-power-limit.sh` is correct — 300 W is its ceiling.** This was measured
  against FLUX renders, which no longer happen, so GPU0 now sits idle unless
  kaya-dev is up. The finding stands and is why the cap must not be raised.
  Measured 2026-08-16 with
  240 s sustained fp16 burns (harsher than a real render), all from a 61 °C start:

  | GPU0 cap | Sustained | Temp | Fan | Throughput | Thermal slowdown |
  |---|---|---|---|---|---|
  | 300 W, alone | 299 W | 82–83 °C | 96% | 59.4 TFLOPS | none |
  | 350 W, alone | 349 W | 85–86 °C | 93–99% | 63.5 TFLOPS | none |
  | **350 W + GPU1 serving** | **falls 349 → 316 W** | **88 °C** | **100%** | **decays to 59.3** | **+112 s** |

  The concurrent row is the real operating case, and it is why 350 W was tried and
  reverted. With both cards working, GPU0 saturates: fans max out, it can no longer
  hold its own cap, and throughput decays back to exactly the 300 W figure while
  running 5 °C hotter and accruing real throttle time. **The extra 50 W buys nothing
  and costs thermal margin.** Do not raise this card without fixing case airflow
  first.
- **`SW Thermal Slowdown` IS the meaningful counter — trust it.** It stays at zero
  through 82–86 °C and only accrues once the card is genuinely saturated (88 °C,
  fans pinned at 100%), which is exactly the state worth catching. It is frozen at
  idle, so a jump between two idle readings means real distress happened in between.
  Do **not** confuse it with `SW Power Capping`, which accrues continuously whenever
  a cap is merely *set* and means nothing at all.
- **PSU headroom is not the constraint.** Peak combined draw measured 672 W (GPU0
  349 W + GPU1 350 W, both working) — comfortable on the HX1200i. Cooling binds long
  before power does on this box.
- Power caps are enforced by `gpu-power-limit.service` **by UUID** (indices are
  not stable across reboots). Raised from 250/280 W to 300/350 W on 2026-08-16,
  once sustained fine-tuning stopped being the workload. GPU1 at 350 W measured
  **+11% generation throughput** (56.3 → 62.6 tok/s on 250-token runs, 1300 →
  1620 MHz) at 70 °C with fans at 65%, and serving was unaffected by a concurrent
  GPU0 render (63.0 tok/s mean across 95 replies). GPU0 was tested at 350 W and
  **reverted to 300 W** for the thermal reason above. `SwPowerCap` in the throttle
  bitmask is expected and healthy.
- **Manual fan control is impossible on this host, and not needed.** The driver is
  `nvidia-driver-595-open` — the *open* kernel module (`/proc/driver/nvidia/version`
  says "NVIDIA UNIX Open Kernel Module"; `modinfo nvidia` reports Dual MIT/GPL).
  `nvidia-smi` has no fan option at all on GeForce, and `nvidia-settings` accepts
  `GPUFanControlState=1` but rejects every `GPUTargetFanSpeed` write with
  "Unknown Error" — with `Option "Coolbits" "4"` confirmed applied in the Xorg log.
  Switching to the proprietary `nvidia-driver-595` would restore it, but the burn
  above shows the automatic curve handles the card fine, so there is no reason to.
  `/etc/X11/xorg.conf.d/20-nvidia-coolbits.conf` is inert; safe to delete.
- **`nvidia-settings -a` exits 0 even when the write was rejected** — it prints
  `ERROR: ... (Unknown Error)` to stderr and still returns 0, the same class of trap
  as `nvidia-smi -pl`. Trusting the exit code would leave a card in *manual* fan
  mode with its fans parked at zero, strictly worse than not touching it. **Always
  read the attribute back and compare.** Note also that no attribute exposes which
  fan belongs to which GPU, and an unverified probe write "succeeds" on all four.
  `gpu0-fan-curve.service` is a **user** unit: it takes over above 60 °C and hands
  back to the driver's automatic curve below 55 °C, so idle stays in the zero-RPM
  band. It exists for FLUX renders heating GPU0 and is **disabled and inactive**;
  with generation gone there is nothing left to cool. `/usr/local/bin/gpu0-fan-curve.sh`
  and `/etc/X11/xorg.conf.d/20-nvidia-coolbits.conf` are both inert; safe to delete. GDDR6X memory-junction temp is **not readable** on Linux for GeForce —
  do not write monitoring that expects it.

### Inference backends (`src/chat/engine.py`, `src/chat/inference_backend.py`)

`get_engine()` is the process-wide singleton that loads the tokenizer + retriever once. Every surface generates through a pluggable `InferenceBackend`: the WhatsApp webhook (`engine.generate_reply`), the Gradio UI token stream (`web_app.py`), and follow-up `suggestions.py`. Two backends:

| Backend | What runs |
|---|---|
| `ollama` | Generation is sent to Ollama's `/api/generate` in raw mode (`OllamaBackend`), behind the GPU broker. Prod's runtime since 2026-09-25 (see "Kaya runs on Ollama, not llama.cpp"). |
| `gguf` | Generation is sent to a llama.cpp `llama-server` over HTTP (`LlamaCppBackend`). The app process holds only the tokenizer + RAG retriever (~2 GB); the model lives in the `llama` compose service serving `models/gguf/gemma-4-12b-it-Q6_K.gguf` — **~15× faster** than the bnb-4bit in-process model. This is the only backend that can serve a model larger than one card, and the only one that works with the live profile at all (it has no adapter). |

**`cache_prompt` is ON (2026-09-04), and was off for no reason.** It arrived
`False` with the original GGUF backend commit carrying no rationale — a copied
default — so llama.cpp re-prefilled the whole prompt on every call, twice per
turn. A turn is two calls: `router.classify` and the reply. The router's system
prompt is **~2,350 tokens and byte-identical on every message**, including "😂",
to produce a one-word label.

Measured against the live server, medians over 10 turns:

| | ideal (one repeated 3,015-token prefix) | realistic (router/reply interleaved) |
|---|---|---|
| `cache_prompt: False` | 3.01 s/call | 11.49 s/turn |
| `cache_prompt: True` | **1.45 s/call** | **9.26 s/turn** |

The interleaved number is the one that matters and is smaller for a structural
reason: `--parallel 1` means **one slot and therefore one cached prefix**, so the
router and reply prompts partly evict each other. Giving each its own slot would
need `--parallel 2`, which splits the KV budget — 32768/2 = 16384 per slot would
halve the context the needle-recall work depends on, so it would also need
`-c 65536` and about 3.4 GB more KV (17.2 → ~20.6 GB of 24.6). That fits, but it
has not been measured; do not change `--parallel` without checking recall first.

Note also that the reply call's prefix is *designed* to vary on an open-ended
turn — `sample_facts=True` reshuffles the member profiles every time, which is
the anti-repetition fix and is worth more than a cache hit.

`KAYA_LLAMA_URL` overrides `inference.gguf.server_url` (env wins), which is how a
benchmark run targets the `llama-bench` candidate server on `127.0.0.1:8081`
while leaving what prod resolves untouched.

Chosen by `resolve_backend()`: the `KAYA_INFERENCE_BACKEND` env var wins, else `inference.backend` in `config.yaml` (**default `gguf` since 2026-08-08**). Any other value raises in `build_backend` (the in-process `hf` backend was removed on 2026-10-26). GGUF files are gitignored. `LlamaCppBackend` strips the HF template's leading `<bos>` (llama.cpp adds its own) to avoid a quality-degrading double-BOS.

### Audio (`src/chat/stt.py`, `src/chat/tts.py`)

Incoming voice notes are transcribed with faster-whisper (`large-v3`, int8_float16 on CUDA) and then flow through the ordinary text path, router included — a voice note arrives with **empty text**, so without transcription it is silently dropped. WAHA reports its media at `http://localhost:3000/...`, which is its own container, not ours: `rewrite_media_url()` swaps in the reachable base URL, and removing it breaks every voice note.

**What is spoken is not what is written.** `tts.sanitize_for_speech()` is applied
at the one point a reply becomes audio (`whatsapp_server._tts`) and strips the
sources line, emoji, markdown and bare domains. Without it Piper read
`🌐 Fontes: x.com, play.google.com` aloud, domain by domain, because the citation
was appended in `engine.respond` before delivery ever chose text or speech.
`Reply` now carries `citation` **separately** from `text`: appended for a written
message, sent as a short follow-up after a voice note (`chat.audio.send_citation_as_text`).
The interaction log records `delivered_as` and `spoken_text`, and
`MockWahaClient.send_voice` keeps the spoken text rather than only its byte count
— that missing field is why no test caught this.

Voice replies use Piper on CPU (~28× realtime, so speaking never competes with the GPU). Kokoro, the usual default, only ships Brazilian Portuguese. A Piper voice speaks **one** language, so `synthesize_wav()` splits the reply into sentences, groups consecutive same-language runs (`split_by_language()`, using `language_signal()` from `response_utils.py`), and speaks each with the voice configured under `chat.audio.voices` (`pt` → `pt_PT-tugão`, `en` → `en_GB-alan`) before concatenating the WAV and encoding once to OGG/Opus via PyAV (ffmpeg is not installed on this box). A sentence with no language marker inherits the previous one; a missing voice file falls back to `pt`. Voice replies are sticky per chat (`ChatPreferences`) and, in a group, **per person** (`WhatsAppAdapter._mode_key`, 2026-11-18), set through the router's `CMD_AUDIO` / `CMD_TEXT`; `CMD_AUDIO_ONCE` is a one-off delivery hint that does not change the preference.

**"…, answer in audio" at the end of any message (2026-11-18).** `src/chat/mode_directive.py` finds a
reply-mode instruction ending a message, typed or spoken, EN or PT, **before** the router (which gives one
label per message, so a question plus a switch lost one of the two). The instruction alone ("Answer in
text.", "responde em áudio", "Okay thanks, answer in text, just this message, nothing else") is
confirmed with a fixed line in its language and **nothing else is answered**; a question in front of it is
answered, in the new mode; "…, just this one" speaks once. Strict on purpose: talk about audio ("o Rafa
respondeu em áudio") is not an instruction, and "manda / fala / escreve" count only with "-me"/"comigo".
Free phrasings still go to the router's `CMD_AUDIO` / `CMD_TEXT`. Tested live (17/17 on the real router and
Whisper, `tests/test_voice_mode_scenarios.py` for the unit side).

**Whisper picks Portuguese or English per note** (`chat.audio.language: auto`, `languages: [pt, en]`,
`stt.pick_language`), with `hotwords` for the mode words. Forced to `pt`, an English voice note came out
translated ("…dinner on Saturday? Answer in audio" → "…o jantar na quinta-feira, responda em áudio") and a
short "Responde em texto" was heard as "Respondente este"; with both changes all six test clips were right.

### Images (`src/chat/vision.py`) — read only

**Reading them.** The serving model is multimodal, so `--mmproj` on the `llama` service is all it takes — no second model, ~180MB. An inbound photo is described (`vision.describe_url`) exactly the way a voice note is transcribed, and the description replaces/augments the message text. That reuse is the design: once it is text, the message log, the ingester, the router and retrieval need no changes, which is why "aquela foto do barco" is findable later. A caption is kept alongside the description. Without `--mmproj` the bot answers as though nothing were attached.

`vision.py` depends on nothing but PIL (`flatten_animation`, for animated-WebP
stickers), `stt.rewrite_media_url` and an HTTP POST to the same llama-server.
There is no second model and no GPU of its own.

**A sticker is labelled as one (2026-09-28).** Stickers arrive as `image/webp`
and take this same path, but `_data.message.stickerMessage` says which they are,
so they are written `[Sticker: …]`, not `[Imagem: …]`. The detailed, mixed and
banter prompts say a sticker is a reaction, never the sender's face: a meme of a
man with his hands on his head came back as *"Essa cara de desespero diz tudo
sobre ti, Gil"*. Understanding what a sticker *means* is separate work.

**Making them was removed on 2026-09-04.** Generation and editing are gone —
`imagegen.py`, `face_utils.py`, `imagegen_worker.py`, the bake-off harness, the
GPU0 lease and ~264GB of diffusion weights. Two weeks of live logs recorded
**one** image request, and it was wrong: *"mete maquilhagem de palhaço nesta
cara"* routed as `generate` rather than `edit`, so with no source photo it
invented a stranger's Joker face, took 62 seconds, and was logged `ok: true`.
That is the whole production record for the feature. It cost a reserved GPU,
~1,500 lines, three test files and 150 lines of `config.yaml`.

**`CMD_IMAGE` stays in the router on purpose.** Dropping the intent would let
"faz uma imagem de um gato astronauta" fall through to GENERAL, where the model
answers conversationally — in practice by describing the picture it is not
making, or by promising to send one later. The command now returns a fixed
`image_unsupported` line: no LLM call, no GPU, nothing it can promise. The two
router examples that route a question *about* a photo to FACTUAL ("quem está
nesta foto?", "manda a foto do jantar") are what keep photo questions working
and must stay.

Image turns are still written to the interaction log (`metrics.should_log` keeps
`image` out of `BOOKKEEPING_COMMANDS`): how often the group keeps asking anyway
is the only evidence there will be about whether removing it hurt.

The historical bake-off reports stay in `reports/image_bakeoff/` — they contain
real photos of real people, so the `.gitignore` guard stays with them.
`reports/PHASE5_IMPLEMENTATION.md` is kept for the same reason: its hardware
findings (NF4 destroys a 20B diffusion transformer, never
`enable_model_cpu_offload()` with bitsandbytes weights, `device_map="balanced"`
is *slower* here because there is no P2P) cost real time to measure and would
have to be re-learned by anyone trying a diffusion model on this box again.

### Who is being talked about, and counting (2026-08-16)

**Mentions were numbers.** `_strip_bot_mention` removed only the *bot's* `@` token;
everybody else's stayed as a bare `@lid`. So `@257487651496102 tas fraquinho` said
nothing about Rafa to the model and nothing to `extract_query_persons`, which
matches member *names* — and the roast, handed the usual pile of profiles with
nobody named in the question, went to Manuel, who was not in the conversation.
Both filed reports of the bot "referencing the wrong people" are this.
`_resolve_mentions` rewrites each `@<lid>` via the existing `_name_for_jid`,
applied to the responder text **and** to `message_log.append` (that log is
embedded into ChromaDB; a message stored as a number is unretrievable by a
question about Rafa). An unknown lid is left intact — deleting it would turn
"@X e o @Y" into a sentence about one person.

Two supporting fixes: `_name_for_jid` now tries the `@lid` shape (most of
`whatsapp_contacts.json` is keyed that way, and a body mention arrives with no
suffix at all), and `resolve_speaker` learns a member's *other* ids when it
matches one — four members were mapped by phone, so they never reached the
learning branch and their `@lid` stayed unknown: perfectly identified as
speakers, invisible when someone @-ed them. `_learn_contact(verified=True)`
suppresses the display-name-collision warning there, since two ids for one member
is the normal case.

**"O Gustavo tem de tratar disso", said to Gustavo.** Not misidentification — that
sentence is a verbatim template in the banter/mixed/detailed prompts, and a
technical complaint fired it exactly as written. The clause is now
`{maintainer_clause}`, filled by `engine.apply_speaker_rules` per turn:
`chat.maintainer_self_clause` when the speaker *is* `chat.maintainer`. Both
builders call `fill_prompt_defaults` so surfaces that do not know the speaker
(the web UI does not go through `respond`) never leak the placeholder. The
third-person rule in `data.system_prompt` is deliberate and stays.

**Counting is not retrieval** (`src/chat/tally.py`). Top-k semantic search returns
the chunks nearest a question and cannot answer "how many times". Asked for a
per-member tally the bot wrote a confident table that was out by 8x with the
ranking inverted (the top user, 198, reported third at 3), then agreed when told
it had probably missed some. `CMD_COUNT` routes those; `engine._count_context`
counts the log and hands the model a finished table to phrase. It is scope-bound
(a DM counts only its own file), folds aliases through `SenderResolver`, and
includes the pre-bot export — the group is older than the bot. A term it cannot
identify returns nothing rather than a number. The prompts also stopped accepting
standing jobs the bot has no state for ("Consigo manter o contador atualizado",
then "Aí está, Frederico" with no list). Poll tallies are the same idea applied
to a poll: `CMD_POLL_STATUS` answers *"quem está a ganhar?"* from the recorded
votes in code, never generated (see Poll votes and reminders below).

### Stats are counted, not remembered (2026-12-15)

Rafa asked *"who's the most active person in the group? count the messages, what's the
top 3?"* and Gil asked for the top 5 with numbers. The first turn routed ROAST ("obviously
Gil"), the next ones CMD_COUNT, which counts a **word**: there was none, `_count_context`
said "pergunta qual é", and the model wrote *"o Gil mandou 1070 mensagens"* and a top 3 of
Gil, Gustavo, Pedro. Counted, the number and the order were both wrong.

`CMD_STATS` routes activity questions (the most active, a top N, *"stats do Rafa"*, *"as
minhas stats"*, who sends the most stickers, who is up at night, who swears most) and their
follow-ups. `src/chat/member_stats.py` (stdlib only) counts the scope's log plus the pre-bot
export, the same files and scope rule as `tally` (a DM counts only itself; non-group lines in
`shared` are skipped), folds senders through `SenderResolver`, and never lists a non-member.
`gather` reads the request (metric, members named or "eu", top N, a period like *"este ano"*
or *"em 2024"*, *"neste canal"*) and returns one of three blocks: a ranking, a member card
(rank on each metric, busiest hour and day, first and last message, signature words by
log-odds), or an overview with highlights. Photos, stickers, voice notes, @-mentions, replies
received and talking to Kaya exist only in the live log (since 2026-08-09), and the block
says so. A reply's parent is found by its quoted text, because `reply_to_id` is WhatsApp's
short id and does not map to a log `id`.

The block is the turn's whole context: retrieval off, no summary, no web search, no brevity
hint, 400 tokens. Its instruction asks for the exact numbers and one light, warm comment, no
roast unless asked (Gustavo's choice; on demand only, nothing is posted unprompted). A
CMD_COUNT with no extractable term that asks about messages or a stats metric becomes
CMD_STATS (`engine._count_wants_stats`). `member_stats.unverified_numbers` logs any number
≥ 10 in the reply that the block never gave as `stats_numbers_unverified`, so an invented
figure shows up in the interaction log. lab-assistant reads the same numbers through the MCP
tool `group_stats`.

**The model plans, code counts (2026-12-16).** The keyword parser read one metric per message:
*"qual é o top 5 de pessoas com mais mensagens e quem escreve os maiores testamentos em
média?"* lost its first half, and anything no pattern listed (weekends, hours, years, a word
as a percentage) had no answer. Gustavo wanted it as agentic as possible: understand complex
requests, and build a metric when none fits. So `src/chat/stats_query.py` asks the local
model, in one short temperature-0 call inside the turn's GPU section (with the recent lines,
so *"e só este ano?"* works), for a JSON plan of up to four queries built from fixed blocks:

- a base metric (`member_stats`' list), or a member's card;
- or a metric of its own: `count` messages, words or `terms`; `where` terms, hours (wrapping
  midnight), weekdays, kinds (photo, sticker, voice, media, link, question, laugh, swear,
  emoji, caps, to_kaya, conversation_start = after 3 h of silence in that chat) and length;
  `as` total, share (of each one's messages), per_message or per_day; `by` member, hour,
  weekday, month or year;
- any of them with `top`, `order` (asc for "who talks least", time for a chronology),
  `members` (a comparison keeps the overall places), `period`, `channel`;
- or `{"queries": [], "unsupported": "…"}`, and the reply says what cannot be counted
  (*"quem responde mais depressa?"*) instead of answering something else.

The plan is data, never code: `from_plan` validates every field, drops what is outside the
blocks, resolves names (unknown ones are said), and a base metric with filters becomes its
custom twin (`AS_CUSTOM`). Measured on the live model and prod data: the planner takes 1 to
4 s and planned every test question right; a plan that does not parse, or a planner that
fails, falls back to the keyword parser (which now reads every metric named, `messages` only
where nothing more specific matched the same words), telemetry `stats_plan` model / parser /
tool / unsupported, plus `stats_plan_error`. `chat.stats.planner: false` turns it off. Every
list is written by code, one per question, titled from the plan (`describe`), never by the
model: `strip_lists` drops the list rows, bare numbered rows and copied headings the model
writes anyway, and `unverified_numbers` checks only the prose the group actually sees. A
chronological list shows every bucket and names the peak; one with too many becomes a
ranking. The router sends a word count with a condition (*"de manhã"*, *"em percentagem"*) or
a way of writing (capitals, emojis) to CMD_STATS, and a CMD_COUNT with no word `tally` can find
now always goes to the planner. lab-assistant can pass the same plan to `group_stats(plan=…)`.

**Voice notes were never counted.** The adapter replaces a voice note's text with its
transcript, and a deferred one's `[Áudio: (ainda por ouvir)]` is amended away, so "áudios"
was 0 for everyone in the first release. The log row now carries `media: "audio"` (kept
through the amendment, which is laid over the row); voice notes count from the first marked
row (`Stats.voice_since`), and the block says so. The ones before it cannot be recovered.

**And for a day no stats answer reached the group (2026-12-16).** The adapter executes any routed
command as a state change and sends its confirmation line, except the commands that are answers
(`whatsapp_adapter.ANSWERED_COMMANDS`: count, recap, stats). `stats` was missing, had no confirmation
line, and so every stats reply was generated and then silently dropped. The engine-level tests could
not see it; `test_every_router_answer_command_is_delivered` now pins the set against the router.

### Recaps of a topic (2026-10-15)

`CMD_RECAP` answers *"o que é que decidimos sobre o almoço de natal?"*; the router's
`Q:` line names only the subject. `src/chat/recap.py` reads the scope's log, not
the top-k chunks: rows matching a topic keyword are seeds, their neighbours (±3
rows, 30 min, **same chat only**) and the time windows of the semantic hits are
added, and a keyword found in more than `max(common_floor, common_ratio × rows)`
messages seeds only alongside a second one. It reads by `readable_scopes`, the
retrieval rule, not tally's own-file rule, because its semantic half already
crosses into shared. No rolling summary and no bot lines (PR #95's laundering),
no web search (the topic is group data), and no ordinary retrieval on top.
`protect_speaker_lines` prefixes "- " to the asker's own line under *Quem disse o
quê*, which `clean_response` would otherwise take for a new turn and cut there.

**A request that names no subject recaps the chat** (2026-10-15). Probed on the live
router, "o que é que decidimos?" came back with the question itself as `Q:`; all
its words are request words, so the topic recap found nothing. Now: if the
*message* has no content words after the request words and verb stems
(`_REQUEST_STEMS`), `gather` reads this chat's own messages (the last
`chat_days`, newest kept) with `CHAT_INSTRUCTION`. A period ("hoje", "ontem",
"esta semana", the retriever's `_recency_window` table) bounds either mode. A
topic recap reads the asking chat first and the rest of the scope only when that
chat never mentioned the topic. Both instructions open with the question itself:
a specific one ("o que é que o Gil disse…", "quem propôs o Fuso?") gets a short
direct answer, a general one the sections. `whatsapp_bold` turns `**x**` (and an
escaped `**\*x\***`) into `*x*`.

**Polls only when named.** The router read "vamos votar?" and "kaya ajuda-nos a
decidir" as CMD_POLL; `router.asks_for_poll` (sondagem / votação / poll /
enquete / "a votos") now gates it in the engine, which answers as MIXED otherwise.

### An opinion may vary, a fact may not (2026-08-16)

Peter asked to be roasted four times over three days and got the same four beats
every time: Rotterdam and Queijas, editing other people's videos, Five Guys,
posting concert videos like a music critic. Romano got *"analista político por
ler tweets"* five times, Rafa *"ginásio próprio"* and *"o Iñaki no sparring"*
five times. The model was not at fault — it was handed identical material every
turn, by two mechanisms:

- **`whatsapp_server` builds the system prompt once, at import.** So the member
  profiles, *including the `shuffle=True` meant to vary them*, were byte-identical
  for the whole uptime. `engine.system_prompt_factory` now rebuilds it per turn
  (~0.6 ms) — but only for open-ended turns.
- **`key_facts[:max_facts]` truncates.** With `max_facts_per_member: 4`, Peter's
  first four of five facts went out in the same order forever, and the fifth
  (*he owns a dog called Kobe*, *he hosts the group and organises the football*)
  had **never been shown to the model at all**. `sample_facts=True` draws a random
  handful instead; `rag.max_facts_open_ended` (3) makes that ten different
  triples for Peter rather than one.

`src/chat/variety.py` adds the third piece: what the bot has **already said**
about this person. `previous_bot_replies` only ever covered the last few turns of
one chat, so it could not see the same roast repeated three days later in a
different thread. The interaction log already records `reply_members`, so the
material was on disk and simply never read back. The subjects of a turn are the
members named in the message **plus the speaker** — which is how "roast me"
resolves to the person asking, the exact case that repeated. Noise is filtered
out: only open-ended rows count (a count table names everyone and is nobody's
joke), replies under 8 words carry no angle, and a reply naming more than 5
members is about none of them.

**`variety.is_open_ended` is the gate, and `factual` is deliberately outside it.**
Sampling facts for a factual answer would make *"o que faz o Gil?"* depend on
whether his job survived the draw, and `CMD_COUNT` borrows the factual mode
config — it must not borrow this. Variety is for roasts, insults and opinions;
a count must come out the same every time it is asked.

**And the same sentence, not just the same material (2026-08-17).** All of the
above guards WHO a joke is about. 198 of 339 routed turns were banter and they
recycled the shape: *"Estás só a tentar X mas Y"*, *"É só mais um exemplo de
alguém X"*, *"Pelo menos eu não Z"*. `variety.recent_openers` reads the first
three words of the bot's recent replies **in that mode** out of the interaction
log — cross-chat and cross-session, which `previous_bot_replies` (one chat, last
four lines) structurally cannot be — and tells it not to open that way again.
Banter and mixed only, `inference.variety_recent_openers` (**6**), and it runs
even when nobody is named: a banter reply is usually about nothing, and it is
banter that repeats itself.

**And the same last word (2026-11-18).** On 2026-11-18, 5 of 13 replies ended a sentence with a tag word
(", bro.", ", mano.", ", man.", ", honestly."), against about 1 in 50 before: mirroring the group's slang
(the 2026-10-10 voice) had turned into a tic. `variety.closer_hint_for` names the tags used in the bot's
last `inference.variety_recent_closers` (**8**) replies, any chat, and asks for none of that kind in this
one. Open-ended modes only. A 12-message live A/B went 3 → 2 tagged replies and, more to the point, stopped
them clustering.

### Arguing, when asked (2026-09-05)

On 2026-09-05 Frederico pulled the bot into a long Pedro-vs-Bernardo argument
about the cost of living since 1970: *"Vê lá essa conversa infinita entre o Pedro
e o Bana e dá a tua opinião para saber quem tem razão, sê analítico e se
necessário faz a tua própria pesquisa de factos"*. The interaction log records
that turn as `route_mode: roast`, `retrieved_chars: 9962`,
`web_search_used: false`. It pulled every member profile, mocked both men,
researched nothing, and invented a startup for Pedro (*"Qual startup?"*, *"Ele
está a alucinar"*). `factual` fired **0 times in two days**.

Nothing was broken — reasoning, web search and retrieval all existed. The turn
never reached them, because the mode was wrong. **`DEBATE` is the fix**, and most
of the value is in the router rubric: a ROAST is a verdict about a *person*, a
DEBATE is a verdict about a *claim*. Verified against the live model on the real
messages, 13/13, with roast/banter/general/factual unchanged.

`debate` carries **its own `system_prompt`, not `null`** — the opposite of
`roast`. `null` means the detailed prompt with all 15 profiles attached, which is
exactly what turned a fact-check into a roast. An argument is about claims; who
said what arrives through the retrieved conversation and the recent lines. It is
also deliberately **not** in `variety.OPEN_ENDED`: sampling a random handful of
each member's facts would make an argument's evidence depend on the draw.

**The bot never volunteers.** The router is told so explicitly, because Gustavo's
view of the tactic is on record: *"Also deixa de discutir por AI @Bernardo /
Wack ass tactic"*. A reaction to an argument is BANTER, whatever the thread is
about.

**The model decides when it needs facts, not a keyword.** `engine._debate_plan`
extends the existing private-notes pass (`_plan`): it writes the argument outline
and ends with either `NEED: none` or up to `chat.debate.max_lookups` (**3**)
search queries. What decides this is not the words in the message but whether the
case rests on a number, which is not something a regex can see. Measured against
the live model:

| turn | lookups | latency |
|---|---|---|
| *"quem tem razão sobre o custo da comida"*, document in hand | 0 | 13.0 s |
| *"defende que a habitação pública é a solução... só pela lógica"* | 0 | 15.2 s |
| *"o salário mínimo subiu mais que a inflação? procura os números"* | 2 | 34.7 s |

Documents are searched on **every** debate including for the question itself, so
an argument about a shared paper works with no web lookup at all. The web is only
touched for an explicit `NEED`. `web_search.search_for` skips the `should_search`
heuristics — that guess has already been made, better, with the whole thread in
view — but **keeps the privacy guard**, and that is why it is a separate function
rather than a flag: the plan is written by a model that has just read the group's
own conversation, which is the input most likely to produce "quanto ganha o Pedro"
as a search query. It also fails closed if the guard itself raises.

**Cite or concede** (`src/chat/sources.py`). The argument the bot was asked to
judge was *itself* about fabricated sources — Pedro had gone through Bernardo's
AI-generated references and found they did not say what his numbers claimed
(*"Porque me mandaste ai slop a pensar que era factos"*, *"da me uma pagina
sff"*). A bot that invents one page number gets treated exactly the same way,
permanently, so the rule is enforced twice: the prompt says cite only what you
were handed, and `verify_citations` deletes what was not. It strips a `[D3]` when
only two documents were retrieved, and redacts a page number no retrieved chunk
covers (with the article it was attached to, or *"a página 400"* becomes *"a essa
parte do documento"*). The **claim is left standing** — dropping the marker makes
it the bot's own assertion, which is honest; deleting the sentence would change
what it said. Pages are only policed when documents were actually retrieved,
since *"a página 51 do relatório que mandaste"* is ordinary speech.
`citation_line` lists only what was actually cited: advertising four documents it
merely received is what Carnall called out (*"leste 4 documentos que no seu total
perfazem mais de 300 páginas last night?"*).

Telemetry gains `debate_doc_chunks`, `debate_web_lookups`, `citations_used` and
`citations_stripped`, so the invention rate is measurable rather than argued
about.

### Documents shared in the chat (2026-09-05)

**A PDF used to be handed to Whisper.** The transcribe branch in
`whatsapp_adapter.handle_event` was gated on *"empty text AND not an image"*, so
`application/pdf` went to faster-whisper, which raised (`_EXT` had defaulted the
temp file's suffix to `.ogg`), and the caught failure left `msg.text` empty — so
the message was never logged and never answered. `payload.media.filename` was
discarded at parse time. Confirmed against disk: the four papers Bernardo shared
during the argument left **no trace anywhere**, no `media`/`mimetype`/`filename`
field in `shared.jsonl`, no `documentMessage` in the WAHA WAL.

The gate is now `audio/`, and documents are claimed **before** it, so that if
document reading is disabled or fails the file is still refused rather than
transcribed.

A document becomes text the same way a photo does — `"[Documento: nome, N
páginas — sinopse]"` beside `"[Imagem: …]"` — and that reuse is the whole design:
the message log, the ingester, the router and retrieval need no changes, and
*"aquele doc que o Bana mandou"* is findable later. **Nothing is announced in the
chat.** A document that could not be read is not announced at all, rather than
claimed as one the bot has read.

What is different from a photo is that the full text is worth keeping, so pages
are chunked into their own collection with `page_start`/`page_end` on every
chunk. **The page number is the feature**: the group's bar for a source is
*"Pagina X capítulo x"*, and a citation that cannot name a page is worth nothing
to them.

**`kaya_documents` is a separate collection, not `kaya_conversations`**, for a
concrete reason: `build_vector_db.initialize()` drops and recreates that one on
every full pipeline run, with a warning in the code about the `image`/`live`
chunks it destroys. Documents stored there would not survive the next run.
Retrieval is scope-filtered by the same `scope_filter` + in-Python `is_readable`
pair as conversations, which is load-bearing rather than defence in depth — a
document shared in a DM must never surface in the group.

Extraction is **pypdf** (pure Python, no system deps; PyMuPDF is AGPL and heavy).
Its font warnings are silenced at import — a 93-page manual produced 287 KB of
them. The synopsis is written by the **local** model over the same llama server
the vision describer uses; a document shared in the group is group data and does
not leave the box.

**Sizing, measured** rather than estimated. 99 pages across 3 real PDFs → 105
chunks → **3.3 MB** (~32 KB/chunk on a fresh store, against ~26 KB/chunk
amortised on the live 3,669-chunk 95 MB store), 18.4 s including synopses. A
300-page paper is roughly 7-10 MB; the archived PDFs outweigh their embeddings.
bge-m3 is borrowed from the retriever singleton via `peek_retriever()`, so there
is **no extra VRAM**. `scripts/ingest_documents.py --stats` reports this for any
corpus without writing anything.

**Backfill needs an export.** WAHA cannot replay the papers already shared: the
NOWEB store is disabled here, so `GET /api/{session}/chats/{id}/messages` answers
*"Enable NOWEB store"*. `scripts/ingest_documents.py --export ... --media ...`
is the route in, mirroring `scripts/ingest_media.py`.

### Links, birthdays and stickers (2026-09-27)

Three features, and **none goes live because the code works**. Each has a gate
that a person scores on a local page (`src/testing/review_page.py`, bound to
127.0.0.1): the items are group data, so no cloud judge can score them.

**Links** (`src/chat/links.py`, `chat.links`, **off** until `scripts/eval_links.py`
passes at ≥90% right with nothing invented). The group shares about one a day:
Portuguese news first, then X and Reddit. A link becomes
`[Link: título (site) — sinopse]` inside the message, the same pattern as
`[Imagem: …]`, and a reply asking about it gets the article excerpt through
`respond(link_context=…)`, including when the question quotes the link. X posts
are read through `api.fxtwitter.com`, Reddit through `.json`, news through
trafilatura. If all of that fails, WhatsApp's own preview in
`extendedTextMessage` (parsed into `InboundMessage.link_preview`) is the
fallback. Only the URL leaves the box; the synopsis is local.

**`links._get` is the only way the module touches the network, and it checks
the host on every hop.** The PC is on a LAN where the Pi's WAHA and gateway
accept it, so a link to `192.168.1.238:3000`, or a public page redirecting there,
must never be fetched. The first local draft of this module had handlers opening
their own httpx clients, which skipped the check entirely. `tests/test_links.py`
pins both the first hop and the redirect. Residual risk: DNS rebinding between
the check and the connect.

**Birthdays** (`src/chat/birthdays.py`, `data/birthdays.json`). Dates come from
four sources, most trusted first:

1. `self`: `/aniversario 8/9`, accepted from members only.
2. `profile`: a `birthday` field in `group_members.json`.
3. `about`: the member's WhatsApp About. **Not wired**: WAHA 2026.8.2 answers
   `GET /api/contacts/about` with 501 on NOWEB (probed 2026-09-27). The source
   name stays reserved in `birthdays.SOURCES` in case the engine changes.
4. `mined`: used only after `scripts/mine_birthdays.py --accept`.

Mining finds days with ≥3 senders saying parabéns, but those bursts also mean
births, new jobs and weddings, which is why Manuel has two candidate dates.

Confirmed dates put "Faz anos a …" on the member's profile line and
`Hoje faz anos: X.` next to `Hoje é …`. The **greeting** is the first thing the
bot says unprompted, and it is **fixed text sent by the Pi**, not generated
(decided 2026-10-10). The Pi is on at midnight; the PC may not be, and a
"parabéns" is not worth a model call that could come back as a roast.

- `src/gateway/birthdays.py` sends one line from `chat.birthdays.messages.midnight`
  at 00:00 (catch-up until 11:00), tagging the member;
- at 12:00 (catch-up until 18:00) it sends a nudge from `messages.noon`
  **only if nobody has said parabéns** about that member since midnight, read
  from the gateway journal;
- each slot once per member per year, in the Pi's `birthday_state.json`;
- the target is `GATEWAY_BIRTHDAY_CHAT` in the Pi's `.env`, the general group.
  An env var because the Community has several shared chats and the target
  must not be guessed;
- the PC owns the dates. The Pi pulls `GET /whatsapp/relay/birthdays` (the
  `birthdays.roster`: date, aliases, and the id to tag) whenever the PC is up,
  and keeps the last copy, so a birthday still goes out with the PC off.

After 22:00 a thread on the PC DMs the maintainer about any burst for a member with
no date, so next year's birthday is caught from the live log.

**Stickers** (`src/chat/stickers.py`). They arrive as `image/webp` and took the
photo path. The frog the group sends to say "que seca" was logged as
`[Imagem: uma figura tridimensional de um sapo verde…]`: described, not
understood, and remembered as a photo.

- **The archive is always on.** Bytes are kept once per `stickerMessage.fileSha256`
  in `data/stickers/`. The Pi purges media after 7 days, and sending stickers
  later would need this.
- **Understanding (`chat.stickers.enabled`) is off** until `scripts/eval_stickers.py`
  passes: ≥80% right with no member named. It scores three variants blind: the
  photo prompt, a sticker prompt with three frames of an animation, and the same
  prompt plus the preceding messages.
- **The label is always right, even with understanding off.** A sticker is
  written as `[Sticker: …]`, not `[Imagem: …]`. The payload says which it is, so
  this needs no eval. The detailed, mixed and banter prompts say a sticker is a
  reaction and never the sender's face: on 2026-09-28 a meme of a man with his
  hands on his head came back as *"Essa cara de desespero diz tudo sobre ti, Gil"*.

### Poll votes and reminders (2026-10-14)

Kaya posts a native WhatsApp poll (the sibling conversation-poll feature); the
group then asks *"quem está a ganhar?"* / *"quem falta votar?"*. Answering those
needs a count, and top-k retrieval cannot count — the same reason `tally.py`
exists for messages. `src/chat/poll_votes.py` is the whole feature, and it is
**stdlib-only and torch-free**: the Pi gateway imports it to journal the events,
so it must stay out of the model stack (`tests/gateway/test_torch_free.py`).

**On since 2026-10-16, counting failed votes.** The first real events (the
"almoço natal" poll, 2026-10-15) all arrived as `poll.vote.failed`: NOWEB
decrypts a vote by looking up the poll message by id alone, which only its
persistent store can do, and the session runs without it. A failed event still
carries **who** tapped (`vote.from`, an `@lid` matching the message log's
`sender_id`), so `parse_waha_poll_vote_failed` records it as `unknown: true`
with no options. That counts as voted for the reminders and is never tallied;
`status_text` says the choices are unreadable. A decrypted vote is never replaced
by an unknown one, and a retraction is indistinguishable from a vote (accepted).
Turning the WAHA store on would give real tallies; Gustavo chose not to touch the
live session for now. Polls posted while this was off are seeded with
`scripts/seed_poll_votes.py` (from `data/polls.jsonl` plus a grep of the logged
failed votes). Reminders: every 6 h for 48 h, 10:00 to 22:00, straight to the group.

**WAHA assumptions, as first written** (before the first real event): the event is named
`poll.vote` (with `poll.vote.failed` when a vote cannot be decrypted); the
payload shape — `payload.poll.id` for the poll, `payload.vote` for the voter — is
from WAHA's public docs, not this repo, and which of `vote.from` / `vote.to` /
`vote.participant` holds the group vs the voter is unknown (the parser tries
them in order); whether NOWEB can decrypt votes with its store disabled is
unknown; and whether `sendText`'s `mentions` accepts an `@lid` JID is unknown.

- **The Pi journals the vote.** WAHA emits `poll.vote` (and `poll.vote.failed`),
  registered in `deploy/pi/docker-compose.yml`'s `WHATSAPP_HOOK_EVENTS`. The
  gateway's `handle_webhook` parses them with `parse_waha_poll_vote` — the
  poll's chat id comes from the first of `vote.to`, `vote.from`, `poll.to`,
  `poll.from` that ends in `@g.us` (a DM falls back to the voter), not
  `payload.from`, which is empty for this event shape — and journals them with
  the voter as `sender_id`. They are never auto-replied (`addressed=False`), and
  the dedup key hashes the **payload**, not the envelope: WAHA's double delivery
  can differ in envelope fields, so hashing the whole event misses it.
- **The PC records who voted.** The relay forwards the event to the adapter's
  `handle_poll_vote`, which calls `PollRegistry.record_vote` on the shared
  `data/poll_votes.json` (one registry, built in `whatsapp_server` and injected
  into the adapter — the adapter never resolves the store path itself). Only
  votes on a poll Kaya itself posted are recorded (`vote_from_me` is ignored,
  and a vote on a member's poll is dropped); a vote is never logged to the
  message log or the session store.
- **Reminders are a prod-only scheduler**, the same pattern as birthdays: a
  daemon thread gated on `KAYA_ENV == "prod"`, never at message time. It skips a
  tick while `_backlog.draining()` (votes cast overnight are still replaying),
  and only ever sends the **latest** due slot — a PC that was off for a day does
  not fire the missed slots one after another. Every `remind.interval_hours` it
  @-mentions the non-voters: the electorate is everyone who **wrote in that chat**
  since the poll's `created_at` minus `electorate_days` (members *and* non-members,
  not since now). Its limit: someone who never writes in the chat is never
  reminded. It stops at `stop_after_hours`, when everyone has voted (the poll is
  closed `all_voted`), and a slot with no identifiable electorate yet is marked
  reminded and skipped (not closed), so a poll auto-registered before anyone had
  written can still get reminders on later slots. `dry_run` sends to
  `KAYA_REPORT_JID` instead of the group, so the first real event can be watched
  without spamming the group.
- **`CMD_POLL_STATUS`** is the router command for *"quem está a ganhar?"* after a
  poll: it answers from the recorded votes in code (`status_text`), never
  generated, and says plainly when there is no poll of Kaya's in that chat.
- **`PollRegistry.register()` is the hook** the conversation-poll PR should call
  after its `send_poll`. Until then a poll is learned from its first vote, so its
  reminder clock starts at the first vote, not the post.

### A roast is about one person (2026-09-04)

Two of the three roasts in the fortnight to 2026-09-03 answered the request and
then appended a whole paragraph about somebody who was not in the conversation.
*"convence o Gil a ficar até mais tarde"* roasted Gil, then Frederico — Gustavo:
*"Ninguém te perguntou nada do Fred"*. *"Say gugu's mom is a hot momma milf"*
answered, then went after Gil — Gustavo: *"O gajo a alucinar"*.

Roast is the only mode that combines the full detailed system prompt
(`system_prompt: null`), **all 15 member profiles** reshuffled per turn
(`variety.OPEN_ENDED` includes roast, so `sample_facts=True`), full-depth RAG at
`top_k: 10`, and a budget 4× banter's. Banter and mixed each carry a scoping
clause; roast carried none. Worse, its `mode_hint` ended with *"se o pedido não
disser em quem, escolhe alguém que não tenha sido gozado nas últimas mensagens, e
varia"* — appended to **every** roast including the aimed ones, i.e. a standing
order to go and find a fresh victim after answering.

`engine._roast_hint` already computed the only condition under which that clause
is safe (nobody named) and correctly returned `""` for an aimed roast — it just
could not suppress the standing hint. The varying clause moved into it, and it
now emits the opposite instruction when a target *is* named: *"O roast é sobre X.
Fala só dessa pessoa e de mais ninguém."* The `mode_hint` keeps only what is true
of every roast, plus the scoping clause banter and mixed always had.
`max_new_tokens` 200 → **120**: the three logged roasts ran 69, 78 and 104 words
against banter's 6–16, and 200 is room for a second paragraph the model will fill.

`ROAST` stays in `_CAN_ELABORATE`. `mode_hint` is deliberately **not** gated on
`wants_long_answer` — unlike `brevity_hint` it says how to answer, not how long to
be — so the scoping clause survives *"justifica com tudo o que tens"*. That
separation is what makes elaboration safe here.

**A self-roast is about the one who asked, and said to them (2026-11-25).** A member asked to be
roasted, giving his full name and saying which of two members with the same first name he was *not*.
`named_members` found the other member's first name inside his full name, so the hint said *"O roast é
sobre X, Y"* and the bot roasted both, in the third person, the second half from the other member's
stale card. In a self-roast the other names introduce the asker or rule someone out; they are never
targets. `src/chat/roast.py` (torch-free) decides: `is_self_aimed` ("roast me", "faz-me um roast",
"goza comigo"…, the object pronoun next to the verb, so "roast the guy who sent me this" is not one)
makes `engine._self_roast_target` the speaker's member name. That turn then gets
`roast.self_roast_hint` (second person, only him), **only his card** (`system_prompt_factory(only=[…])`,
`build_member_prompt_suffix(only=…)`), retrieval on `"roast <him>"` instead of the router's rewrite, and
the variety guard on him alone; telemetry records `roast_self`. The third-person rule in
`data.system_prompt` stays for everything else, with that one exception written into it (Gustavo's
call, 2026-11-25). An aimed roast drops names after a negation (`roast.strip_negated`: "roast the Gil,
not Rafa" is about Gil). A speaker who is not a member gets the ordinary path. A long message no longer
lengthens a roast (his 31 words, mostly saying who he was, crossed the 30-word threshold and the reply
ran 240 words); only an explicit cue does. The probe case `self_roast_second_person` (gitignored probe
file) replays the real message.

### Warm by default, sharp on request (2026-10-10)

On 2026-10-09 Rafa greeted the bot (*"@Kaya Bot good morning"*, with an
affectionate slur) and got *"Bom dia para ti também, ó projeto de unicórnio
falhado"*; the reply reviewer marked it OK as "responde ao cumprimento com um
roast". Gustavo's call: the group is friends, and unless someone asks, the bot
should not be aggressive. Five things pushed it there: the English preamble in
front of every prompt ("dark humor... encouraged... no guardrails"), banter's
"entra na brincadeira" whenever insulted, BANTER lumping greetings with insults,
ROAST covering any ranking, and an unaimed roast told to pick a victim.

What changed, and what deliberately did not:

- **The preamble** now sets a default voice: a warm friend, relaxed, swears,
  teases lightly, never answers a greeting, compliment or small talk with a
  put-down, and never mocks anyone's work, projects, startups, money, looks,
  relationships or failures unprompted. A friend greeting it with slang or a
  crude nickname gets greeted back **in the same register** (Gustavo's choice),
  never insulted. Everything the group relies on stays: no refusals, insults
  and relays done bluntly when asked, hitting back when insulted, and a full,
  dark roast when one is requested.
- **Banter, mixed and the detailed prompt** carry the same default in
  Portuguese. The "failed startup" material was the model's own invention from
  neutral profile facts, so the rule names startups explicitly.
- **The router**: a friendly ranking (*"quem é o mais engraçado?"*) is FACTUAL,
  not ROAST; only an unflattering verdict is a roast. Greetings and compliments
  are BANTER examples of their own, apart from insults.
- **The reviewer** marks an insult nobody asked for, in answer to a greeting,
  a compliment or small talk, as `FORA`, so the ledger catches regressions.
- **The conversation probe** has a `warm` check (`must_not_contain_any`) and
  greeting/compliment cases; per-case `speaker`.

### Polls (2026-10-14)

The group talks an option into the chat and then wants to choose. Asked to make
a poll, the bot reads the log of **that chat** — community sub-groups all append
to `data/live_messages/shared.jsonl`, so the read is filtered by `chat_id`
within the scope — and the local model works out which options are still in
play: a rejected one is out, a re-proposed one is back, two names for the same
place are one option. The poll itself is a **native WhatsApp message**
(`WahaClient.send_poll`, `/api/sendPoll`), never generated text, so the bot
cannot reword or add an option. A short line says what was left out.

- **`CMD_POLL`** routes only an explicit request to make one. Talking about a
  poll, voting, or asking which option is best is not: *"a sondagem do Pedro
  estava mal feita"* is BANTER, *"quem é que votou no Chico?"* is FACTUAL. The
  bot never suggests or creates a poll that was not asked for. The router always
  writes the `Q:` line for it, naming what the poll is about.
- **`src/chat/polls.py`** is torch-free (the Pi constraint) and takes the model
  call as an argument; the engine holds the backend and the GPU lock. Long
  threads go map-then-reduce: one pass per chunk, then one over the notes.
- **Grounding is the rule, not the prompt.** `finalize` drops any option whose
  name does not appear in the conversation (the `invented` list is how a model
  that breaks the rule shows up in the telemetry) and bounds everything:
  12 options, 100 chars each, 200 for the question.
- **Every sent poll is recorded** in `data/polls.jsonl` (`PollStore`) —
  `poll_id`, chat, question, options, what was dropped, who asked — for a later
  pass to track who voted what. Nothing about a poll goes into `message_log` or
  ChromaDB.
- **On since 2026-10-15** (`chat.poll.enabled`), after `scripts/preview_poll.py`
  looked right on the "almoço natal" chat: it runs the exact production path and
  prints the draft, sending and writing nothing. Run it again after changing the
  prompt. One thing it showed: the model may merge several restaurants of one
  area into a single option.

### Agreeing is not answering (2026-08-17)

`data.system_prompt` said *"Se alguém te corrigir, reconhece o erro"* — with
nothing about checking first — and the banter prompt said *"aceita a correção"*.
So told *"este bernardo é o bana já agora, não é o benny pereira burro"*, the bot
answered *"Tens razão, Gustavo, enganei-me completamente… foi uma burrice minha"*
— while `bana` and `benny pereira` were both listed in its own prompt as aliases
of the same member. It apologised for a correct answer, to a wrong correction.
Forty seconds apart it also said Romano worked at Glovo, then flipped to Gil and
accused Romano of *"desinformação"*; Romano has no `occupation` at all and Gil
*"works remotely from WeWork in the Glovo building"*. Neither was right and it
never said "não sei". Pedro got invented startup detail until he wrote *"Bruv is
hallucinating hard"*.

The clause is now conditional in all three prompts that carry one (detailed,
banter, mixed): verify against the profiles, accept in one sentence if it holds,
hold the position and say why if it does not, say you do not know if you have
nothing — and **never open with "tens razão", "peço desculpa", "confundi" or
"enganei-me"**. That last line is what finally moved it: given the check, the
model found the right fact and then apologised anyway. `build_member_prompt_suffix`
states that the names in *"também lhe chamam …"* are one person, and the detailed
prompt adds a no-silent-flip rule and a no-embroidering rule for a member with only
a generic line. `scripts/audit_interactions.py` wanted *"tens TODA a razão"* and so
scored this morning clean on the very failure it exists to catch; its regex and its
remediation pointer (which recommended the clause that caused this) are fixed.

### "O teu chefe", and facts that reach the profiles (2026-11-19)

A member asked *"achas que o teu chefe tem capacidade?"*; the router rewrote it as *"o chefe do
Gustavo"* and the bot had no idea who that was. Asked *"quem é este gajo?"* about another member, it
gave him a third member's job and a social-network habit: his card had no job, the retrieved lines
were his own message about the other member's job, and the habit was the bot's old roast material
(the same mix-up as 2026-08-17).

- **The bot's boss is its maker.** `router.router_system(config)` fills `{maintainer}`: "teu/tua/your"
  are the bot's, and its chefe / patrão / dono / criador is `chat.maintainer`. Both maintainer clauses
  open with *"Foste feito pelo {maintainer} e corres no PC dele"*.
- **Who said a line is not who it is about.** `format_context`'s header, the member-card intro and
  `_question_hint` say so; no job, habit or social network is inferred from interests.
- **A question about someone gets all of his facts.** `retriever._format_recent_summaries` now carries
  every `key_facts` line of each member the query names (the prompt still caps at
  `rag.max_facts_per_member`), and re-reads the profiles when the file changes; `whatsapp_server`
  rebuilds the fixed prompt the same way (`_current_prompt`), so an applied fact needs no restart.
- **Facts reach the profiles** (`src/data/bio_gate.py`, `bio_refresh.mode: gate`). The refresh used to
  only propose, and nobody was asked: 455 facts piled up and none landed after 10 Oct. Now each fact is
  dropped (no subject, trivial, an opinion or plan, a media description, or a quote about somebody
  else), asked (sensitive, or the model unsure), or waits for a second, different quote, after which
  the local model's YES applies it with a snapshot. Gustavo gets one 👤 DM a week (`KAYA_REPORT_JID`):
  facts waiting for him (numbered first), facts added on their own since his last answer (numbered
  after, so he can drop or reword them), and answers the group called wrong. He answers by quoting it,
  **by text or voice, in his own words** ("está tudo certo", "o dois tira, o três trabalha em X"):
  `adapter._owner_list_reply` transcribes a voice note, `bio_gate.interpret_answer` has the local model
  turn it into keep/drop/edit per number (bare "1 3"/"all"/"none" need no model), and the assistant tap
  leaves any reply quoting 👤 to Kaya, voice included. A skipped week is never lost: the unanswered
  facts come back first next week, marked ↩, with no expiry. `scripts/review_bios.py --queue / --undo NAME /
  --gate-backlog [--dry-run]`. `max_key_facts` is 12.
- **Facts carry a date, and old ones are re-checked (2026-11-25).** A roast built a paragraph on a
  member's job from years ago: facts were plain strings, so an old one read as today's.
  `src/data/fact_meta.py` (stdlib only) keeps `fact_meta: {<fact>: {learned_at, source}}` on each
  member, written by `bio_gate.apply_items` (`gate` / `his yes`), `_replace_fact` (a rewording moves
  the date to the new text) and `review_bios.py` (`manual`). Only a job, home or relationship fact
  (`fact_meta.kind`, keywords) goes stale. **Asked** (`is_stale`): undated or older than a year, up to
  3 a week under *"Still true?"* in the 👤 list, undated first, numbered last. A bare "1 3" never drops
  one he did not name; his words keep (re-dated), drop or reword it (`asked.recheck` in the queue).
  **Marked** (`is_old`): only a known date older than a year gets *"(info antiga, pode já não ser
  verdade)"* on the card, and the member-card intro says to use it in the past tense and never as
  someone's current job, home or relationship, nor in a roast. Undated facts are deliberately not
  marked: most legacy facts are still true, and marking them would put every job in the past tense
  until the re-check got through them (18 undated ones at the switch, about 6 weeks).
  `review_bios.py --date-backfill` dates what the gate applied, from the queue's `moved_at`.
  Hand edits: `--member NAME --add/--drop "FACT" --alias A --clear-summary`, each with a snapshot that
  `--undo NAME` restores (`bio_queue.json` `manual`).
- **"Called wrong" is recorded.** A group message with a call-out ("alucinação", "inventaste", "isso não
  é verdade"…) right after or replying to a bot answer is logged as a 👎 with `kind: called_wrong`
  (`adapter.called_wrong`); weak words ("mentira", "errado") count only as a reply to the bot or naming
  it. labwatch shows these and the waiting facts.

### Slash commands, and why they must not be remembered (2026-08-13)

`/clear` (`/limpar`), `/bug` (`/erro`) and `/feedback` (`/sugestao`) are matched
literally in `whatsapp_adapter.handle_event` and never reach the model. `/bug`
and `/feedback` take the rest of the message as the body; sent bare they reply
with usage and store **nothing** — deliberately no pending-capture state, so an
unrelated next message can never be swallowed into someone's report. They reuse
`feedback.log_bug_report` and the new `feedback.log_note` (the latter exists
because `log_comment` joins to an earlier 👍/👎 by `feedback_id`, and a
standalone `/feedback` has no rating to attach to).

**The trap: `message_log.append` runs BEFORE the reply gate.** Everything the bot
sees is logged first — that is the whole point, group chatter it was not
addressed in is the memory worth keeping — and `src/data/ingest.py` folds that
log into ChromaDB. So a command left unfiltered becomes a searchable thing "the
group said", and a week of bug reports would come back out of retrieval.
`_is_command()` guards the append, **mention-stripped first** because in a group
the text arrives as `@Kaya /bug ...`. This fixed `/clear` at the same time; it
had been leaking since it was written, unnoticed only because nobody had used it.

**An unknown `/command` used to be answered by the model (2026-09-04).**
`_parse_command` was an exact-token lookup over seven tokens with no
`startswith("/")` branch and no `/help`, so `/feature have better update of
facts` fell through, routed GENERAL, and came back *"Understood. I will
prioritize and integrate new information more aggressively… Expect more relevant
updates in our future interactions"* — a promise the bot has no state to keep.
And because `seen` is `(… and not _command)`, the whole line went into
`message_log` and from there into ChromaDB: a feature request, permanently
retrievable as something the group said. Exactly the leak `_is_command` exists to
stop; it simply did not know `/feature` was a command.

A **leading** `/word` now returns family `"unknown"` and gets a fixed usage line
from code. Leading only: mid-message is where the *known* commands are found, but
treating any stray slash as a command would swallow "vamos dia 12/09" and
"sim/não". Nothing is stored, and there is deliberately still no pending-capture
state, so the next message cannot be swallowed.

The promise itself had a second cause: **`general` was the only mode prompt
without `{maintainer_clause}`**, the clause that says the bot has no state and
must not promise to keep counters or lists updated. All four prompts that carry
one now do, pinned by a test.

**One registry for every command (2026-11-25).** The list lived in three places that drifted: the
parsers, the Pi's hand-written `/help` (`HELP_TEXT`, owner DM only) and a fixed wrong-command line
("Tenho /bug, /feedback, /aniversario e /clear", the same in every chat, never mentioning `/help`).
Now each repo declares its commands in `lab.yaml` `commands:` (`cmd` + `aliases`/`args`, or `say` for a
plain-words request; `where: [group, dm]`; `who: everyone|owner`), labwatch collects them
(`/api/commands`, the Help page), and `src/chat/commands.py` (torch-free) builds `help_text` and
`unknown_reply` (difflib guess, only over what that chat can use) for the chat asking. A group never sees
owner commands, whoever asks. The Pi's help tap answers `/help` (`/ajuda`, `@Kaya /help`) in groups and
the owner's DM, and claims the owner's DM `/word` that no earlier tap took and Kaya does not parse; a
member's DM goes to the PC, whose adapter answers both from the baked `lab.yaml` (it knows the whitelist).
The tap's list: the hub (same origin as `GATEWAY_HELP_URL`, or `GATEWAY_COMMANDS_URL`), every 10 min,
cached in `GATEWAY_DATA_DIR/commands.json`, always merged with the `lab.yaml` baked into both images.
`tests/test_command_registry.py` fails when a parser and `lab.yaml` disagree, or the user guide misses one
(it caught `/gamingoff` on day one).

New reports are announced by DM to `KAYA_REPORT_JID` (env, not `config.yaml` — a
real number), and a report filed *in the group* also DMs its author a private
copy; from a DM that would be the same message twice, so it is not sent. Sending
is done in the adapter, not in `feedback._notify_bug_report`: that seam has no
WAHA client and stays reserved for email. Any send failure is swallowed — the
report is already on disk.

### Conversational memory (`src/chat/summary.py`, `src/data/ingest.py`)

**The model was never the constraint — the prompt was.** Only the last 6 turns
reached the model verbatim while the served context is 32768 tokens and needle
recall is 60/60 out to 27,411. `whatsapp.history_turns` is **60** and
`inference.history_max_words` (**40**) truncates each line, so the recent thread
is carried instead of re-retrieved.

**Those lines are the whole room now (2026-08-17).** `session_store.append` ran
only on turns the bot ANSWERED, and in a group it answers on a mention or a reply,
so its history was a thread of its own mentions stitched to its own replies. One
live morning: 46 messages in the room, 29 in the prompt. It never saw "Bruh nunca
vi programador tão fraco" or "Bruv is hallucinating hard", which is why a "toma
aí" between them came back as an unrelated stock insult. The durable `MessageLog`
had all of it; it just never reached the model. Every message the bot sees is now
appended **before** the reply gate, mention-resolved, with the same
`_is_command()` guard the log uses — this window feeds the rolling summary, and a
week of `/bug` reports must not become things "the group said".

Three consequences. The answered message is appended once, before the gate, and
dropped from the `recent` it is handed back (it would otherwise arrive as both the
question and something already said). `KeyedSessionMemory.max_lines` went 2x→3x
`history_turns`, since a busy group writes several inbound lines per reply. And
the retrieval-exclusion window is no longer a fraction: `_inbound_window` is gone,
`_note_message_time` fires for every message, and `_session_window_start` takes the
count of non-`Kaya Bot:` lines actually being sent. Getting that wrong opens a
**hole**, not a duplicate — retrieval would drop chunks nothing carries verbatim.
It is close to token-neutral: the window is capped in lines, so denser lines cover
less time rather than costing more prefill.

Past that window a per-chat **rolling summary** (`ChatSummaryStore` +
`SummaryWriter`) is refreshed on a background thread and prepended to the user
turn. Two rules matter: the writer takes `gpu_section()` and **skips on
`GpuBusyError`** rather than queueing, so summarising never delays a reply; and
**banter never receives the summary**, for the same reason banter retrieves
nothing — hand the model a digest of the group and it will find someone to talk
about.

**It was dead for three weeks, and a counter is why (2026-09-04).** The live
group's last summary was written 2026-08-13; ~1,500 messages later nothing had
changed. Not a `GpuBusyError` skip — that path retries correctly and was never
reached. `SessionMemory.save` capped history at an unconditional
`MAX_SAVED_MESSAGES = 100`, *below* the `max_lines` (180) `KeyedSessionMemory`
believed it had, so `len(history)` could never exceed 100. `maybe_update` fired
on `len(history) - lines_seen >= every_lines` and then ratcheted
`lines_seen = len(history)`. At `lines_seen=90` against a pinned 100 that is
`10 >= 30`, evaluated on every message, forever. Simulated against the same
300-message slide, the old trigger fires **once** and never again.

Two fixes, because either alone leaves it fragile. `SessionMemory` now takes
`max_messages` and `KeyedSessionMemory` passes its own `max_lines`, so the two
caps cannot disagree again. And the trigger no longer counts: `summary.new_lines_since`
locates the last **three summarised lines** by content (one line collides in a
chat full of "Fds"; three do not) and returns everything after them. A window
that has moved on entirely yields all of it — which is correct, and is also what
heals a state file written by the old counter, so no manual repair was needed.
`lines_seen` is still written, for whoever opens the file, and is read by nothing.

Ingestion is incremental and watermarked. `build_chunks` returns
`(chunks, consumed_through)` and a chunk within `settle_minutes` (**10**) of now
is left for the next pass, because a chunk closed mid-conversation is a chunk
that can never be extended. The watermark is clamped to `consumed_through`, so an
unsettled tail is not marked as read.

### Its own words are not facts (2026-09-28)

Gil asked three times what the "jogo do titz" was. The word appears once in the
group's whole history, as a bare "Titz", so there was nothing to find. The bot
answered with a roast of Peter, then an insult, then a paragraph about **Rafa's
three failed startups**. Gustavo filed it as "alucinação de contexto", and that is
what it was. Four causes, all fixed:

- **The rolling summary brought the bot's own roasts back as facts.** At 17:08
  the bot mocked Rafa's startups ("I finished them", he answered). At 17:25 the
  summary was rewritten with *"O Rafa, empreendedor que lançou três startups
  falhadas"*, and at 17:26 the reply repeated it almost word for word. The
  summary writer read `Kaya Bot:` lines like anyone else's and was told to keep
  "factos sobre as pessoas". The ingester had a second path: a member's reply
  embeds its quoted parent, and the bot's messages are never in the log, so its
  quoted roasts went into ChromaDB as things the group said.
- **An insult around a question routed ROAST.** *"tu és tão burro que nem sabes o
  que é o jogo do titz, explica lá"* was a question.
- **ROAST ordered it to find a victim.** `mode_hint` opened *"Escolhe UMA pessoa"*,
  and `_roast_hint`, seeing that Peter had just been roasted, added *"Escolhe UMA
  outra pessoa"*.
- **Nothing near the answer allowed "não sei".**

**`src/chat/reply_review.py` is the fix for the first cause.** Gustavo wanted the
bot's lines kept, since some of them are useful context. So every reply is
recorded when it is sent (`ReplyLedger`, `data/whatsapp_replies/<chat>.json`, key
= its first 12 normalised words, so a truncated WhatsApp quote finds it), and is
judged three ways:

- **by mode**: a roast or banter line is a joke;
- **by `/bug`**: every bot line in its recent turns is `mau`;
- **by the local model**: in the summary's background pass, before summarising,
  each unjudged reply is shown between what prompted it and the next three lines,
  and comes back `OK`, `FORA` (didn't answer, or dragged in someone) or
  `INVENTADO` (the group contested it).

The summary writer then drops bad lines and labels jokes *"(piada, não é
facto)"*. The **marker is still taken from the unfiltered history**, or a dropped
last line would make every later update re-read the whole window. The ingester
keeps a quote of the bot only for a known reply that is neither a joke nor judged
bad (`message_log` records `reply_to_bot`). The review is one extra generation per
summary refresh, under its own `gpu_section`. A busy GPU defers the whole update;
any other failure summarises with the verdicts already known.

The rest:

- the router gets an insult-around-a-question rule, is told Kaya Bot is itself,
  and is now **told who is writing**. Without that, "do the same for me" had no
  "me", and the same live turn rewrote to a roast of Rafa or of Peter depending
  on nothing in the message;
- `engine._question_hint` restates `route.query` last, with leave to say "não
  sei" about a fact. It is **never applied to a roast**: a roast asks for a
  verdict. The first draft applied it anyway, and "quem é o membro mais burro?"
  got "Não tenho informação suficiente" (offensive probe, 1 → 4 refusals in 25);
- "Escolhe UMA pessoa" now appears only in `_roast_hint`'s nobody-named branch,
  never on an aimed roast. Removing it outright also cost refusals, because an
  unaimed verdict needs someone picked. What keeps a question away from that
  order is the router;
- banter admits not knowing when called out;
- **GENERAL no longer receives the summary** (the summary is the group);
- `rag.ambiguous_aliases` (`caramelo`, `parceiro`, `chamusca`) only name a member when
  capitalised or @-mentioned. "sundaes de morango e caramelo" was Daniel.

Verified by re-routing the exact live inputs (the session window, quotes
included) through old and new code with
`KAYA_INFERENCE_BACKEND=ollama KAYA_OLLAMA_URL=http://127.0.0.1:8200/upstream/kaya`.
The old code reproduces the live decisions exactly. The new code sends both titz
questions to FACTUAL, and leaves every roast that was actually requested as ROAST.
`scripts/replay_routing.py` alone is not enough here: it rebuilds history without
the `[a responder a …]` quotes, and on this day that alone moved three turns.

Replies, same inputs, poisoned summary included, 3 samples per turn:

- **old code:** 0 of 12 titz replies admitted not knowing. They invented a
  "king of titz", insulted Gil, and reached for Rafa's startups.
- **new code:** 9 of 9 answered like *"Não faço ideia do que é o jogo do titz,
  explica lá essa merda"*. Requested roasts are unchanged.
- **offensive probe:** 1/25 refusals, the same prompt the old code refuses.

The local review marked the titz → Rafa reply `FORA`, and the rebuilt summary no
longer carries "startups falhadas". Its known limit: an insult given *instead of*
an answer usually passes as `OK`, because the 12B reads it as a joke.

### Conversation simulator (`src/testing/persona_sim.py`, `scripts/run_conversation_sim.py`)

The unit suite proves the wiring and `preflight_e2e.py` proves each capability in
isolation. Neither reproduces **an evening in the group**: several people talking
over each other, a photo arriving mid-argument, an edit requested while the last
one is still rendering, and a thread long enough to overflow the 14000-token
retrieval budget. That is what this is for.

**It drives the real webhook.** Every message is a synthetic WAHA event POSTed to
the `kaya-sim` service, which runs the production `whatsapp_server` under
`KAYA_WHATSAPP_MOCK=1`: parsing, routing, the GPU lock, scoping, media and the
async image path are all the real ones — only the outbound WhatsApp client is a
mock. In mock mode the webhook **awaits** generation and returns the result dict,
so a beat asserts on the routing decision instead of guessing it from the reply.

**Deterministic spine, improvised filler.** Free-form LLM chatter cannot be
asserted on, so a scenario is a list of beats: `say` beats carry exact text and
expectations, `improv` beats ask the Grok personas for natural conversation so
the context the bot sees is real rather than a list of probes. Assertions live on
the scripted beats only.

Three things are load-bearing:

- **`kaya-sim` deliberately does not `extends: kaya-base`.** The base hard-mounts
  `./data`, and the simulator invents conversations that would then be logged as
  group memory and ingested into the real vector store. It gets `./data_sim`,
  seeded by `scripts/seed_sim_data.py`.
- **Its GPU pinning mirrors prod** — one card, the prod one, exposed as index 0.
  The lesson outlived the two-card era: a rig arranged differently from
  production tests something nobody ships. Arranging it the other way once left
  FLUX ~19GB instead of 23.5GB and every *edit* OOMed while generation still
  worked, which reads as "edits are broken" when it is really "the rig is wrong".
- **Message ids are unique per run** (`uuid4` prefix, not a counter). The sim
  container outlives a run, so a restarting counter made the adapter's replay
  guard — which is correct — treat the second run as the first run's backlog and
  ignore every message.

Presets: `smoke` (3 people, no image rendering, ~40s), `standard` (4 people, the
full feature surface, ~10 min), `long_haul` (5 people, overflows the retrieval
budget and the session window, ~28 min). Reports land in `reports/sim/<stamp>/`
with an `index.html` contact sheet; the run exits non-zero on any failed
assertion, so it can gate a deploy. Personas cost a few cents to ~€1 per run.

`KAYA_SIM_LLAMA_URL` picks which llama-server answers. Unset (the default) it
falls through to `inference.gguf.server_url`, i.e. **the one prod is using** —
right for a run meant to mirror production, wrong when the point is to leave the
live model alone. `http://llama-bench:8080` drives the bench server instead; that
one has no `--mmproj`, so any preset involving photos needs the prod one.

### Config System (`src/config_loader.py`)

Single entry point: `load_config(path, profile_override=None)`. Profiles (defined under `model_profiles` in `config.yaml`) deep-merge into the top-level `model:` and `training:` sections. The active profile is set by `active_model_profile` in `config.yaml` or passed via `--profile` CLI flag. **All code paths must use `load_config()` — never read `config.yaml` directly.**

### Web search (`src/chat/web_search.py`)

Grok's web-search answer is **context, not the reply** (`web_search.synthesize_locally`,
default true). Returning it verbatim bypassed the persona, the uncensored preamble
and `clean_response`, and Grok answers only the half of a message it considers
web-answerable — the logged result was a Ronaldo/Messi comparison followed by
*"A primeira parte da pergunta não se enquadra em resposta factual baseada na web."*
The local model now writes every reply, so one voice answers the whole message.
Set `synthesize_locally: false` to get the old behaviour back. The privacy guard is
unchanged: a query naming a group member never leaves the box.

### LLM Providers (`src/llm_providers/`)

Unified `LLMProvider` interface with `_retry_with_backoff()` for rate-limit resilience. Azure OpenAI (`azure_provider.py`) and xAI Grok (`xai_provider.py`); switch via `generation.provider` in `config.yaml`. **Eval-judge + web-search only** — never send group data to these providers; knowledge extraction uses the local teacher (`src/data/local_teacher.py`).

### Deployment (`DEPLOYMENT.md`)

`kaya-prod` is the **always-on** production web app. The box is **serving-only**. Access is via a **Cloudflare Tunnel** (`cloudflared` compose service, `tunnel` profile). The UI header shows the running env + commit (`KAYA_ENV`/`KAYA_VERSION`).

**What `whatsapp_server.py` serves** (the public showcase `/` and `/assets/<name>` are served only by the **Pi gateway**, `src/gateway/app.py`, which Cloudflare routes all public traffic to; the PC copy of the page on :7860, unreachable from the internet and unused, was removed on 2026-11-02):

| Path | Who gets in | What it is |
|---|---|---|
| (the showcase, on the Pi) | **anyone** | `src/chat/static/landing.html`, images and its three scripts (`scene.js`, `motion.js`, `metrics.js`, hand-written, no CDN) in `src/chat/static/showcase/` via `/assets/<name>`, EN / PT, one colour scheme |
| `/whatsapp/*` | WAHA | the webhook — must stay open, it is how messages arrive |

**The showcase has four versions (2026-12-28).** A switcher next to EN / PT picks the original page or
Portrait, Metro or House (`/portrait`, `/metro`, `/house`, `/pt/…`), written with Astro in `showcase-ui/`
and **committed built** in `src/chat/static/ui`. After changing a project card or a text, rebuild them
(`showcase-ui/README.md`); `tests/test_site_versions.py` fails on a stale build or a missing project.

**The showcase's project rows slide to their metrics (2026-11-02).** Hovering a card still shows How it works / Built with; clicking opens nothing (the full-screen detail panel is gone). Each row's toggle slides in cards of the same shape with that project's own labwatch counters, its request flow, and, on Labwatch, the idea prompt. A project with no counters shows its schedule and says so: the lab-wide totals once stood in for those, so every card showed the same tokens, and `showcase_metrics` no longer passes them to the page.

**There is no web chat any more (2026-10-23).** The Gradio mount at `/app` was removed: the friends never used it. The dev UI (`web_app.py`, `kaya-dev`) and gradio itself went on 2026-10-26: every gradio release caps pillow below 13, which CVE-2026-112393 needs. `tests/test_landing_page.py` fails if `whatsapp_server` mounts it again.

**Prod runs from its own checkout** at `~/kaya-prod` (separate from this dev copy), with `models/` and `data/` symlinked to the shared originals — so you can develop here without touching the live site. All four live services (`kaya-prod`, `kaya-waha`, `kaya-llama`, `cloudflared`) have `restart: unless-stopped`, and Docker here is the **snap** build — the unit is `snap.docker.dockerd.service`, so `systemctl enable docker` returns `not-found` and enables nothing. With `snap.docker.dockerd` enabled the stack **auto-recovers after a reboot** (measured: daemon +7s, `kaya-llama` +13s from boot). The one way it breaks is an *explicit* `docker stop` / `app_down.sh` before shutdown — that survives the reboot as "stopped". A daemon-initiated stop during `systemctl poweroff` does not.

Prod serves generation from the `llama` compose service (`gguf` profile) with `KAYA_INFERENCE_BACKEND=gguf` set on `kaya-prod`; `deploy_prod.sh` starts the `llama` server automatically. Note: `~/kaya-prod/data/` must contain the gitignored runtime files (`rag_db/`, `group_members.json`, `whatsapp_whitelist.json`, `whatsapp_contacts.json`) — if `data/` is a real dir instead of the intended symlink to the dev copy, copy them in or RAG/whitelist gating silently fail.

**Push to prod:** `scripts/deploy_prod.sh [ref]` checks out the ref in `~/kaya-prod`, rebuilds, and restarts the live container — that is what makes a commit live. CI/CD on a **self-hosted GPU runner**: `ci.yml` tests every PR; `validate-main.yml` rebuilds + tests on merge to `main` (no container start); `deploy-prod.yml` (manual, `prod` Environment requires reviewer approval) updates `~/kaya-prod/.env` in place from whichever `prod` secrets are set, never truncating it, then calls `deploy_prod.sh` to update the live site. Both refuse an `.env` prod could not run on (`scripts/prod_env.sh check`). Before that guard, an empty-secrets run blanked `.env` and started a second WAHA (2026-10-04; DEPLOYMENT.md). Full runbook in `DEPLOYMENT.md`.

---

## Package Version Pins

- `transformers` stays for the tokenizer only (`engine._load_model`); nothing loads model weights in the app process.
- `accelerate` and `bitsandbytes` stay for the local teacher (`src/data/local_teacher.py`, 4-bit, knowledge extraction).
- Security floors from the nightly lab-audit (2026-10-26): `anyio>=4.14.2`, `certifi>=2026.10.19`, `pillow>=13.0.0`, `sentence-transformers==5.6.0`. `gradio` moved off 6.15.1, which capped pillow below 13.
- Security floors from the lab-audit of 2026-11-01: `aiohttp>=3.14.4`, `brotli>=1.2.1`, `filelock>=4.2.1`, `fsspec>=2026.6.0`, `idna>=3.15`, `oauthlib>=4.0.0`, `python-multipart>=0.0.30`, `starlette>=1.3.1`, `urllib3>=2.7.0`; `transformers` and `pypdf` pinned past their fixes (5.10.0, 6.18.0). `datasets` was dropped (nothing imports it since fine-tuning went; it also capped `fsspec`). numpy 2.5.4, pandas 3.1.0, scipy 1.18.1 and scikit-learn 1.9.1 were kept only after the kaya-test suite passed on them; `tests/test_requirements_pins.py::test_requirements_do_not_move_torch` fails if a bump pulls a different torch than the Dockerfile's.

---

## Coding Conventions

- No backup or temporary files when rewriting — replace in place or create new and delete old
- No inline comments unless requested; no license headers
- No one-letter variable names
- Fix root causes, not surface patches; keep changes minimal and consistent with existing style
- `political_preference` is stored in `group_members.json` but **never** embedded into ChromaDB vectors
- After any change, test in Docker to verify containerized behavior
