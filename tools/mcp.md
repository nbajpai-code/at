# Model Context Protocol (MCP)

[Back to Home](../README.md)

The **Model Context Protocol (MCP)** is an open standard originally introduced by Anthropic in November 2024 and donated to the **Linux Foundation's Agentic AI Foundation** in December 2025. It standardizes how AI applications (clients) connect to external data sources and tools (servers) — solving the "N×M" integration problem by providing a universal interface.

---

## 🔑 Core Features & Concepts

### 1. The Problem MCP Solves
Before MCP, connecting N AI models to M data sources required unique, bespoke connectors for each combination. MCP reduces this to an **N+M model** — one integration works across all MCP-compliant platforms.

### 2. Three Core Primitives
MCP defines three standardized primitives for agent-tool interaction:

| Primitive | Purpose | Example |
|-----------|---------|---------|
| **Resources** | Allow AI to **read data** | Files, logs, database responses |
| **Tools** | Executable **functions** the AI can call | API calls, database queries, workflow triggers |
| **Prompts** | Templated **messages and workflows** | Standardized instructions for common tasks |

### 3. 2026 Specification: Stateless Architecture
The July 2026 specification introduced a major architectural shift:
- **Stateless request/response protocol** — eliminates sessions and handshakes.
- **Serverless-friendly** — servers can run in environments like Cloudflare Workers without sticky connections.
- **Header-based routing** — `Mcp-Method` and `Mcp-Name` HTTP headers enable load balancing and gateway authorization.

### 4. New Agentic Primitives
- **Tasks:** Enable autonomous, long-running agent work.
- **Multi Round-Trip Requests (MRTR):** Support complex multi-step agentic interactions.

### 5. Transport & Wire Format
- Built on **JSON-RPC 2.0** message format.
- Supports **HTTP(S)** and **stdio** transports.
- Tier 1 SDKs in: TypeScript, Python, Go, Java, Kotlin, C#, PHP, Ruby, Rust, Swift.

### 6. Massive Adoption
As of 2026: **100M+ SDK downloads/month** with support from AWS, Google, Microsoft, OpenAI, and hundreds of enterprise vendors.

---

## 🛠️ How MCP Works: Client-Server Architecture

```
┌─────────────────────────────────────────────┐
│                  AI Application              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │MCP Client│  │MCP Client│  │MCP Client│  │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  │
└───────┼──────────────┼──────────────┼────────┘
        │              │              │
        ▼              ▼              ▼
  ┌──────────┐  ┌──────────┐  ┌──────────┐
  │MCP Server│  │MCP Server│  │MCP Server│
  │(Database)│  │(File Sys)│  │(Web API) │
  └──────────┘  └──────────┘  └──────────┘
```

### Example: Defining an MCP Tool Server (Python)

```python
from mcp.server import Server, Tool

server = Server("weather-service")

@server.tool("get_weather")
async def get_weather(city: str) -> str:
    """Get current weather for a city."""
    # Call weather API
    return f"Weather in {city}: 72°F, sunny"

@server.tool("get_forecast")
async def get_forecast(city: str, days: int = 5) -> str:
    """Get weather forecast for a city."""
    return f"{days}-day forecast for {city}: Mostly sunny"

# Start the server
if __name__ == "__main__":
    server.run()
```

---

## 🔗 Resources & References

- **Official Specification:** [modelcontextprotocol.io](https://modelcontextprotocol.io/)
- **GitHub Organization:** [modelcontextprotocol](https://github.com/modelcontextprotocol)
- **Python SDK:** [modelcontextprotocol/python-sdk](https://github.com/modelcontextprotocol/python-sdk)
- **TypeScript SDK:** [modelcontextprotocol/typescript-sdk](https://github.com/modelcontextprotocol/typescript-sdk)
- **Agentic AI Foundation:** [Linux Foundation AAIF](https://www.linuxfoundation.org/press/linux-foundation-launches-agentic-ai-initiative)

### Blogs & Tutorials
- **Medium:** [MCP: The Complete Engineering Guide](https://medium.com/@rishabkumar/model-context-protocol-mcp-the-complete-engineering-guide) — Deep dive into architecture, internals, and production-grade use cases.
- **Medium:** [MCP Foundations: A Practical Guide for Software Engineers](https://medium.com/@netraprasadneupane/mcp-foundations-a-practical-guide-for-software-engineers) — Clears up common misconceptions with practical implementation tips.
- **dev.to:** [Building Your First MCP Server: A Beginner's Guide](https://dev.to/debs_obrien/building-your-first-mcp-server-a-beginners-tutorial-5fag) — TypeScript tutorial with VS Code and GitHub Copilot integration.
- **dev.to:** [Build Your First MCP Server in Python in 10 Minutes](https://dev.to/vertexaisearch/build-your-first-mcp-server-in-python-in-10-minutes-3e19) — FastMCP library quick start.
- **dev.to:** [Building Custom MCP Servers: Production-Grade Guide](https://dev.to/vertexaisearch/building-custom-mcp-servers-a-developers-guide-to-production-grade-ai-agent-tools-46e3) — OAuth 2.1, Streamable HTTP, error handling.
