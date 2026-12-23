import copy
import itertools
import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from trinity_planner import core as c
from trinity_planner.library import dashboard, guide, library, search
from trinity_planner.skills import FOLDERS, manage


class Planning(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.work = Path(temp.name).resolve()
        self.enterContext(patch.dict(os.environ, {"TRINITY_HOME": str(self.work / "profile")}))
        self.providers = c.config()

    def cli(self, *args, rc=0):
        result = subprocess.run(
            [sys.executable, "-m", "trinity_planner", *args],
            capture_output=True,
            encoding="utf-8",
            cwd=self.work,
            timeout=30,
        )
        self.assertEqual(result.returncode, rc, result.stderr)
        return result.stdout

    def test_all_subsets(self):
        count = 0
        for domain, level, mask in itertools.product(
            c.DOMAINS, c.LEVELS, itertools.product([False, True], repeat=3)
        ):
            ids = [k for k, ok in zip(self.providers, mask, strict=True) if ok]
            plan = c.route(self.providers, domain, level, ids)
            expected = (
                "pause"
                if not ids
                else "solo"
                if level == "simple"
                else "self-check"
                if len(ids) == 1
                else "parallel"
                if len(ids) == 3 and level == "parallel"
                else "pair"
            )
            self.assertEqual(plan["mode"], expected)
            jobs = plan["jobs"]
            self.assertTrue(all(j["id"] in ids for j in jobs))
            self.assertEqual(sum(j["role"] == "owner" for j in jobs), int(bool(ids)))
            if expected in ("parallel", "pair"):
                self.assertNotEqual(jobs[0]["id"], jobs[-1]["id"])
            count += 1
        self.assertEqual(count, 168)

    def test_only_exclude_strict(self):
        with patch.object(c, "detected", return_value=False):
            self.assertEqual(c.plan("code")["mode"], "pause")
            self.assertEqual(c.plan("code", only=["claude", "codex"])["mode"], "pair")
            self.assertEqual(c.plan("code", only=["claude"], strict=True)["mode"], "pause")
            self.assertEqual(c.plan("code", only=["claude"], exclude=["claude"])["mode"], "pause")
            self.assertRaises(ValueError, c.plan, "code", only=["typo"])

    def test_fallback_and_low(self):
        for k in self.providers:
            c.mark(k, "ready", 1)
        c.mark("codex", "low", 1)
        plan = c.plan("code", "parallel", strict=True)
        self.assertEqual(plan["mode"], "pair")
        self.assertTrue(all(j["id"] != "codex" for j in plan["jobs"]))
        c.mark("claude", "exhausted", 1)
        c.mark("agy", "offline", 1)
        self.assertEqual(c.plan("code", strict=True)["mode"], "self-check")
        c.mark("codex", "exhausted", 1)
        self.assertEqual(c.plan("code", only=["codex"])["mode"], "pause")

    def test_expiry_and_plan_change(self):
        with patch.object(c.time, "time", return_value=100):
            c.mark("codex", "ready", 1)
        with patch.object(c.time, "time", return_value=3699):
            self.assertEqual(c.inventory(self.providers)["codex"]["state"], "ready")
            self.providers["codex"]["plan"] = "changed"
            self.assertEqual(c.inventory(self.providers)["codex"]["state"], "unknown")
        with patch.object(c.time, "time", return_value=3700):
            self.assertEqual(c.inventory(c.config())["codex"]["state"], "unknown")
        self.assertRaises(ValueError, c.mark, "codex", "ready", 0)

    def test_other_provider_and_gate(self):
        fourth = copy.deepcopy(self.providers["claude"])
        fourth.update(name="Local", review=False, focus=["data"], domains=["data"], commands=[])
        self.providers["local"] = fourth
        c.write_json(c.home() / "config.json", {"schema": 1, "providers": self.providers})
        r = c.plan("data", "simple", only=["codex", "local"], risk=True)
        self.assertEqual(r["mode"], "self-check")
        self.assertTrue(r["warnings"])
        self.assertEqual(c.plan("code", only=["local"])["mode"], "pause")

    def test_reject_invalid_config(self):
        for key, value in [
            ("name", "</script>"),
            ("enabled", "yes"),
            ("commands", ["sh -c"]),
            ("domains", ["typo"]),
            ("focus", ["x", "x"]),
            ("token", "fake"),
        ]:
            sample = copy.deepcopy(self.providers)
            sample["agy"][key] = value
            self.assertRaises(ValueError, c.validate, {"schema": 1, "providers": sample})

    def test_cli_outside_source(self):
        self.cli("init", "--providers", "codex", "claude")
        self.cli("init", rc=2)
        self.assertFalse(c.config()["agy"]["enabled"])
        self.cli("plan", "business", "--strict", rc=3)
        self.cli("mark", "codex", "ready")
        self.assertIn("self-check", self.cli("brief", "code", "--strict"))
        self.assertEqual(json.loads(self.cli("doctor"))["guides"], 24)
        self.cli("read", "../config.json", rc=2)

    def test_static_public_export(self):
        self.providers["claude"]["plan"] = "Private sentinel"
        c.write_json(c.home() / "config.json", {"schema": 1, "providers": self.providers})
        public = dashboard()
        self.assertNotIn("Private sentinel", public)
        self.assertIn("Private sentinel", dashboard(c.config()))
        for marker in ("/*DATA*/", "@@BAY@@", "@@MARK@@", "/*APP*/", "/*STYLES*/", "/*FONTS*/"):
            self.assertNotIn(marker, public)
        self.assertIn("data:font/ttf", public)
        self.assertIn("data:image/svg+xml", public)
        self.cli("dashboard")
        self.cli("dashboard", rc=2)

    def test_export_vault(self):
        self.cli("export", "docs-export")
        base = self.work / "docs-export"
        graph = json.loads((base / "graph.json").read_text(encoding="utf-8"))
        self.assertEqual(set(graph["nodes"]), set(library()))
        self.assertEqual(
            graph["edges"], [[k, dest] for k, p in library().items() for dest in p["links"]]
        )
        handbook = (base / "HANDBOOK.md").read_text(encoding="utf-8")
        self.cli("export", "docs-export", rc=2)
        for key, page in library().items():
            path = base / "vault" / f"{key}.md"
            self.assertEqual(path.read_text(encoding="utf-8").strip(), page["body"])
            self.assertIn(page["body"], handbook)

    def test_guides_are_closed(self):
        self.assertEqual(len(library()), 24)
        self.assertTrue(all(set(p["links"]) <= library().keys() for p in library().values()))
        self.assertRaises(ValueError, guide, "../../any")
        self.assertRaises(ValueError, guide, "audit")
        self.assertEqual(search("handoff")[0]["id"], "handoff")
        self.assertTrue(all(r["id"] in library() for r in search("kuota")))

    def test_skills(self):
        with patch("pathlib.Path.home", return_value=self.work):
            for host in FOLDERS:
                path = Path(manage(host, "install")["target"])
                self.assertFalse(path.exists())
                manage(host, "install", True)
                self.assertRaises(FileExistsError, manage, host, "install", True)
                original = path.read_bytes()
                path.write_bytes(original + b"edit")
                self.assertRaises(ValueError, manage, host, "remove", True)
                path.write_bytes(original)
                manage(host, "remove", True)
                self.assertFalse(path.exists())

    def test_redirected_skill_path(self):
        with patch("pathlib.Path.home", return_value=self.work):
            target = self.work / "other"
            target.mkdir()
            if os.name == "nt":
                subprocess.run(
                    [
                        "powershell.exe",
                        "-NoProfile",
                        "-NonInteractive",
                        "-Command",
                        "New-Item -ItemType Junction -Path .agents -Target (Resolve-Path other).Path -ErrorAction Stop | Out-Null",
                    ],
                    cwd=self.work,
                    check=True,
                    timeout=30,
                )
            else:
                (self.work / ".agents").symlink_to(target, target_is_directory=True)
            self.assertRaises(ValueError, manage, "codex", "install", True)
