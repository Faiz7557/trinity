# Architecture

```mermaid
flowchart LR
  Default[Bundled defaults] --> Plan
  Profile[Optional user config] --> Plan
  Status[Manual status with expiry] --> Plan
  Paths[Presence checks] --> Plan
  Plan[Deterministic planner] --> Brief[JSON or human brief]
  Guides[Bundled Markdown allowlist] --> Brief
  Guides --> MCP[Read-only stdio tools]
  Guides --> UI[Offline HTML]
  Default --> UI
  Profile -. explicit profile export .-> UI
```

The CLI provides the orchestration boundary. It recommends roles and verification steps, leaving execution and approval to the user or host. There is no provider subprocess and no scheduled background job.

| Module | Responsibility |
|---|---|
| `core.py` | Validate provider records, check optional command presence, apply expiring notes and choose roles |
| `library.py` | Resolve only allowed guide IDs, build backlinks and render a self-contained dashboard |
| `skills.py` | Preview changes and create or remove one known file |
| `server.py` | Optional SDK integration, limited to search and read |
| `web/app.js` | Browser simulation, knowledge graph, local prompt editing and charts |

The dashboard models user-selected candidates at normal capacity. The CLI also considers local detection and temporary status. Tests compare the simulated and Python plans for seven domains, three task modes and eight provider subsets. These checks establish agreement between implementations. They do not measure provider quality.

The guide library is trusted source code. HTML exports store an escaped JSON payload and use local fonts, CSS and SVG. Review all guide changes before building. Do not use this renderer as a converter for untrusted input.
