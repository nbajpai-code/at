# OpenAI Agents SDK

[Back to Home](../README.md)

The **OpenAI Agents SDK** is OpenAI's production-ready framework for building multi-agent applications. It is the official successor to the experimental Swarm project, maintaining Swarm's simple mental model (Agents + Handoffs) while adding enterprise-grade features like guardrails, built-in tracing, sandboxed execution, and session state management.

---

## 🔑 Core Features & Concepts

### 1. Core Primitives
The SDK is built around three simple abstractions:
- **Agent:** An LLM with specific instructions, a set of tools, and optional handoff targets.
- **Handoff:** A mechanism for transferring control between specialized agents based on context.
- **Guardrails:** Input/output validation and safety checks to ensure predictable agent behavior.

### 2. Built-in Tracing
Full observability out of the box:
- Debug and replay agentic runs.
- Monitor tool calls, handoffs, and decision paths.
- Integrates with OpenAI's dashboard for visual trace inspection.

### 3. Sandboxed Code Execution
A major 2026 addition — agents can execute code and inspect files within **controlled, isolated workspaces**:
- Prevents unauthorized system access.
- Enables safe code generation and testing workflows.

### 4. Sessions & State
Unlike Swarm's stateless nature, the SDK supports **sessions**:
- Automatic conversation history management.
- Persistent context across multi-turn interactions.

### 5. Realtime & Voice Agents
The SDK integrates support for **voice pipelines**:
- Automatic interruption detection.
- Context management for realtime voice interactions.
- Build voice-first agent experiences.

### 6. Cross-Language Support
Official support for both **Python and TypeScript** (Swarm was Python-only).

---

## 🛠️ Step-by-Step Code Example: Multi-Agent Handoff with Guardrails

Build a customer service system with specialized agent handoffs:

```python
from agents import Agent, Runner, Guardrail, InputGuardrailTripwireResult

# Define a guardrail to block inappropriate requests
def content_filter(input_text: str) -> InputGuardrailTripwireResult | None:
    blocked_terms = ["hack", "exploit", "bypass"]
    for term in blocked_terms:
        if term in input_text.lower():
            return InputGuardrailTripwireResult(
                reason=f"Blocked: request contains prohibited term '{term}'"
            )
    return None

# Define specialized agents
billing_agent = Agent(
    name="Billing Specialist",
    instructions="You handle billing inquiries: invoices, payments, refunds, and subscription changes.",
    model="gpt-4o",
)

tech_support_agent = Agent(
    name="Tech Support",
    instructions="You handle technical issues: bugs, configuration, API errors, and troubleshooting.",
    model="gpt-4o",
)

# Define the triage agent that routes to specialists
triage_agent = Agent(
    name="Customer Service Triage",
    instructions="""You are the front-line customer service agent.
    Determine the customer's issue and hand off to the appropriate specialist.
    - For billing questions → hand off to Billing Specialist
    - For technical problems → hand off to Tech Support""",
    model="gpt-4o",
    handoffs=[billing_agent, tech_support_agent],
    input_guardrails=[Guardrail(guardrail_function=content_filter)],
)

# Run the agent
result = Runner.run_sync(
    triage_agent,
    input="I was charged twice on my last invoice, can you help?"
)
print(result.final_output)
```

---

## 🔗 Resources & References

- **GitHub Repository:** [openai/openai-agents-python](https://github.com/openai/openai-agents-python)
- **Official Docs:** [Agents SDK Documentation](https://openai.github.io/openai-agents-python/)
- **TypeScript SDK:** [openai/openai-agents-js](https://github.com/openai/openai-agents-js)
- **Migration from Swarm:** [Swarm to Agents SDK Guide](https://github.com/openai/swarm#migrating-to-agents-sdk)
