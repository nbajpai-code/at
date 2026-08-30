# 08 — Compensation & Career

> **The same engineer can earn $300K or $900K depending on how they navigate the compensation system.** This guide covers levels, negotiation tactics, comp compounding, and the exact mechanics of reaching $1M TC.

---

## 📋 Table of Contents

- [Comp Structure at Top Companies](#comp-structure-at-top-companies)
- [Level Mapping Across Companies](#level-mapping-across-companies)
- [The Interview Process by Company Type](#the-interview-process-by-company-type)
- [Compensation Data Sources](#compensation-data-sources)
- [Negotiation Fundamentals](#negotiation-fundamentals)
- [The Comp Compounding Strategy](#the-comp-compounding-strategy)
- [When to Stay vs. Leave](#when-to-stay-vs-leave)
- [The Founder Path](#the-founder-path)
- [Common Negotiation Mistakes](#common-negotiation-mistakes)
- [The $1M Timeline: A Realistic Model](#the-1m-timeline)

---

## Comp Structure at Top Companies

### The Components

**Base Salary**: Cash paid bi-weekly or monthly. Usually the smallest component at top companies.

**Equity (RSUs/Stock Options)**: The primary driver of high TC at most companies.
- **RSU (Restricted Stock Units)**: Grants of company stock that vest over time. At public companies, you can sell immediately when vested.
- **Stock Options**: Right to buy stock at a fixed price ("strike price"). Profitable only if the stock rises above strike.
- **Cliff**: Minimum time before any vesting begins (typically 1 year).
- **Vesting schedule**: Typically 4-year with 1-year cliff, then monthly or quarterly vesting.

**Signing Bonus**: One-time payment to join. Often compensates for unvested equity you're leaving behind.

**Annual Bonus**: Performance-based cash. Usually 5–20% of base.

**Equity Refreshes**: Additional RSU grants issued annually to retained employees. Critical for compounding.

### Example Comp Package: Senior ML Engineer at Frontier Lab

```
Offer:
  Base salary:        $280,000 / year
  RSU grant:          $1,600,000 total (4-year vest, 1-year cliff)
  Annual RSU value:   $400,000 / year
  Signing bonus:      $100,000 (year 1 only)
  Performance bonus:  $50,000 / year (target)

Year 1 TC: $280K + $400K + $100K + $50K = $830,000
Year 2 TC: $280K + $400K + $50K = $730,000 (no signing bonus)
Year 3 TC: $280K + $400K + $50K + [refresh grant of $200K/yr] = $930,000
```

### Equity at Startups (The Lottery Math)

```
Scenario: Join Series A startup as employee #15
  Offer: 0.5% fully diluted equity
  Current valuation: $50M
  Your paper equity at grant: $250,000

If company exits at $500M (2× what's typical):
  Your 0.5% → pre-dilution = $2.5M
  After dilution (assume 20% in subsequent rounds) → $2M
  After taxes (roughly 40%) → $1.2M net

If company exits at $2B (unicorn — rare):
  Your 0.5% → pre-dilution = $10M
  After dilution → $8M
  After taxes → ~$4.8M net

If company fails (most common):
  Your equity → $0
```

**The realistic expectation**: Startup equity is a lottery ticket with better odds than Powerball but similar uncertainty. Treat base salary as your real income; treat equity as optional upside.

---

## Level Mapping Across Companies

Different companies use different leveling systems. Understanding equivalence is critical for evaluating offers.

### ML Engineering Levels

| Level Descriptor | Google | Meta | Microsoft | OpenAI (approx) | Amazon |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Entry / New Grad | L3 | E3 | 59 | L3 | SDE I |
| Mid | L4 | E4 | 60 | L4 | SDE II |
| Senior | L5 | E5 | 62 | L5 | SDE III / Senior |
| Staff | L6 | E6 | 63 | L6 | Principal |
| Senior Staff | L7 | E7 | 64 | L7 | Senior Principal |
| Principal | L8 | E8 | 65–66 | L8 | Distinguished |

### Research Engineering Levels (Frontier Labs)

Frontier labs often have separate tracks or title structures:

| Approximate Seniority | OpenAI | Anthropic | Google DeepMind |
| :--- | :--- | :--- | :--- |
| Entry Research | Research Engineer | Research Engineer | Research Engineer |
| Senior Research | Senior RE | Senior RE | Research Scientist |
| Staff | Staff RE / Research Scientist | Staff RE | Senior Research Scientist |
| Principal | Principal RE / Researcher | Principal Researcher | Principal Researcher |

### Why Level Matters More Than Title

Your level determines your compensation band, your expected scope, and your promotion timeline. Getting leveled correctly is the most important negotiation you'll do.

**Rule**: Always push to be leveled at the highest defensible level. It's much harder to adjust your level up after joining than to negotiate for the right level during the offer phase.

---

## The Interview Process by Company Type

### Frontier AI Labs (OpenAI, Anthropic, Google DeepMind, xAI)

**What they care about:**
- Research depth: can you engage with papers at the level of the team you're joining?
- Technical implementation: can you build real things at high quality and speed?
- Judgment and taste: do you have strong views about what matters?
- Intellectual curiosity: are you genuinely interested in the hardest problems?

**Interview format (typical):**
1. **Recruiter screen** (30 min): Background, interests, general fit
2. **Technical screen** (45–60 min): Coding + ML questions
3. **Take-home** (4–8 hours): Build something relevant to the team's work
4. **On-site loop** (4–6 hours total):
   - Coding (1–2 rounds): LeetCode Medium+ with ML flavor
   - ML/AI Design (1–2 rounds): Design a system, discuss approach and trade-offs
   - Research Discussion (1 round): Deep dive on a paper or your past work
   - Behavioral (1 round): Leadership, conflict, ambiguity

**How to prepare for frontier lab interviews:**
- Read 5–10 recent papers from the team you're interviewing with
- Have deep takes on 2–3 papers (not just summaries — critical analysis)
- Practice designing AI systems out loud with a specific interlocutor
- Be ready to discuss your own projects at extreme depth
- Know the team's current focus areas and open problems

---

### FAANG (Google, Meta, Amazon, Apple, Microsoft)

**Interview format (typical):**
1. **Recruiter screen** (30 min): Basics; schedule technical screen
2. **Technical phone screen** (45–60 min): Coding (1–2 problems)
3. **On-site / Virtual on-site (5–6 rounds)**:
   - Coding (2 rounds): LeetCode Medium/Hard
   - ML Design (1 round): System design for ML (e.g., design YouTube recommendation)
   - ML Foundations (1 round): Probability, statistics, ML concepts
   - Behavioral (1 round): Leadership principles (Amazon) / leadership (others)
   - (Some companies) Product Sense: How would you approach this ML product problem?

**How to prepare:**
- 150+ LeetCode problems, focused on Medium/Hard
- Practice the ML System Design interview format specifically
- Read each company's leadership principles (Amazon: critical; Google: helpful)

---

### High-Growth AI Startups

**What they care about most:**
- Speed: can you ship fast?
- Breadth: can you handle whatever the company needs?
- Ownership: will you treat this like your company?
- Complementarity: do you fill a gap in the current team?

**Interview format (highly variable):**
- 1–2 technical screens
- Take-home project (often builds something similar to what they're building)
- "Working session" with the founding team
- Final call with CEO/CTO

**Key questions to ask startups:**
- What is the runway and when was your last funding round?
- What is the cap table structure? (Understand dilution risk)
- What are the vesting terms for the equity? Are there acceleration clauses?
- What is the current ARR / key business metrics?

---

## Compensation Data Sources

Never negotiate without data. Use these sources:

| Source | Best For | Quality |
| :--- | :--- | :--- |
| [levels.fyi](https://levels.fyi) | Public tech companies; TC data by level | Excellent; self-reported but large sample |
| [Glassdoor](https://glassdoor.com) | Base salary data; company reviews | Good for general ranges; less precise |
| [Blind](https://teamblind.com) | Anonymous insider comp discussions | Good for specifics; verify skeptically |
| [Comprehensive.io](https://www.comprehensive.io) | Verified salary data | Smaller sample but verified |
| [H1B Salary Data](https://h1bdata.info) | Public records; often exact salaries | Best for verifying specific company/role |
| Recruiter conversations | Current market rates; comp philosophy | Ask directly: "What is the total comp range for this role?" |

**The most important source**: Direct conversations with people at your target company level. Find them via LinkedIn, Twitter, or mutual connections. "I'm exploring opportunities at [company] — would you mind sharing a rough sense of the comp band at [level]?" Most people will help.

---

## Negotiation Fundamentals

### The Core Principle

**You negotiate from multiple offers. Everything else is a tactic.**

One offer → you have no leverage.
Two offers → you have some leverage.
Three offers → you have real leverage.
Four+ offers → you can often name your number.

Build your interview pipeline to generate competing offers simultaneously. This takes 6–12 weeks — plan accordingly.

### The Negotiation Script

**When recruiter asks your expectations (early stage):**
> "I'm exploring a few opportunities and want to learn more about what the role involves before anchoring on a number. Can you share the comp band for this level?"

**When you have an offer:**
> "Thank you for the offer — I'm genuinely excited about this role and the team. I'm currently evaluating other opportunities at [Company X] and [Company Y]. Based on what I'm seeing in the market and these conversations, I was expecting a total comp closer to $[X]. Is there flexibility on the equity component specifically?"

**When they push back:**
> "I understand this might be above your initial band. What would it take to get to $[X] in total comp? I'm flexible on how we get there — whether that's equity, signing bonus, or a faster refresh schedule."

### Specific Negotiation Levers

| Lever | How to Use |
| :--- | :--- |
| **Competing offers** | "I have an offer from [Company X] at $[Y]" — the most powerful lever |
| **Market data** | "Levels.fyi shows this level at [Company] typically receives..." |
| **Signing bonus** | Often more flexible than RSUs; useful for bridging unvested equity you're leaving |
| **Equity grant size** | Ask for more shares, not just a higher price |
| **Refresh schedule** | Ask for a 3-year cliff instead of 4-year; annual refreshes from year 1 |
| **Promotion timeline** | "Can we include a written agreement about the timeline to [next level]?" |
| **Joining date** | Delaying start = more time for unvested equity to vest at current employer |

### Negotiation Sequence

```
Day 0: Receive verbal offer
Day 1–2: Express excitement; ask for written offer
Day 2–5: Research market rates; consult mentors; check competing offers
Day 5: Come back with specific counter
Day 5–7: Back and forth; reach agreement
Day 7–10: Accept written offer
```

**Never accept an offer on the phone on day 0.** Always take time, even if you're very excited.

---

## The Comp Compounding Strategy

Getting to \$1M TC is not a single event — it's a compounding strategy executed over 5–10 years.

### The 5-Year Comp Trajectory Model

**Starting point**: Senior ML Engineer, Year 1 = \$400K TC

```
Year 1: $400K
  → Strong performance; growing reputation
  
Year 2: $450K 
  → Equity refresh kicks in; base bump
  
Year 3: $500K
  → Strong performance review; substantial refresh
  → OR: Receive competing offers; negotiate up at current company or leave
  
Year 4: $600K
  → Promoted to Staff; significant level-up in comp
  
Year 5: $750K+ 
  → Established at Staff level; market re-alignment; potentially leave for better offer
  
Year 7–8: $1M+
  → Principal level OR Senior Staff + equity appreciation OR new company
```

**The rule of compounding**: Each move should increase TC by 30–50% minimum. If you're getting 5% raises annually, you'll never reach \$1M on that trajectory.

### The "Every 2–3 Years" Strategy

The data is clear: the fastest way to increase comp is to change employers every 2–3 years (or get a competing offer and counter every 2–3 years).

**Why internal promotions underperform**:
- Companies have internal bands; they can't pay you more than the band even if you deserve it
- You're anchored to your starting comp; it's hard to re-anchor without a competing offer
- The promotion cycle is slow (typically 12–18 months to get promoted even after you've demonstrated the level)

**Why external moves work**:
- New companies evaluate you at fair market value, not relative to where you started
- Competing offers give current company incentive to break their bands
- You can negotiate for the highest level you can defensibly justify

### When NOT to Leave

- You're 12–18 months from vesting a large cliff
- You've just been promoted and are new to the level (finish establishing yourself)
- The market is cold and you don't have competing offers (bad timing)
- You're at a frontier lab and learning at 10× the rate you would elsewhere (learning ≠ comp sometimes, but it compounds)

---

## When to Stay vs. Leave

### The Stay/Leave Framework

**Score each dimension 1–5 (5 = excellent):**

| Dimension | Score | Why It Matters |
| :--- | :--- | :--- |
| **Learning rate** | ? | Are you getting smarter faster than you would elsewhere? |
| **Compensation** | ? | Are you paid within 20% of your market value? |
| **Impact** | ? | Does your work matter to the mission? |
| **People quality** | ? | Are you working with the best engineers you've met? |
| **Optionality** | ? | Does this role open or close future doors? |

**Total score:**
- **20–25**: Strong signals to stay; optimize for continued growth
- **15–19**: Evaluate specific weaknesses; try to fix them before leaving
- **<15**: Likely time to make a move

### The "Regret Minimization" Test

"In 10 years, will I regret staying or regret leaving?"

This test is most useful when the logical analysis is unclear. In AI in 2025–2030, the bigger regret risk is usually **not taking risks** — not joining the frontier lab that seemed uncertain, not taking the startup equity, not applying for the role that seemed out of reach.

---

## The Founder Path

For engineers who want to build companies rather than optimize for employee compensation.

### The Reality

- ~90% of AI startups fail within 4 years
- The ones that succeed can yield 100–1000× the employee outcome
- The emotional, financial, and personal cost is higher than most people expect
- The best time to start is when you have: deep expertise, a specific insight, some savings, and a co-founder you trust

### What Makes an AI Startup Succeed (2024–2026)

1. **A specific insight** others don't have (not "we're building an AI [category] product")
2. **A defensible distribution advantage** (existing customers from previous company, rare domain expertise, proprietary data)
3. **Founder-market fit** (you've experienced the problem yourself; you know this domain deeply)
4. **Speed to market** (ship an MVP in 2–4 weeks, not 6 months)
5. **Clear monetization from day 1** (B2B SaaS is more fundable and more durable than B2C)

### The Timing Question

You're ready to found when:
- You have 1–3 years of specific AI domain expertise (not just "AI in general")
- You've met potential co-founders or have strong solo-founder confidence
- You have 12–24 months of runway (savings or income)
- You have at least 3 potential customers who've said they'd pay

**The optionality approach**: Many engineers have built profitable AI consulting or tooling businesses while still employed (check your employment agreement). Starting small, getting real customers, and validating demand before committing fully is a lower-risk path.

### Resources for the Founder Path

| Resource | Type | Notes |
| :--- | :--- | :--- |
| [YC Startup School](https://www.startupschool.org/) | Course (Free) | Best free resource for early-stage founders |
| [Paul Graham's Essays](http://paulgraham.com/articles.html) | Blog | Foundational thinking on startups |
| [The Mom Test](https://www.momtestbook.com/) | Book | How to validate ideas by talking to customers |
| [Zero to One](https://www.amazon.com/Zero-One-Notes-Startups-Future/dp/0804139296) | Book | Strategic thinking on unique ventures |
| [Lenny's Podcast](https://www.lennysnewsletter.com/podcast) | Podcast | Product + growth for B2B startups |
| [AI Grant](https://aigrant.com/) | Funding | Non-dilutive grants for AI projects |

---

## Common Negotiation Mistakes

### ❌ Revealing Your Current Salary First

"My current salary is \$180K" → they now know they can offer \$200K and you'll be happy.

**Fix**: In most US states, employers cannot legally require you to disclose current salary. Deflect: "I'd prefer to evaluate this opportunity on its own merits. What's the band for this role?"

### ❌ Accepting the First Offer

The first offer is never the best offer. It's a starting bid.

**Fix**: Always counter. The worst they can say is no.

### ❌ Negotiating Via Email When You Should Call

Nuance is lost in email. Negotiation is about relationship and trust.

**Fix**: Ask to speak by phone for any substantive negotiation.

### ❌ Neglecting Equity Mechanics

Engineers negotiate base salary and ignore equity vesting schedule, refreshes, and cliff — which determine 70% of total comp.

**Fix**: Ask explicitly: "Can you walk me through the vesting schedule, cliff date, and refresh program?"

### ❌ Anchoring to Your Previous Salary

"At my last job I made X, so I'm looking for 20% more" — this logic gives up leverage you've earned.

**Fix**: Anchor to market data and the value you'll create, not your history.

### ❌ Not Negotiating After Promotion

Internal promotions often come with below-market pay because they're based on bands. After promotion, immediately research the external market rate for your new level.

**Fix**: Request a market adjustment conversation within 3 months of promotion.

---

## The \$1M Timeline: A Realistic Model

### Starting as a Senior SWE → AI Transition (Most Common Path)

```
Year 0:  Working SWE, $200K TC. Start AI upskilling.
Year 1:  Internal AI role or lateral move to AI team, $250K TC.
Year 2:  First dedicated ML Engineer role, $350K TC.
         (Strong portfolio, 2 years of production AI experience)
Year 3:  Move to frontier lab or FAANG AI team, $550K TC.
         (Competing offers; negotiated hard)
Year 4:  Established at frontier lab, promotion track, $700K TC.
         (Equity refreshes compounding)
Year 5:  Staff level or re-evaluation at market rate, $900K+ TC.
Year 6:  Principal / Sr. Staff or new company, $1M+ TC.
```

**Total timeline**: 5–7 years from strong SWE to \$1M TC. Aggressive but achievable with deliberate execution.

### Starting as a New Grad in AI

```
Year 0:  Graduate with BS/MS in CS/ML. $200K TC (FAANG) or $320K (frontier lab).
Year 2:  Established contributor, first promotion. $280K–$450K TC.
Year 4:  Senior level. $400K–$700K TC.
Year 6:  Staff level or frontier lab. $600K–$1M TC.
Year 8:  $1M+ TC.
```

**Total timeline**: 6–10 years from new grad to \$1M TC. Faster if you optimize every step.

---

### The Accelerator Moves

These decisions compress the timeline by 1–3 years:

1. **Join a frontier AI lab early** — even at lower comp, the learning and network return is enormous
2. **Get a PhD from a top program** — opens research tracks that can reach \$800K+ faster
3. **Found or join a startup at Series A that hits** — can yield \$5M+ in 5 years if it works
4. **Become deeply known for one thing** — published work or viral OSS that makes you inbound-recruited
5. **Master negotiation** — each comp negotiation either costs or earns you \$100K+

---

**Final word**: The \$1M AI engineer number is real, achievable, and becoming more common as the field matures. The blueprint you've just read is the operating manual. Now execute it.

> The only thing between you and \$1M is 5–7 years of deliberate, compounding effort. Start today.
