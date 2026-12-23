"""Preview by default. Only a single, known SKILL.md can be added or removed."""

from pathlib import Path

from .core import ROOT

FOLDERS = {"codex": ".agents/skills", "claude": ".claude/skills", "agy": ".gemini/config/skills"}


def manage(host, action, apply=False):
    home = Path.home().resolve()
    root = home / FOLDERS[host]
    folder = root / "trinity-planner"
    path = folder / "SKILL.md"
    if path.resolve() != path or not path.resolve().is_relative_to(home):
        raise ValueError("Refusing linked skill path")
    body = (ROOT / "skill" / "SKILL.md").read_bytes()
    if action == "install":
        if folder.exists():
            raise FileExistsError("Skill directory already exists. No change.")
        if apply:
            folder.mkdir(parents=True, exist_ok=False)
            with path.open("xb") as f:
                f.write(body)
    elif action == "remove":
        if not path.is_file() or path.read_bytes() != body:
            raise ValueError("Missing or modified skill. No change.")
        if apply:
            path.unlink()
            if not any(folder.iterdir()):
                folder.rmdir()
    else:
        raise ValueError("Invalid action")
    return {"action": action, "applied": apply, "target": str(path)}
