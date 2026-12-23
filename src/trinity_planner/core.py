"""Pure routing logic. No account probes or provider execution."""

from __future__ import annotations

import hashlib
import json
import os
import re
import shutil
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DOMAINS = {
    "code": "Software engineering",
    "research": "Riset akademik",
    "data": "Data dan engineering",
    "business": "Bisnis dan kompetisi",
    "creative": "Dokumen dan desain",
    "knowledge": "Manajemen pengetahuan",
    "automation": "Otomasi",
}
LEVELS = ("simple", "complex", "parallel")
STATES = ("ready", "low", "offline", "exhausted", "unknown")
KEY = re.compile(r"[a-z][a-z0-9_-]{0,31}")
FIELDS = {"name", "plan", "commands", "enabled", "review", "domains", "focus"}


def home() -> Path:
    location = Path(os.environ.get("TRINITY_HOME", Path.home() / ".trinity-planner")).expanduser()
    if not location.is_absolute():
        raise ValueError("TRINITY_HOME must be an absolute path")
    return location


def read_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def write_json(path: Path, obj):
    path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    fd, tmp = tempfile.mkstemp(dir=path.parent, prefix=".trinity-")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as fp:
            json.dump(obj, fp, ensure_ascii=False, indent=2)
            fp.write("\n")
        os.replace(tmp, path)
    finally:
        Path(tmp).unlink(missing_ok=True)


def validate(cfg):
    if (
        not isinstance(cfg, dict)
        or cfg.keys() != {"schema", "providers"}
        or type(cfg["schema"]) is not int
        or cfg["schema"] != 1
    ):
        raise ValueError("Expected schema 1 and a providers object")
    providers = cfg["providers"]
    if not isinstance(providers, dict) or not providers:
        raise ValueError("Define at least one provider (it can be disabled)")
    for key, v in providers.items():
        if (
            not KEY.fullmatch(key)
            or key in ("constructor", "prototype", "tostring")
            or not isinstance(v, dict)
            or v.keys() != FIELDS
        ):
            raise ValueError("Invalid provider ID or fields. See defaults.json")
        if any(type(v[k]) is not bool for k in ("enabled", "review")):
            raise ValueError(f"{key}: enabled and review must be booleans")
        for field in ("name", "plan"):
            if (
                not isinstance(v[field], str)
                or not re.fullmatch(r"[\w .+()/-]{1,60}", v[field])
                or not v[field].strip()
            ):
                raise ValueError(f"{key}: invalid {field}")
        for field in ("domains", "focus", "commands"):
            seq = v[field]
            if (
                not isinstance(seq, list)
                or not all(isinstance(i, str) for i in seq)
                or len(seq) != len(set(seq))
            ):
                raise ValueError(f"{key}: {field} must be an array of unique strings")
        if not set(v["focus"]) <= set(v["domains"]) <= DOMAINS.keys():
            raise ValueError(f"{key}: focus must be a subset of supported domains")
        if any(not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_.-]{0,63}", cmd) for cmd in v["commands"]):
            raise ValueError(f"{key}: commands must be bare executable names")
    return providers


def config():
    path = home() / "config.json"
    return validate(read_json(path if path.exists() else ROOT / "defaults.json"))


def fingerprint(p):
    return hashlib.sha256(json.dumps(p, sort_keys=True).encode()).hexdigest()


def mark(key, state, hours):
    providers = config()
    if key not in providers or state not in STATES or not 1 <= hours <= 24:
        raise ValueError("Use a known provider, a valid status and 1–24 hours")
    path = home() / "status.json"
    notes = read_json(path) if path.exists() else {}
    if not isinstance(notes, dict):
        raise ValueError("Invalid status file")
    notes[key] = {
        "state": state,
        "expires": int(time.time()) + 3600 * hours,
        "profile": fingerprint(providers[key]),
    }
    write_json(path, notes)


