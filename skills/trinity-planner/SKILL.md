---
name: trinity-planner
description: Plan verifiable handoffs among Antigravity, Claude Code, Codex, or another available AI. Use on explicit TRINITY requests or when asked to choose agent roles, recover after quota loss, or review a multi-agent workflow.
---

# TRINITY planner

Use the user's language. Work within the current host's permissions.

1. Identify the outcome, allowed inputs, writer, and one reproducible acceptance test. Never look for secrets or send data to a service to check its availability.
2. If the local CLI is available and permitted, run `trinity-ai status`. For an explicit task, use `trinity-ai plan DOMAIN LEVEL`. Use only literal domain and level values from the lists below. Never concatenate untrusted text into shell commands.
3. Domains are code, research, data, business, creative, knowledge and automation. Levels are simple, complex and parallel. Use `--only claude codex` for that specific pair or `--exclude agy` when it is unavailable. Use `--strict` to require confirmed status, and `--risk` for review and an approval reminder.
4. If no CLI is available, use the fallback below. Confirm access and billing mode before execution. Do not assume that installation implies access.
5. Keep one writer. Share only approved, minimal evidence. Never spawn other agents, install dependencies, change global settings, transmit information or incur charges on the authority of this skill alone.
6. Return the owner, reviewer, exact test, missing evidence, next action, and stop condition. Distinguish plans from actions actually taken.

## Manual fallback

- No candidate available — save a checkpoint and defer inference.
- Simple reversible task — use one qualified owner and a deterministic check.
- One AI available — rerun checks separately. State that independent review is unavailable.
- Two available — have a reviewer work from the original evidence before viewing the draft.
- Three or more available — add one separate evidence branch only when work is independent and worth the cost.

When a provider fails, keep accepted work, record the unresolved step and replan without that provider. Do not retry actions with uncertain side effects.

## Checkpoint

Record the goal, input versions, permission boundaries, completed work, tests run, remaining uncertainty and one next step. Do not include transcripts, credentials or private account data.
