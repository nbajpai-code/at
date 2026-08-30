# Agentic AI & Workflow Automation Resources Hub

Welcome to the **Agentic AI & Workflow Automation Resources Hub**! This repository is a curated, comprehensive collection of resources, guides, and interactive tools designed to help developers, AI engineers, and automation specialists build, orchestrate, and deploy agentic workflows.

It covers integration-first platforms like **Zapier**, **Make.com**, and **n8n**, developer-first multi-agent frameworks like **CrewAI**, **AutoGen/AG2**, **LangGraph**, **Google ADK**, **OpenAI Agents SDK**, **Microsoft Agent Framework**, and **Langflow**, plus the emerging **agentic protocol stack** — **MCP**, **A2A**, **ANP**, **OASF**, and **AGENTS.md**.

---

## 🎯 Million Dollar AI Engineer Blueprint

> **New**: A comprehensive career blueprint for becoming a top 1% AI engineer — the kind that commands \$500K–\$1M+ total compensation at frontier AI labs and elite tech companies.

The blueprint covers everything from the 24-month learning roadmap with realistic OKRs, to technical foundations, core ML/AI skills, production systems, agentic AI mastery, portfolio building, and compensation strategy.

| Guide | What It Covers |
| :--- | :--- |
| 👤 [The Million Dollar Profile](blueprint/01_the_million_dollar_profile.md) | 4 archetypes, comp breakdown by company, the $150K→$1M skill delta |
| 🗓️ [Realistic 24-Month Roadmap](blueprint/02_realistic_roadmap.md) | Phase-by-phase plan with OKR templates, pace calibration, failure modes |
| 🧱 [Foundations](blueprint/03_foundations.md) | Math, CS fundamentals, Python mastery, GPU literacy |
| 🧠 [Core ML/AI Skills](blueprint/04_core_ml_ai_skills.md) | Classical ML → Deep Learning → Transformers → LLMs → 50 must-read papers |
| 🏭 [Production AI Systems](blueprint/05_production_ai_systems.md) | MLOps, model serving, data engineering, cost engineering, system design |
| 🤖 [Agentic AI Mastery](blueprint/06_agentic_ai_mastery.md) | Agents, LangGraph, MCP/A2A, multi-agent systems, evaluation |
| 📣 [Portfolio & Brand](blueprint/07_portfolio_and_brand.md) | GitHub strategy, writing, OSS, conference speaking, network building |
| 💰 [Compensation & Career](blueprint/08_compensation_and_career.md) | Level mapping, negotiation tactics, comp compounding, founder path |

➡️ **[Start here → Blueprint Overview](blueprint/README.md)**

---



## 🚀 Live Interactive Dashboard & Playground

This repository doubles as a **premium web-based interactive dashboard** where you can:
- **Search and filter** resources (GitHub repos, YouTube videos, blogs, official KB articles).
- Use the interactive **Workflow Visualizer Playground** to map out triggers, AI agents, logic nodes, and action integrations, then export them to standard JSON configurations.

### How to Run Locally:
1. Clone this repository:
   ```bash
   git clone https://github.com/nbajpai-code/at.git
   cd at
   ```
2. Start a local server:
   ```bash
   python3 -m http.server 8000
   ```
3. Open `http://localhost:8000` in your web browser.

---

## 🛠️ Supported Tools & Frameworks

We divide workflow tools into three primary paradigms. Click on the tool names to view detailed architecture breakdowns, features, and setup guides:

