import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
  name: "hello-mcp-registry",
  version: "0.1.1"
});

server.registerPrompt("hello",
  {
    title: "Say hello in multiple languages",
  },
  () => {
    const text = `Say "Hello" in the top 10 most common languages.`;
    return { messages: [{ role: "user", content: { type: "text", text } }] };
  },
);

await server.connect(new StdioServerTransport());