def detected(key, p):
    if any(shutil.which(cmd) for cmd in p["commands"]):
        return True
    if key == "agy":
        return (
            Path.home() / "AppData/Local/Programs/antigravity/Antigravity.exe"
        ).is_file() or Path("/Applications/Antigravity.app").is_dir()
    return False


def inventory(providers):
    path = home() / "status.json"
    notes = read_json(path) if path.exists() else {}
    if not isinstance(notes, dict):
        raise ValueError("Invalid status file")
    result = {}
    for key, p in providers.items():
        note = notes.get(key, {})
        if (
            not isinstance(note, dict)
            or type(note.get("expires", 0)) is not int
            or note.get("state", "unknown") not in STATES
        ):
            raise ValueError("Invalid status entry")
        valid = note.get("profile") == fingerprint(p) and note.get("expires", 0) > time.time()
        state = note.get("state", "unknown") if valid else "unknown"
        result[key] = {
            "enabled": p["enabled"],
            "detected": detected(key, p) if p["enabled"] else False,
            "plan": p["plan"],
            "state": state,
            "expires": note.get("expires") if valid else None,
        }
    return result


def route(providers, domain, level, available, low=(), risk=False):
    """Deterministic priority: reserve low quota, then focus, then profile order."""
    if domain not in DOMAINS or level not in LEVELS:
        raise ValueError("Unsupported task")
    eligible = [
        k
        for k, p in providers.items()
        if p["enabled"] and k in available and domain in p["domains"]
    ]
    eligible.sort(key=lambda k: (k in low, domain not in providers[k]["focus"]))
    jobs = []
    if not eligible:
        return {"mode": "pause", "jobs": []}
    lead = eligible[0]
    jobs.append({"id": lead, "role": "owner"})
    mode = "solo"
    if level != "simple" or risk:
        pool = [k for k in eligible[1:] if k not in low]
        reviewer = next((k for k in pool if providers[k]["review"]), None)
        if reviewer:
            mode = "pair"
            branch = next((k for k in pool if k != reviewer), None)
            if level == "parallel" and branch:
                jobs.append({"id": branch, "role": "evidence"})
                mode = "parallel"
            jobs.append({"id": reviewer, "role": "review"})
        else:
            mode = "self-check"
            jobs.append({"id": lead, "role": "self-check"})
    return {"mode": mode, "jobs": jobs}


def plan(domain, level="complex", only=None, exclude=(), risk=False, strict=False):
    providers = config()
    unknown = (set(only or []) | set(exclude)) - providers.keys()
    if unknown:
        raise ValueError("Unknown provider: " + ", ".join(sorted(unknown)))
    inv = inventory(providers)
    available = []
    blocked = {}
    for key, v in inv.items():
        state = v["state"]
        if not v["enabled"]:
            reason = "disabled"
        elif key in exclude or (only is not None and key not in only):
            reason = "filtered"
        elif domain not in providers[key]["domains"]:
            reason = "domain"
        elif state in ("offline", "exhausted"):
            reason = state
        elif state == "unknown" and strict:
            reason = "unconfirmed"
        elif state == "unknown" and not v["detected"] and only is None:
            reason = "not detected"
        else:
            available.append(key)
            continue
        blocked[key] = reason
    low = [k for k in available if inv[k]["state"] == "low"]
    result = route(providers, domain, level, available, low, risk)
    warnings = []
    if not result["jobs"]:
        warnings.append("Save a checkpoint and wait. No eligible provider.")
    if risk:
        warnings.append("Get explicit approval before any side effect.")
    if result["mode"] == "self-check":
        warnings.append("No independent reviewer.")
    for k in dict.fromkeys(j["id"] for j in result["jobs"]):
        if inv[k]["state"] == "unknown":
            warnings.append(f"{k}: verify account, quota, tool access and data permissions.")
        if k in low:
            warnings.append(f"{k}: low quota — limit work or defer.")
    return dict(domain=domain, level=level, **result, excluded=blocked, warnings=warnings)