| Category | Tool | Description | Core Strengths |
| :--- | :--- | :--- | :--- |
| **No-Code / Low-Code** | [Zapier](tools/zapier.md) | Standard enterprise integration platform. Supports AI Actions, Canvas, and Copilots. | 6000+ app integrations, instant setup, user-friendly. |
| | [Make.com](tools/make_com.md) | Visual automation builder with complex logic, loops, and data manipulation. | Visual layout, complex routing, JSON parsing, API control. |
| **Hybrid Open-Source** | [n8n](tools/n8n.md) | Node-based workflow engine with native AI/LLM nodes, memory, and code execution. | Self-hostable, advanced branching, built-in vector store nodes. |
| | [Langflow](tools/langflow.md) | Visual IDE for building multi-agent AI systems, LLM chains, and RAG pipelines. | Drag-and-drop LLM components, LangChain-compatible, python backend. |
| **Code-First Multi-Agent** | [CrewAI](tools/crewai.md) | Orchestration framework for role-playing, collaborative autonomous agents. | Structured role definition, tool delegation, task sequence. |
| | [AutoGen](https://github.com/microsoft/autogen) | Framework for multi-agent conversation with customizable agents and human input. | Event-driven agents, code execution loop, conversation patterns. |
| | [AG2](tools/ag2.md) | Community-driven Agent OS evolved from AutoGen 0.2.x. | StateFlow orchestration, OpenTelemetry, A2A protocol, multi-provider LLM. |
| | [Google ADK](tools/google_adk.md) | Google's open-source Agent Development Kit for multi-agent systems. | Model-agnostic, MCP support, Vertex AI deploy, built-in eval tooling. |
| | [LangGraph](tools/langgraph.md) | Stateful graph-based agent orchestration from LangChain. | Cyclic graphs, persistent state, human-in-the-loop, LangSmith observability. |
| | [OpenAI Agents SDK](tools/openai_agents_sdk.md) | Production successor to OpenAI Swarm for multi-agent apps. | Agents + Handoffs + Guardrails, tracing, sandboxed execution, voice support. |
| | [Microsoft Agent Framework](tools/microsoft_agent_framework.md) | Unified successor to AutoGen 0.4 and Semantic Kernel. | Graph-based workflows, MCP integration, .NET + Python, OpenTelemetry. |

---

## 🔌 Agentic Protocols & Standards

The emerging protocol stack that enables agent interoperability, discovery, and communication:

| Layer | Protocol | Description | Core Strengths |
| :--- | :--- | :--- | :--- |
| **Agent ↔ Tools** | [MCP](tools/mcp.md) | Model Context Protocol — universal standard for connecting agents to tools, data, and prompts. | Stateless JSON-RPC 2.0, 100M+ SDK downloads/month, Linux Foundation. |
| **Agent ↔ Agent** | [A2A](tools/a2a.md) | Agent2Agent Protocol — inter-agent communication, discovery via Agent Cards, and task delegation. | Agent Cards, SSE streaming, 150+ organizations, v1.0 stable. |
| **Decentralized P2P** | [ANP](tools/anp.md) | Agent Network Protocol — trustless P2P agent communication using W3C DIDs and JSON-LD. | Decentralized identity, no central authority, internet-scale. |
| **Agent Schemas** | [OASF](tools/oasf.md) | Open Agentic Schema Framework — standardized metadata for agent capabilities and relationships. | Framework-agnostic, schema validation, Linux Foundation AGNTCY. |
| **Context Files** | [AGENTS.md](tools/agents_md.md) | Repository-level context files guiding AI coding agents — the "README for AI." | Vendor-neutral, minimal by design, wide tool compatibility. |

---

## 📋 Production-Ready Workflows

Explore step-by-step guides, architecture diagrams, and mock setups for real-world agentic workflows:

1. **[Lead Enrichment Agentic Pipeline](workflows/lead_generation.md)**
   - **Stack:** Zapier + OpenAI GPT-4o + Google Sheets + Slack.
   - **Concept:** Trigger on new signup, enrich data using web search/AI, classify lead value, and notify sales channel with tailored context.
2. **[Intelligent Customer Support Router & Triage](workflows/customer_support_agent.md)**
   - **Stack:** n8n + Vector Database (Pinecone) + Anthropic Claude + Zendesk.
   - **Concept:** Route incoming tickets based on sentiment and past solutions retrieved from vector memory, generating drafts for agents.
3. **[Multi-Agent Research & Writing Crew](workflows/multi_agent_research.md)**
   - **Stack:** CrewAI + Serper API + Claude 3.5 Sonnet.
   - **Concept:** Senior Researcher agent finds facts, Writer agent structures a report, and Editor agent polishes it.
4. **[Auto-Testing Code Assistant](workflows/code_generator_agent.md)**
   - **Stack:** AutoGen + Python Executor.
   - **Concept:** Two agents collaborate—one writes code based on specifications, and the other writes and executes unit tests, iterating until code passes.

---

## 🧠 Design Thinking for Workflow Automation

Each workflow above is backed by an extensive **Design Thinking deep-dive** — covering user personas, empathy maps, journey maps, problem statements, ideation matrices, prototype iterations, and test plans.

👉 **[View the full Design Thinking Framework](design-thinking/README.md)**

| Workflow | Design Challenge | Deep-Dive |
| :--- | :--- | :--- |
| Lead Enrichment | How might we transform raw form submissions into sales-ready intelligence before a rep even opens Slack? | [View](design-thinking/dt_lead_generation.md) |
| Customer Support Triage | How might we get customers accurate first-touch responses in under 60 seconds? | [View](design-thinking/dt_customer_support.md) |
| Multi-Agent Research | How might we let AI agents replicate a professional analyst team's rigor? | [View](design-thinking/dt_multi_agent_research.md) |
| Code Generator & Tester | How might we create a self-correcting code generation loop with full test coverage? | [View](design-thinking/dt_code_generator.md) |

---

## 📚 Curated Resources Directory

### GitHub Repositories
- [CrewAI](https://github.com/crewAIInc/crewAI) - Framework for orchestrating role-playing, collaborative AI agents.
- [n8n](https://github.com/n8n-io/n8n) - Node-based workflow automation with advanced AI node integration.
- [Langflow](https://github.com/langflow-ai/langflow) - Visual interface for LangChain. Build agents, chains, and RAG in minutes.
- [AutoGen](https://github.com/microsoft/autogen) - Microsoft's agentic framework supporting multi-agent conversation and LLMs.
- [AG2](https://github.com/ag2ai/ag2) - Community-driven Agent OS evolved from AutoGen 0.2.x with StateFlow and A2A protocol.
- [Google ADK](https://github.com/google/adk-python) - Google's open-source Agent Development Kit for multi-agent systems with Vertex AI deployment.
- [LangGraph](https://github.com/langchain-ai/langgraph) - Stateful graph-based agent orchestration with persistent state and human-in-the-loop.
- [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) - Production successor to Swarm with guardrails, tracing, and sandboxed execution.
- [Microsoft Agent Framework](https://github.com/microsoft/semantic-kernel) - Unified successor to AutoGen 0.4 + Semantic Kernel for enterprise agents.
- [Flowise](https://github.com/FlowiseAI/Flowise) - Drag & drop UI to build customized LLM flows.

### YouTube Channels & Tutorials
- **[Liam Ottley](https://www.youtube.com/@LiamOttley):** Leading creator on AI Automation Agencies (AAA), covers Zapier AI, Make.com, and n8n integrations.
- **[n8n Official Channel](https://www.youtube.com/@n8n-io):** Video series on building AI Agents, connecting vector databases, and using sub-workflows.
- **[Prompt Engineering](https://www.youtube.com/@PromptEngineering):** Visual tutorials on Langflow, Flowise, CrewAI multi-agent programming, and local LLMs.
- **[Matthew Berman](https://www.youtube.com/@MatthewBerman):** In-depth reviews and step-by-step installation guides for AutoGen, CrewAI, and other open-source frameworks.

### Knowledge Base & Documentation
- [Zapier AI Actions Help Center](https://zapier.com/help/create/customize/introducing-zapier-ai-actions) - Guide on letting LLMs run Zapier triggers and actions programmatically.
- [n8n Advanced AI Nodes Docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.advanced-ai/) - Detailed instructions on using LLMs, memory, embeddings, and agents in n8n.
- [Langflow Quickstart](https://docs.langflow.org/) - Guide on installing Langflow locally and building your first conversational agent.
- [CrewAI Documentation](https://docs.crewai.com/) - Explains agents, tasks, tools, processes, and memory management.
- [AG2 Documentation](https://docs.ag2.ai/) - Agent Operating System docs covering StateFlow, A2A protocol, and migration from AutoGen.
- [Google ADK Documentation](https://google.github.io/adk-docs/) - Build, evaluate, and deploy multi-agent systems with Gemini and Vertex AI.
- [LangGraph Documentation](https://langchain-ai.github.io/langgraph/) - Stateful graph orchestration tutorials, ReAct agents, and supervisor patterns.
- [OpenAI Agents SDK Docs](https://openai.github.io/openai-agents-python/) - Agents, handoffs, guardrails, tracing, and sandboxed code execution.
- [Microsoft Agent Framework Docs](https://learn.microsoft.com/en-us/semantic-kernel/agents/) - Enterprise agent framework with MCP integration and .NET + Python support.

---

## 🤝 Contributing
Contributions are welcome! If you have a workflow template, tool guide, or useful video/repo to add:
1. Fork the repo.
2. Add your content to the appropriate folder (`workflows/`, `tools/`, or `data.js`).
3. Open a Pull Request.

---

*Curated with ❤️ by [nbajpai-code](https://github.com/nbajpai-code).*
