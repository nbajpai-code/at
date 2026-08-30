# 07 — Portfolio & Brand

> **Technical skills determine your ceiling. Visibility determines when you reach it.** This guide covers exactly how to build a portfolio that speaks for itself and a personal brand that attracts \$1M opportunities inbound.

---

## 📋 Table of Contents

- [The Visibility Flywheel](#the-visibility-flywheel)
- [GitHub Portfolio Strategy](#github-portfolio-strategy)
- [Writing About AI](#writing-about-ai)
- [Open Source Contribution](#open-source-contribution)
- [Competition Strategy (Kaggle & Beyond)](#competition-strategy)
- [Conference & Speaking Strategy](#conference--speaking-strategy)
- [Social Media for AI Engineers](#social-media-for-ai-engineers)
- [Building Your Network](#building-your-network)
- [The "T-Shaped" AI Engineer Profile](#the-t-shaped-ai-engineer-profile)
- [Building in Public](#building-in-public)
- [12-Month Brand Building Plan](#12-month-brand-building-plan)

---

## The Visibility Flywheel

Most engineers wait until they're "good enough" to share their work. This is backwards.

```
Build something → Share it → Get feedback → Build something better
        ↑                                            |
        └────────────────────────────────────────────┘

Sharing ACCELERATES the learning loop.
Not sharing makes it 5× slower.
```

The engineers who reach \$1M fastest are not always the most technically skilled — they're the ones whose work is **discoverable**. When a recruiter at Anthropic searches GitHub for "fine-tuning evaluation" or a team lead at OpenAI looks for "LangGraph production", your project should appear.

### The Compounding Math

```
Engineer A (builds in private): 
  Month 12: 0 GitHub stars, 0 followers, 0 referrals
  
Engineer B (builds in public, same technical level):
  Month 12: 500 GitHub stars, 800 Twitter followers, 3 warm referrals at target companies
  
Same technical work. 
Engineer B gets interviews Engineer A never knows exist.
```

---

## GitHub Portfolio Strategy

### What Actually Impresses Top Companies

**Not impressive:**
- A list of tutorials you followed
- "I'm learning ML" repositories with scattered notebooks
- Projects with no README or no deployments
- Copies of existing projects with minor changes

**Impressive:**
- A tool that solves a real problem you actually had
- A research implementation with careful ablations and a write-up
- An open-source library with users (even 20 users)
- A benchmark or dataset that others reference
- A production system with real users

### The Portfolio Architecture

```
Your GitHub Profile
│
├── 📌 Pinned (6 projects — this is your storefront)
│   ├── Specialization flagship project (your best work in your niche)
│   ├── Technical deep-dive (paper implementation + analysis)
│   ├── Production system (something deployed with real users)
│   ├── Open-source tool (something others can install and use)
│   ├── Benchmark/evaluation project (shows rigor)
│   └── Collaboration project (shows you can work with others)
│
├── 📝 Profile README (github.com/your-username)
│   ├── 2-sentence bio (what you do + what you're exploring)
│   ├── Current focus (one sentence on your specialization)
│   ├── Links (blog, Twitter, LinkedIn)
│   └── Featured projects with 1-line descriptions
│
└── 📂 Supporting repos (everything else)
```

### Anatomy of a Great Project README

```markdown
# Project Name — Compelling One-Line Description

Brief paragraph: what does this do, why does it matter, who is it for.

## Demo / Results
[GIF or screenshot or link to live demo]
[Key result: "Achieves 87.3 RAGAS faithfulness, 23% better than naive RAG"]

## What Makes This Different
- Not a tutorial: built to solve [specific real problem]
- Key technical decision #1 and why
- Key technical decision #2 and why

## Quick Start
```bash
pip install project-name
python -m project_name --help
```

## Architecture
[A diagram or clear explanation of how it works]

## Results / Benchmarks
[Table comparing to baseline]

## What I Learned
[2-3 honest lessons — this shows intellectual humility and depth]

## References
[Papers or tools you built on — shows rigor]
```

### Project Ideas That Work

**For LLM/Agent Specialists:**
- `agentic-rag`: RAG system with query decomposition, reranking, and RAGAS eval — fully documented
- `llm-eval-harness`: Custom evaluation framework for domain-specific LLM tasks
- `fine-tune-benchmark`: Comparison of LoRA vs. full fine-tune vs. prompting on 5 tasks
- `multi-agent-debate`: Two-agent debate framework with LLM-as-judge scoring

**For Research/Training Specialists:**
- `mini-llm`: A 100M parameter language model trained from scratch with full documentation
- `dpo-from-scratch`: DPO implemented from first principles with experiments
- `scaling-experiments`: Small-scale reproduction of Chinchilla scaling law experiments

**For AI Infra Specialists:**
- `vllm-benchmark`: Comprehensive benchmark of vLLM, TGI, and TensorRT-LLM across hardware
- `quantization-study`: Systematic comparison of quantization methods and quality tradeoffs
- `ml-serving-patterns`: Production patterns for reliable, cost-efficient LLM serving

---

## Writing About AI

Writing is the highest-leverage brand-building activity available to an AI engineer.

### Why Writing Works

- A good technical post gets read thousands of times (work once, reach thousands)
- It forces you to understand things deeply enough to explain them
- It makes your work discoverable via search
- It demonstrates communication skills (critical for Staff+ and beyond)
- It generates inbound opportunities (recruiters, collaborators, users)

### What to Write

**The five post types that work:**

**1. The Deep Dive** (most valuable, most effort)
> "I implemented LoRA from scratch — here's what I learned about how it actually works"

Format: motivation → implementation walkthrough → key insights → what surprised me

**2. The Benchmark / Comparison**
> "I benchmarked 6 vector databases for RAG — the results surprised me"

Format: setup → methodology → results table → analysis → when to choose each

**3. The Project Writeup**
> "How I built a multi-agent research system that autonomously reads papers"

Format: problem → approach → architecture → results → lessons learned

**4. The Paper Explanation**
> "Flash Attention explained — the math and the intuition"

Format: what problem → key insight → mechanism → impact

**5. The Tool Review**
> "LangGraph after 3 months in production: what works and what doesn't"

Format: context → initial impressions → what's great → what's frustrating → verdict

### Writing Quality Framework

Before publishing, ask:
- **Does it add value?** Does it say something that isn't already clearly said elsewhere?
- **Is it specific?** Vague posts don't build credibility. "I used RAG" vs. "I tried 4 chunking strategies and here's what I measured"
- **Does it have code?** Technical posts without code examples are less credible and useful
- **Is it honest?** Don't only show successes. What failed? What surprised you?
- **Does it have a clear conclusion?** What should the reader take away?

### Publishing Platform Strategy

| Platform | Best For | Strategy |
| :--- | :--- | :--- |
| **Your own blog** (Substack / GitHub Pages) | Long-form, canonical home for your work | Publish here first; cross-post everywhere else |
| **Medium / Towards Data Science** | Reaching new audiences via search and curation | Cross-post after your blog; keep canonical URL yours |
| **LinkedIn** | Professional audience; recruiter visibility | Post short versions with links to full posts |
| **Twitter/X** | Real-time AI community; viral distribution | Thread format; quote your own posts |
| **HuggingFace** | ML community specifically | Share model cards, dataset cards, Space demos |

**Posting cadence**: Quality > quantity. One exceptional post per month beats four mediocre weekly posts.

---

## Open Source Contribution

### Why OSS Contributions Matter

1. **Direct proof of ability**: Anyone can claim to know a framework. A merged PR proves it.
2. **Network building**: You get to know maintainers, who are usually senior engineers at top companies.
3. **Code reviews from world-class engineers**: Free, high-quality mentorship.
4. **Codebase understanding**: Reading production-grade AI code teaches patterns you can't learn in tutorials.

### The Contribution Progression

**Stage 1 — Documentation** (Week 1–2)
Fix confusing docs, add missing examples, improve error messages. Lowest friction; always welcomed.

**Stage 2 — Bug Fixes** (Week 3–6)
Fix issues labeled `good first issue` or `bug`. These exist in every major AI repo.

**Stage 3 — Feature Additions** (Month 2–4)
Add a small feature that the community has requested. Discuss in issue before building.

**Stage 4 — Substantive Contributions** (Month 4+)
Propose and implement a significant improvement: a new integration, performance optimization, or API design.

### Which Projects to Target

| Project | Why | Getting Started |
| :--- | :--- | :--- |
| [LangChain](https://github.com/langchain-ai/langchain) | Most used LLM framework; large community | Issues labeled `good first issue` |
| [LangGraph](https://github.com/langchain-ai/langgraph) | Growing fast; maintainers responsive | Docs and examples first |
| [PEFT (HuggingFace)](https://github.com/huggingface/peft) | Central to fine-tuning work | Test improvements; docs |
| [vLLM](https://github.com/vllm-project/vllm) | Highest-impact serving project | Performance, docs, integrations |
| [Axolotl](https://github.com/axolotl-ai-cloud/axolotl) | Fine-tuning; active community | Config options, documentation |
| [CrewAI](https://github.com/crewAIInc/crewAI) | Fast-growing agents framework | New integrations, tools |
| [Ollama](https://github.com/ollama/ollama) | Local model serving; massive adoption | Model support, docs |

---

## Competition Strategy

### What Competitions Signal (and What They Don't)

**They signal:**
- You can implement solutions under time pressure
- You understand evaluation metrics deeply
- You can read others' code and adapt solutions
- You're persistent and systematic

**They don't signal:**
- Research ability
- Production engineering skills
- Team collaboration
- Architectural thinking

**Recommendation**: Do 1–2 Kaggle competitions to get the experience and a portfolio entry. Then redirect time to building real projects. Top Kaggle rankings are impressive but not the primary signal at frontier AI labs.

### How to Extract Maximum Value from Competitions

1. **Read top solutions after competition ends** — this is where you learn the most
2. **Write up your approach** — even a 12th-place finish with a good writeup builds credibility
3. **Join discussion forums** — this is where you meet other strong engineers
4. **Choose competitions in your specialization area** — NLP competitions if you're an LLM engineer

### Beyond Kaggle

| Competition | Focus | Prestige |
| :--- | :--- | :--- |
| [Kaggle](https://kaggle.com) | Classic ML → LLM tasks | Industry; good for Applied MLE |
| [ARC-AGI Prize](https://arcprize.org/) | Reasoning and generalization | Research signal |
| [SWE-bench](https://swe-bench.github.io/) | Agent coding ability | Research + Applied |
| [Chatbot Arena](https://chat.lmsys.org/) | Model evaluation contribution | Research community signal |
| [HuggingFace Open LLM Leaderboard](https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard) | SOTA model development | Research signal |

---

## Conference & Speaking Strategy

### Why Speaking Accelerates Everything

Speaking at a conference puts 10× more people into a room where you demonstrate expertise in 45 minutes than any other activity. The ratio of effort to reach is unmatched.

### The Progression

**Level 1: Local Meetups** (Month 6–12)
- [MLOps Community meetups](https://mlops.community/)
- Local AI/ML groups on Meetup.com
- University AI clubs (if applicable)

Acceptance rate: ~90%. Great for practice and local network.

**Level 2: Virtual Conferences & Online Events** (Month 9–18)
- AI Engineer Summit (virtual + in-person)
- LLMs in Production conference
- NeurIPS workshops (competitive but submittable)

**Level 3: Major Conferences** (Month 18–36)
- NeurIPS, ICLR, ICML (academic; peer-reviewed papers required)
- AI Engineer World's Fair
- MLSys (systems focus)
- GTC (NVIDIA; practitioner focus)

### What to Present

The best talks are **specificity + surprise**:
- Bad: "Introduction to RAG" (everyone knows RAG now)
- Good: "Why semantic chunking failed us in production and what we did instead"
- Bad: "LangGraph tutorial" (just watch the docs)
- Good: "Lessons from 6 months of running production LangGraph agents at 10,000 req/day"

---

## Social Media for AI Engineers

### Twitter/X Strategy

Twitter is where the AI community actually lives. This is where papers get discussed, new tools get discovered, and connections get made.

**What to post:**
- Findings from your experiments (with numbers)
- Interesting things you noticed while implementing a paper
- Questions to the community (genuine ones)
- Short threads explaining a complex concept
- Behind-the-scenes of what you're building

**Engagement strategy:**
- Follow 50 AI researchers and practitioners you admire
- Reply thoughtfully to their posts (not just "great post!")
- Quote-tweet with your own perspective when you disagree
- Consistency > virality — post 3–5× per week

**What to avoid:**
- Generic "AI is amazing" takes
- Sharing others' content without your perspective
- Complaining about the state of AI without constructive analysis

### LinkedIn Strategy

LinkedIn is where recruiters find you. Optimize it for discoverability.

**Profile optimization:**
- Headline: "AI/ML Engineer | LLM Fine-Tuning & RAG | [Current Company]" — not just "Engineer"
- Featured: link to your top GitHub project, best blog post
- About: 3–5 sentences that explain what you're expert at and what you're building
- Experience: describe projects and impact, not just job titles
- Skills: prioritize ML-specific skills (PyTorch, LangGraph, etc.)

**Content strategy:**
- Share project writeups when you publish them
- Share what you're learning (1–2× per week)
- Engage with AI thought leaders' posts
- Announce milestones (first OSS PR merged, project reaches 100 stars)

---

## Building Your Network

### The Network Model That Works

**Don't:** Spam connection requests to people you've never interacted with, asking for referrals.

**Do:** Build authentic relationships through shared work and intellectual exchange.

```
Interact with someone's content (comment, share, implement their idea)
         ↓
They notice you; you start to appear on their radar
         ↓
Open a relevant GitHub issue on their project
         ↓
They review your PR — you have a real interaction
         ↓
DM with a specific question (not "can I pick your brain")
         ↓
Real relationship exists now
         ↓
Referral is natural when the time comes
```

### Communities That Matter

**Discord Communities:**
- Latent Space Discord (~30K ML engineers)
- Hugging Face Discord
- LangChain Discord
- Together AI Discord
- GPU Mode Discord (GPU programming focus)

**Slack Communities:**
- MLOps Community Slack
- DataTalks.Club

**Online Forums:**
- [Alignment Forum](https://alignmentforum.org/) (for safety-oriented engineers)
- [EleutherAI Discord](https://discord.gg/zBGx3azzUn) (open-source research)
- Reddit: r/MachineLearning, r/LocalLLaMA, r/LanguageTechnology

---

## The "T-Shaped" AI Engineer Profile

The profile that maximizes career optionality:

```
Broad knowledge (horizontal bar of the T):
  Classical ML → DL → LLMs → Agents → Systems → Data Engineering

Deep expertise (vertical bar of the T):
  ONE thing you are top 5% in globally
  (e.g., "RAG system optimization" or "LoRA fine-tuning for code" or "LangGraph production")
```

**The broad knowledge signals**: You can be trusted with cross-cutting decisions; you're not brittle.
**The deep expertise signals**: You provide unique value; you're not replaceable.

Your personal brand should communicate both clearly:
> *"I'm an AI engineer who specializes in building production RAG systems. I have broad knowledge of LLMs, agents, and MLOps, with particularly deep expertise in retrieval optimization and evaluation. I've open-sourced [project] and written about [topics]."*

---

## Building in Public

### The Weekly Public Build Log

Every Friday, post a brief log of what you built this week:

```
🏗️ Week 42 Build Log

Built this week:
• Added reranking to my RAG system — improved RAGAS faithfulness from 0.71 to 0.84
• Wrote tests for the chunking module (finally)
• Read the Flash Attention 2 paper — key insight: [...]

Shipped this week:
• v0.3.0 of [project] is live — added hybrid search support

Struggled with:
• LangGraph state management when tools raise exceptions — still figuring this out

Next week:
• Implement corrective RAG (CRAG) and benchmark vs current approach

[Link to project]
```

This format is:
- **Low effort** (15 minutes to write)
- **High value** (shows consistent progress and intellectual honesty)
- **Community-building** (others will reply about the CRAG question)

---

## 12-Month Brand Building Plan

| Month | GitHub | Writing | OSS | Speaking | Social |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1–3 | First 3 projects with proper READMEs | 2 posts published | Fix 1 documentation issue | None | Create profiles; follow 50 people |
| 4–6 | 1 project gaining external interest | 2 posts/month | First bug fix PR merged | Submit 1 meetup proposal | 3 posts/week; engage daily |
| 7–9 | 1 project with 50+ stars | Deep-dive post on specialization | 2+ merged PRs | Give 1 meetup talk | Consistent weekly build logs |
| 10–12 | 1 project with 200+ stars or real users | Start email newsletter | Substantive feature contribution | Apply to virtual conf CFP | 800+ Twitter followers |

---

**Next Step**: Read [08 — Compensation & Career](./08_compensation_and_career.md) to turn your skills and brand into maximum compensation.
