# 05 — Production AI Systems

> **The gap between a model that works in a notebook and a system that serves millions of users reliably is enormous.** This guide covers everything you need to bridge it: MLOps, serving infrastructure, data engineering, observability, and cost management.

---

## 📋 Table of Contents

- [The Production Gap](#the-production-gap)
- [MLOps Fundamentals](#mlops-fundamentals)
- [Model Serving Infrastructure](#model-serving-infrastructure)
- [Data Engineering for AI](#data-engineering-for-ai)
- [Observability & Monitoring](#observability--monitoring)
- [Cost Engineering](#cost-engineering)
- [Cloud Platforms for AI](#cloud-platforms-for-ai)
- [System Design for AI Interviews](#system-design-for-ai-interviews)
- [Production Checklist](#production-checklist)
- [Resources](#resources)

---

## The Production Gap

Most ML practitioners can train a model that achieves great results on a benchmark. Very few can:

- Keep that model available at 99.99% uptime at 10,000 requests/second
- Ensure its outputs remain high-quality 6 months after training, as the world changes
- Debug a latency spike at 2am with logs that tell you exactly what went wrong
- Reduce inference cost by 70% without meaningfully hurting quality
- Roll back a bad model version without user-visible downtime

**This is why production AI engineers earn 2–3× what notebook ML engineers earn.** The production skills are harder, rarer, and more directly tied to business outcomes.

### The Production AI Stack

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           Business Application                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                    AI Feature Layer (prompts, chains, agents)                │
├─────────────────────────────────────────────────────────────────────────────┤
│                         Serving Infrastructure                               │
│              (vLLM / TGI / custom, load balancer, autoscaler)               │
├────────────────────────┬────────────────────────────────────────────────────┤
│   Model Registry       │          Experiment Tracking                       │
│   (versions, metadata) │          (W&B, MLflow, Comet)                      │
├────────────────────────┴────────────────────────────────────────────────────┤
│                         Training Infrastructure                              │
│           (FSDP / DeepSpeed, GPU cluster, checkpoint storage)               │
├─────────────────────────────────────────────────────────────────────────────┤
│                            Data Infrastructure                               │
│      (pipelines, feature store, vector DB, data lake, labeling platform)   │
├─────────────────────────────────────────────────────────────────────────────┤
│                              Observability                                   │
│              (logs, metrics, traces, alerts, dashboards)                    │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## MLOps Fundamentals

### Experiment Tracking

Never run an experiment without tracking it. The difference between a research team that makes progress and one that spins wheels is usually the rigor of their experiment records.

**What to track for every experiment:**
```yaml
# Minimum viable experiment record
experiment:
  id: exp-2026-08-30-001
  hypothesis: "QLoRA at rank 64 will outperform rank 16 by >2% on our eval set"
  config:
    model: llama-3-8b
    lora_rank: 64
    lora_alpha: 128
    learning_rate: 2.0e-4
    batch_size: 32
    epochs: 3
    dataset: internal_qa_v2
  results:
    val_loss: 0.831
    eval_accuracy: 0.847     # baseline was 0.821
    training_time_hrs: 2.3
    gpu_memory_peak_gb: 22.1
  conclusion: "Rank 64 outperforms rank 16 by 2.6%. Hypothesis confirmed."
  next_steps: "Try rank 128 with lower LR to see if gains continue"
```

**Tools:**

| Tool | Best For | Cost |
| :--- | :--- | :--- |
| [Weights & Biases (W&B)](https://wandb.ai) | Teams; rich UI; alerts; reports | Free tier; \$\$ for teams |
| [MLflow](https://mlflow.org) | Self-hosted; full control | Free, open source |
| [Comet ML](https://comet.ml) | Alternative to W&B | Free tier; \$\$ for teams |
| [Neptune](https://neptune.ai) | Large teams; strong collaboration | Free tier; \$\$ |

**Minimum W&B integration:**
```python
import wandb

wandb.init(project="my-project", config={
    "model": "llama-3-8b",
    "lora_rank": 64,
    "learning_rate": 2e-4,
})

for step, batch in enumerate(dataloader):
    loss = train_step(batch)
    wandb.log({"train/loss": loss, "train/step": step})

wandb.finish()
```

---

### Model Registry

A model registry is the source of truth for which model version is in production.

**What a model registry manages:**
- Model artifacts (weights, configs)
- Metadata (training dataset, hyperparameters, eval scores)
- Lineage (what training data + code produced this model)
- Stage (dev → staging → production)
- Versioning (immutable versions; no overwriting)

**Tools:**
- [MLflow Model Registry](https://mlflow.org/docs/latest/model-registry.html) — open source
- [Hugging Face Hub](https://huggingface.co/models) — best for LLMs; built-in versioning
- [W&B Artifacts](https://docs.wandb.ai/guides/artifacts) — integrates with experiment tracking
- [AWS SageMaker Model Registry](https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html) — AWS-native

---

### CI/CD for Models

Treat model releases like software releases: automated testing before any promotion.

**The ML CI/CD Pipeline:**
```
Code commit
    ↓
Run unit tests (pytest)
    ↓
Run model eval on golden dataset (automated)
    ↓ if all metrics pass thresholds
Register new model version in registry
    ↓
Deploy to staging (shadow mode — logs but doesn't serve)
    ↓ after N hours with no regressions
Deploy to production (canary — 5% traffic)
    ↓ if canary metrics healthy
Full production rollout
```

**Eval Gates (minimum before production):**
- [ ] Quality metric ≥ threshold (e.g., RAGAS faithfulness ≥ 0.85)
- [ ] Safety eval: no increase in harmful output rate vs. previous version
- [ ] Latency: P95 ≤ target (e.g., 2s)
- [ ] No regression on golden dataset

---

### Data Versioning

Data changes just like code. Version it.

**Tools:**
- [DVC (Data Version Control)](https://dvc.org/) — git for data; integrates with S3/GCS
- [Delta Lake](https://delta.io/) — versioned data lake tables; great for large datasets
- [LakeFS](https://lakefs.io/) — git-like operations (branch, merge, rollback) for data lakes
- [Hugging Face Datasets](https://huggingface.co/docs/datasets/) — simple dataset versioning

**The Rule**: For every model you train, record the exact dataset version (hash or tag) it was trained on. Without this, you can't reproduce results or debug data quality issues.

---

## Model Serving Infrastructure

### The Serving Decision Tree

```
Traffic?
├── < 100 req/day → Use API (OpenAI, Anthropic, Google) — don't self-host
├── 100–10,000 req/day + need cost control → vLLM on a single GPU server
├── 10,000–1M req/day → vLLM with autoscaling on cloud
└── > 1M req/day → Custom serving with TensorRT-LLM + team of infra engineers

Data sensitivity?
├── Can send to external API → Use best available API
└── Must stay on-premise → Self-host; vLLM or TGI
```

### vLLM (Recommended for Self-Hosting)

vLLM is the production-grade serving framework for LLMs. Key innovations:
- **PagedAttention**: manages KV cache like OS virtual memory — eliminates KV fragmentation
- **Continuous batching**: process multiple requests efficiently without fixed batch sizes
- **Speculative decoding**: use a small draft model to predict tokens; verify with larger model

```bash
# Install and run
pip install vllm
python -m vllm.entrypoints.openai.api_server \
    --model meta-llama/Meta-Llama-3-8B-Instruct \
    --tensor-parallel-size 2 \
    --max-model-len 8192 \
    --gpu-memory-utilization 0.85

# Now compatible with OpenAI client:
from openai import OpenAI
client = OpenAI(base_url="http://localhost:8000/v1", api_key="token")
response = client.chat.completions.create(model="meta-llama/Meta-Llama-3-8B-Instruct", ...)
```

**Performance benchmarking:**
```bash
# Benchmark with vLLM's built-in tool
python benchmarks/benchmark_serving.py \
    --backend vllm \
    --model meta-llama/Meta-Llama-3-8B-Instruct \
    --num-prompts 1000 \
    --request-rate 10
```

### TGI (Text Generation Inference) — Hugging Face

Alternative to vLLM; well-maintained, Docker-native, strong HuggingFace integration.

```bash
docker run --gpus all -p 8080:80 \
  ghcr.io/huggingface/text-generation-inference:latest \
  --model-id meta-llama/Meta-Llama-3-8B-Instruct \
  --num-shard 2
```

### TensorRT-LLM — NVIDIA

Maximum throughput for NVIDIA GPUs. Requires compilation step; 2–4× faster than naive PyTorch serving.

**When to use**: High-scale production; you have NVIDIA GPUs; latency/throughput is critical.

### Serving Performance Metrics

| Metric | Definition | Good Threshold |
| :--- | :--- | :--- |
| **TTFT** (Time to First Token) | Latency from request to first generated token | < 300ms |
| **TBT** (Time Between Tokens) | Latency between each subsequent token | < 50ms |
| **E2E Latency** | Total request time | < 2s for 200-token response |
| **Throughput** | Tokens generated per second across all users | Maximize |
| **GPU Utilization** | % of GPU compute being used | > 70% under load |
| **KV Cache Utilization** | % of KV cache used | 80–95% target |

---

### Optimization Techniques

#### Quantization (Reduce Memory + Cost)

| Method | Precision | Memory Reduction | Quality Loss | Tool |
| :--- | :--- | :--- | :--- | :--- |
| fp16 (baseline) | 16-bit | 1× | None | PyTorch default |
| int8 | 8-bit | 2× | Minimal | bitsandbytes |
| GPTQ | 4-bit | 4× | Low | AutoGPTQ |
| AWQ | 4-bit | 4× | Very Low | AutoAWQ |
| GGUF | 2–8 bit | 2–8× | Configurable | llama.cpp |

```python
from transformers import AutoModelForCausalLM
from auto_gptq import AutoGPTQForCausalLM

# Load a GPTQ quantized model (4-bit)
model = AutoGPTQForCausalLM.from_quantized(
    "TheBloke/Llama-2-7B-GPTQ",
    device_map="auto",
    use_triton=True   # Triton kernels for speed
)
```

#### Speculative Decoding

Use a small "draft" model to propose multiple tokens, then verify with the large model in parallel.

```
Without speculative decoding: Large model generates 1 token per step
With speculative decoding:    Draft model proposes 5 tokens → Large model verifies all 5 in 1 forward pass
                              → 2–3× faster when most proposals are accepted
```

**When to use**: When you have a small model in the same model family (e.g., LLaMA-3-8B as draft, LLaMA-3-70B as target).

#### Prefix Caching

Cache the KV states for common prefixes (system prompts, long context documents) — reuse across requests.

vLLM implements this automatically. For OpenAI API, use `cache_control` in messages.

---

## Data Engineering for AI

### The Data Stack

```
Sources (APIs, databases, web, files)
       ↓
Ingestion (Kafka, Fivetran, custom scrapers)
       ↓
Storage (S3, GCS, Azure Blob — raw)
       ↓
Processing (Spark, Beam, dbt — clean, transform)
       ↓
Feature Store (Feast, Tecton — serve features consistently)
       ↓
Training Dataset (DVC-versioned, documented)
       ↓
Vector Store (Pinecone, Qdrant, pgvector — for RAG)
       ↓
Model Training / Fine-Tuning
```

### Data Quality for AI

Bad data is the most common cause of bad models. These checks are non-negotiable:

```python
# Data quality checks before training
import great_expectations as ge

# Schema validation
assert all(col in df.columns for col in REQUIRED_COLUMNS)

# Data type validation  
assert df["text"].dtype == object
assert df["label"].isin(VALID_LABELS).all()

# Volume check
assert len(df) >= MIN_TRAINING_SAMPLES, f"Only {len(df)} samples, need {MIN_TRAINING_SAMPLES}"

# Duplicate check
assert df.duplicated(subset=["text"]).sum() == 0, "Duplicate texts found"

# Distribution check
label_dist = df["label"].value_counts(normalize=True)
assert (label_dist > 0.05).all(), "Severe class imbalance detected"

# Length check
text_lengths = df["text"].str.split().str.len()
assert text_lengths.between(MIN_LENGTH, MAX_LENGTH).mean() > 0.95
```

### Data Pipeline Tools

| Tool | Best For | Notes |
| :--- | :--- | :--- |
| **Apache Spark** | Large-scale batch processing | Best for >1TB datasets |
| **Pandas** | Small-medium datasets (<10GB) | Familiar; not distributed |
| **Polars** | Fast replacement for Pandas | 10–100× faster; growing ecosystem |
| **dbt** | SQL-based transformations | Best for warehouse-based pipelines |
| **Airflow** | Orchestration of pipelines | Most widely used; complex setup |
| **Prefect** | Modern Airflow alternative | Better UX; easier local development |
| **dlt** | Lightweight ingestion | Excellent for rapid prototyping |

---

## Observability & Monitoring

### The Three Pillars

| Pillar | What It Covers | Tools |
| :--- | :--- | :--- |
| **Logs** | Request/response content, errors, warnings | ELK Stack, Loki, CloudWatch |
| **Metrics** | Latency, throughput, error rate, cost | Prometheus + Grafana, Datadog |
| **Traces** | End-to-end request flow across services | Jaeger, Tempo, OpenTelemetry |

### AI-Specific Monitoring

In addition to standard infrastructure metrics, AI systems need:

| Metric | What It Catches | How to Track |
| :--- | :--- | :--- |
| **Output quality drift** | Model degrading over time as world changes | Sample 1% of outputs; run LLM-as-judge daily |
| **Input distribution shift** | Users asking different questions than expected | Embedding-based drift detection |
| **Hallucination rate** | Model making things up | Automated faithfulness checking |
| **Refusal rate** | Model over-refusing benign requests | Track % of responses with refusal patterns |
| **Token usage per request** | Cost per query increasing | Track P50/P95/P99 token counts |
| **Cache hit rate** | KV cache utilization | vLLM exposes this natively |

### LLM Observability Tools

| Tool | What It Does |
| :--- | :--- |
| [LangSmith](https://smith.langchain.com/) | Trace every LLM call; visualize chains and agents |
| [Helicone](https://helicone.ai/) | Cost tracking, caching, rate limiting |
| [Arize Phoenix](https://phoenix.arize.com/) | Open-source LLM observability + eval |
| [OpenLLMetry (Traceloop)](https://github.com/traceloop/openllmetry) | OpenTelemetry for LLMs |
| [Langfuse](https://langfuse.com/) | Open-source; production tracing + eval |

```python
# Instrument with LangSmith (auto-traces all LangChain calls)
import os
os.environ["LANGCHAIN_TRACING_V2"] = "true"
os.environ["LANGCHAIN_API_KEY"] = "your-key"
# All LangChain calls are now automatically traced
```

---

## Cost Engineering

### The AI Cost Structure

```
Total AI System Cost = 
  Training cost (one-time)
  + Inference cost (per request, ongoing)
  + Data pipeline cost
  + Storage cost
  + Observability / tooling cost
```

### Inference Cost Breakdown

**Inference cost drivers:**
- Model size: larger model → more GPU memory → more expensive per token
- Context length: longer prompts → more compute → higher cost
- Output length: more tokens generated → more compute → higher cost
- Hardware: H100 >> A100 >> A10G >> T4 (cost per TFLOP)

**Example: Cost per 1M tokens (2025 market rates)**

| Model | Provider | Input | Output |
| :--- | :--- | :--- | :--- |
| GPT-4o | OpenAI API | \$2.50 | \$10.00 |
| Claude 3.5 Sonnet | Anthropic API | \$3.00 | \$15.00 |
| Gemini 1.5 Pro | Google API | \$1.25 | \$5.00 |
| LLaMA-3-70B | Self-hosted (H100) | ~\$0.30 | ~\$0.30 |
| LLaMA-3-8B | Self-hosted (A100) | ~\$0.05 | ~\$0.05 |

### Cost Optimization Strategies

| Strategy | Cost Reduction | Quality Impact | Complexity |
| :--- | :--- | :--- | :--- |
| Use smaller model for simpler tasks | 70–95% | Medium | Low |
| Quantize to 4-bit (GPTQ/AWQ) | 50% | Very Low | Low |
| Prompt caching for repeated prefixes | 70–90% on cached portion | None | Low |
| Reduce max output tokens | Proportional | Low | Very Low |
| Use faster/cheaper model as router | 50–80% | Low | Medium |
| Distill to a custom small model | 90%+ | Medium | High |
| Batch requests during off-peak | 30% | None | Medium |

### Cost Monitoring

```python
# Track cost per request
import anthropic

client = anthropic.Anthropic()
response = client.messages.create(
    model="claude-3-5-sonnet-20241022",
    max_tokens=1000,
    messages=[{"role": "user", "content": prompt}]
)

input_cost = response.usage.input_tokens * 3.00 / 1_000_000
output_cost = response.usage.output_tokens * 15.00 / 1_000_000
total_cost = input_cost + output_cost

# Log this to your metrics system
metrics.record("ai.cost_usd", total_cost, tags={"model": "claude-3-5-sonnet"})
```

---

## Cloud Platforms for AI

### Google Cloud (GCP)

| Service | Use Case |
| :--- | :--- |
| **Vertex AI** | Managed ML platform; model training, serving, pipelines |
| **Cloud TPU** | Google's custom AI accelerators; best for very large training |
| **BigQuery** | Petabyte-scale analytics; ML on structured data |
| **Cloud Run** | Serverless containers; good for serving smaller models |
| **Artifact Registry** | Docker image storage; model artifact storage |

**When to choose GCP**: Google DeepMind integration; TPU access; strong data analytics needs.

### Amazon Web Services (AWS)

| Service | Use Case |
| :--- | :--- |
| **SageMaker** | End-to-end ML platform; training, serving, pipelines |
| **EC2 P/G instances** | Raw GPU access (P4d=A100, P5=H100) |
| **AWS Trainium** | Custom ML training chips; cost-effective for scale |
| **AWS Inferentia** | Custom inference chips; very cost-effective serving |
| **Bedrock** | Managed LLM API (Claude, Llama, Titan, etc.) |
| **S3** | Object storage; data lake foundation |

**When to choose AWS**: Most enterprises already there; widest ecosystem; most mature MLOps tooling.

### Microsoft Azure

| Service | Use Case |
| :--- | :--- |
| **Azure OpenAI** | Managed OpenAI models (GPT-4, DALL-E) with enterprise SLAs |
| **Azure ML** | Managed ML platform |
| **NDH100v5** | H100 GPU instances |
| **Azure Blob Storage** | Object storage |

**When to choose Azure**: OpenAI partnership; enterprise Microsoft shops; EU compliance.

---

## System Design for AI Interviews

Top companies ask AI system design questions in interviews. The framework:

### The RADIO Framework (adapted for AI)

**R — Requirements**
- Functional: what the system must do (generate text, classify images, retrieve documents)
- Non-functional: latency, throughput, consistency, cost targets
- Scale: requests/sec, data volume, users

**A — Architecture High-Level**
- Client → API Gateway → AI Service → Model Serving Layer → Storage

**D — Data Design**
- What data flows in? What format? What volume?
- Training data: where does it come from? How is it labeled? How is it versioned?
- Inference data: how is it preprocessed? What's the schema?

**I — Interface / API Design**
- REST vs. gRPC vs. WebSocket (streaming)
- Request/response schema
- Rate limiting and auth

**O — Optimization & Trade-offs**
- Latency vs. quality: which model? Which quantization?
- Cost vs. freshness: cache aggressively or re-query?
- Consistency vs. availability: what happens when the model is down?

### Sample Question: Design a RAG System for Enterprise Q&A

```
Candidate's walkthrough:

Requirements:
- 10,000 employees querying internal knowledge base
- <2s P95 latency
- Documents: policies, technical docs, wikis — ~1M total documents
- Must cite sources for compliance

Architecture:
[User] → [API Gateway] → [RAG Service]
                              ↓
                    [Embedding Service (text-embedding-3-small)]
                              ↓
                    [Qdrant Vector DB (hybrid: dense + BM25)]
                              ↓ Top-20 chunks
                    [Reranker (cross-encoder)]
                              ↓ Top-5 chunks
                    [LLM (GPT-4o-mini, citation-prompted)]
                              ↓
                    [Response + Citations]

Key decisions:
- Qdrant on-prem (data sovereignty)
- Hybrid search: dense for semantic + BM25 for exact product names
- GPT-4o-mini not GPT-4o (3× cheaper, 80% quality for this task)
- Reranker: adds 100ms latency but reduces hallucination risk significantly
- Cache embeddings of frequently-changed docs; queue updates
```

---

## Production Checklist

Before shipping any AI system to production, run through this:

### Architecture
- [ ] Serving infrastructure load-tested to 2× expected peak
- [ ] Autoscaling configured with appropriate min/max
- [ ] Circuit breaker implemented (what happens when model is down?)
- [ ] Rate limiting per user/team configured

### Quality
- [ ] Golden dataset eval passes all thresholds
- [ ] Hallucination rate monitored with automatic alerts
- [ ] Regression tests against previous model version
- [ ] Human evaluation sample reviewed before launch

### Safety
- [ ] Output filtering for harmful content
- [ ] PII scrubbing from logs
- [ ] Prompt injection mitigations tested
- [ ] Data access controls appropriate to data sensitivity

### Operations
- [ ] On-call rotation defined and escalation path clear
- [ ] Runbook for common failure modes
- [ ] Rollback procedure tested (can you go back in < 10 minutes?)
- [ ] Cost alerts configured (alert at 80% of monthly budget)

### Compliance
- [ ] Data retention policy defined and implemented
- [ ] Audit logging for all AI decisions (if required)
- [ ] Third-party model data processing agreements in place

---

## Resources

| Resource | Format | Why Read It |
| :--- | :--- | :--- |
| [Full Stack Deep Learning](https://fullstackdeeplearning.com/) | Course (free) | End-to-end production ML; very practical |
| [AI Engineering (Chip Huyen)](https://www.oreilly.com/library/view/ai-engineering/9781098166298/) | Book | Best book on production AI systems |
| [ML Engineering (Andriy Burkov)](http://www.mlebook.com/wiki/doku.php) | Book (free PDF) | Practical ML engineering guide |
| [Made With ML](https://madewithml.com/) | Website (free) | Applied ML + MLOps tutorials |
| [MLOps Community](https://mlops.community/) | Podcast + Blog | Real-world MLOps stories |
| [vLLM Docs](https://docs.vllm.ai/) | Docs | vLLM setup and optimization |
| [Lilian Weng: LLM Powered Agents](https://lilianweng.github.io/posts/2023-06-23-agent/) | Blog | Deep technical exploration |

---

**Next Step**: Read [06 — Agentic AI Mastery](./06_agentic_ai_mastery.md) to master the frontier of agentic systems.
