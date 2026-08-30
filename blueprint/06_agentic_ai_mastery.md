# 06 — Agentic AI Mastery

> **Agentic AI is the career-defining skill of 2024–2028.** This guide covers everything from the fundamentals of agent systems to production-grade multi-agent orchestration, tool use, the emerging protocol stack, and how to evaluate agents reliably.

---

## 📋 Table of Contents

- [Why Agents Are the Frontier](#why-agents-are-the-frontier)
- [Core Concepts](#core-concepts)
- [The Agent Architecture Stack](#the-agent-architecture-stack)
- [Memory Systems](#memory-systems)
- [Tool Use & Function Calling](#tool-use--function-calling)
- [Multi-Agent Systems](#multi-agent-systems)
- [Framework Mastery Path](#framework-mastery-path)
- [The Agentic Protocol Stack (MCP, A2A, ANP)](#the-agentic-protocol-stack)
- [Production Agents](#production-agents)
- [Evaluating Agents](#evaluating-agents)
- [Projects That Demonstrate Agent Mastery](#projects-that-demonstrate-agent-mastery)
- [Resources](#resources)

---

## Why Agents Are the Frontier

### The Shift from Chatbots to Agents

```
2022: LLMs as better search — answer questions
2023: LLMs with tools — use APIs and code
2024: Agents — plan, execute, iterate autonomously
2025: Multi-agent systems — teams of AI working together
2026+: Agent networks — distributed AI economies
```

**Why this matters for your career**:
- Every company that adopted chatbots in 2023 is now building agents
- Agent engineers are rarer than LLM engineers — the premium is higher
- The frameworks are changing fast — engineers who build intuition now will lead for 5+ years
- This repo exists because of agentic AI — mastering it connects directly to everything here

### What Makes an Agent Different from a Chatbot

| Dimension | Chatbot | Agent |
| :--- | :--- | :--- |
| **Turns** | Single: user asks → bot answers | Multi-step: goal → plan → iterate |
| **Memory** | Per-session context window | Persistent memory across sessions |
| **Actions** | Text output only | Tool calls, API calls, code execution, real-world actions |
| **Autonomy** | Always waits for user | Can act proactively, retry, re-plan |
| **Scope** | Bounded to conversation | Unbounded — can run for hours, take thousands of actions |

---

## Core Concepts

### The ReAct Loop (Foundation of All Agents)

```
Goal: "Find the top 5 AI companies by employee count and create a comparison table"

Thought: I need to search for employee counts for AI companies
Action: web_search("OpenAI employees 2025")
Observation: OpenAI has approximately 3,000 employees

Thought: Got OpenAI. Now search for Anthropic.
Action: web_search("Anthropic employees 2025")
Observation: Anthropic has approximately 900 employees

... (continues for each company)

Thought: I have all 5 companies. Now create the table.
Action: create_markdown_table(data)
Observation: Table created successfully

Answer: [Final table with sources]
```

**The key insight**: The LLM alternates between *thinking* (what to do next) and *acting* (calling tools). This simple loop enables surprisingly complex behavior.

---

### The Four Agent Properties

Every agent system must address all four:

**1. Planning** — How does the agent decide what to do next?
- Single-step planning: think → act → done
- Multi-step planning: think → act → observe → re-plan → act...
- Hierarchical planning: decompose goal → subgoals → tasks → actions

**2. Memory** — How does the agent remember what it has learned?
- Short-term: context window
- Long-term: vector database, key-value store
- Episodic: record of past actions and their outcomes
- Procedural: how to do things (tools, instructions)

**3. Tool Use** — How does the agent interact with the world?
- Function calling: structured API to call tools
- Code execution: write and run code dynamically
- Web browsing: read live web pages
- File system: read/write files
- Agent delegation: call another agent as a tool

**4. Reflection** — How does the agent improve its own outputs?
- Self-critique: evaluate own output before returning
- Error recovery: when a tool fails, try an alternative
- Backtracking: undo an action and try a different approach

---

## The Agent Architecture Stack

### Minimal Viable Agent

```python
from openai import OpenAI
import json

client = OpenAI()

tools = [{
    "type": "function",
    "function": {
        "name": "web_search",
        "description": "Search the web for current information",
        "parameters": {
            "type": "object",
            "properties": {
                "query": {"type": "string", "description": "Search query"}
            },
            "required": ["query"]
        }
    }
}]

def web_search(query: str) -> str:
    # Your search implementation
    return f"Results for: {query}"

def run_agent(goal: str, max_iterations: int = 10):
    messages = [{"role": "user", "content": goal}]
    
    for i in range(max_iterations):
        response = client.chat.completions.create(
            model="gpt-4o",
            messages=messages,
            tools=tools,
            tool_choice="auto"
        )
        
        message = response.choices[0].message
        messages.append(message)
        
        # Check if done
        if not message.tool_calls:
            return message.content
        
        # Execute tool calls
        for tool_call in message.tool_calls:
            func_name = tool_call.function.name
            args = json.loads(tool_call.function.arguments)
            
            if func_name == "web_search":
                result = web_search(**args)
            
            messages.append({
                "role": "tool",
                "tool_call_id": tool_call.id,
                "content": result
            })
    
    return "Max iterations reached"
```

---

## Memory Systems

### Short-Term Memory: Context Window Management

The context window is the agent's working memory. At 128K–1M tokens, it's large but not infinite.

**Strategies for long-running agents:**
1. **Sliding window**: keep last N turns; discard oldest
2. **Summarization**: compress old turns into a summary before they expire
3. **Selective retention**: tag important observations; keep only tagged content

```python
def compress_history(messages: list, llm_client, keep_last_n: int = 10):
    if len(messages) <= keep_last_n:
        return messages
    
    # Summarize everything before the last N messages
    to_summarize = messages[:-keep_last_n]
    summary_prompt = f"Summarize these agent actions and observations concisely:\n{to_summarize}"
    
    summary = llm_client.chat.completions.create(
        model="gpt-4o-mini",  # Cheap model for summarization
        messages=[{"role": "user", "content": summary_prompt}]
    ).choices[0].message.content
    
    return [{"role": "system", "content": f"Previous context summary: {summary}"}] + messages[-keep_last_n:]
```

---

### Long-Term Memory: Vector Store Integration

```python
from langchain_openai import OpenAIEmbeddings
from langchain_qdrant import QdrantVectorStore

embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
vectorstore = QdrantVectorStore.from_existing_collection(
    embedding=embeddings,
    collection_name="agent_memory",
    url="http://localhost:6333"
)

def remember(fact: str, metadata: dict = {}):
    """Store a fact in long-term memory"""
    vectorstore.add_texts([fact], metadatas=[metadata])

def recall(query: str, k: int = 5) -> list[str]:
    """Retrieve relevant memories"""
    docs = vectorstore.similarity_search(query, k=k)
    return [doc.page_content for doc in docs]
```

---

## Tool Use & Function Calling

### Designing Good Tools

A tool's description is its API. The LLM can only call a tool as well as you describe it.

**Bad tool definition:**
```json
{
    "name": "search",
    "description": "Searches for things",
    "parameters": {"query": {"type": "string"}}
}
```

**Good tool definition:**
```json
{
    "name": "semantic_search_codebase",
    "description": "Search the codebase for code related to a specific concept or functionality. Use this when you need to find existing implementations, understand how a feature works, or locate where a function is defined. Returns up to 5 relevant code snippets with file paths and line numbers.",
    "parameters": {
        "type": "object",
        "properties": {
            "query": {
                "type": "string",
                "description": "A natural language description of what you're looking for. Example: 'database connection pooling' or 'user authentication middleware'"
            },
            "file_type": {
                "type": "string",
                "enum": ["python", "javascript", "typescript", "all"],
                "description": "Filter by file type. Default: 'all'",
                "default": "all"
            }
        },
        "required": ["query"]
    }
}
```

### Essential Tool Categories

```python
# Information retrieval tools
web_search(query)          # Search the internet
read_url(url)              # Read a web page
search_documents(query)    # RAG over knowledge base
query_database(sql)        # Run SQL queries

# Computation tools
python_repl(code)          # Execute Python code
bash_shell(command)        # Run shell commands
calculator(expression)     # Safe math evaluation

# File system tools
read_file(path)            # Read file contents
write_file(path, content)  # Write to a file
list_directory(path)       # List directory contents

# Communication tools
send_email(to, subject, body)  # Send email
create_calendar_event(...)     # Create meetings
post_to_slack(channel, msg)    # Post Slack messages

# Agent delegation tools
delegate_to_agent(role, task)  # Sub-agent delegation
```

---

## Multi-Agent Systems

### When to Use Multiple Agents

| Single Agent | Multi-Agent |
| :--- | :--- |
| Task fits in one context window | Task too large for single context |
| Sequential steps, no parallelism | Parallel independent workstreams |
| One skill set needed | Different expertise for different subtasks |
| Simple tool use | Complex coordination between specialists |

### Multi-Agent Patterns

#### 1. Orchestrator → Worker Pattern

```
Orchestrator Agent
    │
    ├── Research Agent (web search, paper reading)
    ├── Analysis Agent (data analysis, charting)
    └── Writer Agent (formatting, report generation)
```

#### 2. Peer-to-Peer Debate Pattern

```
Agent A generates answer → Agent B critiques → Agent A revises
→ Agent B critiques again → Consensus reached
```

**When to use**: High-stakes decisions; creative tasks where quality matters more than speed.

#### 3. Hierarchical Pattern

```
Manager Agent
    ├── Sub-Manager A
    │   ├── Worker 1
    │   └── Worker 2
    └── Sub-Manager B
        ├── Worker 3
        └── Worker 4
```

#### 4. Parallel Fan-Out Pattern

```
Orchestrator
    ├── Agent 1 (handles query variant 1)
    ├── Agent 2 (handles query variant 2)  } Parallel execution
    └── Agent 3 (handles query variant 3)
          ↓
    Merge + Rerank Agent
          ↓
    Final Answer
```

---

## Framework Mastery Path

### Recommended Learning Order

```
1. OpenAI Function Calling (bare metal) — understand the primitives
        ↓
2. LangGraph — stateful, graph-based agent orchestration
        ↓
3. CrewAI — role-based multi-agent systems
        ↓
4. AutoGen / AG2 — conversation-based multi-agent
        ↓
5. Custom implementations — you understand enough to build your own
```

### LangGraph (Master This First)

LangGraph lets you define agent workflows as a directed graph (or DAG).

```python
from langgraph.graph import StateGraph, END
from langgraph.prebuilt import ToolNode
from typing import TypedDict, Annotated
import operator

class AgentState(TypedDict):
    messages: Annotated[list, operator.add]
    next_step: str

def should_continue(state: AgentState) -> str:
    """Router: continue to tools or end?"""
    last_message = state["messages"][-1]
    if hasattr(last_message, "tool_calls") and last_message.tool_calls:
        return "tools"
    return END

def call_model(state: AgentState) -> dict:
    """Call the LLM"""
    response = model.invoke(state["messages"])
    return {"messages": [response]}

# Build the graph
workflow = StateGraph(AgentState)
workflow.add_node("agent", call_model)
workflow.add_node("tools", ToolNode(tools))

workflow.set_entry_point("agent")
workflow.add_conditional_edges("agent", should_continue, {"tools": "tools", END: END})
workflow.add_edge("tools", "agent")

app = workflow.compile()
result = app.invoke({"messages": [HumanMessage(content="Research the latest AI papers")]})
```

**LangGraph key features:**
- **Persistence**: checkpointing state between runs (resume interrupted agents)
- **Human-in-the-loop**: interrupt graph at any node for human review
- **Streaming**: stream intermediate steps to UI
- **Visualization**: render graph as a diagram

---

## The Agentic Protocol Stack

This is what makes this repo (`at`) particularly valuable — the emerging standards that enable agent interoperability.

### MCP — Model Context Protocol

MCP is a universal standard (like HTTP for agents) that connects LLMs to tools, data sources, and prompts.

```
Without MCP:
  Agent A uses Zapier integration → works only with Zapier
  Agent B uses Slack integration → works only with Slack
  
With MCP:
  Any MCP-compatible agent → connects to any MCP server → Zapier, Slack, databases, APIs
```

**MCP Server (Python example):**
```python
from mcp.server import Server
from mcp.server.stdio import stdio_server
from mcp.types import Tool, TextContent

server = Server("my-data-server")

@server.list_tools()
async def list_tools():
    return [Tool(
        name="query_database",
        description="Query the customer database",
        inputSchema={
            "type": "object",
            "properties": {"sql": {"type": "string"}},
            "required": ["sql"]
        }
    )]

@server.call_tool()
async def call_tool(name: str, arguments: dict):
    if name == "query_database":
        result = db.execute(arguments["sql"])
        return [TextContent(type="text", text=str(result))]

async def main():
    async with stdio_server() as (read_stream, write_stream):
        await server.run(read_stream, write_stream, server.create_initialization_options())
```

**See**: [tools/mcp.md](../tools/mcp.md) in this repo for comprehensive coverage.

---

### A2A — Agent-to-Agent Protocol

A2A enables agents to discover and delegate to each other, with:
- **Agent Cards**: standardized JSON describing an agent's capabilities
- **SSE streaming**: real-time progress updates between agents
- **Task model**: structured request/response with status tracking

```json
// Agent Card — how agents advertise their capabilities
{
  "name": "ResearchAgent",
  "description": "Specializes in finding and summarizing research papers",
  "url": "https://my-agent.example.com",
  "capabilities": {
    "streaming": true,
    "pushNotifications": false
  },
  "skills": [
    {
      "id": "paper-search",
      "name": "Research Paper Search",
      "description": "Search ArXiv and Semantic Scholar for papers",
      "examples": ["Find recent papers on RAG evaluation"]
    }
  ]
}
```

**See**: [tools/a2a.md](../tools/a2a.md) in this repo for comprehensive coverage.

---

### ANP — Agent Network Protocol

ANP enables trustless, decentralized agent discovery and communication using W3C DIDs.

**See**: [tools/anp.md](../tools/anp.md) for details.

---

## Production Agents

### Reliability Engineering for Agents

Agents fail in ways that software engineers aren't used to. Common failure modes:

| Failure Mode | Cause | Prevention |
| :--- | :--- | :--- |
| **Infinite loop** | Agent re-plans forever without progress | Hard iteration limits; progress detection |
| **Tool hallucination** | Agent invents tool calls for non-existent tools | Strict tool validation; schema enforcement |
| **Compounding errors** | Early mistake propagates through all later steps | Validation checkpoints between major steps |
| **Context overflow** | Long task exhausts context window | Summarization; external memory |
| **Cost explosion** | Recursive agents spawn unlimited sub-agents | Hard limits on recursion depth and API calls |
| **Prompt injection** | Malicious content in tool results overrides system prompt | Output sandboxing; separate tool result parsing |

### Production Agent Checklist

```python
# Minimum production agent configuration
config = AgentConfig(
    max_iterations=50,              # Hard limit — no infinite loops
    max_cost_usd=5.00,             # Hard budget limit per run
    timeout_seconds=300,            # 5 minute max execution
    fallback_response="I couldn't complete this task. Reason: {error}",
    on_error="log_and_notify",     # Don't silently fail
    human_escalation_threshold=3,  # After 3 failed attempts, notify human
    tool_call_timeout=30,          # Per-tool timeout
    checkpoint_every_n_steps=5,   # Save state for resume
)
```

### Agent Observability

Agents are black boxes without proper instrumentation:

```python
from opentelemetry import trace

tracer = trace.get_tracer("agent-service")

@tracer.start_as_current_span("agent.run")
def run_agent(goal: str):
    with tracer.start_as_current_span("agent.plan") as plan_span:
        plan = agent.plan(goal)
        plan_span.set_attribute("plan.steps", len(plan))
    
    for i, step in enumerate(plan):
        with tracer.start_as_current_span(f"agent.step.{step.tool}") as step_span:
            step_span.set_attribute("step.index", i)
            step_span.set_attribute("step.tool", step.tool)
            result = execute_step(step)
            step_span.set_attribute("step.success", result.success)
```

---

## Evaluating Agents

Evaluating agents is the hardest unsolved problem in AI engineering. Unlike chatbots, agents:
- Produce variable-length outputs across many steps
- Take actions in the real world (can't always undo)
- Can succeed via different paths (no single "correct" solution)
- Fail in compound ways (each step's quality compounds)

### Evaluation Dimensions

| Dimension | What to Measure | How |
| :--- | :--- | :--- |
| **Task success rate** | Did the agent complete the goal? | Binary or graded success on benchmark tasks |
| **Efficiency** | How many steps / tokens did it take? | Step count, token count, wall time |
| **Tool selection quality** | Did it choose the right tools? | Compare vs. expert-annotated golden traces |
| **Plan quality** | Was the plan sensible? | LLM-as-judge on generated plans |
| **Error recovery** | Did it recover from tool failures gracefully? | Inject failures; measure recovery rate |
| **Cost** | Total API cost per task | Track USD per completed task |

### Agent Benchmarks

| Benchmark | What It Tests |
| :--- | :--- |
| [SWE-bench](https://swe-bench.github.io/) | Resolve real GitHub issues with code |
| [GAIA](https://huggingface.co/datasets/gaia-benchmark/GAIA) | Real-world question answering requiring tools |
| [AgentBench](https://github.com/THUDM/AgentBench) | Multi-environment agent evaluation |
| [WebArena](https://webarena.dev/) | Web browsing and task completion |
| [BrowserGym](https://github.com/ServiceNow/BrowserGym) | Browser automation tasks |
| [AgentEval](https://github.com/microsoft/autogen/tree/main/samples/tools/autogenbench) | AutoGen evaluation framework |

---

## Projects That Demonstrate Agent Mastery

These projects, when done well, will get you interview callbacks from frontier AI companies:

### Level 1: Single-Agent Proficiency
**Project**: Build a research assistant agent that:
- Takes a research question
- Searches the web + ArXiv + Semantic Scholar
- Synthesizes a comprehensive answer with citations
- Handles tool failures gracefully
- Streams intermediate steps to a UI

### Level 2: Multi-Agent Coordination
**Project**: Build a multi-agent software engineering system that:
- Takes a GitHub issue description
- Planner agent: decomposes into subtasks
- Coder agent: writes the code
- Reviewer agent: critiques and requests changes
- Tester agent: writes and runs tests
- Achieves >10% on SWE-bench-lite

### Level 3: Production Agent System
**Project**: Build and deploy a production agent with:
- Real users (not just a demo)
- Full observability (LangSmith or OpenTelemetry)
- Cost tracking per user per task
- Human escalation path when agent fails
- A/B test comparing two agent architectures

### Level 4: Protocol Implementation
**Project**: Build an MCP server for a real data source (your company's internal tools, a public API, a database) and contribute it to the MCP ecosystem.

---

## Resources

| Resource | Type | Notes |
| :--- | :--- | :--- |
| [LangGraph Documentation](https://langchain-ai.github.io/langgraph/) | Docs | Best agent orchestration framework |
| [LangGraph Academy](https://academy.langchain.com/) | Course (Free) | Hands-on LangGraph tutorials |
| [Lilian Weng: LLM Powered Agents](https://lilianweng.github.io/posts/2023-06-23-agent/) | Blog | Foundational survey of agent concepts |
| [ReAct Paper](https://arxiv.org/abs/2210.03629) | Paper | Original ReAct framework |
| [AutoGen Paper](https://arxiv.org/abs/2308.08155) | Paper | Multi-agent conversation patterns |
| [SWE-bench Paper](https://arxiv.org/abs/2310.06770) | Paper | How to evaluate coding agents |
| [OpenAI Cookbook: Agents](https://cookbook.openai.com/examples/agents_sdk/multi-agent-portfolio-collaboration) | Tutorial | Practical multi-agent examples |
| [tools/](../tools/) in this repo | Guides | Deep dives on all major agent frameworks |

---

**Next Step**: Read [07 — Portfolio & Brand](./07_portfolio_and_brand.md) to make your work visible to the right people.
