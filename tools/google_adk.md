# Google Agent Development Kit (ADK)

[Back to Home](../README.md)

Google's **Agent Development Kit (ADK)** is an open-source, code-first framework designed to simplify the end-to-end lifecycle of building, testing, evaluating, and deploying autonomous AI agents and multi-agent systems. Introduced at Google Cloud NEXT 2025, ADK takes a "software engineering" approach to AI — instead of just writing prompts, developers define clear agent roles, toolsets, memory state, and coordination logic.

---

## 🔑 Core Features & Concepts

### 1. Multi-Agent by Design
ADK is built with a multi-agent philosophy at its core:
- Build **hierarchies of specialized agents** that collaborate, delegate tasks, and maintain predictable workflows.
- Define clear roles, toolsets, and coordination patterns for each agent.

### 2. Model Agnostic
While optimized for **Gemini**, ADK supports a wide range of models through integrations like LiteLLM:
- OpenAI, Anthropic, Meta Llama, Mistral, and local models.

### 3. Rich Tool Ecosystem
Agents can be equipped with:
- **Pre-built tools:** Search, code execution, file management.
- **Custom tools:** Standard Python, TypeScript, Go, or Java functions.
- **Protocol Support:** Model Context Protocol (MCP) integration and third-party library connectors.

### 4. Lifecycle Management
ADK provides end-to-end support:
- **Build:** CLI and Web UI for local development, testing, and debugging.
- **Evaluate:** Built-in evaluation tools to test execution trajectories and response quality.
- **Deploy:** Seamless transition to production via **Vertex AI Agent Engine**, **Google Kubernetes Engine (GKE)**, or **Cloud Run**.

### 5. Advanced Runtime (ADK 2.x)
- **Graph-native workflows** for complex orchestration.
- **Resumable human-in-the-loop** execution.
- **State-based recovery** and enhanced observability.
- **Agent2Agent (A2A) protocol** for cross-framework interoperability.

---

## 🛠️ Step-by-Step Code Example: Google ADK Multi-Agent Pipeline

Build a multi-agent research pipeline using ADK in Python:

```python
from google.adk.agents import Agent, LlmAgent, SequentialAgent
from google.adk.tools import google_search, FunctionTool

# Define a custom tool
def summarize_findings(text: str) -> str:
    """Summarize research findings into bullet points."""
    return f"Summary of: {text[:100]}..."

summary_tool = FunctionTool(func=summarize_findings)

# Define specialized agents
researcher = LlmAgent(
    name="Researcher",
    model="gemini-2.0-flash",
    instruction="You are a senior research analyst. Search the web for the latest information on the given topic.",
    tools=[google_search],
)

writer = LlmAgent(
    name="Writer",
    model="gemini-2.0-flash",
    instruction="You are a skilled technical writer. Take the research findings and produce a polished report.",
    tools=[summary_tool],
)

# Compose into a sequential pipeline
pipeline = SequentialAgent(
    name="ResearchPipeline",
    sub_agents=[researcher, writer],
    description="A research and writing pipeline that finds facts and produces reports.",
)

# Run the pipeline (typically via ADK CLI or Runner)
# adk run ResearchPipeline --message "Latest trends in agentic AI 2026"
```

### Running Locally

```bash
# Install ADK
pip install google-adk

# Create a new agent project
adk create my_agent_project

# Run locally with the web UI
adk web
```

---

## 🔗 Resources & References

- **GitHub Repository:** [google/adk-python](https://github.com/google/adk-python)
- **Official Docs:** [Google ADK Documentation](https://google.github.io/adk-docs/)
- **Vertex AI Agent Engine:** [Cloud Deployment Guide](https://cloud.google.com/vertex-ai/generative-ai/docs/agent-engine/overview)
- **A2A Protocol:** [Agent2Agent Specification](https://github.com/google/A2A)

### Blogs & Tutorials
- **Medium:** [Building AI Agents with Google ADK — 2026 Edition](https://medium.com/codex/building-ai-agents-google-adk-2026) — Covers ADK v2 updates, unified context management, and multi-language support.
