# Security and privacy

Use the latest reviewed source. Do not post private data in issues or pull requests. For a suspected security issue use GitHub private vulnerability reporting if enabled. Otherwise request a private contact from the maintainer without disclosing details publicly.

## Boundaries

- Core planning is local. Command detection checks for executable names. It does not run those executables, read credentials or discover live account limits.
- The default dashboard includes bundled examples. Treat a profile export, local state, CLI output and project-specific handoffs as private. The browser may store a theme preference. Prompt text is kept in the current page and enters the clipboard only when copied.
- Use a private directory for TRINITY_HOME. Keep configuration, terminal logs, exported HTML, screenshots of real accounts, and credentials out of version control. Local state is not encrypted.
- The host decides what tools may run and where data goes. A plan, skill or review flag does not grant permissions.
- Skill modification is opt-in. Check host discovery paths before applying, and remove an unchanged skill before upgrading. Do not bypass host restrictions to expose the library.
- Review bundled Markdown, JavaScript, plugins and package updates as executable supply-chain inputs. Follow external references manually. Optional MCP tools only return bundled guidance.

If sensitive data is accidentally published, treat it as exposed and contact the relevant service for remediation. Do not include the data in a report.
