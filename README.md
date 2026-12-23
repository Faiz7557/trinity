<p align="center"><img src="src/trinity_planner/web/mark.svg" width="64" alt="TRINITY"></p>

# TRINITY

**Choose an owner, a reviewer, and a fallback for AI-assisted work.** TRINITY is a local planner for Antigravity, Claude Code, Codex, and tools you register yourself.

[Bahasa Indonesia](README.id.md) · [Setup and examples](docs/guide.md) · [Agent skill](skills/trinity-planner/SKILL.md) · [MCP](docs/mcp.md) · [Security](SECURITY.md)

Suppose you have two tools left, one file to edit and one result to verify.

```sh
trinity-ai plan code complex --only claude codex
```

With the default profile, Codex owns the change and Claude Code checks the original requirements. If Claude is marked unavailable, the plan switches to a separate self-check and warns that the result lacks independent review. A plan is a recommendation. TRINITY never launches an AI, sends your prompt, or spends credits.

![Work planner showing the owner, reviewer, and copyable command](docs/home.png)

## Run it

Use Python 3.11 or newer. Clone the repository and create a virtual environment.

```sh
git clone https://github.com/Faiz7557/trinity.git
cd trinity
python -m venv .venv
```

Activate it with `.venv\Scripts\Activate.ps1` in Windows PowerShell or `source .venv/bin/activate` on macOS and Linux. If your Python command is `python3`, use it to create the environment.

```sh
python -m pip install .
trinity-ai doctor
trinity-ai dashboard
```

Open `dashboard.html` locally. No server or AI account is required. The first install may download dependencies. The CLI, dashboard and guide search work offline afterward. The CLI and contributor docs use English. The dashboard, playbooks and prompt library use Indonesian.

**Prefer a skill only?** [Open the standalone SKILL.md](skills/trinity-planner/SKILL.md). Its manual fallback runs without Python. For a local launcher, preview `trinity-ai skill install codex` before adding `--apply`.

## Try a real workflow

| Goal | Command |
|---|---|
| Set up a two-provider profile once | `trinity-ai init --providers claude codex` |
| See what's detected | `trinity-ai status` |
| Temporarily exclude a provider | `trinity-ai mark claude exhausted --hours 2` |
| Confirm a working provider | `trinity-ai mark codex ready` |
| Require confirmed availability | `trinity-ai brief research complex --strict` |
| Find a checkpoint template | `trinity-ai search handoff` |
| Export the Markdown vault and graph | `trinity-ai export trinity-library` |

Use `trinity-ai --help` for the full command list. The default dashboard is a **simulation** with built-in examples. A private snapshot can be generated with `trinity-ai dashboard --profile --output my-plan.html`. Do not share that file.

## How it decides

| Eligible tools | Typical choice |
|---|---|
| None | Pause and save a checkpoint. The CLI returns exit code 3. |
| One | Solo for simple work. A second check for complex work. |
| Two | One writer and a reviewer when review is requested and possible. |
| Three or more | Add a separate evidence branch for parallel tasks if capacity permits. |

The planner checks domain support and exclusions first. It protects low-quota tools, then applies your focus preferences and configuration order. It has no live entitlement or quota telemetry. Limits, login, billing and permissions must be checked in the relevant client. See [the decision rules](docs/guide.md#routing).

## Explore the library

Browse 24 connected guides, six prompt templates, and seven task domains. Follow incoming and outgoing references or select a ranked guide to explore its neighborhood.

![Knowledge map showing links to and from the routing guide](docs/graph.png)

- [Engineering](src/trinity_planner/guides/code.md) · [Research](src/trinity_planner/guides/research.md) · [Data](src/trinity_planner/guides/data.md) · [Business](src/trinity_planner/guides/business.md)
- [Documents and design](src/trinity_planner/guides/creative.md) · [Knowledge management](src/trinity_planner/guides/knowledge.md) · [Automation](src/trinity_planner/guides/automation.md)
- [Prompt library](src/trinity_planner/guides/prompts.md) · [Provider references](src/trinity_planner/guides/sources.md) · [How to contribute](CONTRIBUTING.md)

## Project status

Early release, version 0.1.0. Windows smoke tests and browser checks cover local behavior. Host integrations depend on the installed version and policies. The default roles are editable examples, with no provider ranking implied. This is an independent project with no affiliation to the named vendors.

See [release notes](CHANGELOG.md) and [third-party notices](THIRD_PARTY.md).

## License

TRINITY code and documentation are released under the [MIT License](LICENSE). Bundled fonts retain their [individual licenses](THIRD_PARTY.md).
