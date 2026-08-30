# 02 — The Realistic Roadmap

> **A 24-month, phase-by-phase roadmap with OKR-style quarterly goals, pace calibration by entry level, and honest failure-mode analysis.** This is not a syllabus — it's an execution plan.

---

## 📋 Table of Contents

- [The Philosophy of This Roadmap](#the-philosophy-of-this-roadmap)
- [Phase 0 — Honest Self-Assessment (Week 1–2)](#phase-0--honest-self-assessment)
- [Phase 1 — Foundations (Month 1–3)](#phase-1--foundations-month-13)
- [Phase 2 — Core ML/DL Mastery (Month 4–6)](#phase-2--core-mldl-mastery-month-46)
- [Phase 3 — Specialization + First Real Projects (Month 7–12)](#phase-3--specialization--first-real-projects-month-712)
- [Phase 4 — Production AI + Advanced Specialization (Month 13–18)](#phase-4--production-ai--advanced-specialization-month-1318)
- [Phase 5 — Industry-Level Contributions (Month 19–24)](#phase-5--industry-level-contributions-month-1924)
- [OKR Templates by Quarter](#okr-templates-by-quarter)
- [Pace Calibration by Entry Level](#pace-calibration-by-entry-level)
- [The Weekly System That Works](#the-weekly-system-that-works)
- [Common Failure Modes](#common-failure-modes)
- [Measuring Progress](#measuring-progress)

---

## The Philosophy of This Roadmap

**Three core principles drive every decision in this plan:**

### 1. Output > Input
Hours spent studying is a vanity metric. The only real metric is what you shipped, built, or published. Every phase is structured around **output milestones**, not study hours.

### 2. Depth Beats Breadth
The market pays premiums for specialists. Knowing 20 frameworks shallowly is worth less than knowing 2 deeply. Each phase will force you to go deeper rather than wider.

### 3. Build in Public from Day One
Don't wait until you're "good enough" to share your work. The engineers who grow fastest are the ones who share early, get feedback, and iterate. Visibility compounds.

---

## Phase 0 — Honest Self-Assessment

**Duration**: 1–2 weeks
**Output**: Written skills inventory + specialization direction chosen

### Self-Audit Exercise

Answer these questions in writing (not in your head):

**Technical audit:**
1. What can I build from scratch without looking anything up?
2. What breaks when I try to build something non-trivial?
3. Where do I slow down because I don't understand the underlying concept?

**Career audit:**
1. What archetype am I targeting? (Research Engineer / Applied MLE / AI Infra / Founder)
2. What companies are on my target list? (Write 5 specific companies + teams)
3. What is my target TC in 24 months? (Be specific: \$X base, \$Y equity)

**Time audit:**
1. How many hours per week can I realistically dedicate? (1–5hrs: slow path | 5–10hrs: standard path | 10–20hrs: aggressive path)
2. What do I need to stop doing to create that time?

### Specialization Decision

Choose **one primary specialization** before Phase 1 begins. You can evolve this, but starting without direction is the fastest way to waste time.

| Specialization | Best For | Key Skill to Build |
| :--- | :--- | :--- |
| **LLM Engineering & Agents** | Applied MLE, AI Founder | LangGraph, RAG, fine-tuning, evals |
| **Model Training & Research** | Research Engineer | Distributed training, PyTorch internals, paper reading |
| **AI Infrastructure & Serving** | AI Infra Engineer | GPU optimization, CUDA, Kubernetes, vLLM |
| **Multimodal AI (Vision+Language)** | Applied MLE, Research | CLIP, diffusion models, VLMs |
| **AI Safety & Alignment** | Research Eng at safety labs | RLHF, interpretability, evals design |

---

## Phase 1 — Foundations (Month 1–3)

**Theme**: "Earn the right to learn ML by mastering the prerequisites"

**North Star**: By the end of month 3, you can implement a neural network from scratch in NumPy, explain backpropagation to a 12-year-old, and have a working Python development environment that you're proud of.

---

### Month 1: Mathematics + Python Mastery

#### Goals
- Linear algebra fluent enough to understand attention mechanisms
- Probability/statistics fluent enough to understand loss functions
- Python: NumPy vectorized ops, no more for-loops where vectorization applies

#### Weekly Breakdown

**Week 1–2: Linear Algebra**
- Resource: [3Blue1Brown Essence of Linear Algebra](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab) (free, 15 videos, ~5hrs)
- Resource: [fast.ai Computational Linear Algebra](https://github.com/fastai/numerical-linear-algebra) (free, applied focus)
- Daily practice: Implement matrix operations in NumPy from scratch — dot product, matrix multiply, eigendecomposition, SVD
- **Checkpoint**: Can you implement attention (Q, K, V matrices) from scratch? If yes, move on.

**Week 3: Calculus & Optimization**
- Resource: [3Blue1Brown Essence of Calculus](https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr) (free, 12 videos)
- Focus: Chain rule, partial derivatives, gradient descent — the rest is nice-to-have
- Daily practice: Implement gradient descent on toy functions; visualize loss surfaces

**Week 4: Probability & Statistics**
- Resource: *Probability for Machine Learning* chapters 1–5 (free PDF by Jason Brownlee)
- Focus: Bayes' theorem, MLE, entropy, KL divergence
- Daily practice: Implement a Naive Bayes classifier from scratch

#### Month 1 Deliverable
- [ ] GitHub repo: "ml-from-scratch" — NumPy implementations of: linear regression, logistic regression, k-means, basic neural network with backprop

---

### Month 2: Deep Learning Fundamentals

**Week 5–6: Neural Networks from Scratch**
- Resource: [Andrej Karpathy — Neural Networks: Zero to Hero](https://karpathy.ai/zero-to-hero.html) (**mandatory** — the single best resource for this phase)
  - micrograd: builds a tiny autograd engine
  - makemore: character-level language model
  - GPT from scratch: implement a small GPT entirely from scratch
- Daily practice: Follow along but type every line yourself. Never copy-paste.

**Week 7–8: PyTorch Fluency**
- Resource: [PyTorch Official Tutorials](https://pytorch.org/tutorials/) — complete the first 10
- Resource: [fast.ai Practical Deep Learning Part 1](https://course.fast.ai/) (free) — Lessons 1–5
- Daily practice: Re-implement your NumPy neural network in PyTorch; build a CNN for image classification

#### Month 2 Deliverable
- [ ] Implement GPT-2 (small) from scratch following Karpathy's lecture — no copying, understand every line
- [ ] Train a simple image classifier (CIFAR-10 or MNIST) in PyTorch with >95% accuracy
- [ ] Add both to your GitHub

---

### Month 3: LLMs + ML Ecosystem

**Week 9–10: How LLMs Actually Work**
- Resource: [Andrej Karpathy — Let's reproduce GPT-2](https://www.youtube.com/watch?v=l8pRSuU81PU) (4h video — watch it all)
- Resource: [Hugging Face NLP Course](https://huggingface.co/learn/nlp-course) — Chapters 1–4
- Focus: Tokenization, attention patterns, generation strategies (greedy, beam, sampling), KV cache

**Week 11–12: The Ecosystem**
- Hugging Face Transformers: load, fine-tune, and generate with any model
- Weights & Biases: experiment tracking setup
- LangChain basics: chains, prompts, simple RAG pipeline

#### Month 3 Deliverable
- [ ] Fine-tune a small LLM (e.g., GPT-2 or Llama-3-8B with LoRA) on a custom dataset using HuggingFace TRL
- [ ] Build a simple RAG chatbot that can answer questions about a PDF of your choice
- [ ] Both on GitHub with a proper README

#### Phase 1 Exit Criteria ✅
- [ ] Can implement a Transformer from scratch (no looking up the code)
- [ ] Can explain backprop, attention, and tokenization to a non-ML engineer
- [ ] Have 3 GitHub projects showing progression
- [ ] Spent at least 50% of study time building, not watching

---

## Phase 2 — Core ML/DL Mastery (Month 4–6)

**Theme**: "Become dangerous — go from 'I understand the basics' to 'I can solve real problems'"

**North Star**: By month 6, you have completed a meaningful Kaggle competition (top 20% or better), implemented at least one paper, and can discuss ML systems with a Senior ML Engineer without feeling lost.

---

### Month 4: Advanced Deep Learning + Reading Papers

**Goals**:
- Implement 2 seminal papers from scratch
- Understand training instabilities and how to fix them
- Learn the skill of reading ML papers efficiently

**Paper Implementation Track (pick 2):**
- [Attention Is All You Need (2017)](https://arxiv.org/abs/1706.03762) — implement from scratch
- [LoRA (2021)](https://arxiv.org/abs/2106.09685) — implement the adapter mechanism
- [RLHF / InstructGPT (2022)](https://arxiv.org/abs/2203.02155) — implement the SFT step
- [RAG (2020)](https://arxiv.org/abs/2005.11401) — implement the full pipeline

**How to read a paper (15-minute method)**:
1. Read title, abstract, conclusion first (3 min)
2. Scan figures and tables (3 min)
3. Read introduction (4 min)
4. Read methods section (5 min)
5. Decide: implement now, come back later, or skip

**Deliverable**: 2 paper implementations on GitHub with a blog post explaining each

---

### Month 5: Specialization Deep Dive + First Competition

**LLM/Agents Track (recommended for most):**
- Complete the full [LangChain Academy](https://academy.langchain.com/) course (free)
- Build a full multi-agent system with LangGraph
- Study: [Prompt Engineering Guide](https://www.promptingguide.ai/)
- Build a production-quality RAG system with hybrid search, reranking, and RAGAS evaluation

**Research/Training Track:**
- Deep dive into distributed training: FSDP, DeepSpeed ZeRO
- Implement a training loop with gradient accumulation, mixed precision, gradient clipping
- Run a multi-GPU training experiment (even if small)

**Kaggle / Competition (everyone):**
- Find an active NLP or ML competition on Kaggle
- Goal: top 30% — not winning, learning to compete
- Join the discussion threads; read top solutions from past competitions

**Deliverable**: Kaggle competition notebook + writeup on GitHub

---

### Month 6: Evaluation Mastery + System Thinking

The most underrated skill in AI engineering: **rigorous evaluation**.

**Topics:**
- Evaluation frameworks: MMLU, HumanEval, MTEB, RAGAS
- Building your own eval harness with LLM-as-judge
- A/B testing for AI systems
- Error analysis: slice performance, find where your model fails

**System Design Basics for AI:**
- [Chip Huyen's AI Engineering book](https://www.oreilly.com/library/view/ai-engineering/9781098166298/) — Chapters 1–5
- How to think about latency, throughput, and cost
- When to use RAG vs. fine-tuning vs. prompting
- Vector database selection and trade-offs

**Deliverable**: Build a complete AI evaluation dashboard for your RAG system — track faithfulness, relevance, and answer quality over time

#### Phase 2 Exit Criteria ✅
- [ ] 2 paper implementations on GitHub
- [ ] Completed 1 Kaggle competition (any rank — the learning matters)
- [ ] Can design an evaluation harness for an AI system
- [ ] Starting to understand system-level trade-offs (latency vs. cost vs. quality)

---

## Phase 3 — Specialization + First Real Projects (Month 7–12)

**Theme**: "Build things people actually use"

**North Star**: By month 12, you have 3 substantial AI projects in your portfolio that non-trivially demonstrate your specialization. At least one is used by people you don't know.

---

### Month 7–8: Production-Quality Project #1

**The rule**: Your first "real" project must have:
1. A real user (even 10 users counts)
2. A live deployment (Hugging Face Spaces, Railway, Modal, or AWS)
3. An evaluation system tracking quality over time
4. A proper README that explains what problem it solves

**Project ideas by specialization:**

| Specialization | Project Idea |
| :--- | :--- |
| LLM/Agents | AI research assistant that reads papers and answers questions |
| LLM/Agents | Multi-agent coding assistant that writes, tests, and debugs code |
| Vision+Language | App that describes images for visually impaired users |
| AI Safety | Benchmark harness that tests LLMs for common failure modes |
| AI Infra | Open-source tool that benchmarks inference latency across providers |

**Deliverable**: Deployed, working application. At least 10 external users.

---

### Month 9–10: Open Source Contribution

**Why this matters**: Contributing to major AI repos signals that you can work in a professional codebase at scale. It's one of the strongest resume signals for top companies.

**Progression:**
1. Week 1–2: Find a good first issue in: [LangChain](https://github.com/langchain-ai/langchain/issues?q=is%3Aissue+label%3A%22good+first+issue%22), [PEFT](https://github.com/huggingface/peft/issues), [vLLM](https://github.com/vllm-project/vllm/issues?q=good+first+issue), [LlamaIndex](https://github.com/run-llama/llama_index/issues)
2. Week 3–4: Open a PR. Even if it takes longer than expected, complete it.
3. Month 10: Open 2–3 more PRs. Start being responsive to issues even if you don't fix them yet.

**Deliverable**: At least 2 merged PRs in a major AI open-source project

---

### Month 11–12: Build Your Second + Third Projects + Start Writing

**Project #2 Rule**: Push yourself technically beyond project #1.
- If #1 used existing APIs → #2 must involve fine-tuning
- If #1 was single-agent → #2 must be multi-agent
- If #1 was text-only → #2 must add a modality (vision, audio, code)

**Project #3 Rule**: This one should be *collaborative* — build it with one or two other engineers you've met online (Discord, Twitter, GitHub). This builds your network while producing a portfolio piece.

**Writing (start now)**:
- Write one technical post per month minimum
- Platform: your own blog (Substack or GitHub Pages) + cross-post to Medium and LinkedIn
- Topics: what you built, what you learned, what surprised you
- Goal: not to go viral — to have a body of work when recruiters Google you

**Deliverable**: 3 projects deployed + 3+ blog posts published

#### Phase 3 Exit Criteria ✅
- [ ] 3 portfolio projects, each with real users or stars
- [ ] 2+ merged OSS PRs
- [ ] 3+ published technical blog posts
- [ ] Active in at least 1 AI community (Discord, Twitter, GitHub)

---

## Phase 4 — Production AI + Advanced Specialization (Month 13–18)

**Theme**: "Become the person your team asks when things get hard"

**North Star**: By month 18, you can architect and deliver a complete AI system in a production environment, and you have one area of genuine expertise that your peers recognize.

---

### Month 13–15: Production Systems Deep Dive

**MLOps & Serving:**
- Complete [Full Stack Deep Learning](https://fullstackdeeplearning.com/) (free, updated for LLMs)
- Deploy a model with vLLM or TGI — benchmark, profile, optimize
- Build a complete MLOps pipeline: data → training → eval → deploy → monitor
- Learn OpenTelemetry for LLM observability

**Cost Engineering:**
- Calculate cost-per-query for 3 different serving strategies
- Implement quantization (GPTQ or AWQ) and measure quality/cost tradeoff
- Implement speculative decoding — understand why it works

**Advanced Specialization Sprint** (pick one):
- **LoRA mastery**: Implement LoRA from scratch; run 10 fine-tuning experiments with careful ablations; write up findings
- **RAG mastery**: Build 5 different RAG architectures; evaluate all with RAGAS; open-source your findings
- **Agent mastery**: Build a LangGraph agent that reliably completes a complex task; stress-test it with 100 adversarial inputs

**Deliverable**: A technical deep-dive post on your specialization sprint — this is the kind of content that gets you recruiter DMs

---

### Month 16–18: Target Company Research + Skill Alignment

**Step 1**: Map your exact target companies to their actual engineering challenges.
- Read their engineering blogs (not press releases)
- Read the papers their teams publish
- Look at their open-source repos and GitHub contribution history
- Find 5 engineers at each company on LinkedIn — study their background

**Step 2**: Close the gaps.
- What does your target company care about that you don't have yet?
- If OpenAI → your training infra skills matter; read their system papers
- If Anthropic → your safety/evals knowledge matters; read their alignment papers
- If a startup → your speed of building matters; ship something in a weekend

**Step 3**: Warm up your network.
- Follow the engineers you identified on Twitter/X and GitHub
- Comment thoughtfully on their posts
- Open issues or PRs in their open-source projects
- Attend virtual events they host or speak at

**Deliverable**: A written "target company brief" for your top 3 companies — their tech stack, open problems, team culture, and your specific angle of entry

#### Phase 4 Exit Criteria ✅
- [ ] Have run a complete production AI system (not a toy)
- [ ] Deep expertise recognized by at least some people in the community
- [ ] Have warm connections at 2+ target companies
- [ ] Could pass a first-round technical screen today

---

## Phase 5 — Industry-Level Contributions (Month 19–24)

**Theme**: "Make yourself impossible to ignore"

**North Star**: By month 24, you have received at least one inbound recruiter contact from a target company, completed 2+ full interview loops, and have a concrete offer or a clear plan to get one within 3 months.

---

### Month 19–21: Publish + Present

**Paper / Technical Report:**
- Write a technical report on your area of specialization
- Doesn't have to be NeurIPS-quality — an arXiv preprint with novel analysis or benchmarks is enough
- Share on Twitter/X, HuggingFace, and relevant Discord communities
- If the reception is good, submit to a workshop at NeurIPS/ICLR/ICML

**Conference / Meetup Presence:**
- Submit a talk proposal to 2–3 AI meetups or regional conferences
- Local ML groups are easy to get into; they're desperate for speakers
- Even one talk positions you as an expert to everyone in the room

**OSS Project of Your Own:**
- If your tool/library has accumulated attention, double down on it
- Add documentation, tests, examples, a Discord server
- Aim for 100+ GitHub stars by month 21

---

### Month 22–24: The Interview Campaign

**Mindset**: This is a campaign, not a job application. You are creating competitive pressure deliberately.

**The Timeline:**
```
Month 22: Referral outreach to 5–10 people at target companies
Month 23: Applications open; initial screens; take-home projects
Month 24: On-site loops; offers; negotiation; decision
```

**Interview Preparation (by type):**

**Coding Screens:**
- LeetCode: 100 problems minimum, focused on Medium/Hard trees, graphs, DP
- Emphasis: pattern recognition over memorization
- Practice talking while coding (interview environment simulation)

**ML Design / System Design:**
- Practice designing: RAG pipeline, fine-tuning system, model serving infra, evaluation harness
- Framework: requirements → constraints → high-level design → deep dive → trade-offs
- Resources: [ML System Design (Chip Huyen)](https://huyenchip.com/machine-learning-systems-design/toc.html)

**Research Discussions (for frontier labs):**
- Read 3 papers published by the team you're interviewing with
- Be able to discuss your own projects at a depth that shows genuine insight
- Practice: "Tell me about the most technically interesting thing you've built"

**Deliverable**: 2 completed interview loops; 1 offer in hand

#### Phase 5 Exit Criteria ✅
- [ ] Published paper, technical report, or significant technical blog post
- [ ] Spoke at a meetup or conference
- [ ] Completed at least 2 full interview loops (regardless of outcome)
- [ ] Have a written analysis of what you'd do differently in each interview

---

## OKR Templates by Quarter

### Quarter 1 (Month 1–3): "Foundation Quarter"

```
Objective: Build an unshakeable technical foundation

KR1: Implement a Transformer from scratch with 0 reference code — verified by 
     peer review
KR2: Complete 3 GitHub projects (linear regression, GPT, fine-tuned LLM) each 
     with >5 stars from people I don't know
KR3: Read and summarize 12 ML papers (1/week) — summaries published on blog
KR4: Spend ≥60% of study time building, tracked weekly
```

### Quarter 2 (Month 4–6): "Mastery Quarter"

```
Objective: Go deep enough to be dangerous in my chosen specialization

KR1: Complete 2 paper implementations with public write-ups
KR2: Top 30% on 1 Kaggle competition
KR3: Build and deploy 1 AI app with ≥10 external users
KR4: Have 1 meaningful code review from an engineer more senior than me
```

### Quarter 3 (Month 7–9): "Portfolio Quarter"

```
Objective: Build work that speaks louder than my resume

KR1: 3 portfolio projects live, totaling ≥100 GitHub stars
KR2: 2 merged PRs in a major open-source AI project
KR3: 3 technical blog posts published, at least 1 with ≥500 reads
KR4: Active membership in ≥2 AI communities
```

### Quarter 4 (Month 10–12): "Specialization Quarter"

```
Objective: Become the go-to person for my specialization

KR1: Can name 5 people who recognize my work in my specialization
KR2: Have written a 5,000+ word technical deep-dive on my specialization
KR3: Have warm introductions to ≥3 engineers at target companies
KR4: Could pass a first-round technical phone screen at a target company
```

### Quarter 5 (Month 13–15): "Production Quarter"

```
Objective: Bridge the lab-to-production gap completely

KR1: Run a complete MLOps pipeline: training → eval → deploy → monitor
KR2: Benchmark and optimize inference for 1 model — documented results
KR3: Open-source 1 tool that solves a real production AI problem
KR4: Have a written "target company brief" for my top 3 companies
```

### Quarter 6 (Month 16–18): "Positioning Quarter"

```
Objective: Make myself discoverable and attractive to target companies

KR1: Receive ≥1 inbound recruiter message from a target company
KR2: Have given ≥1 public talk (meetup, conference, webinar)
KR3: 500+ followers on technical social media (Twitter/X, LinkedIn)
KR4: Have direct conversations with ≥5 engineers at target companies
```

### Quarter 7–8 (Month 19–24): "Offer Quarter"

```
Objective: Convert positioning into competitive offers

KR1: Complete ≥2 full interview loops at target companies
KR2: Have ≥1 written offer from a target company
KR3: Negotiate offer within 20% of maximum possible compensation
KR4: Have a clear "career north star" for the next 3 years written down
```

---

## Pace Calibration by Entry Level

### If You're a Student (No Work Experience)

**Compress**: Phases 1–2 can happen simultaneously with coursework
**Expand**: Phase 3–4 need more time — you're building credibility from zero
**Priority**: Open source > competitions > internship applications
**Realistic timeline**: 30 months to first \$300K+ offer; 5+ years to \$600K+

### If You're a Working SWE (2–5 Years Experience)

**Compress**: Phase 1 can be cut to 4–6 weeks if your Python/CS foundations are strong
**Expand**: You may need more time in Phase 3 — portfolio work happens on evenings/weekends
**Priority**: Leverage existing systems knowledge; focus on ML/AI gap
**Realistic timeline**: 18–24 months to first \$350K+ offer; 3–4 years to \$700K+

### If You're a Data Scientist / Analyst

**Compress**: You likely have ML and statistics foundations
**Expand**: Seriously invest in Phase 1's CS/engineering side — this is your gap
**Priority**: Production systems, software engineering rigor, LLM-specific skills
**Realistic timeline**: 18–24 months to first \$300K+ offer; 3–4 years to \$600K+

### If You're an ML Practitioner (MLE / AI Engineer)

**Compress**: Phases 1–3 likely; assess honestly what you're actually missing
**Expand**: Phases 4–5 — positioning and compensation strategy are usually the gaps
**Priority**: Deep specialization + brand building + interview preparation
**Realistic timeline**: 12–18 months to significant comp increase; 2–3 years to \$700K+

---

## The Weekly System That Works

**Sunday (Planning, 30 min)**:
- Review the week's OKR progress
- Plan this week's build target
- Identify the 3 most important things to accomplish

**Monday–Friday (Build Days)**:
- First 1–2 hours: Your hardest build task (before email, social media, etc.)
- Zero context-switching during deep work blocks
- Log what you built at day's end (2 sentences)

**Saturday (Review + Write)**:
- Write your weekly log (what did I build? what did I learn? what blocked me?)
- If you have a blog, this is your writing day
- Engage with 3 people in your AI community

**Monthly review (1 hour)**:
- Score your OKRs: Green (>70% done) / Yellow (40–70%) / Red (<40%)
- Identify the single biggest thing holding you back
- Adjust next month's plan accordingly

---

## Common Failure Modes

### ❌ Tutorial Hell
**Symptom**: You've watched 200 hours of YouTube AI tutorials and built nothing original.
**Fix**: After every tutorial, close the browser and rebuild what you just learned from scratch. If you can't, you didn't learn it.

### ❌ Breadth Over Depth
**Symptom**: You know 15 frameworks at a shallow level and can't go deep on any of them.
**Fix**: Pick 2 frameworks maximum. Master them. Say no to everything else for 3 months.

### ❌ Isolation
**Symptom**: You've been studying alone for months with no feedback from anyone.
**Fix**: Share your work publicly this week, regardless of how "unfinished" it feels. Join 1 Discord community. Have 1 conversation with another AI engineer.

### ❌ Perfectionism Paralysis
**Symptom**: Your projects are 80% done but never published because they're "not ready."
**Fix**: Ship the 80% version today. Write "WIP" in the README. Getting feedback on an imperfect project is 10× more valuable than polish in isolation.

### ❌ Ignoring Compensation Strategy
**Symptom**: You're technically excellent but got \$50K less than you could have in your last offer because you didn't negotiate.
**Fix**: Read [08 Compensation](./08_compensation_and_career.md) now, even if you're in Phase 1. Understand the game before you play it.

### ❌ Waiting Until You're "Ready" to Apply
**Symptom**: You keep pushing back interview dates because you want one more month of prep.
**Fix**: Apply when you're 70% ready. Interviews are feedback loops — the experience makes you better faster than studying alone.

---

## Measuring Progress

### Leading Indicators (Weekly)
- Hours spent building (not watching/reading)
- Lines of code written and committed to GitHub
- Technical conversations had with other AI engineers
- Things shared publicly (posts, PRs, comments)

### Lagging Indicators (Monthly/Quarterly)
- GitHub stars on your projects
- Blog post reads
- Recruiter inbound messages
- Successful technical screens
- Offers received

**The golden rule**: If your leading indicators are strong but lagging indicators aren't moving, your direction is wrong. If your lagging indicators are good but your leading indicators are weak, you're coasting — and you'll plateau.

---

**Next Step**: Read [03 — Foundations](./03_foundations.md) for the specific resources, books, and practice plans for Phase 1.
