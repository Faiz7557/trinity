"""Optional stdio tool surface exposing only public, bundled documentation."""

from .library import guide, search


def create_server():
    from mcp.server.fastmcp import FastMCP
    from mcp.types import ToolAnnotations

    server = FastMCP("trinity-planner")
    readonly = ToolAnnotations(readOnlyHint=True, destructiveHint=False, openWorldHint=False)

    @server.tool(annotations=readonly)
    def trinity_search(query: str) -> list[dict]:
        """Find up to six bundled TRINITY articles by keyword."""
        if not 1 <= len(query) <= 160:
            raise ValueError("Use 1–160 characters")
        return search(query)

    @server.tool(annotations=readonly)
    def trinity_read(id: str) -> str:
        """Read one bundled TRINITY guide by exact ID."""
        return guide(id)

    return server
