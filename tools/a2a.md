# Agent2Agent (A2A) Protocol

[Back to Home](../README.md)

The **Agent2Agent (A2A) Protocol** is an open-source standard originally introduced by Google in April 2025 and donated to the **Linux Foundation** for neutral governance. It enables interoperability, communication, and task delegation between independent AI agent systems — regardless of framework, vendor, or infrastructure. The core specification reached **v1.0** in April 2026.

---

## 🔑 Core Features & Concepts

### 1. The Problem A2A Solves
While MCP connects agents to **tools and data**, A2A connects **agents to other agents**. It enables a planning agent to discover and delegate work to specialized sub-agents across different frameworks and organizations.

### 2. A2A vs MCP — Complementary, Not Competing

| Protocol | Connects | Purpose |
|----------|----------|---------|
| **MCP** | Agent ↔ Tools/Data | "How does my agent use this API or database?" |
| **A2A** | Agent ↔ Agent | "How does my agent delegate work to another agent?" |

Together they form the two foundational layers of the agentic protocol stack.

### 3. Agent Cards — Discovery Mechanism
The central discovery mechanism in A2A:
- A JSON document exposed at `/.well-known/agent-card.json` (following RFC 8615).
- Describes the agent's **identity, capabilities, skills, communication methods, and security requirements**.
- Allows clients to discover and understand what an agent can do before interacting.

### 4. Task Lifecycle
A2A defines a complete task lifecycle:
- **Initiate** → **Track** → **Stream Updates** → **Complete**
- Supports **asynchronous execution** for long-running operations.
- **Server-Sent Events (SSE)** for real-time streaming updates.

### 5. Modality-Agnostic Communication
The protocol supports exchanging various content types via "Parts":
- `TextPart` — plain text messages
- `FilePart` — file references via URIs
- `DataPart` — structured JSON data
- Agents don't need to share internal logic or memory.

### 6. Wire Format & Security
- **JSON-RPC 2.0** over **HTTP(S)**.
- Enterprise-grade authentication: **OAuth 2.0**, API keys, mTLS.
- Audit trails for all task delegations.

### 7. Massive Adoption
- **150+ participating organizations** by April 2026.
- Production deployments in Azure AI Foundry, Amazon Bedrock, Google Vertex AI.
- Official SDKs: Python, Go, JavaScript/TypeScript.

---

## 🛠️ How A2A Works: Agent Discovery and Task Delegation

```
┌──────────────┐     1. Discover      ┌──────────────┐
│              │────────────────────▶  │  Agent Card  │
│  Client /    │     (GET /.well-     │  (JSON doc)  │
│  Planning    │      known/agent-    └──────┬───────┘
│  Agent       │      card.json)            │
│              │                            │ 2. Parse
│              │◀───────────────────────────┘  capabilities
│              │
│              │     3. Send Task     ┌──────────────┐
│              │────────────────────▶ │   Remote     │
│              │  (JSON-RPC / HTTP)   │   Agent      │
│              │                      │   (Worker)   │
│              │◀──────────────────── │              │
│              │  4. Stream results   └──────────────┘
└──────────────┘     (SSE / JSON)
```

### Example: Agent Card (JSON)

```json
{
  "name": "Research Assistant",
  "description": "An agent that searches the web and summarizes findings on any topic.",
  "version": "1.0.0",
  "url": "https://research-agent.example.com",
  "capabilities": {
    "streaming": true,
    "pushNotifications": false
  },
  "skills": [
    {
      "id": "web-research",
      "name": "Web Research",
      "description": "Search the web for information on a given topic and produce a summary.",
      "inputModes": ["text"],
      "outputModes": ["text"]
    }
  ],
  "authentication": {
    "schemes": ["bearer"]
  }
}
```

### Example: Sending a Task (Python)

```python
import httpx

# Discover the remote agent
agent_card = httpx.get("https://research-agent.example.com/.well-known/agent-card.json").json()

# Send a task
task_request = {
    "jsonrpc": "2.0",
    "method": "tasks/send",
    "id": "task-001",
    "params": {
        "message": {
            "role": "user",
            "parts": [
                {"type": "text", "text": "Research the latest developments in agentic AI protocols in 2026."}
            ]
        }
    }
}

response = httpx.post(agent_card["url"] + "/a2a", json=task_request)
print(response.json())
```

---

## 🔗 Resources & References

- **Official Specification:** [a2a-protocol.org](https://a2a-protocol.org/)
- **GitHub Repository:** [google/A2A](https://github.com/google/A2A)
- **Python SDK:** [a2aproject/a2a-python](https://github.com/a2aproject/a2a-python)
- **Go SDK:** [a2aproject/a2a-go](https://github.com/a2aproject/a2a-go)
- **Google Blog Announcement:** [Announcing A2A Protocol](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/)

### Blogs & Tutorials
- **Medium:** [Getting Started with Google A2A](https://medium.com/@googlecloud/getting-started-with-a2a-protocol) — Multi-agent UI with LangGraph, CrewAI, and ADK communicating via A2A.
- **Medium:** [A2A from Scratch](https://medium.com/@a2a-protocol/a2a-from-scratch-build-agents-and-orchestrator) — Build two agents and an orchestrator from scratch using the Python SDK.
- **dev.to:** [Complete Guide: Agent2Agent Protocol](https://dev.to/google/complete-guide-agent2agent-a2a-protocol) — Architecture, Agent Cards, and cross-framework communication.
