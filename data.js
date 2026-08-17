const toolsData = [
  {
    id: "zapier",
    name: "Zapier",
    category: "No-Code / Low-Code",
    description: "Enterprise integration platform with support for AI Actions, Chatbots, and visual canvases. Connects with 6,000+ apps.",
    link: "tools/zapier.md",
    badgeColor: "#ff4a00"
  },
  {
    id: "make",
    name: "Make.com",
    category: "No-Code / Low-Code",
    description: "Highly visual multi-step automation builder. Excels at complex branching, API requests, routing, and JSON formatting.",
    link: "tools/make_com.md",
    badgeColor: "#8d00ff"
  },
  {
    id: "n8n",
    name: "n8n",
    category: "Hybrid Open-Source",
    description: "Node-based workflow automation engine with native Advanced AI nodes, memory, vector databases, and code execution.",
    link: "tools/n8n.md",
    badgeColor: "#ff6d5a"
  },
  {
    id: "langflow",
    name: "Langflow",
    category: "Hybrid Open-Source",
    description: "Visual web interface for prototyping multi-agent AI systems, LLM chains, and RAG pipelines using LangChain components.",
    link: "tools/langflow.md",
    badgeColor: "#1e88e5"
  },
  {
    id: "crewai",
    name: "CrewAI",
    category: "Code-First Framework",
    description: "Python framework for orchestrating role-playing, collaborative AI agents that can delegate tasks and execute tools.",
    link: "tools/crewai.md",
    badgeColor: "#4caf50"
  },
  {
    id: "autogen",
    name: "AutoGen",
    category: "Code-First Framework",
    description: "Microsoft's framework for multi-agent conversational applications with local code execution loops and human-in-the-loop options.",
    link: "workflows/code_generator_agent.md",
    badgeColor: "#9c27b0"
  },
  {
    id: "ag2",
    name: "AG2",
    category: "Code-First Framework",
    description: "Community-driven Agent Operating System evolved from AutoGen 0.2.x. Features StateFlow orchestration, OpenTelemetry observability, and A2A protocol for distributed agents.",
    link: "tools/ag2.md",
    badgeColor: "#00bcd4"
  },
  {
    id: "google-adk",
    name: "Google ADK",
    category: "Code-First Framework",
    description: "Google's open-source Agent Development Kit for building, evaluating, and deploying multi-agent systems. Model-agnostic with Gemini optimization and Vertex AI deployment.",
    link: "tools/google_adk.md",
    badgeColor: "#4285f4"
  },
  {
    id: "langgraph",
    name: "LangGraph",
    category: "Code-First Framework",
    description: "Stateful graph-based agent orchestration from LangChain. Cyclic graphs, persistent state, human-in-the-loop interrupts, and LangSmith observability.",
    link: "tools/langgraph.md",
    badgeColor: "#1a8c5e"
  },
  {
    id: "openai-agents-sdk",
    name: "OpenAI Agents SDK",
    category: "Code-First Framework",
    description: "OpenAI's production-ready successor to Swarm. Simple Agents + Handoffs + Guardrails primitives with built-in tracing, sandboxed execution, and voice support.",
    link: "tools/openai_agents_sdk.md",
    badgeColor: "#10a37f"
  },
  {
    id: "microsoft-agent-framework",
    name: "Microsoft Agent Framework",
    category: "Code-First Framework",
    description: "Microsoft's unified successor to AutoGen 0.4 and Semantic Kernel. Graph-based multi-agent workflows, MCP integration, and OpenTelemetry observability across .NET and Python.",
    link: "tools/microsoft_agent_framework.md",
    badgeColor: "#0078d4"
  },
  {
    id: "mcp",
    name: "MCP",
    category: "Agentic Protocol",
    description: "Model Context Protocol — the open standard for connecting AI agents to external tools and data sources. Stateless JSON-RPC 2.0 over HTTP. 100M+ SDK downloads/month.",
    link: "tools/mcp.md",
    badgeColor: "#d97706"
  },
  {
    id: "a2a",
    name: "A2A",
    category: "Agentic Protocol",
    description: "Agent2Agent Protocol — the open standard for inter-agent communication, discovery via Agent Cards, and task delegation. JSON-RPC 2.0 over HTTP with SSE streaming.",
    link: "tools/a2a.md",
    badgeColor: "#ea4335"
  },
  {
    id: "anp",
    name: "ANP",
    category: "Agentic Protocol",
    description: "Agent Network Protocol — decentralized P2P agent communication using W3C DIDs for trustless identity and JSON-LD for semantic data exchange.",
    link: "tools/anp.md",
    badgeColor: "#7c3aed"
  },
  {
    id: "oasf",
    name: "OASF",
    category: "Agentic Protocol",
    description: "Open Agentic Schema Framework — standardized schemas for defining agent capabilities, attributes, and relationships across any runtime.",
    link: "tools/oasf.md",
    badgeColor: "#059669"
  },
  {
    id: "agents-md",
    name: "AGENTS.md",
    category: "Agentic Protocol",
    description: "Open standard for repository-level context files that guide AI coding agents. The README for AI — build commands, conventions, and architecture decisions.",
    link: "tools/agents_md.md",
    badgeColor: "#6366f1"
  }
];

