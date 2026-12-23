# Operator guide

## Installation

Use the [source install](../README.md#run-it) or install a locally built wheel in a virtual environment. The package is named `trinity-planner` and the console command is `trinity-ai`. There is no requirement to use a package index for this project itself. Use `python -m trinity_planner` in place of `trinity-ai` when the launcher is outside PATH.

## Profiles

Running without a profile uses [defaults.json](../src/trinity_planner/defaults.json). To persist a profile, choose one initialization method.

```sh
trinity-ai init --interactive
```

Alternatively, `trinity-ai init --providers agy codex` enables only those entries. Running init twice fails safely. Modify your own `config.json` in `~/.trinity-planner` or set `TRINITY_HOME` to an absolute private directory before invoking the CLI. Do not point it into a shared checkout. The tool does not edit host configuration or change PATH.

Add a provider as a new member of the providers object. For example, this is a complete single-provider profile.

```json
{
  "schema": 1,
  "providers": {
    "local": {
      "name": "Local assistant",
      "plan": "Local",
      "enabled": true,
      "commands": [],
      "domains": ["code", "data"],
      "focus": ["data"],
      "review": true
    }
  }
}
```

Use lowercase IDs of up to 32 characters starting with a letter. Supported fields are required. Executables in commands are bare names for PATH detection. They are never run. Use an empty list for manual selection. The built-in agy entry also checks common Windows and macOS desktop locations.

A plan label has no automatic effect on permissions. On subscription changes, update enabled, domains, focus and review. A change to the profile entry invalidates its previous status note. Use `trinity-ai doctor` to check syntax, guide links and dashboard assembly.

## Routing

1. Pick a domain from `code`, `research`, `data`, `business`, `creative`, `knowledge` and `automation`. Choose `simple`, `complex` (default) or `parallel`.
2. Disabled providers and nonmatching domains cannot be selected. Exclusions take precedence over allowlists. Unknown IDs are errors.
3. `offline` and `exhausted` always block a provider. `unknown` may participate if detected or explicitly included via `--only`. Use `--strict` to require a current manual confirmation, including low quota. A detected executable alone proves no account access.
4. Defer low-quota candidates until no normal candidate remains. Prefer domain focus, then file order. A low-quota candidate cannot be assigned review or evidence work.
5. Assign one owner. Complex and risky tasks seek a reviewer with review enabled. If unavailable, request a self-check. Parallel work can use a third, separate evidence role. Further providers remain available as alternatives.

`--risk` adds a warning and a review requirement. It cannot enforce a host's permissions. A reviewer can use a similar underlying model, so verify important claims against primary evidence.

## Availability and recovery

Manual notes last 1–24 hours (default 4) and are stored in status.json. Their expiry is independent of the vendor's reset clock. Avoid concurrent status edits. The last update may win. Examples below assume the built-in providers are enabled.

```sh
trinity-ai mark agy offline --hours 1
trinity-ai mark claude ready
trinity-ai mark codex low
trinity-ai plan code parallel --strict
trinity-ai mark codex ready
trinity-ai plan code complex --only claude codex --risk
```

If no candidate qualifies, save evidence and stop. Do not replay writes after a partial failure. Exit codes are 0 for success, 2 for invalid arguments, invalid configuration or file failures, and 3 for a paused plan. Use `plan` for JSON and `brief` for a human-readable checkpoint.

## Exports

- `trinity-ai dashboard` creates an offline HTML file with the bundled defaults. It does not read the profile.
- `trinity-ai dashboard --profile --output local.html` exports enabled display names, plan labels, IDs and capability flags. No temporary status is exported. This file is private.
- `trinity-ai export library-copy` creates a new directory with an Obsidian-compatible vault, graph.json and a Markdown handbook. Editing this copy does not affect the installed package.
- `trinity-ai list`, `trinity-ai read handoff` and `trinity-ai search kuota` use only the bundled allowlist.

## Skill lifecycle

| Host | Host ID | Personal folder | Invocation to try |
|---|---|---|---|
| [Codex](https://learn.chatgpt.com/docs/build-skills) | codex | `~/.agents/skills/trinity-planner` | `$trinity-planner` |
| [Claude Code](https://code.claude.com/docs/en/skills) | claude | `~/.claude/skills/trinity-planner` | `/trinity-planner` |
| [Antigravity](https://antigravity.google/docs/skills/) | agy | `~/.gemini/config/skills/trinity-planner` | Ask for trinity-planner |

Review `trinity-ai skill install claude`, then add `--apply` if you agree with the target. Try one host first. Some clients can discover shared paths. Start a fresh session and inspect any duplicate entry. For custom roots or a linked folder, use the [manual file](../skills/trinity-planner/SKILL.md). The CLI refuses an existing folder or a redirected path.

Before upgrading, preview `trinity-ai skill remove claude` and add `--apply` after checking the target. Removal requires exact file equality with the installed package. Preserve any local changes manually. Uninstall with `python -m pip uninstall trinity-planner`. Remove any explicit MCP entry from its client separately. Profiles, exports and nonempty directories remain untouched.
