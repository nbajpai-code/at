# AGENTS.md — Context Files for AI Agents

[Back to Home](../README.md)

**AGENTS.md** is an open, vendor-neutral standard for repository-level configuration files designed to guide AI coding agents. Often described as a **"README for AI agents,"** it provides a predictable, centralized location for the operational context that agents need to interact with a codebase effectively. The format is stewarded by the **Agentic AI Foundation (AAIF)** under the Linux Foundation.

---

## 🔑 Core Features & Concepts

### 1. Purpose: Context That Code Can't Convey
`AGENTS.md` holds information that an agent **cannot infer from the code alone**:
- Preferred build commands and package managers
- Testing frameworks and linting conventions
- Architectural decisions and constraints
- Team-specific coding patterns and "gotchas"

### 2. Separation of Concerns

| File | Audience | Purpose |
|------|----------|---------|
| `README.md` | **Humans** | Project overview, setup guide, contribution rules |
| `AGENTS.md` | **AI Agents** | Operational context, build commands, coding conventions |

### 3. Minimalism is Key
Research in 2026 shows that **minimal, curated files outperform verbose ones**:
- Unnecessary instructions increase token overhead.
- If a rule can be enforced by a linter or CI/CD hook, **don't put it in AGENTS.md** — use the tool.
- Keep it to what agents genuinely need to know.

### 4. Monorepo Support
- Files can be **nested within subdirectories**.
- Agents "walk" up the directory tree — the **nearest `AGENTS.md`** takes precedence.
- Use the root file as an index pointing to specialized docs.

### 5. Wide Compatibility
Supported by major coding agents:
- Cursor, GitHub Copilot, Windsurf, Aider, Zed, Claude Code
- For tools using different formats (e.g., `CLAUDE.md`), use a symlink or `@import`.

---

## 🛠️ Example: AGENTS.md File

```markdown
# AGENTS.md

## Build & Run
- Package manager: `pnpm` (not npm or yarn)
- Install: `pnpm install`
- Dev server: `pnpm dev`
- Build: `pnpm build`

## Testing
- Framework: Vitest
- Run all tests: `pnpm test`
- Run single test: `pnpm test -- --filter <test-name>`
- Always run tests before submitting changes

## Code Conventions
- Use TypeScript strict mode
- Use interfaces over type aliases for object shapes
- No default exports — use named exports only
- Error handling: use Result types, not try/catch

## Architecture
- Monorepo managed with Turborepo
- See `docs/ARCHITECTURE.md` for detailed design decisions
- API layer: `/packages/api` — no exceptions, return error objects
- UI layer: `/apps/web` — React with Server Components

## Important Gotchas
- The `auth` package uses a custom OAuth flow — see `packages/auth/README.md`
- Database migrations must be backward-compatible (no destructive changes)
```

---

## 🔗 Resources & References

- **Official Website:** [agents.md](https://agents.md/)
- **Specification:** [AGENTS.md Standard](https://agents.md/spec)
- **Agentic AI Foundation:** [Linux Foundation AAIF](https://www.linuxfoundation.org/press/linux-foundation-launches-agentic-ai-initiative)
- **Best Practices Guide:** [Augment Code: AGENTS.md Guide](https://www.augmentcode.com/blog/agents-md)
