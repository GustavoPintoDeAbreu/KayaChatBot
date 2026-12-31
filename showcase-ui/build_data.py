"""Writes src/data/kaya.json from the original page (src/chat/static/landing.html) and the
request flows (src/chat/showcase_metrics.py), so the other versions say the same things.
The numbers are not here: the gateway injects the live ones into every page it serves."""
import ast
import html
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
CHAT = HERE.parent / "src" / "chat"
GROUPS = {"Interactive agents": "talk", "Builder agents": "build", "Scout agents": "scout", "Side projects": "side"}
# What the original page does not say: when each one joined, its name on the map, one line on it.
EXTRA = {
    "kaya": ("2025-12", "Friends", "Amigos",
             "Lives in my friends' group chat. Remembers years of it and answers when called.",
             "Vive no grupo dos meus amigos. Lembra-se de anos de conversa e responde quando a chamam."),
    "lab-assistant": ("2026-10", "Orchestrator", "Orquestradora",
                      "I send a voice note. Kaya finds the right agent and answers.",
                      "Mando um áudio. A Kaya encontra o agente certo e responde."),
    "lab-notes": ("2026-10", "Notes", "Notas",
                  "I dictate on a walk, and it lands on the right page.",
                  "Dito durante um passeio e vai parar à página certa."),
    "lab-browser": ("2026-11", "Browser", "Browser",
                    "Uses my own browser for me and the other agents, and stops before anything is sent.",
                    "Usa o meu browser por mim e pelos outros agentes, e para antes de enviar seja o que for."),
    "idea-pipeline": ("2026-09", "Idea pipeline", "Pipeline de ideias",
                      "An idea from my phone comes back as a pull request.",
                      "Uma ideia enviada do telemóvel volta como pull request."),
    "lab-medic": ("2026-10", "Medic", "Médico",
                  "Reads every log, opens every site and proposes the fix.",
                  "Lê todos os registos, abre todos os sites e propõe a correção."),
    "labwatch": ("2026-09", "Dashboard", "Painel",
                 "What is running, what it did and what it cost.",
                 "O que está a correr, o que fez e quanto custou."),
    "flight-deals": ("2026-09", "Flights watcher", "Vigia de voos",
                     "Knows what each trip usually costs, so it knows when one is cheap.",
                     "Sabe quanto costuma custar cada viagem, por isso sabe quando está barata."),
    "price-scout": ("2026-10", "Prices watcher", "Vigia de preços",
                    "Follows what I want to buy and tells me when to buy it.",
                    "Segue o que quero comprar e diz-me quando comprar."),
    "series-watch": ("2026-10", "Series watcher", "Vigia de séries",
                     "Tells me when a season is confirmed, dated or out.",
                     "Avisa-me quando uma temporada é confirmada, ganha data ou estreia."),
    "game-alerts": ("2026-10", "Games watcher", "Vigia de jogos",
                    "Catches limited-time game events before they end.",
                    "Apanha os eventos temporários dos jogos antes de acabarem."),
    "paywatch": ("2026-11", "Payslip checker", "Verificador de recibos",
                 "Checks my payslip line by line, with plain code: no AI model ever sees it.",
                 "Confere o meu recibo de vencimento linha a linha, com código simples: nenhum modelo de IA o vê."),
    "redditcast": ("2026-09", "Podcast", "Podcast",
                   "A two-host show about the communities I follow, every Monday.",
                   "Um programa a duas vozes sobre as comunidades que sigo, todas as segundas."),
    "subs": ("2025-09", "Subtitle translator", "Tradutor de legendas",
             "European Portuguese subtitles for everything on the TV.",
             "Legendas em português europeu para tudo o que passa na televisão."),
    "personal-hub": ("2026-11", "Personal dashboard", "Painel pessoal",
                     "Pay, days worked and home bills on one page a year.",
                     "Ordenado, dias trabalhados e contas da casa numa página por ano."),
    "watchlist": ("2026-12", "Watchlist", "Lista para ver",
                  "What I note down to watch turns up on the TV, ready.",
                  "O que aponto para ver aparece na televisão, pronto a ver."),
    "home-dns": ("2026-12", "Ad blocker", "Bloqueador de anúncios",
                 "Ads and scam sites are stopped before they load.",
                 "Anúncios e sites de burla são travados antes de carregarem."),
}
# The original's "don't tell anyone" asides stay on the original.
ASIDE = re.compile(r" (?:It (?:might also|may also)|Pode também|Também pode)[^.]*\((?:don.t tell anyone|não contes a ninguém)\)\.")


