# Microsoft Agent Framework (MAF)

[Back to Home](../README.md)

The **Microsoft Agent Framework** is Microsoft's unified, production-grade successor to both AutoGen 0.4 and Semantic Kernel Agents. It combines the simple, flexible agent abstractions of AutoGen with the robust enterprise features of Semantic Kernel — type safety, session-based state management, middleware, and extensive telemetry. It reached **GA (v1.0) in April 2026**.

---

## 🔑 Core Features & Concepts

### 1. Graph-Based Multi-Agent Orchestration
MAF provides native support for complex, graph-based workflows:
- **Team-based agent collaboration** with supervisor and worker patterns.
- **Checkpointing** for long-running tasks — agents can resume after interruptions.
- **Human-in-the-loop** patterns for approval gates and manual review steps.

### 2. Agent Harness
A production-ready "harness" layer that handles:
- **Shell / filesystem access** — agents can interact with the host system safely.
- **Automatic context compaction** — prevents token overflow in long conversations.
- **Session-scoped memory** — persistent state within and across agent sessions.

### 3. MCP Integration
Built-in support for the **Model Context Protocol (MCP)**:
- Agents discover and use skills dynamically from third-party MCP servers.
- No need to redeploy applications when adding new capabilities.

### 4. OpenTelemetry Observability
Full production telemetry:
- Trace agent decision paths, tool invocations, and state transitions.
- Compatible with standard observability stacks (Jaeger, Grafana, Azure Monitor).

### 5. GitHub Copilot Integration
Use GitHub Copilot as an execution engine for your agents — providing access to coding-oriented capabilities directly within agent workflows.

### 6. Cross-Language Consistency
Unified programming model across **.NET** and **Python**:
- Same concepts, same APIs, regardless of language.

---

## 🛠️ Step-by-Step Code Example: Microsoft Agent Framework in Python

Build a collaborative agent team:

```python
from microsoft.agents import Agent, AgentRuntime, TeamAgent
from microsoft.agents.tools import PythonCodeExecutor

# Define specialized agents
code_writer = Agent(
    name="CodeWriter",
    instructions="""You are a Python developer. Write clean, well-documented code
    based on the specification provided. Always include type hints and docstrings.""",
    model="gpt-4o",
    tools=[PythonCodeExecutor()],
)

code_reviewer = Agent(
    name="CodeReviewer",
    instructions="""You are a senior code reviewer. Review the code for:
    - Correctness and edge cases
    - Performance considerations
    - Security vulnerabilities
    Provide specific, actionable feedback.""",
    model="gpt-4o",
)

# Create a team with a supervisor pattern
dev_team = TeamAgent(
    name="DevelopmentTeam",
    agents=[code_writer, code_reviewer],
    strategy="round_robin",
    max_rounds=4,
    termination_condition="The code review passes with no critical issues.",
)

# Run the team
runtime = AgentRuntime()
result = runtime.run(
    dev_team,
    task="Write a Python function that implements binary search on a sorted list, then review it."
)
print(result.final_output)
```

---

## 🔗 Resources & References

- **GitHub Repository:** [microsoft/agent-framework](https://github.com/microsoft/autogen) *(evolved from AutoGen)*
- **Official Docs:** [Microsoft Agent Framework Documentation](https://learn.microsoft.com/en-us/semantic-kernel/)
- **Migration Guide:** [AutoGen / Semantic Kernel to Agent Framework](https://learn.microsoft.com/en-us/semantic-kernel/agents/)
- **Semantic Kernel (Foundation):** [microsoft/semantic-kernel](https://github.com/microsoft/semantic-kernel)