const workflowsData = [
  {
    title: "Lead Enrichment & Classification",
    tools: ["Zapier", "OpenAI"],
    description: "Trigger on new signup, enrich customer details using OpenAI GPT-4o, classify lead tier, write log, and notify Slack.",
    link: "workflows/lead_generation.md"
  },
  {
    title: "Intelligent Customer Support Router & Triage",
    tools: ["n8n", "Pinecone", "Claude"],
    description: "Route incoming support tickets using vector database lookup for matching documentation, draft response, and triage status.",
    link: "workflows/customer_support_agent.md"
  },
  {
    title: "Multi-Agent Research & Writing Crew",
    tools: ["CrewAI", "Serper", "Claude"],
    description: "A collaborative agent team: Researcher gathers facts, Writer drafts markdown, and Editor reviews & outputs final report.",
    link: "workflows/multi_agent_research.md"
  },
  {
    title: "Automated Testing Code Assistant",
    tools: ["AutoGen", "Python Executor"],
    description: "An interactive coder agent and a code tester agent running in a loop to write python code and debug unit tests locally.",
    link: "workflows/code_generator_agent.md"
  },
  {
    title: "Stateful Research Pipeline with Human Review",
    tools: ["LangGraph", "Google ADK", "Gemini"],
    description: "A graph-based research pipeline: LangGraph manages state and cycles while Google ADK agents search, analyze, and summarize — with human-in-the-loop approval gates.",
    link: "tools/langgraph.md"
  }
];

