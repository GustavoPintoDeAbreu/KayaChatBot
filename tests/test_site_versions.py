"""The other versions of the showcase page (Portrait, Metro, House), built from showcase-ui/.

They are as public as the original page, so the same rules hold: no real member names, no
infrastructure details, no hidden projects, and nothing loaded from another site."""
import hashlib
import json
import re
import shutil
import subprocess
from pathlib import Path

import pytest

from src.chat import static_assets
from tests.test_landing_page import (AUTHOR_CREDIT, GITHUB, HIDDEN, INFRA_PATTERNS, INFRA_TERMS, LANDING,
                                     LINKEDIN, LOGIN, REAL_NAMES, SHOWN)

BASE_DIR = Path(__file__).parent.parent
SOURCE = BASE_DIR / "showcase-ui"
UI = BASE_DIR / "src" / "chat" / "static" / "ui"
PAGES = [(version, lang) for version in static_assets.UI_VERSIONS for lang in ("en", "pt")]
REBUILD = "run `python3 build_data.py && npm run build` in showcase-ui (see its README)"


def _page(version: str, lang: str) -> str:
    path = static_assets.ui_page(UI, version, lang)
    assert path is not None, (version, lang)
    return path.read_text(encoding="utf-8")


def _visible(page: str) -> str:
    body = re.sub(r"(?is)<(style|script)\b.*?</\1>", " ", page)
    for link in (LINKEDIN, GITHUB, LOGIN):
        body = body.replace(link, "")
    return re.sub(r'(?:src|href)="/[^"]*"', " ", body)


def _data() -> str:
    return (SOURCE / "src" / "data" / "kaya.json").read_text(encoding="utf-8")


def test_the_built_pages_match_their_sources():
    files = [p for folder in ("src", "public") for p in (SOURCE / folder).rglob("*") if p.is_file()]
    files += [SOURCE / "astro.config.mjs", SOURCE / "pack.mjs"]
    names = sorted(p.relative_to(SOURCE).as_posix() for p in files)
    lines = "".join(f"{name}:{hashlib.sha256((SOURCE / name).read_bytes()).hexdigest()}\n" for name in names)
    built = json.loads((UI / "build.json").read_text(encoding="utf-8"))["sources"]
    assert built == hashlib.sha256(lines.encode()).hexdigest(), f"showcase-ui changed: {REBUILD}"


def test_every_shown_project_is_in_every_version():
    projects = [p["id"] for p in json.loads(_data())["projects"]]
    assert sorted(projects) == sorted(SHOWN), REBUILD
    for version, lang in PAGES:
        if version == "portrait":
            continue
        for project in SHOWN:
            assert f'data-stat="{project}"' in _page(version, lang), (version, lang, project)


@pytest.mark.parametrize("version,lang", PAGES)
def test_a_version_links_to_the_others_in_the_same_language(version, lang):
    page, at = _page(version, lang), "/pt" if lang == "pt" else ""
    bar = re.search(r'<div class="sw">.*?</div>', page, re.S).group(0)
    assert f'href="/?lang={lang}"' in bar
    for other in static_assets.UI_VERSIONS:
        assert f'href="{at}/{other}"' in bar, other
    assert f'href="/{version}"' in bar and f'href="/pt/{version}"' in bar
    assert f'<html lang="{"pt-PT" if lang == "pt" else "en"}"' in page


def test_the_original_page_links_to_every_version():
    landing = LANDING.read_text(encoding="utf-8")
    for lang, at in (("en", ""), ("pt", "/pt")):
        nav = re.search(rf'<nav class="seg vers" data-lang="{lang}".*?</nav>', landing, re.S).group(0)
        assert 'href="/" aria-current="page"' in nav
        for version in static_assets.UI_VERSIONS:
            assert f'href="{at}/{version}"' in nav, (lang, version)


@pytest.mark.parametrize("version,lang", PAGES)
def test_nothing_private_is_published(version, lang):
    text = _visible(_page(version, lang))
    lowered = text.lower()
    assert not [term for term in (*HIDDEN, *INFRA_TERMS) if term in lowered]
    for pattern in INFRA_PATTERNS:
        match = re.search(pattern, text)
        assert match is None, (pattern, match.group(0))
    for author in AUTHOR_CREDIT:
        text = text.replace(author, "")
    assert not [name for name in REAL_NAMES if re.search(rf"(?<![\w-]){name}(?![\w-])", text)]


def test_the_data_in_the_scripts_is_public_too():
    lowered = _data().lower()
    assert not [term for term in (*HIDDEN, *INFRA_TERMS) if term in lowered]
    assert "tell anyone" not in lowered and "contes a ningu" not in lowered


@pytest.mark.parametrize("version,lang", PAGES)
def test_a_version_loads_only_its_own_files(version, lang):
    page = _page(version, lang)
    files = set(re.findall(r'(?:src=|url\()"?(/[^")]+)', page))
    assert files and all(f.startswith("/ui/") for f in files), files
    for file in files:
        assert static_assets.asset_path(UI, file[len("/ui/"):]) is not None, file
    assert set(re.findall(r'href="(https?://[^"]+)"', page)) == {LINKEDIN, GITHUB, LOGIN}
    # The page's policy hashes <style> blocks and refuses inline styles and handlers.
    assert not re.search(r'\sstyle="', page) and not re.search(r"\son\w+=", _visible(page))
    assert page.count("<style>") == page.count("<style")


