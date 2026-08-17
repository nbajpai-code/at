# AG2 — Community-Driven Agent Operating System

[Back to Home](../README.md)

AG2 is the community-driven evolution of the original AutoGen project. After Microsoft transitioned AutoGen into a new architecture (now the Microsoft Agent Framework), founding contributors established AG2 to maintain backward compatibility with the AutoGen 0.2.x codebase while evolving it into a production-grade **Agent Operating System (AgentOS)**.

---

## 🔑 Core Features & Concepts

### 1. From Library to Ecosystem
AG2 is designed as a full ecosystem — not just a library:
- **AG2 Framework:** The core multi-agent conversation engine.
- **AG2 Platform:** Deployment and lifecycle management tooling.
- **AG2 Studio:** Visual workflow builder and debugging interface.

### 2. Event-Driven Architecture
AG2's 2026 beta redesign introduced:
- **Asynchronous communication** between agents for robust, non-blocking workflows.
- **Dependency injection & typed tools** for better code structure and reliability.
- **Multi-provider LLM support** — connect to OpenAI, Anthropic, Google, and local models.

### 3. StateFlow Orchestration
Unlike manual selector functions in early AutoGen, AG2 uses **StateFlow** — a managed visual workflow engine providing more deterministic orchestration for complex multi-agent pipelines.

### 4. Observability
Native **OpenTelemetry** integration and advanced trace viewing solve the "black box" debugging challenge that plagued earlier AutoGen versions.

### 5. Native Remoting (A2A Protocol)
AG2 features an Agent-to-Agent (A2A) protocol to facilitate distributed, service-oriented architectures where agents can be deployed as independent microservices.

---

## 🛠️ Step-by-Step Code Example: AG2 Multi-Agent Conversation

Create a conversational multi-agent pipeline in Python:

```python
import ag2

# Configure LLM
llm_config = {
    "config_list": [
        {"model": "gpt-4o", "api_key": "your-openai-api-key"}
    ]
}

# Define Agents
researcher = ag2.AssistantAgent(
    name="Researcher",
    system_message="You are a senior research analyst. Find and summarize key facts about a given topic.",
    llm_config=llm_config,
)

writer = ag2.AssistantAgent(
    name="Writer",
    system_message="You are a skilled technical writer. Take research findings and produce a polished blog post.",
    llm_config=llm_config,
)

user_proxy = ag2.UserProxyAgent(
    name="Admin",
    human_input_mode="NEVER",
    max_consecutive_auto_reply=3,
    code_execution_config={"work_dir": "output", "use_docker": False},
)

# Create a group chat
group_chat = ag2.GroupChat(
    agents=[user_proxy, researcher, writer],
    messages=[],
    max_round=6,
)

manager = ag2.GroupChatManager(
    groupchat=group_chat,
    llm_config=llm_config,
)

# Kick off the conversation
user_proxy.initiate_chat(
    manager,
    message="Research the latest advances in agentic AI frameworks in 2026, then write a 500-word blog post."
)
```

---

## 🔗 Resources & References

- **GitHub Repository:** [ag2ai/ag2](https://github.com/ag2ai/ag2)
- **Official Website:** [ag2.ai](https://ag2.ai/)
- **Official Docs:** [AG2 Documentation](https://docs.ag2.ai/)
- **Migration Guide:** [AutoGen to AG2 Migration](https://docs.ag2.ai/docs/migration-guide)

### Blogs & Tutorials
- **dev.to:** [Building a Multi-Agent Orchestration System with AG2](https://dev.to/ag2ai/building-multi-agent-orchestration-system-ag2) — Simulate a dev team (PM, Architect, Developer) using AG2 and local LLMs via Ollama.
