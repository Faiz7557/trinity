# Optional documentation server

The optional integration uses the [official MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk) over stdio. Use it only when your client can launch a trusted local process. It does not listen on a network port.

## Install and inspect

In a dedicated environment, from the repository root, run

```sh
python -m pip install ".[mcp]"
python -c "import sys; print(sys.executable)"
```

Replace the example interpreter below with that absolute path. On Windows, use forward slashes or escaped backslashes. Do not copy the examples over a whole configuration. Back up the config and merge one entry after reviewing the scope.

### JSON host example

```json
{
  "mcpServers": {
    "trinity-planner": {
      "command": "/absolute/path/to/venv/bin/python",
      "args": ["-I", "-m", "trinity_planner", "mcp"]
    }
  }
}
```

### TOML host example

```toml
[mcp_servers.trinity-planner]
command = "/absolute/path/to/venv/bin/python"
args = ["-I", "-m", "trinity_planner", "mcp"]
```

Use the current client instructions for [Claude Code](https://code.claude.com/docs/en/mcp), [Antigravity](https://antigravity.google/docs/mcp/) or [Codex](https://developers.openai.com/codex/mcp/). The `-I` flag avoids importing a project-local package instead of the installed distribution.

## Acceptance test

1. List tools. Expect `trinity_search` and `trinity_read`.
2. Search with `{"query":"handoff"}`, then read `{"id":"handoff"}`.
3. A request for `{"id":"audit"}` should fail. Only the fixed public guide IDs are accepted.
4. If the process will not launch, check the absolute interpreter path and the optional dependency. An idle terminal is expected for a server waiting for stdio. Remove the client entry to stop using it.

The tools cannot write files, read provider profiles, fetch URLs or run a provider. The host controls how returned text is shared. Do not put sensitive text into queries.
