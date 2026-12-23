"""Read only bundled, explicitly listed guides. No indexing of user files."""

import base64
import json
import re
from functools import cache
from pathlib import Path

import markdown

from . import __version__
from .core import DOMAINS, ROOT, read_json, validate

GROUPS = {
    "Mulai": ("start", "architecture", "routing", "access", "providers", "privacy"),
    "Panduan tugas": tuple(DOMAINS),
    "Kolaborasi": ("workflow", "handoff", "prompts", "skills", "mcp", "security"),
    "Pemeliharaan": ("evaluation", "maintenance", "deployment", "troubleshooting", "sources"),
}
LINK = re.compile(r"\[\[([a-z]+)\]\]")
WEB = ROOT / "web"


@cache
def library():
    pages = {}
    for section, ids in GROUPS.items():
        for key in ids:
            body = (ROOT / "guides" / f"{key}.md").read_text(encoding="utf-8").strip()
            if not body.startswith("# "):
                raise ValueError(f"Missing title in {key}")
            pages[key] = {
                "id": key,
                "title": body.splitlines()[0][2:],
                "body": body,
                "group": section,
                "tags": section,
                "links": list(dict.fromkeys(LINK.findall(body))),
            }
    for key, page in pages.items():
        if not set(page["links"]) <= pages.keys():
            raise ValueError(f"Missing reference in {key}")
        page["backlinks"] = [k for k, p in pages.items() if key in p["links"]]
    return pages


def guide(key):
    if key not in library():
        raise ValueError("Use an ID from 'trinity-ai list'")
    return library()[key]["body"]


def search(query):
    words = set(re.findall(r"[\w-]+", query.lower()))
    hits = []
    for page in library().values():

        def score(line, words=words):
            return sum(word in line.lower() for word in words)

        lines = page["body"].splitlines()
        hitscore = score(page["body"]) + 3 * score(page["title"] + " " + page["id"])
        if hitscore:
            hits.append(
                (
                    hitscore,
                    dict(id=page["id"], title=page["title"], excerpt=max(lines, key=score)[:220]),
                )
            )
    return [item for _, item in sorted(hits, key=lambda hit: -hit[0])[:6]]


def uri(filename, mime):
    return (
        "data:"
        + mime
        + ";base64,"
        + base64.b64encode((WEB / filename).read_bytes()).decode("ascii")
    )


def fonts():
    lines = []
    for font in sorted(WEB.glob("*-OFL.txt")):
        lines.append("/*\n" + font.read_text(encoding="utf8") + "\n*/")
    for file in sorted(WEB.glob("*.ttf")):
        family, style = file.stem.split("-")
        family = {"InstrumentSans": "Instrument Sans", "DMMono": "DM Mono"}.get(family, family)
        weight = 700 if style == "Bold" else 400
        lines.append(
            f"@font-face{{font-family:'{family}';font-weight:{weight};src:url('{uri(file.name, 'font/ttf')}') format('truetype');font-display:swap}}"
        )
    return "\n".join(lines)


def dashboard(providers=None):
    """Default export never includes a local profile or status data."""
    if providers is None:
        providers = validate(read_json(ROOT / "defaults.json"))
    pages = []
    for p in library().values():

        def expand(match):
            key = match[1]
            return f"[{library()[key]['title']}](#{key})"

        body = LINK.sub(expand, p["body"])
        if re.search(r"<[a-zA-Z!/]|(?:javascript|data|file):", body, re.I):
            raise ValueError(f"Unsafe markup in {p['id']}")
        rendered = markdown.markdown(body, extensions=["tables"])
        rendered = rendered.replace("<table>", '<div class="scroll"><table>').replace(
            "</table>", "</table></div>"
        )
        pages.append({**p, "html": rendered})
    visible = {
        k: {"name": p["name"], "plan": p["plan"]} for k, p in providers.items() if p["enabled"]
    }
    sim = {
        f"{d}|{k}": [
            d in providers[k]["domains"],
            d in providers[k]["focus"],
            providers[k]["review"],
        ]
        for d in DOMAINS
        for k in visible
    }
    data = dict(pages=pages, domains=DOMAINS, providers=visible, sim=sim, version=__version__)
    html = (WEB / "shell.html").read_text(encoding="utf8")
    css = (
        (WEB / "style.css")
        .read_text(encoding="utf8")
        .replace("/*FONTS*/", fonts())
        .replace("@@BAY@@", uri("bay.svg", "image/svg+xml"))
    )
    js = (WEB / "app.js").read_text(encoding="utf8")
    html = (
        html.replace("@@MARK@@", uri("mark.svg", "image/svg+xml"))
        .replace("/*STYLES*/", css)
        .replace("/*APP*/", js)
    )
    return html.replace("/*DATA*/", json.dumps(data, ensure_ascii=False).replace("<", r"\u003c"))


def export(output: Path, content: str):
    with output.open("x", encoding="utf-8", newline="\n") as stream:
        stream.write(content)
