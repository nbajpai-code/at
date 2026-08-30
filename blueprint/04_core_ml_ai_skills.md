# 04 — Core ML/AI Skills

> **The complete machine learning and AI skill stack** — from classical ML through deep learning to frontier LLMs and specialization paths. Curated for engineers who want depth, not just awareness.

---

## 📋 Table of Contents

- [The ML Stack Overview](#the-ml-stack-overview)
- [Classical ML (When It Still Matters)](#classical-ml-when-it-still-matters)
- [Deep Learning Fundamentals](#deep-learning-fundamentals)
- [The Transformer Architecture In Depth](#the-transformer-architecture-in-depth)
- [Large Language Models](#large-language-models)
- [Specialization Paths](#specialization-paths)
- [Reading Papers Effectively](#reading-papers-effectively)
- [Evaluation Discipline](#evaluation-discipline)
- [Curated Learning Resources](#curated-learning-resources)
- [The 50 Papers Every Top AI Engineer Has Read](#the-50-papers-every-top-ai-engineer-has-read)

---

## The ML Stack Overview

```
Level 5: Frontier AI (GPT-4, Claude, Gemini, Llama 3)
          ↑ Foundation Models at Scale
Level 4: Large Language Models
          ↑ Scaling, Instruction-Tuning, RLHF, RAG, Agents
Level 3: Deep Learning
          ↑ CNNs, RNNs, Transformers, Self-Supervised Learning
Level 2: Neural Networks
          ↑ Backprop, Optimization, Regularization
Level 1: Classical ML
          ↑ Linear Models, Trees, Clustering, Dimensionality Reduction
Level 0: Foundations
          ↑ Math, CS, Python (see 03_foundations.md)
```

**The truth about this stack**: You don't need to master each level before moving up. Learn enough of Level N to build something real at Level N+1, then go deeper when you get stuck.

---

## Classical ML (When It Still Matters)

### Don't Skip This

A surprisingly large number of ML practitioners go straight to transformers and never understand:
- Why gradient boosted trees often beat neural networks on tabular data
- When to use regularization and what it actually does
- The bias-variance tradeoff and how to diagnose it
- How cross-validation works and why it prevents data leakage

These foundations appear constantly in:
- Production ML systems where a simple model is the right choice
- Interview discussions about model selection
- Debugging neural network failures (by analogy)

### What to Cover

| Topic | Key Algorithms | Why It Matters |
| :--- | :--- | :--- |
| **Linear Models** | Linear regression, logistic regression, SVMs | Foundation of all ML; interpretability |
| **Tree Methods** | Decision trees, random forests, XGBoost, LightGBM | Still the best for tabular data |
| **Clustering** | K-means, DBSCAN, hierarchical | Data exploration, embedding analysis |
| **Dimensionality Reduction** | PCA, UMAP, t-SNE | Understanding embedding spaces |
| **Bayesian Methods** | Naive Bayes, Gaussian processes | Uncertainty estimation |
| **Evaluation** | Cross-validation, ROC/AUC, precision/recall | How to measure model quality |

### Resources
- [Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow](https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/) — Chapters 1–9 (covers classical ML comprehensively)
- [fast.ai: Introduction to Machine Learning for Coders](https://course18.fast.ai/ml.html) (free)
- [StatQuest with Josh Starmer](https://www.youtube.com/@statquest) — every classical ML algorithm explained visually

### When Classical ML Is the Right Answer
- Structured/tabular data with <1M rows → XGBoost or LightGBM often wins
- Need interpretability/explainability for compliance → linear models or trees
- Very small dataset (<1K samples) → classical ML generalizes better
- Need very fast inference (<1ms) → linear model, not neural network

---

## Deep Learning Fundamentals

### The Core Concepts You Must Own

#### 1. The Neural Network as a Function Approximator

```
f(x; W) = output    (where W is all learnable parameters)

Forward pass:  x → Layer 1 → Layer 2 → ... → output (2 seconds)
Backward pass: compute gradients ∂L/∂W via chain rule (20 seconds)
Update:        W = W - lr × ∂L/∂W (0.001 seconds)
Repeat for millions of iterations.
```

#### 2. Backpropagation (You Must Derive This Yourself)

Don't just know that backprop exists. Implement it from scratch in NumPy for a 2-layer network. Until you've done this, you don't really understand it.

```python
# Simplified: implement forward + backward for:
# output = relu(W2 @ relu(W1 @ x + b1) + b2)
# loss = cross_entropy(output, target)
# Then compute: dW2, dW1, db2, db1
```

**Resource**: [Andrej Karpathy — micrograd](https://github.com/karpathy/micrograd) — builds a tiny autograd engine in 150 lines. **Mandatory**.

#### 3. Optimization

| Optimizer | When to Use | Key Properties |
| :--- | :--- | :--- |
| SGD | Classical DL; computer vision | Needs careful LR tuning; good generalization |
| SGD + Momentum | Same as SGD, faster convergence | Smooths noisy gradients |
| Adam | LLM training, NLP | Adaptive LR; works well out of the box |
| AdamW | LLM training (standard) | Adam + weight decay fixed (decoupled) |
| LAMB | Large batch training | Scales to massive batch sizes |
| Lion | Newer alternative | Memory efficient; sometimes better |
| Muon | 2024 best practice | Orthogonal gradient updates; strong results |

**LR Schedules** (always use one):
- **Cosine decay**: Most common for LLM training
- **Linear warmup + cosine decay**: Standard recipe
- **Cyclic LR (1-cycle)**: Excellent for vision models

#### 4. Regularization

| Technique | Mechanism | When to Use |
| :--- | :--- | :--- |
| L2 / Weight Decay | Penalize large weights | Almost always |
| Dropout | Randomly zero activations | Not used in modern LLMs |
| Layer Normalization | Normalize layer inputs | Standard in transformers |
| RMSNorm | Simplified LayerNorm | Modern LLMs (LLaMA, Mistral) |
| Gradient Clipping | Cap gradient norm | Prevents exploding gradients |
| Early Stopping | Stop when val loss plateaus | Fine-tuning |

#### 5. Convolutional Neural Networks (CNNs)

Still relevant for vision, audio, and any 2D/1D spatial data.

**Key architectures to understand**:
- LeNet → AlexNet → VGGNet → ResNet → EfficientNet (evolution story)
- ResNet skip connections — why they enabled very deep networks
- Depthwise separable convolutions — efficiency gains

**Resource**: [CS231n: Convolutional Neural Networks for Visual Recognition](https://cs231n.stanford.edu/) (free, Stanford)

#### 6. Sequence Models

Understand the history — it contextualizes transformers:
- RNNs: sequential computation, vanishing gradients
- LSTMs: gating mechanisms, why they help
- Attention: the breakthrough that made RNNs obsolete
- Transformers: parallel computation, quadratic complexity, solutions

---

## The Transformer Architecture In Depth

The Transformer is the foundation of modern AI. You need to understand every component.

### Full Architecture Walkthrough

```
Input Token IDs: [15, 4892, 102, ...]
         ↓
Token Embeddings: lookup table, d_model=4096
         ↓
+ Positional Encoding (RoPE in modern LLMs)
         ↓
┌─────────────────────────── N × Transformer Block ──────────────────────────────┐
│                                                                                 │
│  Input (B, T, D) — batch × sequence_length × hidden_dim                        │
│       ↓                                                                         │
│  RMSNorm                                                                        │
│       ↓                                                                         │
│  Multi-Head Self-Attention:                                                     │
│    Q = x @ W_q  (B, T, n_heads × head_dim)                                    │
│    K = x @ W_k  (B, T, n_kv_heads × head_dim)  ← GQA: fewer KV heads         │
│    V = x @ W_v  (B, T, n_kv_heads × head_dim)                                 │
│    Attention = softmax(Q @ K^T / √head_dim) @ V                                │
│    Output = concat(heads) @ W_o                                                 │
│       ↓                                                                         │
│  Residual Connection: x = x + attention_output                                  │
│       ↓                                                                         │
│  RMSNorm                                                                        │
│       ↓                                                                         │
│  Feed-Forward Network (SwiGLU):                                                 │
│    gate = SiLU(x @ W_gate)                                                     │
│    up = x @ W_up                                                               │
│    output = gate ⊙ up @ W_down                                                 │
│       ↓                                                                         │
│  Residual Connection: x = x + ffn_output                                        │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
         ↓
Final RMSNorm
         ↓
Language Model Head: Linear(d_model → vocab_size) → probabilities over next token
```

### Each Component Explained

**Tokenization**: Text → integers. BPE (GPT) or SentencePiece (LLaMA). Vocabulary size ~32K–128K.

**Token Embeddings**: Each integer maps to a trainable vector. Embedding table = (vocab_size × d_model) parameters.

**Positional Encoding**:
- Original Transformers: sinusoidal (fixed)
- Modern LLMs: **RoPE** (Rotary Position Embedding) — allows length extrapolation
- RoPE rotates Q and K vectors by a function of their position

**Attention**:
- **Scaled dot-product**: Q × K^T / √d_k → softmax → × V
- **Multi-head**: run H parallel attention functions; concatenate outputs
- **Causal mask**: future tokens invisible (for autoregressive generation)
- **GQA (Grouped Query Attention)**: fewer K/V heads → smaller KV cache → faster inference

**KV Cache**: Store K and V for all previous tokens during generation. Without it, each token generation would require recomputing all previous K/V. Critical for inference performance.

**Feed-Forward Network**:
- Original: two linear layers with ReLU
- Modern (SwiGLU): three linear layers + Sigmoid-weighted gating — consistently better

**Residual Connections**: `x = x + f(x)` — enable training of very deep networks by maintaining gradient flow

**Layer Normalization**:
- LayerNorm: normalize mean and variance per token
- **RMSNorm**: normalize by RMS only (no mean subtraction) — simpler, works just as well

### Implementation Challenge

Implement a complete, working GPT from scratch. The reference:
- [Andrej Karpathy — nanoGPT](https://github.com/karpathy/nanoGPT) — ~300 lines of clean Python
- Train on Shakespeare text — should work on a single GPU in minutes
- After completing: implement the LLaMA-2 architecture changes (RoPE, GQA, SwiGLU, RMSNorm)

---

## Large Language Models

### The Training Process

```
Stage 1: Pre-Training
  • Objective: next-token prediction (causal language modeling)
  • Data: trillions of tokens of web text, books, code, papers
  • Compute: weeks to months on thousands of GPUs
  • Output: a "base model" — excellent at text completion, not instruction-following

Stage 2: Supervised Fine-Tuning (SFT)
  • Objective: next-token prediction on (instruction, response) pairs
  • Data: millions of high-quality examples (human or AI-generated)
  • Compute: days on hundreds of GPUs
  • Output: a model that follows instructions

Stage 3: Preference Learning (RLHF / DPO)
  • Objective: align with human preferences (helpful, harmless, honest)
  • Data: pairs of (chosen, rejected) responses; human rankings
  • Compute: days on hundreds of GPUs
  • Output: the final assistant model you use via API
```

### Inference and Generation

**Autoregressive generation**: generate one token at a time, condition on all previous tokens.

**Sampling strategies**:
- **Greedy**: always pick highest probability token → deterministic, often repetitive
- **Temperature**: scale logits by 1/T before softmax → T<1 more conservative, T>1 more creative
- **Top-k**: sample from top-k tokens only → reduces incoherence
- **Top-p (nucleus)**: sample from smallest set of tokens whose cumulative probability ≥ p
- **Best practice**: temperature=0.7, top-p=0.9 for chat; temperature=0 for factual tasks

**Beam search**: maintain top-B complete sequences; select highest probability sequence at the end. Good for translation; rarely used for chat LLMs.

### Key LLM Concepts for Interviews

| Concept | What to Know |
| :--- | :--- |
| **Context window** | How it works, KV cache, why longer context is harder |
| **Tokenization** | BPE, vocabulary size, why "LLMs can't count letters" |
| **Hallucination** | Why it happens mechanistically; RAG/grounding as mitigation |
| **Perplexity** | What it measures; why lower = better on similar distribution |
| **Emergent abilities** | What they are; debate about whether they're real |
| **Scaling laws** | Chinchilla; compute-optimal training |
| **RLHF vs DPO** | Trade-offs; why DPO is now preferred |
| **System prompt** | What it does; why it's not actually secure against injection |

---

## Specialization Paths

### Path A: LLM Engineering & Agents (Recommended for most)

**Core skills to master:**
1. **Fine-tuning**: LoRA, QLoRA, full SFT — see `domains/ai/fine_tuning.md` in the `tpm` repo
2. **RAG**: Full pipeline, chunking, vector DBs, evaluation — see `domains/ai/retrieval_augmented_generation.md`
3. **Agents**: LangGraph, multi-agent systems, tool use — see [06_agentic_ai_mastery.md](./06_agentic_ai_mastery.md)
4. **Evaluation**: RAGAS, LLM-as-judge, benchmark design
5. **Prompt Engineering**: CoT, few-shot, structured output — see [tools/](../tools/) in this repo

**3-month deep-dive plan:**
- Month 1: Fine-tune LLaMA-3 8B on a custom task using QLoRA; evaluate before/after
- Month 2: Build production RAG with hybrid search + reranking; achieve >0.85 RAGAS score
- Month 3: Build multi-agent research assistant that uses 5+ tools; stress-test it

---

### Path B: Model Research & Training

**Core skills to master:**
1. Distributed training: FSDP, DeepSpeed, Megatron
2. Pre-training from scratch (even small scale — 100M parameter model)
3. Reading and implementing research papers
4. Ablation study design
5. Loss curve analysis and debugging

**3-month deep-dive plan:**
- Month 1: Pre-train a 100M parameter model from scratch on a domain corpus
- Month 2: Implement DPO from scratch; compare to SFT baseline on a classification task
- Month 3: Reproduce a recent paper (pick from [Papers With Code trending](https://paperswithcode.com/))

---

### Path C: AI Infrastructure & Serving

**Core skills to master:**
1. GPU programming: CUDA basics, Triton for custom kernels
2. Inference optimization: quantization, speculative decoding, continuous batching
3. Serving frameworks: vLLM, TGI, TensorRT-LLM
4. Cluster management: Kubernetes, Slurm, Volcano
5. Observability: OpenTelemetry, Prometheus, Grafana for AI systems

**3-month deep-dive plan:**
- Month 1: Deploy LLaMA-3 70B on multi-GPU setup with vLLM; benchmark latency/throughput
- Month 2: Implement GPTQ quantization; compare quality/cost at 4-bit vs 8-bit vs 16-bit
- Month 3: Write a custom Triton kernel for a performance-critical operation; benchmark vs naive

---

### Path D: Multimodal AI (Vision + Language)

**Core skills to master:**
1. Vision encoders: ViT, CLIP, SigLIP
2. Multimodal architectures: LLaVA, Idefics, Phi-3 Vision
3. Diffusion models: DDPM, DDIM, SDXL, Flux
4. Video understanding: VideoLLaMA, LLaVA-Video
5. OCR and document understanding

**3-month deep-dive plan:**
- Month 1: Fine-tune a VLM (LLaVA or Idefics) on a custom visual QA dataset
- Month 2: Build a multimodal RAG system that can answer questions about images and text
- Month 3: Fine-tune Stable Diffusion or Flux on a custom image style using DreamBooth

---

## Reading Papers Effectively

This is one of the highest-leverage skills you can develop. Engineers who read papers advance faster because they access ideas 1–3 years before they become mainstream.

### The 3-Pass Method (Keshav)

**Pass 1 (5 minutes): Understand the contribution**
- Read: title, abstract, introduction, conclusion, figures
- Answer: What problem does this solve? Is the approach novel? Is the result significant?
- Decide: Read further or skip?

**Pass 2 (30 minutes): Understand the approach**
- Read: full paper, skipping math proofs
- Note: key equations, architectural choices, experimental setup
- Check: do the figures support the claims?

**Pass 3 (2–4 hours): Verify and implement**
- Reproduce key experiments (or implement the core algorithm)
- This is where real understanding lives

### Your Paper Queue

Start with these (in order):
1. [Attention Is All You Need (2017)](https://arxiv.org/abs/1706.03762) — the transformer
2. [BERT (2018)](https://arxiv.org/abs/1810.04805) — masked language modeling
3. [GPT-2 (2019)](https://openai.com/research/language-unsupervised) — scaling language models
4. [GPT-3 (2020)](https://arxiv.org/abs/2005.14165) — few-shot learners
5. [LoRA (2021)](https://arxiv.org/abs/2106.09685) — efficient fine-tuning
6. [InstructGPT (2022)](https://arxiv.org/abs/2203.02155) — RLHF for alignment
7. [Chain-of-Thought (2022)](https://arxiv.org/abs/2201.11903) — prompting for reasoning
8. [Chinchilla (2022)](https://arxiv.org/abs/2203.15556) — scaling laws revised
9. [DPO (2023)](https://arxiv.org/abs/2305.18290) — simpler alignment
10. [LLaMA 3 (2024)](https://arxiv.org/abs/2407.21783) — frontier open model

---

## Evaluation Discipline

The ability to evaluate AI systems rigorously is what separates good engineers from great ones.

### The Evaluation Hierarchy

```
Level 4: Humans evaluate a sample of outputs
          (Gold standard; expensive; slow)
          ↓
Level 3: LLM-as-judge (GPT-4 evaluates outputs on a rubric)
          (Scalable; consistent; cheaper; correlates well with human judgments)
          ↓
Level 2: Automated metrics on a benchmark dataset
          (Fast; reproducible; can miss nuance)
          ↓
Level 1: Training/validation loss
          (Cheapest; correlates with capability but not always with quality)
```

Use all four levels for important decisions. Use Level 1–2 for rapid iteration. Use Level 3–4 before shipping.

### Building a Golden Dataset

Every AI project should have a golden dataset:
- 100–500 inputs with known good outputs
- Stratified by difficulty (easy / medium / hard)
- Stratified by failure mode (hallucination-prone / format-sensitive / ambiguous)
- Versioned alongside your model and prompts

**The rule**: never deploy a change that degrades golden dataset performance, even slightly, without deliberate decision.

### Experiment Discipline

```
Bad:  Try 10 things simultaneously; pick what "feels better"
Good: Change one variable at a time; measure on golden dataset;
      document hypothesis + result + conclusion
```

Keep an experiment log. Even 2 sentences per experiment. You will save yourself weeks of re-running things you already tried.

---

## Curated Learning Resources

### Books

| Book | Why It's Worth Reading |
| :--- | :--- |
| *Deep Learning* (Goodfellow et al.) | Comprehensive reference; free PDF |
| *Dive into Deep Learning* (d2l.ai) | Best interactive textbook; code-first |
| *Natural Language Processing with Transformers* (Tunstall) | Practical HuggingFace guide |
| *AI Engineering* (Chip Huyen) | Production AI systems; must-read for Applied MLE |
| *Probabilistic Machine Learning* (Murphy, Vols 1–2) | Deep ML theory; free PDF |

### Courses

| Course | Platform | Why Take It |
| :--- | :--- | :--- |
| Neural Networks: Zero to Hero (Karpathy) | YouTube | **The single best course. Free.** |
| Practical Deep Learning (fast.ai) | fast.ai | Top-down, code-first, free |
| CS224N: NLP with Deep Learning | Stanford (free) | Best NLP course available |
| CS231N: CNN for Visual Recognition | Stanford (free) | Best vision course |
| Hugging Face Course | HuggingFace | Practical Transformers + NLP |
| LLM Bootcamp | Full Stack Deep Learning | Free; production LLM focus |

---

## The 50 Papers Every Top AI Engineer Has Read

*Listed in rough chronological order*

**Foundations**
1. Attention Is All You Need (2017)
2. BERT (2018)
3. GPT (2018), GPT-2 (2019), GPT-3 (2020)
4. XLNet (2019)
5. RoBERTa (2019)

**Scaling & Efficiency**
6. Scaling Laws (Kaplan, 2020)
7. Chinchilla (Hoffmann, 2022)
8. LoRA (2021)
9. QLoRA (2023)
10. FlashAttention 1 (2022) + FlashAttention 2 (2023)
11. Mixture of Experts (2017 + Switch Transformer 2021)
12. Speculative Decoding (2023)

**Instruction Tuning & Alignment**
13. InstructGPT / RLHF (2022)
14. Constitutional AI (2022)
15. LIMA (2023)
16. DPO (2023)
17. Self-Instruct (2022)
18. Alpaca (2023)

**Reasoning & Prompting**
19. Chain-of-Thought (2022)
20. Tree of Thoughts (2023)
21. ReAct (2022)
22. Self-Consistency (2022)
23. Least-to-Most Prompting (2022)

**RAG & Retrieval**
24. RAG (Lewis, 2020)
25. DPR (2020)
26. Self-RAG (2023)
27. CRAG (2024)
28. HyDE (2022)

**Agents & Tool Use**
29. Toolformer (2023)
30. HuggingGPT/JARVIS (2023)
31. AutoGen (2023)
32. Agent benchmarks: GAIA, SWE-bench

**Open Models**
33. LLaMA (2023)
34. LLaMA 2 (2023)
35. LLaMA 3 (2024)
36. Mistral 7B (2023)
37. Mixtral (2024)
38. Gemma (2024)

**Vision & Multimodal**
39. ViT: An Image is Worth 16×16 Words (2020)
40. CLIP (2021)
41. DALL-E 2 (2022)
42. Stable Diffusion / LDM (2022)
43. LLaVA (2023)
44. Flamingo (2022)

**Safety & Evaluation**
45. TruthfulQA (2021)
46. MMLU (2020)
47. HarmBench (2024)
48. Mechanistic Interpretability (Elhage et al., 2021)
49. Sleeper Agents (2024)
50. RLHF: Anthropic's red-teaming paper (2022)

---

**Next Step**: Read [05 — Production AI Systems](./05_production_ai_systems.md) to bridge from research to production.
