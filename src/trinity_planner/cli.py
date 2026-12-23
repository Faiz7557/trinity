"""Command line entry point. Commands never execute a provider."""

import argparse
import json
import sys
from pathlib import Path

from . import __version__
from .core import (
    DOMAINS,
    LEVELS,
    ROOT,
    STATES,
    config,
    home,
    inventory,
    mark,
    plan,
    read_json,
    validate,
)
from .library import dashboard, export, guide, library, search
from .skills import FOLDERS, manage


def parser():
    p = argparse.ArgumentParser(prog="trinity-ai", description=__doc__)
    p.add_argument("--version", action="version", version=__version__)
    sub = p.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("init", help="Create a local profile; never replace an existing one")
    s.add_argument("--providers", nargs="+", choices=FOLDERS, help="Enable only these providers")
    s.add_argument("--interactive", action="store_true", help="Choose providers with prompts")
    for cmd, desc in (
        ("status", "Check executable presence and declared state"),
        ("list", "List bundled guides"),
        ("mcp", "Run the optional read-only stdio server"),
        ("doctor", "Validate profile and dashboard bundle"),
    ):
        sub.add_parser(cmd, help=desc)
    s = sub.add_parser("export", help="Export public Markdown guides and a graph to a new folder")
    s.add_argument("directory", type=Path)
    s = sub.add_parser("dashboard", help="Write a standalone local HTML dashboard")
    s.add_argument("--output", type=Path, default=Path("dashboard.html"))
    s.add_argument(
        "--profile",
        action="store_true",
        help="Include enabled names, plan labels and capabilities. Keep private.",
    )
    s = sub.add_parser("read", help="Read a guide")
    s.add_argument("id")
    s = sub.add_parser("search", help="Search public guides offline")
    s.add_argument("query", nargs="+")
    s = sub.add_parser("skill", help="Preview a skill operation; --apply changes files")
    s.add_argument("action", choices=("install", "remove"))
    s.add_argument("host", choices=FOLDERS)
    s.add_argument("--apply", action="store_true")
    s = sub.add_parser("mark", help="Record temporary availability, without reading credentials")
    s.add_argument("id")
    s.add_argument("state", choices=STATES)
    s.add_argument("--hours", type=int, default=4)
    for cmd, desc in (
        ("plan", "Print a JSON plan"),
        ("brief", "Print roles, guide and checkpoint"),
    ):
        s = sub.add_parser(cmd, help=desc)
        s.add_argument("domain", choices=DOMAINS)
        s.add_argument("level", choices=LEVELS, nargs="?", default="complex")
        s.add_argument(
            "--only",
            nargs="+",
            help="Allowlist IDs. Also consider manually selected, undetected candidates.",
        )
        s.add_argument("--exclude", nargs="+", default=[])
        s.add_argument("--strict", action="store_true", help="Exclude unconfirmed availability")
        s.add_argument(
            "--risk", action="store_true", help="Request review and show an approval warning"
        )
    return p


def show(x):
    print(json.dumps(x, indent=2, ensure_ascii=False))


def run(a):
    if a.cmd == "init":
        if a.interactive and a.providers:
            raise ValueError("Choose either --interactive or --providers")
        profile = read_json(ROOT / "defaults.json")
        for key, v in profile["providers"].items():
            if a.interactive:
                choice = input(f"Enable {v['name']} [y/N]? ").strip().lower()
                v["enabled"] = choice in ("yes", "y")
            elif a.providers:
                v["enabled"] = key in a.providers
        validate(profile)
        home().mkdir(mode=0o700, parents=True, exist_ok=True)
        target = home() / "config.json"
        export(target, json.dumps(profile, indent=2) + "\n")
        print(target)
    elif a.cmd == "status":
        show(inventory(config()))
    elif a.cmd == "mark":
        mark(a.id, a.state, a.hours)
        show(inventory(config())[a.id])
    elif a.cmd == "doctor":
        inv = inventory(config())
        dashboard()
        show(
            {
                "version": __version__,
                "guides": len(library()),
                "providers": list(inv),
                "bundle": "ok",
            }
        )
    elif a.cmd == "search":
        show(search(" ".join(a.query)))
    elif a.cmd == "list":
        for k, p in library().items():
            print(k, p["title"], sep="\t")
    elif a.cmd == "read":
        print(guide(a.id))
    elif a.cmd == "export":
        pages = library()
        a.directory.mkdir(exist_ok=False)
        vault = a.directory / "vault"
        vault.mkdir()
        edges = []
        for key, p in pages.items():
            export(vault / (key + ".md"), p["body"] + "\n")
            edges.extend([key, t] for t in p["links"])
        export(
            a.directory / "graph.json",
            json.dumps({"nodes": list(pages), "edges": edges}, indent=2) + "\n",
        )
        export(
            a.directory / "HANDBOOK.md",
            "\n\n---\n\n".join(p["body"] for p in pages.values()) + "\n",
        )
        print(a.directory.absolute())
    elif a.cmd == "dashboard":
        if a.output.suffix.lower() != ".html":
            raise ValueError("Choose an unused .html file")
        export(a.output, dashboard(config() if a.profile else None))
        print(a.output.absolute())
    elif a.cmd == "skill":
        show(manage(a.host, a.action, a.apply))
    elif a.cmd == "mcp":
        from .server import create_server

        try:
            server = create_server()
        except ImportError as exc:
            raise ValueError("Install the optional mcp extra. See docs/mcp.md") from exc
        server.run(transport="stdio")
    else:
        result = plan(a.domain, a.level, a.only, a.exclude, a.risk, a.strict)
        if a.cmd == "plan":
            show(result)
        else:
            print(f"TRINITY / {a.domain} / {result['mode']}")
            for task in result["jobs"]:
                print(task["role"], task["id"], sep=" → ")
            for warning in result["warnings"]:
                print("!", warning)
            if result["jobs"]:
                print("\n" + guide(a.domain))
                print(
                    "\nCheckpoint\n- Goal and test\n- Allowed inputs\n- Owner and reviewer\n- Evidence\n- Unresolved issue\n- Next action"
                )
        if result["mode"] == "pause":
            return 3
    return 0


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    args = parser().parse_args()
    try:
        code = run(args)
    except (ValueError, OSError, EOFError) as exc:
        print(f"trinity-ai: {exc}", file=sys.stderr)
        code = 2
    raise SystemExit(code)