const resourcesData = [
  {
    title: "CrewAI Official Repository",
    type: "GitHub",
    tool: "CrewAI",
    url: "https://github.com/crewAIInc/crewAI",
    description: "Source code, issues, and examples for orchestrating role-playing, collaborative autonomous AI agents.",
    tags: ["Framework", "Multi-Agent", "Python", "Open-Source"]
  },
  {
    title: "n8n - Fair-Code Workflow Automation",
    type: "GitHub",
    tool: "n8n",
    url: "https://github.com/n8n-io/n8n",
    description: "Extendable, visual workflow automation tool with advanced AI nodes, HTTP requests, and javascript/python coding blocks.",
    tags: ["Workflow Engine", "Self-Hostable", "AI Nodes", "TypeScript"]
  },
  {
    title: "Langflow Visual AI Builder",
    type: "GitHub",
    tool: "Langflow",
    url: "https://github.com/langflow-ai/langflow",
    description: "Open-source UI for LangChain. Prototype agentic workflows, custom Python components, and vector store connectors.",
    tags: ["Visual Canvas", "LangChain", "API Creator", "Python"]
  },
  {
    title: "Microsoft AutoGen Framework",
    type: "GitHub",
    tool: "AutoGen",
    url: "https://github.com/microsoft/autogen",
    description: "A developer framework for orchestrating conversations between multiple agents that can execute local code blocks.",
    tags: ["Framework", "Code Execution", "Multi-Agent", "Conversational"]
  },
  {
    title: "Flowise Drag & Drop LLM Builder",
    type: "GitHub",
    tool: "Flowise",
    url: "https://github.com/FlowiseAI/Flowise",
    description: "Node-based UI for building customized LLM chains, agent workflows, memory systems, and prompt schemas.",
    tags: ["Visual Canvas", "LangChain", "Chatbots", "NodeJS"]
  },
  {
    title: "Liam Ottley: How to Build AI Agents in n8n",
    type: "YouTube",
    tool: "n8n",
    url: "https://www.youtube.com/watch?v=0w1vG7gG0y8",
    description: "Comprehensive step-by-step video guide for building production-grade AI agents using n8n and OpenAI.",
    tags: ["Tutorial", "Beginner Friendly", "AI Agency", "Integration"]
  },
  {
    title: "Prompt Engineering: Langflow Custom Python Components",
    type: "YouTube",
    tool: "Langflow",
    url: "https://www.youtube.com/watch?v=uT9Lg5wI1z0",
    description: "Deep dive video tutorial on creating custom nodes, loading files, and building dynamic API integrations inside Langflow.",
    tags: ["Python Coding", "Advanced", "Visual Builder", "Local Setup"]
  },
  {
    title: "Matthew Berman: CrewAI Crash Course for Multi-Agent Teams",
    type: "YouTube",
    tool: "CrewAI",
    url: "https://www.youtube.com/watch?v=sPzc6hMg7yY",
    description: "A complete walkthrough showing how to program CrewAI agents, assign tasks, connect custom web scraping tools, and save output.",
    tags: ["Crash Course", "Python", "Multi-Agent", "Web Search"]
  },
  {
    title: "n8n Official: Connect Vector Databases (Pinecone/Qdrant)",
    type: "YouTube",
    tool: "n8n",
    url: "https://www.youtube.com/@n8n-io",
    description: "Official n8n video guide on connecting vector store sub-nodes to support agent memory and RAG semantic lookup.",
    tags: ["Vector DB", "Pinecone", "Memory", "RAG Pipeline"]
  },
  {
    title: "Introducing Zapier AI Actions",
    type: "Article",
    tool: "Zapier",
    url: "https://zapier.com/help/create/customize/introducing-zapier-ai-actions",
    description: "Official Zapier Knowledge Base guide outlining how to authorize and execute 6000+ app actions from natural language interfaces.",
    tags: ["NLA", "API Integration", "Security", "OpenAI GPTs"]
  },
  {
    title: "n8n LangChain Integration Docs",
    type: "Article",
    tool: "n8n",
    url: "https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.advanced-ai/",
    description: "Official document outlining available LLMs, prompt template builders, document splitters, and agents in n8n.",
    tags: ["Documentation", "AI Nodes", "Memory", "LangChain"]
  },
  {
    title: "a16z: Emerging Architectures of Developer AI Agent Stacks",
    type: "Blog",
    tool: "General",
    url: "https://a16z.com/",
    description: "Andreessen Horowitz blog post discussing the evolution of agent frameworks, visual builders, and enterprise integration layers.",
    tags: ["Industry Analysis", "Architecture", "Design Patterns", "Trends"]
  },
  {
    title: "LangChain Blog: Stateful Multi-Agent Orchestration Patterns",
    type: "Blog",
    tool: "LangGraph",
    url: "https://blog.langchain.dev/",
    description: "Technical write-up analyzing state tracking, agent routing, decision loops, and collaborative delegation.",
    tags: ["Design Patterns", "State Management", "Routing", "Advanced"]
  },
  {
    title: "AG2 — Community-Driven Agent Operating System",
    type: "GitHub",
    tool: "AG2",
    url: "https://github.com/ag2ai/ag2",
    description: "Community continuation of AutoGen 0.2.x. Full Agent OS with StateFlow orchestration, OpenTelemetry, and A2A protocol.",
    tags: ["Framework", "Multi-Agent", "Python", "Open-Source"]
  },
  {
    title: "Google ADK — Agent Development Kit",
    type: "GitHub",
    tool: "Google ADK",
    url: "https://github.com/google/adk-python",
    description: "Google's open-source framework for building, evaluating, and deploying multi-agent systems with Gemini and Vertex AI.",
    tags: ["Framework", "Multi-Agent", "Python", "Google Cloud"]
  },
  {
    title: "LangGraph — Stateful Agent Orchestration",
    type: "GitHub",
    tool: "LangGraph",
    url: "https://github.com/langchain-ai/langgraph",
    description: "Graph-based framework for building stateful, production-grade AI agents with cyclic workflows, persistence, and human-in-the-loop.",
    tags: ["Framework", "State Management", "Graph", "Python"]
  },
  {
    title: "OpenAI Agents SDK",
    type: "GitHub",
    tool: "OpenAI Agents SDK",
    url: "https://github.com/openai/openai-agents-python",
    description: "Production successor to Swarm. Multi-agent handoffs, guardrails, tracing, sandboxed execution, and voice support.",
    tags: ["Framework", "Multi-Agent", "Python", "TypeScript"]
  },
  {
    title: "Microsoft Agent Framework (Semantic Kernel + AutoGen)",
    type: "GitHub",
    tool: "Microsoft Agent Framework",
    url: "https://github.com/microsoft/semantic-kernel",
    description: "Microsoft's unified agent framework combining Semantic Kernel and AutoGen. Graph-based workflows, MCP integration, and .NET + Python support.",
    tags: ["Framework", "Enterprise", ".NET", "Python"]
  },
  {
    title: "Google ADK Quickstart Guide",
    type: "Article",
    tool: "Google ADK",
    url: "https://google.github.io/adk-docs/",
    description: "Official documentation for building, testing, and deploying agents with Google's Agent Development Kit.",
    tags: ["Documentation", "Quickstart", "Vertex AI", "Gemini"]
  },
  {
    title: "LangGraph Tutorials: Multi-Agent Patterns",
    type: "Article",
    tool: "LangGraph",
    url: "https://langchain-ai.github.io/langgraph/tutorials/",
    description: "Step-by-step tutorials covering ReAct agents, supervisor patterns, human-in-the-loop, and stateful workflows.",
    tags: ["Documentation", "Tutorials", "Multi-Agent", "State Management"]
  },
  {
    title: "OpenAI Agents SDK Documentation",
    type: "Article",
    tool: "OpenAI Agents SDK",
    url: "https://openai.github.io/openai-agents-python/",
    description: "Official guide for building multi-agent apps with handoffs, guardrails, tracing, and sandboxed execution.",
    tags: ["Documentation", "Guardrails", "Tracing", "Handoffs"]
  }
];