def text(fragment: str) -> str:
    return html.unescape(re.sub(r"<[^>]+>", "", fragment)).strip()


def flows() -> dict:
    """FLOWS read from the source: importing the module would need the gateway's packages."""
    tree = ast.parse((CHAT / "showcase_metrics.py").read_text(encoding="utf-8"))
    for node in tree.body:
        if isinstance(node, ast.AnnAssign) and getattr(node.target, "id", "") == "FLOWS":
            return ast.literal_eval(node.value)
    raise SystemExit("FLOWS not found in showcase_metrics.py")


def cards(doc: str) -> list:
    """(project id, group title, texts) for each card of one language."""
    out, group = [], ""
    pattern = r'<p class="group-title">(.*?)</p>|<article class="project" data-project="([^"]+)".*?</article>'
    for match in re.finditer(pattern, doc, re.S):
        if match.group(1):
            group = text(match.group(1))
            continue
        card = match.group(0)
        grab = lambda expression: re.search(expression, card, re.S).group(1)
        items = lambda name: [text(item) for item in re.findall(r"<li>(.*?)</li>", grab(rf'<ul class="{name}">(.*?)</ul>'), re.S)]
        out.append((match.group(2), group, {
            "name": text(grab(r"<h3[^>]*>(.*?)</h3>")),
            "desc": ASIDE.sub("", text(grab(r"</h3>\s*<p>(.*?)</p>"))),
            "how": items("how"), "built": items("chips"), "runs": text(grab(r'<p class="runs">(.*?)</p>'))}))
    return out


def build() -> dict:
    page = (CHAT / "static" / "landing.html").read_text(encoding="utf-8")
    english, portuguese = page.split('<div class="doc" data-lang="pt"')
    pt = {project: texts for project, _, texts in cards(portuguese)}
    steps, projects = flows(), []
    for project, group, en in cards(english):
        opened, short_en, short_pt, tag_en, tag_pt = EXTRA[project]
        flow = steps.get(project, {"en": [], "pt": []})
        projects.append({"id": project, "group": GROUPS[group], "opened": opened,
                         "en": {**en, "short": short_en, "tag": tag_en, "flow": flow["en"]},
                         "pt": {**pt[project], "short": short_pt, "tag": tag_pt, "flow": flow["pt"]}})
    uses = lambda *names: [p["id"] for p in projects if any(name in p["en"]["built"] for name in names)]
    parts = [
        {"id": "voice", "en": ["Voice", "Hears a voice note and turns it into text, at home."],
         "pt": ["Voz", "Ouve um áudio e passa-o a texto, em casa."],
         "used": ["kaya", "lab-assistant", "lab-notes", "idea-pipeline", "lab-browser"]},
        {"id": "yes", "en": ["My yes", "Shows me exactly what will happen and waits for one word."],
         "pt": ["O meu sim", "Mostra-me exatamente o que vai acontecer e espera por uma palavra."],
         "used": ["lab-assistant", "lab-browser", "idea-pipeline", "lab-medic"]},
        {"id": "model", "en": ["Local model", "One open model at home, shared by everything that needs to think."],
         "pt": ["Modelo local", "Um modelo aberto, em casa, partilhado por tudo o que precisa de pensar."],
         "used": uses("Qwen4", "Gemma 4", "Muse Glimmer 1.5")},
        {"id": "mcp", "en": ["Common plug", "Every project offers its tools the same way (MCP), so any agent can use them: the other projects, Claude Code or any coding CLI."],
         "pt": ["Ficha comum", "Cada projeto oferece as suas ferramentas da mesma maneira (MCP), por isso qualquer agente as pode usar: os outros projetos, o Claude Code ou qualquer CLI de programação."],
         "used": sorted(set(uses("MCP") + ["flight-deals", "price-scout", "kaya"]))},
        {"id": "browser", "en": ["Real browser", "Opens pages the way a person would (Playwright)."],
         "pt": ["Browser a sério", "Abre páginas como uma pessoa abriria (Playwright)."], "used": uses("Playwright")}]
    return {"projects": projects, "parts": parts}


if __name__ == "__main__":
    data = build()
    target = HERE / "src" / "data" / "kaya.json"
    target.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{len(data['projects'])} projects -> {target}")
