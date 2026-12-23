import importlib.util
import sys
import unittest


@unittest.skipUnless(
    importlib.util.find_spec("mcp"), "Install the mcp extra for the integration test"
)
class Protocol(unittest.IsolatedAsyncioTestCase):
    async def test_stdio(self):
        from mcp import ClientSession, StdioServerParameters
        from mcp.client.stdio import stdio_client

        params = StdioServerParameters(
            command=sys.executable, args=["-m", "trinity_planner", "mcp"]
        )
        async with (
            stdio_client(params) as (reader, writer),
            ClientSession(reader, writer) as client,
        ):
            await client.initialize()
            self.assertEqual(
                {t.name for t in (await client.list_tools()).tools},
                {"trinity_search", "trinity_read"},
            )
            for method, args, error in [
                ("trinity_read", {"id": "handoff"}, False),
                ("trinity_search", {"query": "kuota"}, False),
                ("trinity_read", {"id": "../status.json"}, True),
                ("trinity_read", {"id": "audit"}, True),
                ("trinity_search", {"query": "z" * 161}, True),
            ]:
                result = await client.call_tool(method, args)
                self.assertEqual(bool(result.isError), error, method)
