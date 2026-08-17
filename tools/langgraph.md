# LangGraph — Stateful Agent Orchestration

[Back to Home](../README.md)

**LangGraph** is the industry-standard framework for building stateful, production-grade AI agent systems. Built by the LangChain team, it enables the shift from simple chain-based execution to complex stateful agent loops using directed graphs with persistent, shared state.

---

## 🔑 Core Features & Concepts

### 1. Stateful AI Architecture
Unlike stateless LLM chains, LangGraph treats agent workflows as **directed graphs with persistent, shared state**:
- Each node in the graph can read from and modify shared state.
- Agents maintain context over long-running, multi-step, or multi-week interactions.
- Fault-tolerant: if a long-running task fails, the agent resumes exactly where it left off.

### 2. Cyclic Graphs & Branching
LangGraph moves beyond linear chain execution:
- **Cyclic graphs** allow complex branching, self-correction, retries, and loops.
- Essential for autonomous agent behavior — agents can re-evaluate and iterate.

### 3. Human-in-the-Loop (HITL)
First-class support for `interrupt()` functions:
- Agents can **pause execution**, wait for human approval or input, and resume.
- Critical for compliance and safety in enterprise AI deployments.

### 4. Functional API
The Functional API allows developers to define complex agent logic as **modular, reusable functions**:
- Graph construction becomes intuitive and aligns with modern software engineering practices.
- Nodes are just Python functions decorated with `@task`.

### 5. Persistence & Memory
Advanced durable state management:
- **PostgresSaver**, **SqliteSaver** — production-grade checkpointing.
- Workflows survive crashes and can be resumed at any checkpoint.

### 6. Multi-Agent Coordination
- **Supervisor patterns** — a coordinator agent routes tasks to specialists.
- **Handoff patterns** — agents transfer control based on domain expertise.

### 7. Observability with LangSmith
LangSmith provides end-to-end tracing, evaluation, and monitoring of state transitions — the default observability layer for LangGraph applications.

---

## 🛠️ Step-by-Step Code Example: ReAct Agent with LangGraph

Build a ReAct-style tool-calling agent:

```python
from langgraph.graph import StateGraph, START, END
from langgraph.prebuilt import ToolNode
from langchain_openai import ChatOpenAI
from langchain_core.tools import tool
from typing import TypedDict, Annotated
from langgraph.graph.message import add_messages

# Define state
class AgentState(TypedDict):
    messages: Annotated[list, add_messages]

# Define tools
@tool
def search_web(query: str) -> str:
    """Search the web for current information."""
    return f"Results for: {query} — [simulated search results]"

@tool
def calculate(expression: str) -> str:
    """Evaluate a math expression."""
    return str(eval(expression))

tools = [search_web, calculate]
tool_node = ToolNode(tools)

# Initialize LLM with tools
llm = ChatOpenAI(model="gpt-4o").bind_tools(tools)

# Define nodes
def call_model(state: AgentState):
    response = llm.invoke(state["messages"])
    return {"messages": [response]}

def should_continue(state: AgentState):
    last_message = state["messages"][-1]
    if last_message.tool_calls:
        return "tools"
    return END

# Build the graph
workflow = StateGraph(AgentState)
workflow.add_node("agent", call_model)
workflow.add_node("tools", tool_node)

workflow.add_edge(START, "agent")
workflow.add_conditional_edges("agent", should_continue, {"tools": "tools", END: END})
workflow.add_edge("tools", "agent")

# Compile and run
app = workflow.compile()
result = app.invoke({"messages": [("user", "What is the population of Tokyo and what is that divided by 3?")]})

for msg in result["messages"]:
    print(f"{msg.type}: {msg.content}")
```

---

## 🔗 Resources & References

- **GitHub Repository:** [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph)
- **Official Docs:** [LangGraph Documentation](https://langchain-ai.github.io/langgraph/)
- **LangSmith (Observability):** [LangSmith Platform](https://smith.langchain.com/)
- **Tutorials:**
  - [LangGraph Quick Start](https://langchain-ai.github.io/langgraph/tutorials/introduction/)
  - [Multi-Agent Supervisor Pattern](https://langchain-ai.github.io/langgraph/tutorials/multi_agent/agent_supervisor/)

### Blogs & Tutorials
- **Medium:** [Mastering LangGraph: Stateful, Production-Ready AI Agents in 2026](https://medium.com/@langgraph/mastering-langgraph-stateful-production-agents-2026) — 4,200+ word deep dive on cyclic graphs, RAG, HITL, and deployment.
- **Medium:** [How to Build Better AI Agents with LangGraph](https://medium.com/@langgraph/how-to-build-better-ai-agents-with-langgraph) — Mental models, conditional edges, checkpointing.
- **dev.to:** [Build Your First AI Agent with LangGraph (2026)](https://dev.to/langgraph/build-your-first-ai-agent-with-langgraph-2026) — Step-by-step tutorial with the stable v1.0 API.
- **dev.to:** [Streaming AI Agent with FastAPI & LangGraph](https://dev.to/langgraph/streaming-ai-agent-fastapi-langgraph) — SSE streaming, HITL pauses, session persistence.