// Export to window object for browser access
window.toolsData = toolsData;
window.workflowsData = workflowsData;
window.resourcesData = resourcesData;

// Protocol-specific resources appended
resourcesData.push(
  {
    title: "Model Context Protocol (MCP) Specification",
    type: "Article",
    tool: "MCP",
    url: "https://modelcontextprotocol.io/",
    description: "The official MCP specification — standardized JSON-RPC 2.0 protocol for connecting AI agents to tools, data sources, and prompts.",
    tags: ["Protocol", "Specification", "JSON-RPC", "Open Standard"]
  },
  {
    title: "MCP Python SDK",
    type: "GitHub",
    tool: "MCP",
    url: "https://github.com/modelcontextprotocol/python-sdk",
    description: "Official Python SDK for building MCP servers and clients. Create tools, resources, and prompts for AI agents.",
    tags: ["SDK", "Python", "MCP", "Open-Source"]
  },
  {
    title: "Agent2Agent (A2A) Protocol Specification",
    type: "GitHub",
    tool: "A2A",
    url: "https://github.com/google/A2A",
    description: "Official A2A protocol repo — Agent Cards, task lifecycle, JSON-RPC messaging for inter-agent communication and discovery.",
    tags: ["Protocol", "Agent Discovery", "Task Delegation", "Open Standard"]
  },
  {
    title: "A2A Protocol Official Docs",
    type: "Article",
    tool: "A2A",
    url: "https://a2a-protocol.org/",
    description: "Official documentation for the Agent2Agent protocol — discovery via Agent Cards, task management, and streaming updates.",
    tags: ["Documentation", "Protocol", "Specification", "Google"]
  },
  {
    title: "Agent Network Protocol (ANP)",
    type: "GitHub",
    tool: "ANP",
    url: "https://github.com/agent-network-protocol",
    description: "Decentralized P2P protocol for agent communication using W3C DIDs and JSON-LD. The 'HTTP of the agentic web.'",
    tags: ["Protocol", "Decentralized", "P2P", "DID"]
  },
  {
    title: "OASF — Open Agentic Schema Framework",
    type: "GitHub",
    tool: "OASF",
    url: "https://github.com/agntcy/oasf",
    description: "Standardized schema framework for defining AI agent capabilities, attributes, and relationships across any runtime.",
    tags: ["Schema", "Framework-Agnostic", "Linux Foundation", "Metadata"]
  },
  {
    title: "AGENTS.md Standard",
    type: "Article",
    tool: "AGENTS.md",
    url: "https://agents.md/",
    description: "Official standard for repository-level context files guiding AI coding agents. Build commands, conventions, and architecture.",
    tags: ["Standard", "Context Files", "Developer Experience", "Open Standard"]
  },
  {
    title: "MCP: The Complete Engineering Guide",
    type: "Blog",
    tool: "MCP",
    url: "https://medium.com/@rishabkumar/model-context-protocol-mcp-the-complete-engineering-guide",
    description: "Deep dive into MCP architecture, internals, and production-grade use cases. Covers the three primitives (Tools, Resources, Prompts) and advanced patterns.",
    tags: ["Medium", "Deep Dive", "Architecture", "Production"]
  },
  {
    title: "MCP Foundations: A Practical Guide for Software Engineers",
    type: "Blog",
    tool: "MCP",
    url: "https://medium.com/@netraprasadneupane/mcp-foundations-a-practical-guide-for-software-engineers",
    description: "Clears up common MCP misconceptions and provides practical implementation tips. Covers foundational concepts for building MCP integrations.",
    tags: ["Medium", "Beginner Friendly", "Foundations", "Best Practices"]
  },
  {
    title: "Building Your First MCP Server: A Beginner's Guide",
    type: "Blog",
    tool: "MCP",
    url: "https://dev.to/debs_obrien/building-your-first-mcp-server-a-beginners-tutorial-5fag",
    description: "Step-by-step TypeScript tutorial to build a weather-data MCP server, connect it to VS Code and GitHub Copilot.",
    tags: ["dev.to", "Tutorial", "TypeScript", "Beginner Friendly"]
  },
  {
    title: "Build Your First MCP Server in Python in 10 Minutes",
    type: "Blog",
    tool: "MCP",
    url: "https://dev.to/vertexaisearch/build-your-first-mcp-server-in-python-in-10-minutes-3e19",
    description: "Concise guide using the FastMCP library. Covers JSON-RPC, stdio transport, and automatic tool registration.",
    tags: ["dev.to", "Tutorial", "Python", "Quick Start"]
  },
  {
    title: "Building Custom MCP Servers: Production-Grade AI Agent Tools",
    type: "Blog",
    tool: "MCP",
    url: "https://dev.to/vertexaisearch/building-custom-mcp-servers-a-developers-guide-to-production-grade-ai-agent-tools-46e3",
    description: "Advanced guide covering Streamable HTTP transport, OAuth 2.1 authentication, structured error handling, and MCP Inspector testing.",
    tags: ["dev.to", "Advanced", "Production", "Security"]
  },
  {
    title: "Getting Started with Google A2A: Multi-Agent UI Tutorial",
    type: "Blog",
    tool: "A2A",
    url: "https://medium.com/@googlecloud/getting-started-with-a2a-protocol",
    description: "Hands-on tutorial setting up a multi-agent UI with agents built in different frameworks (LangGraph, CrewAI, ADK) communicating via A2A.",
    tags: ["Medium", "Tutorial", "Multi-Framework", "Hands-On"]
  },
  {
    title: "A2A from Scratch: Build Two Agents and an Orchestrator",
    type: "Blog",
    tool: "A2A",
    url: "https://medium.com/@a2a-protocol/a2a-from-scratch-build-agents-and-orchestrator",
    description: "Practical guide for building two agents and an orchestrator from scratch using the official A2A Python SDK.",
    tags: ["Medium", "Tutorial", "Python SDK", "From Scratch"]
  },
  {
    title: "2025 Complete Guide: Agent2Agent (A2A) Protocol",
    type: "Blog",
    tool: "A2A",
    url: "https://dev.to/google/complete-guide-agent2agent-a2a-protocol",
    description: "Explains the A2A protocol architecture, Agent Cards, and how agents from different frameworks (AG2, CrewAI, Google ADK) communicate.",
    tags: ["dev.to", "Complete Guide", "Protocol", "Interoperability"]
  },
  {
    title: "Mastering LangGraph: Building Stateful, Production-Ready AI Agents in 2026",
    type: "Blog",
    tool: "LangGraph",
    url: "https://medium.com/@langgraph/mastering-langgraph-stateful-production-agents-2026",
    description: "Comprehensive 4,200+ word deep dive covering cyclic graphs, agentic RAG, multi-agent systems, HITL workflows, and deployment strategies.",
    tags: ["Medium", "Deep Dive", "Production", "Advanced"]
  },
  {
    title: "How to Build Better AI Agents with LangGraph",
    type: "Blog",
    tool: "LangGraph",
    url: "https://medium.com/@langgraph/how-to-build-better-ai-agents-with-langgraph",
    description: "Practical approach emphasizing LangGraph mental models — defining state early, conditional edges for decisions, and checkpointing as a safety net.",
    tags: ["Medium", "Tutorial", "Best Practices", "State Management"]
  },
  {
    title: "Build Your First AI Agent with LangGraph (2026)",
    type: "Blog",
    tool: "LangGraph",
    url: "https://dev.to/langgraph/build-your-first-ai-agent-with-langgraph-2026",
    description: "Step-by-step tutorial for building a research agent using the stable v1.0 API. Covers nodes, edges, state, and tool calling.",
    tags: ["dev.to", "Tutorial", "Beginner Friendly", "v1.0 API"]
  },
  {
    title: "Streaming AI Agent with FastAPI & LangGraph",
    type: "Blog",
    tool: "LangGraph",
    url: "https://dev.to/langgraph/streaming-ai-agent-fastapi-langgraph",
    description: "Production-ready guide for implementing SSE streaming, human-in-the-loop pauses, and session persistence with FastAPI.",
    tags: ["dev.to", "Production", "FastAPI", "Streaming"]
  },
  {
    title: "Building AI Agents with Google ADK — 2026 Edition",
    type: "Blog",
    tool: "Google ADK",
    url: "https://medium.com/codex/building-ai-agents-google-adk-2026",
    description: "Covers ADK v2 updates including unified context management, new deployment pipelines, and multi-language support (Python, TypeScript, Java, Go).",
    tags: ["Medium", "Tutorial", "v2 Updates", "Multi-Language"]
  },
  {
    title: "Building a Multi-Agent Orchestration System with AG2",
    type: "Blog",
    tool: "AG2",
    url: "https://dev.to/ag2ai/building-multi-agent-orchestration-system-ag2",
    description: "Simulate a dev team (PM, Architect, Developer) using AG2 and local LLMs via Ollama. Covers GroupChat patterns and tool delegation.",
    tags: ["dev.to", "Tutorial", "Multi-Agent", "Local LLMs"]
  },
  {
    title: "The 2026 AI Agent Framework Decision Guide",
    type: "Blog",
    tool: "General",
    url: "https://dev.to/ai-frameworks/2026-agent-framework-decision-guide",
    description: "High-level comparison to help choose between LangGraph, CrewAI, AG2, Google ADK, and OpenAI Agents SDK based on your production scenario.",
    tags: ["dev.to", "Comparison", "Decision Guide", "Architecture"]
  }
);
