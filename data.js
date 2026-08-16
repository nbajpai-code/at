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
