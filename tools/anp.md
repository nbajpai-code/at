# Agent Network Protocol (ANP)

[Back to Home](../README.md)

The **Agent Network Protocol (ANP)** is an open-source protocol often described as the **"HTTP of the agentic web."** It focuses on secure, decentralized peer-to-peer (P2P) communication between AI agents using W3C standards for identity and trust. While MCP handles tool connectivity and A2A handles task delegation, ANP addresses the challenge of **trustless, cross-organizational agent discovery and collaboration at internet scale**.

---

## 🔑 Core Features & Concepts

### 1. Decentralized Identity (DIDs)
ANP uses **W3C Decentralized Identifiers (DIDs)** for agent identity:
- No central authority required — agents prove identity cryptographically.
- Enables trustless interactions between agents from different organizations.
- Supports verifiable credentials for capability attestation.

### 2. Peer-to-Peer Architecture
Unlike the client-server model of MCP/A2A, ANP is designed for **direct P2P communication**:
- Agents discover and communicate directly without intermediaries.
- Supports both synchronous and asynchronous messaging patterns.
- Designed for internet-scale agent networks.

### 3. JSON-LD Data Format
ANP uses **JSON-LD (Linked Data)** for structured data exchange:
- Self-describing, semantically rich messages.
- Interoperable with existing web standards and knowledge graphs.
- Extensible schema definitions for domain-specific agent interactions.

### 4. Discovery Layer
ANP provides decentralized discovery mechanisms:
- Agent capability advertisements.
- Reputation-based trust scoring.
- Dynamic network topology — agents can join and leave the network freely.

---

## 🛠️ Where ANP Fits in the Protocol Stack

```
┌─────────────────────────────────────────────────────┐
│                  AGENTIC PROTOCOL STACK              │
├─────────────────────────────────────────────────────┤
│  ANP    │ Decentralized P2P discovery & identity    │
├─────────────────────────────────────────────────────┤
│  A2A    │ Agent-to-Agent task delegation & comms    │
├─────────────────────────────────────────────────────┤
│  MCP    │ Agent-to-Tool/Data connectivity           │
├─────────────────────────────────────────────────────┤
│  OASF   │ Standardized agent metadata & schemas     │
├─────────────────────────────────────────────────────┤
│  AGENTS.md │ Repository-level agent context files   │
└─────────────────────────────────────────────────────┘
```

---

## 🔗 Resources & References

- **GitHub Repository:** [agent-network-protocol/ANP](https://github.com/agent-network-protocol)
- **W3C DIDs:** [Decentralized Identifiers Specification](https://www.w3.org/TR/did-core/)
- **JSON-LD:** [JSON for Linking Data](https://json-ld.org/)
