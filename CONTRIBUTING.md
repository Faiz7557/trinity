# Contributing to TRINITY

Use synthetic tasks throughout. A useful issue includes the version, OS, minimal command, expected role assignments and observed output. Omit account names, real projects, private paths and credentials.

## Local checks

Create a fresh Python 3.11+ environment and run the following from the repository root.

```sh
python -m pip install -e ".[mcp]" build ruff
ruff check src tools tests
ruff format --check src tools tests
python -m unittest discover -s tests -v
python -m build
```

Run `python tools/check_bundle.py` with the path of your built wheel. To test the dashboard, install Playwright in the development environment, install its Chromium runtime with `python -m playwright install chromium` on Linux or macOS, and run `python tools/check_ui.py`. Windows uses installed Edge. The optional `--screenshots` flag regenerates the README previews with the bundled demo. Review screenshots before staging them.

## Change boundaries

- Keep routing pure. If the decision order changes, update both implementations, the documented example and browser parity tests.
- Edit only trusted public guides. Register new IDs in library.py and update guide-count checks. Link articles using double brackets. If a diagram source changes, update the reviewed rendering or let it fall back to text.
- Keep skills/trinity-planner/SKILL.md identical to src/trinity_planner/skill/SKILL.md. The first supports direct distribution and the second ships in the wheel.
- Make dependency changes explicit. Ship new font licenses alongside assets. For a UI change include desktop and narrow-screen evidence.
- Review the tracked file list, wheel and source archive. Keep any package-index upload, release publication and enabling external services separate from tests.

See [architecture](docs/architecture.md), [security](SECURITY.md) and [third-party notices](THIRD_PARTY.md).
