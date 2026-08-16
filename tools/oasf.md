# Open Agentic Schema Framework (OASF)

[Back to Home](../README.md)

The **Open Agentic Schema Framework (OASF)** is a standardized schema system developed under the **AGNTCY initiative** (a project under the Linux Foundation) to define and manage AI agent capabilities, interactions, and metadata. It provides a structured, framework-agnostic way to describe agent attributes so they can be defined once and deployed across different runtimes.

---

## 🔑 Core Features & Concepts

### 1. Framework-Agnostic Agent Definitions
OASF allows you to **define an agent's schema once** and deploy it across multiple runtimes:
- LangGraph, CrewAI, AutoGen/AG2, Google ADK, and others.
- Eliminates framework lock-in for agent specifications.

### 2. Attribute-Based Taxonomies
Agents are described using structured attribute taxonomies:
- **Capabilities** — what the agent can do.
- **Input/Output schemas** — what data it accepts and produces.
- **Relationships** — how it connects to other agents and tools.
- **Metadata** — version, author, security requirements.

### 3. Schema Validation
Built-in tools for validating agent definitions:
- Ensure agents conform to the OASF standard before deployment.
- Catch configuration errors early in the development lifecycle.

### 4. Integration with Open Agent Specification
OASF works alongside the **Open Agent Specification (Agent Spec)** to provide a complete agent definition and deployment pipeline.

---

## 🛠️ Where OASF Fits in the Ecosystem

```
┌─────────────────────────────────────────┐
│         Agent Definition Layer          │
│                                         │
│  ┌─────────┐    ┌──────────────────┐   │
│  │  OASF   │───▶│  Agent Spec      │   │
│  │ (Schema)│    │  (Deployment)    │   │
│  └─────────┘    └──────────────────┘   │
│         │                               │
│         ▼                               │
│  ┌─────────────────────────────────┐   │
│  │    Runtime Adapters             │   │
│  │  LangGraph │ CrewAI │ ADK │ AG2 │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

---

## 🔗 Resources & References

- **GitHub Repository:** [agntcy/oasf](https://github.com/agntcy/oasf)
- **AGNTCY Project:** [agntcy.org](https://agntcy.org/)
- **Open Agent Specification:** [agntcy/agentic-apps](https://github.com/agntcy/agentic-apps)
- **Linux Foundation:** [Agentic AI Foundation](https://www.linuxfoundation.org/press/linux-foundation-launches-agentic-ai-initiative)