@pytest.mark.parametrize("version,lang", PAGES)
def test_the_contact_form_is_the_gateways(version, lang):
    page = _page(version, lang)
    assert page.count('action="/contact" method="post"') == 1
    assert page.count('value="PROOF-TOKEN"') == 1
    for field in ("name", "email", "message", "website"):
        assert page.count(f' name="{field}"') == 1, field
    assert "mailto:" not in page


def test_versions_respect_reduced_motion():
    for version in static_assets.UI_VERSIONS:
        assert "prefers-reduced-motion" in _page(version, "en")


def test_ui_page_knows_only_the_versions():
    assert static_assets.ui_page(UI, "build") is None
    assert static_assets.ui_page(UI, "../landing") is None
    assert static_assets.asset_path(UI, "build.json") is None
    assert static_assets.asset_path(UI, "metro.html") is None


def _unescaped(script: str) -> str:
    return re.sub(r"\\x([0-9a-fA-F]{2})|\\u([0-9a-fA-F]{4})",
                  lambda match: chr(int(match.group(1) or match.group(2), 16)), script)


def test_no_version_keeps_the_outdated_claims():
    stale = ("never leave home", "Nothing leaves home", "nunca saem de casa",
             "Nada sai de casa", "at home only", "só em casa")
    texts = [(path.name, path.read_text(encoding="utf-8")) for path in sorted(UI.glob("*.html"))]
    texts += [(path.name, path.read_text(encoding="utf-8")) for path in sorted(UI.glob("*.js"))]
    texts += [("kaya.json", _data()), ("i18n.js", (SOURCE / "src" / "i18n.js").read_text(encoding="utf-8"))]
    for name, text in texts:
        decoded = _unescaped(text)
        for claim in stale:
            assert claim not in decoded, (name, claim)
        if name.endswith(".js"):
            assert 'runs:"On demand, from my WhatsApp"' not in decoded, name
            assert 'runs:"Quando eu quiser, pelo meu WhatsApp"' not in decoded, name


def test_the_versions_say_when_the_projects_run():
    for version in ("portrait", "metro"):
        en = _page(version, "en")
        assert "On demand, from my WhatsApp, plus a daily check of my follow-ups" in en, version
        assert "Always on, at home and over my private network" in en, version
        pt = _page(version, "pt")
        assert "Quando eu quiser, pelo meu WhatsApp, mais uma verificação diária dos lembretes que pedi" in pt, version
        assert "Sempre ligado, em casa e pela minha rede privada" in pt, version


def test_portrait_carries_the_corrected_friends_texts():
    en = _page("portrait", "en")
    assert "messages stay home; only a question that needs the web, and names no member, goes out to a search service." in en
    assert "Only a question that needs the web, and names no member, leaves home." in en
    pt = _page("portrait", "pt")
    assert "ficam em casa; só uma pergunta que precise da web, e que não nomeie ninguém do grupo, vai a um serviço de pesquisa." in pt
    assert "Só sai de casa uma pergunta que precise da web e que não nomeie ninguém do grupo." in pt


def test_every_script_carries_the_corrected_texts():
    scripts = sorted(UI.glob("*.js"))
    assert len(scripts) == 3
    corrected = (
        "messages stay home; only a question that needs the web, and names no member, goes out to a search service.",
        "ficam em casa; só uma pergunta que precise da web, e que não nomeie ninguém do grupo, vai a um serviço de pesquisa.",
        "Only a question that needs the web, and names no member, leaves home.",
        "Só sai de casa uma pergunta que precise da web e que não nomeie ninguém do grupo.",
        "On demand, from my WhatsApp, plus a daily check of my follow-ups",
        "Quando eu quiser, pelo meu WhatsApp, mais uma verificação diária dos lembretes que pedi",
        "Always on, at home and over my private network",
        "Sempre ligado, em casa e pela minha rede privada",
    )
    for path in scripts:
        decoded = _unescaped(path.read_text(encoding="utf-8"))
        for text in corrected:
            assert text in decoded, (path.name, text)


def test_every_version_says_where_each_haul_comes_from():
    stale = ("Airline sites and a meta-search, short and long haul",
             "Sites das companhias e um meta-buscador, curto e longo curso")
    english = "Short haul from airline sites and a meta-search, long haul from a meta-search"
    portuguese = "Curto curso em sites das companhias e num meta-buscador, longo curso num meta-buscador"
    scripts = sorted(UI.glob("*.js"))
    assert len(scripts) == 3
    html_files = sorted(UI.glob("*.html"))
    assert len(html_files) == 6
    flights = next(p for p in json.loads(_data())["projects"] if p["id"] == "flight-deals")
    assert flights["en"]["how"][0] == english
    assert flights["pt"]["how"][0] == portuguese
    texts = [(path.name, _unescaped(path.read_text(encoding="utf-8"))) for path in scripts]
    for name, text in texts:
        assert english in text and portuguese in text, name
    texts.append(("kaya.json", _data()))
    texts += [(path.name, path.read_text(encoding="utf-8")) for path in html_files]
    for name, text in texts:
        assert not [claim for claim in stale if claim in text], name
    assert f"<li>{english}</li>" in _page("portrait", "en")
    assert f"<li>{portuguese}</li>" in _page("portrait", "pt")


def test_the_built_scripts_parse(tmp_path):
    node = shutil.which("node")
    if node is None:
        pytest.skip("no node on this machine to syntax-check the scripts")
    scripts = sorted(UI.glob("*.js"))
    assert len(scripts) == 3
    for path in scripts:
        copy = tmp_path / f"{path.stem}.mjs"
        copy.write_bytes(path.read_bytes())
        result = subprocess.run([node, "--check", str(copy)], capture_output=True)
        assert result.returncode == 0, (path.name, result.stderr.decode())
