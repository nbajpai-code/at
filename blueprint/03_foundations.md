# 03 — Foundations

> **The math, CS, and coding bedrock that every million-dollar AI engineer has.** This isn't optional background — it's the difference between understanding *why* things work and just hoping that they do.

---

## 📋 Table of Contents

- [The Truth About Math Requirements](#the-truth-about-math-requirements)
- [Linear Algebra](#linear-algebra)
- [Calculus & Optimization](#calculus--optimization)
- [Probability & Statistics](#probability--statistics)
- [Information Theory](#information-theory)
- [Computer Science Fundamentals](#computer-science-fundamentals)
- [Python Mastery](#python-mastery)
- [GPU Literacy](#gpu-literacy)
- [Learning Resources Master List](#learning-resources-master-list)

---

## The Truth About Math Requirements

Let's be honest: **you don't need a PhD-level understanding of mathematics to become a top AI engineer.** You need enough math to:

1. **Read papers** without getting lost in the notation
2. **Debug training** by understanding what the loss function is actually doing
3. **Design experiments** that are statistically valid
4. **Understand trade-offs** in architectures and algorithms

The engineers who get stuck in "math prep hell" spend 12 months reviewing calculus before touching any code. The engineers who get hired are the ones who learned just enough math to build, then learned more as they needed it.

**The practical threshold**: You need to be able to look at the attention formula and know what every symbol means. That's it for most roles. Research engineers need more — but they learn it on the job.

---

## Linear Algebra

### What You Actually Need

| Concept | Why It Matters | Depth Required |
| :--- | :--- | :--- |
| Vectors and matrices | Every tensor in DL is a matrix operation | Must be fluent |
| Matrix multiplication | Forward pass = matrix multiply | Must be fluent |
| Dot product | Attention = scaled dot product | Must be fluent |
| Transpose | Used everywhere | Must be fluent |
| Eigenvalues/eigenvectors | PCA, understanding attention patterns | Know conceptually |
| SVD | Low-rank approximation, LoRA foundation | Know conceptually |
| Norms (L1, L2) | Regularization, distance metrics | Must be fluent |
| Broadcasting | NumPy/PyTorch vectorization | Must be fluent |

### What You DON'T Need (right now)
- Jordan Normal Form
- Abstract vector spaces over arbitrary fields
- Spectral graph theory
- Tensor decompositions (Candecomp/Parafac, Tucker)

### Learning Path

**Fast Track (2 weeks)**
1. [3Blue1Brown — Essence of Linear Algebra](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab) — 15 videos, ~5 hours. Watch all of it. Best visual intuition available.
2. Implement in NumPy from scratch: vector ops, matrix multiply, transpose, inverse, eigendecomposition

**Deep Track (6 weeks, for Research Engineers)**
1. *Linear Algebra Done Right* — Axler (the clean, proof-based approach)
2. *Introduction to Linear Algebra* — Gilbert Strang (MIT OCW, free)
3. [fast.ai Computational Linear Algebra](https://github.com/fastai/numerical-linear-algebra) — applied to ML

**Practice Problems**
```python
# Can you implement these from scratch in NumPy without looking anything up?
# 1. Matrix multiplication (no np.dot)
# 2. Softmax function
# 3. Scaled dot-product attention: softmax(QK^T / sqrt(d_k)) * V
# 4. SVD decomposition manually
# 5. PCA on a 2D dataset — project to 1D and visualize
```

---

## Calculus & Optimization

### What You Actually Need

| Concept | Why It Matters | Depth Required |
| :--- | :--- | :--- |
| Derivatives (single-variable) | Understand what the gradient means | Must understand conceptually |
| Partial derivatives | Backprop computes ∂L/∂w for each weight | Must understand conceptually |
| Chain rule | Backpropagation IS the chain rule | Must be fluent |
| Gradient descent | Training = gradient descent variants | Must be fluent |
| Convex vs non-convex | Neural networks are non-convex — why this matters | Know conceptually |
| Learning rate | LR schedules, Adam, warmup | Must be fluent |
| Second-order methods | Newton's method — why we don't use it in DL | Know conceptually |

### What You DON'T Need
- Measure theory
- Stochastic calculus
- Advanced multivariate analysis

### Learning Path

**Fast Track (1 week)**
1. [3Blue1Brown — Essence of Calculus](https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr) — 12 videos
2. [3Blue1Brown — Backpropagation](https://www.youtube.com/watch?v=Ilg3gGewQ5U) — single most important video
3. Implement gradient descent from scratch on a simple function

**Practice Problems**
```python
# 1. Implement gradient descent to minimize f(x) = (x-3)^2
# 2. Implement Adam optimizer from scratch
# 3. Implement backpropagation for a 2-layer neural network manually
#    (without autograd — just chain rule by hand in code)
# 4. Plot the loss landscape of a simple network — understand what you see
```

---

## Probability & Statistics

### What You Actually Need

| Concept | Why It Matters | Depth Required |
| :--- | :--- | :--- |
| Probability distributions | Understanding what models are learning | Must be fluent |
| Bayes' theorem | Bayesian reasoning, posterior inference | Must understand |
| Maximum Likelihood Estimation (MLE) | Loss functions are MLE objectives | Must be fluent |
| Expectation, variance | Understanding model uncertainty | Must understand |
| Central Limit Theorem | Why large batches help training | Know conceptually |
| Hypothesis testing | Evaluating experiments statistically | Must be fluent |
| Confidence intervals | Reporting results honestly | Must be fluent |
| Cross-entropy loss | The fundamental classification loss | Must derive from scratch |
| KL divergence | RLHF, VAEs, information theory | Must understand |

### What You DON'T Need
- Measure-theoretic probability
- Stochastic processes (beyond basics)
- Bayesian nonparametrics

### Learning Path

**Fast Track (2 weeks)**
1. [Khan Academy Statistics and Probability](https://www.khanacademy.org/math/statistics-probability) — free, comprehensive
2. *Probability for Machine Learning* by Jason Brownlee (free PDF)
3. Focus chapters: Probability, Information Theory, Estimation

**Deep Track (6–8 weeks)**
1. *Pattern Recognition and Machine Learning* — Bishop, Chapter 1–2 (free PDF online)
2. *The Elements of Statistical Learning* — Hastie et al. (free PDF online)
3. [StatQuest with Josh Starmer](https://www.youtube.com/@statquest) — best intuitive statistics channel on YouTube

**Critical derivation to understand**:
```
Cross-entropy loss comes from negative log-likelihood under a categorical distribution.
Understand why: maximizing log P(y|x) is the same as minimizing cross-entropy.
Derive it from scratch. This unlocks understanding of almost every loss function.
```

---

## Information Theory

Information theory underpins LLMs more deeply than most people realize.

### Key Concepts

| Concept | Definition | Why It Matters in LLMs |
| :--- | :--- | :--- |
| **Entropy H(X)** | Average information in a distribution | Perplexity = exp(entropy); measures model uncertainty |
| **Cross-entropy H(P,Q)** | Average code length using Q to encode P | The training loss for language models |
| **KL Divergence KL(P\|\|Q)** | Extra bits needed when approximating P with Q | RLHF reward penalty; VAE loss |
| **Mutual Information I(X;Y)** | Shared information between two variables | Feature selection; representation learning |
| **Perplexity** | exp(cross-entropy) | Standard LM eval metric; lower = better |

### Resource
- [Chris Olah — Visual Information Theory](https://colah.github.io/posts/2015-09-Visual-Information/) — single best introduction

---

## Computer Science Fundamentals

### Why SWE Fundamentals Matter for AI Engineers

The engineers who fail to cross from \$200K to \$400K often have great ML knowledge but brittle engineering skills. They can't:
- Write code that handles edge cases reliably
- Design a system that scales to 10× the current load
- Debug a complex production issue with multiple interacting systems
- Review someone else's code and give constructive feedback

### The SWE Baseline for AI Engineers

#### Data Structures & Algorithms

**Required depth**: LeetCode Medium / some Hards. Not competitive programmer level — practical problem-solving level.

| Topic | Why It Matters for AI | Practice |
| :--- | :--- | :--- |
| Arrays & Hash Maps | Data preprocessing, deduplication | 20 problems |
| Trees & Graphs | Dependency graphs, agentic flows, model architecture | 15 problems |
| Heaps & Priority Queues | Beam search, k-nearest neighbors | 10 problems |
| Dynamic Programming | Viterbi algorithm, sequence decoding | 15 problems |
| Sorting & Searching | Data pipeline efficiency | 10 problems |
| Recursion | Recursive model architectures, tree traversal | 10 problems |

**Strategy**: [NeetCode 150](https://neetcode.io/practice) — solve 150 curated problems. Focus on understanding the pattern, not memorizing solutions.

#### Systems & Databases

**What you need**:
- SQL: joins, aggregations, window functions, query optimization
- How databases work: indexes, transactions, query plans
- Distributed systems basics: CAP theorem, consistency models, partitioning
- Caching: LRU cache, Redis patterns

**Why it matters**: Building AI systems means working with databases, caches, queues, and distributed compute — not just models.

**Resources**:
- [CMU 15-445 Database Systems](https://15445.courses.cs.cmu.edu/) (free, excellent)
- *Designing Data-Intensive Applications* — Martin Kleppmann (the bible of distributed systems)

#### Networking & APIs

**What you need**:
- HTTP/HTTPS, REST, JSON
- WebSockets and streaming APIs (important for LLM streaming)
- gRPC (common in ML serving)
- Basic auth (tokens, OAuth)

**Why it matters**: Every LLM API call you make, every agent endpoint you build, every model server you run — all HTTP or gRPC.

---

## Python Mastery

Python is the primary language of AI engineering. Knowing it deeply is not optional.

### The Python Stack for AI Engineers

#### Core Language (Mandatory)
```python
# These should feel like second nature:

# 1. List/dict comprehensions
embeddings = {doc_id: model.encode(text) for doc_id, text in docs.items()}

# 2. Generators (memory-efficient data loading)
def batch_generator(data, batch_size):
    for i in range(0, len(data), batch_size):
        yield data[i:i + batch_size]

# 3. Decorators (used everywhere in frameworks)
@torch.no_grad()
def evaluate(model, dataloader):
    ...

# 4. Context managers
with torch.autocast(device_type="cuda", dtype=torch.bfloat16):
    outputs = model(inputs)

# 5. Type hints (required at any serious company)
def compute_similarity(
    query_embedding: np.ndarray,
    doc_embeddings: np.ndarray,
    top_k: int = 5
) -> list[tuple[int, float]]:
    ...

# 6. Async (critical for agent systems and API serving)
async def fetch_all(urls: list[str]) -> list[str]:
    async with aiohttp.ClientSession() as session:
        return await asyncio.gather(*[fetch(session, url) for url in urls])
```

#### NumPy Mastery (Non-Negotiable)
```python
# Vectorization is the difference between 1s and 0.001s
# Bad:
similarities = []
for emb in embeddings:
    sim = np.dot(query, emb) / (np.linalg.norm(query) * np.linalg.norm(emb))
    similarities.append(sim)

# Good:
# Normalize all embeddings at once
normalized_query = query / np.linalg.norm(query)
normalized_embeddings = embeddings / np.linalg.norm(embeddings, axis=1, keepdims=True)
similarities = normalized_embeddings @ normalized_query  # Pure vectorized
```

#### Testing & Code Quality
```bash
# Every serious project should have:
pytest           # Unit and integration tests
ruff             # Fast linter and formatter (replaces flake8 + black)
mypy             # Static type checking
pre-commit       # Run checks before every commit
```

#### Packaging & Project Structure
```
my_ai_project/
├── src/
│   └── my_project/
│       ├── __init__.py
│       ├── models/
│       ├── data/
│       └── utils/
├── tests/
├── pyproject.toml      # Modern Python packaging
├── .env.example        # Environment variables template (never commit .env)
├── Dockerfile
└── README.md
```

### Python Learning Resources

| Resource | Level | Focus |
| :--- | :--- | :--- |
| [Python for Everybody](https://www.py4e.com/) | Beginner | Core language |
| [Fluent Python](https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/) | Advanced | Idiomatic Python |
| [Python Testing with Pytest](https://pragprog.com/titles/bopytest2/python-testing-with-pytest-second-edition/) | Intermediate | Testing |
| [Real Python](https://realpython.com/) | All levels | Practical tutorials |
| [Python Cookbook](https://www.oreilly.com/library/view/python-cookbook-3rd/9781449357337/) | Intermediate | Practical recipes |

---

## GPU Literacy

You don't need to write CUDA kernels to be a top AI engineer. But you need to understand GPUs well enough to:
- Know why a training run is slower than expected
- Debug OOM (out-of-memory) errors
- Choose the right serving strategy for your model
- Have intelligent conversations with AI infra engineers

### The Mental Model

```
CPU: 8–64 cores, each very fast, optimized for sequential tasks
GPU: 10,000+ cores, each slower, optimized for massively parallel matrix ops

A100 SXM: 80GB HBM2e, 312 TFLOPS (bf16), 2TB/s memory bandwidth
H100 SXM: 80GB HBM3, 1979 TFLOPS (bf16), 3.35TB/s memory bandwidth
```

### Memory Hierarchy (Critical for Debugging OOM)

```
GPU VRAM (HBM)
  └── Global memory: ~80GB on H100 — model weights, activations, gradients
  └── L2 Cache: ~50MB — frequently accessed data
  └── Shared Memory (per SM): ~232KB — used by custom CUDA kernels
  └── Registers (per thread): fastest, smallest
```

### Why Models Run Out of Memory

```
Total VRAM needed ≈:
  Model weights (fp16)        : N_params × 2 bytes
  Gradients                   : N_params × 2 bytes  (only during training)
  Optimizer states (Adam)     : N_params × 8 bytes  (only during training)
  Activations (forward pass)  : B × T × D bytes     (B=batch, T=seq_len, D=hidden)
  KV Cache (inference)        : 2 × N_layers × B × T × N_heads × head_dim × 2 bytes

Example: LLaMA-3 8B (fp16)
  Weights: 8B × 2 bytes = 16 GB
  Training (with Adam): 16B × 2 bytes × 4 = ~80 GB total → needs multi-GPU
  Inference (4-bit GPTQ): 8B × 0.5 bytes = 4 GB → fits in consumer GPU
```

### Key Commands to Know

```bash
# Monitor GPU utilization
nvidia-smi dmon -s u  # live utilization
watch -n 0.5 nvidia-smi  # refresh every 0.5s

# Profile a training run
python -m torch.profiler.tensorboard_trace_handler ...

# Check PyTorch memory
print(torch.cuda.memory_allocated() / 1e9, "GB allocated")
print(torch.cuda.memory_reserved() / 1e9, "GB reserved")
```

### GPU Literacy Resources

| Resource | Description |
| :--- | :--- |
| [GPU Mode Lectures](https://github.com/gpu-mode/lectures) | Excellent free lectures on GPU programming for ML |
| [CUDA Programming Guide (NVIDIA)](https://docs.nvidia.com/cuda/cuda-c-programming-guide/) | Reference documentation |
| [Tim Dettmers — GPU Guide for DL](https://timdettmers.com/2023/01/16/which-gpu-for-deep-learning/) | Practical GPU selection and understanding |
| [Andrej Karpathy — llm.c](https://github.com/karpathy/llm.c) | Pure C/CUDA LLM training — extreme understanding |
| [Triton Language](https://triton-lang.org/) | Write custom GPU kernels in Python |

---

## Learning Resources Master List

### Mathematics

| Resource | Format | Cost | Use When |
| :--- | :--- | :--- | :--- |
| 3Blue1Brown: Essence of Linear Algebra | Video | Free | Visual intuition first |
| 3Blue1Brown: Essence of Calculus | Video | Free | Visual intuition first |
| Gilbert Strang: Linear Algebra (MIT OCW) | Video + Book | Free | Deep understanding |
| *Mathematics for Machine Learning* (Deisenroth) | Book | Free PDF | Rigorous ML-specific math |
| *Probability Theory: The Logic of Science* (Jaynes) | Book | \~\$60 | Deep probability |
| StatQuest with Josh Starmer | Video | Free | Statistics intuition |

### Programming

| Resource | Format | Cost | Use When |
| :--- | :--- | :--- | :--- |
| *Fluent Python* (Ramalho) | Book | \~\$60 | Python mastery |
| NeetCode 150 | Problems | Free | Coding interviews + algorithmic thinking |
| *Designing Data-Intensive Applications* (Kleppmann) | Book | \~\$60 | Systems design |
| Real Python | Articles | Free/\$\$ | Practical Python recipes |
| *Clean Code* (Martin) | Book | \~\$35 | Code quality habits |

### Deep Learning

| Resource | Format | Cost | Use When |
| :--- | :--- | :--- | :--- |
| Andrej Karpathy: Neural Networks Zero to Hero | Video | Free | **THE best starting point** |
| fast.ai: Practical Deep Learning | Video | Free | Top-down, practical approach |
| *Deep Learning* (Goodfellow, Bengio, Courville) | Book | Free PDF | Reference text |
| *Dive into Deep Learning* (d2l.ai) | Book | Free online | Interactive, code-first |
| Hugging Face NLP Course | Video + Code | Free | Transformers and NLP |

---

**Next Step**: Read [04 — Core ML/AI Skills](./04_core_ml_ai_skills.md) for the full ML and LLM skill stack.
