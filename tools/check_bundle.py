"""Check the contents of a wheel and the two copies of the skill."""

import sys
from pathlib import Path, PurePosixPath
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]


def check(wheel):
    with ZipFile(wheel) as z:
        files = [PurePosixPath(i) for i in z.namelist()]
        for p in files:
            if p.is_absolute() or ".." in p.parts or len(p.parts) < 2:
                raise ValueError("Unexpected archive path")
            first = p.parts[0]
            if first.startswith("trinity_planner-") and first.endswith(".dist-info"):
                continue
            if first != "trinity_planner":
                raise ValueError(f"Unexpected archive member {p}")
            ok = (len(p.parts) == 2 and (p.suffix == ".py" or p.name == "defaults.json")) or (
                len(p.parts) == 3
                and (
                    (p.parts[1] == "guides" and p.suffix == ".md")
                    or (
                        p.parts[1] == "web"
                        and p.suffix in {".html", ".js", ".css", ".ttf", ".txt", ".svg"}
                    )
                    or p.as_posix() == "trinity_planner/skill/SKILL.md"
                )
            )
            if not ok or p.name in {"config.json", "status.json", "audit.md", "inventory.json"}:
                raise ValueError(f"Unexpected file in wheel: {p}")
        assert sum(p.parts[1] == "guides" and p.suffix == ".md" for p in files) == 24
        assert (
            z.read("trinity_planner/skill/SKILL.md")
            == (ROOT / "skills/trinity-planner/SKILL.md").read_bytes()
        )
        license_path = next(p for p in files if p.parts[1:] == ("licenses", "LICENSE"))
        assert (
            z.read(str(license_path)).splitlines() == (ROOT / "LICENSE").read_bytes().splitlines()
        )
        for family in ("Outfit", "InstrumentSans", "DMMono"):
            assert b"Open Font License" in z.read(f"trinity_planner/web/{family}-OFL.txt")
    print("Checked wheel layout, guide count, MIT and font licenses, and skill parity.")


if __name__ == "__main__":
    check(sys.argv[1])
