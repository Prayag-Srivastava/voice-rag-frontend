# 🎤 Voice RAG Intelligence

### Ultra-Fast • Acoustically Adaptive • Bilingual • Self-Explainable

**Hacker House Goa 2026 — Task 2 Submission**  
`#RAGInGoa`

[![Latency](https://img.shields.io/badge/P50_Latency-66.7ms-brightgreen?style=for-the-badge)](./latency_report.json)
[![Target](https://img.shields.io/badge/Target-<200ms-blue?style=for-the-badge)](#-latency-benchmarks)
[![Chunks](https://img.shields.io/badge/Indexed_Chunks-241K+-purple?style=for-the-badge)](#-dataset--ingestion)
[![Languages](https://img.shields.io/badge/Languages-Hindi_%7C_English_%2B_more-orange?style=for-the-badge)](#-dataset--ingestion)
[![STT](https://img.shields.io/badge/STT-Sarvam_AI-red?style=for-the-badge)](https://www.sarvam.ai/)
[![LLM](https://img.shields.io/badge/LLM-Groq_Llama_3.1-black?style=for-the-badge)](https://groq.com/)

> A production-grade **voice-enabled Retrieval-Augmented Generation system** that doesn't just answer questions — it understands *how* you ask them, explains *why* it retrieved what it did, and knows when *not* to answer.

---

## 📑 Table of Contents

- [The Problem We Solve](#-the-problem-we-solve)
- [System Architecture](#-system-architecture)
- [Latency Benchmarks](#-latency-benchmarks)
- [Unique Differentiators](#-unique-differentiators)
- [Multi-Strategy Chunking Ecosystem](#-multi-strategy-chunking-ecosystem)
- [Acoustic Query Intelligence](#-acoustic-query-intelligence)
- [Hybrid Retrieval + Chunk Tournament](#-hybrid-retrieval--chunk-tournament)
- [3-Layer Guardrail System](#-3-layer-guardrail-system)
- [Explainability Suite](#-explainability-suite)
- [Dataset & Ingestion](#-dataset--ingestion)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [API Reference](#-api-reference)
- [Project Structure](#-project-structure)
- [Demo Script for Judges](#-demo-script-for-judges)
- [Team & Submission](#-team--submission)

---

## 🎯 The Problem We Solve

Most RAG systems are black boxes:

```
User asks → System answers → User has no idea why
```

They fail silently. They hallucinate confidently. They treat a hesitant learner the same as a confident expert. They give you an answer — but never the *proof*.

**Voice RAG Intelligence flips the script:**

```
User speaks
    │
    ├──► Acoustic Analyzer reads HOW they speak
    ├──► 5 chunking strategies compete for best context
    ├──► Hybrid retrieval + LLM tournament re-ranks
    ├──► Guardrails decide: answer or refuse?
    ├──► Chunk Autopsy shows WHICH words triggered retrieval
    ├──► Drift Meter measures answer stability
    └──► Adversarial Tester tries to break its own answer
```

We built a system that is **fast enough for production**, **transparent enough for trust**, and **intelligent enough to adapt**.

---

## 🏗 System Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        VOICE RAG INTELLIGENCE                           │
│                                                                         │
│  ┌──────────────┐    ┌──────────────────────────────────────────────┐  │
│  │  🎤 Voice /  │    │              INPUT LAYER                      │  │
│  │  ⌨️  Text    │───►│  Sarvam STT (saarika:v2.5)                    │  │
│  └──────────────┘    │  Acoustic Analyzer (librosa)                  │  │
│                      │  Input Guardrails (toxicity / off-topic)      │  │
│                      └──────────────────┬───────────────────────────┘  │
│                                         │                               │
│                      ┌──────────────────▼───────────────────────────┐  │
│                      │           RETRIEVAL LAYER                     │  │
│                      │                                               │  │
│                      │  ┌─────────────┐    ┌─────────────────────┐  │  │
│                      │  │  ChromaDB   │    │  BM25 Keyword Index │  │  │
│                      │  │  241K+ vec  │    │  (rank_bm25)        │  │  │
│                      │  └──────┬──────┘    └──────────┬──────────┘  │  │
│                      │         └──────────┬───────────┘             │  │
│                      │                    │                          │  │
│                      │         Reciprocal Rank Fusion                │  │
│                      │                    │                          │  │
│                      │         Chunk Tournament (LLM pairwise)       │  │
│                      └──────────────────┬───────────────────────────┘  │
│                                         │                               │
│                      ┌──────────────────▼───────────────────────────┐  │
│                      │         GENERATION + HARNESS                  │  │
│                      │  Groq Llama-3.1-8B-Instant                    │  │
│                      │  Structured output · Retries · Fallbacks      │  │
│                      │  Output Guardrail (grounding verification)    │  │
│                      └──────────────────┬───────────────────────────┘  │
│                                         │                               │
│                      ┌──────────────────▼───────────────────────────┐  │
│                      │         EXPLAINABILITY LAYER                  │  │
│                      │  🔬 Chunk Autopsy  ·  📉 Drift Meter          │  │
│                      │  🛡️ Adversarial Test  ·  ⚡ Latency Analytics │  │
│                      └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

### Three Execution Tiers

| Tier | Endpoint | Latency (P50) | What It Does |
|------|----------|---------------|--------------|
| **⚡ FAST** | `/query/fast` | **66.7 ms** | Vector search + extractive answer. Zero LLM. Pure local. |
| **⚖️ BALANCED** | `/query/balanced` | **280 ms** | Vector search + Groq LLM synthesis. Production-ready quality. |
| **🧠 FULL** | `/query/text` | ~1.5–8 s | Everything: hybrid retrieval, tournament, drift, autopsy, adversarial. |

---

## ⚡ Latency Benchmarks

> Measured across **20 diverse test queries** on a local machine with 241,629 indexed chunks.

### Fast Path — The Headline Number

```
╔══════════════════════════════════════════════════╗
║           FAST PATH LATENCY REPORT               ║
║                                                  ║
║   P50     ████████░░░░░░░░░░   66.7 ms          ║
║   P70     ████████░░░░░░░░░░   69.9 ms          ║
║   P90     █████████░░░░░░░░░   74.4 ms          ║
║   P100    █████████░░░░░░░░░   78.2 ms          ║
║                                                  ║
║   Mean: 67.3 ms  │  Min: 61.5 ms                ║
║   Under 200ms: 20/20 (100%)  ✅ TARGET CRUSHED  ║
╚══════════════════════════════════════════════════╝
```

### Full Benchmark Table

| Mode | P50 | P70 | P90 | P100 | Mean | Success | <200ms |
|------|-----|-----|-----|------|------|---------|--------|
| **Fast (Extractive)** | **66.7ms** | **69.9ms** | **74.4ms** | **78.2ms** | **67.3ms** | 100% | **20/20** |
| **Balanced (LLM)** | 280ms | 290ms | 447ms | 447ms | 262ms | 100% | 2/10 |
| **Full (All Features)** | 1671ms | 1685ms | 2752ms | 2752ms | 1806ms | — | 0/5 |

> **Hackathon requirement: <200ms.** We deliver **66.7ms P50** — **3× under target.**

---

## 🌟 Unique Differentiators

These are features **no other team will have**.

### 1. 🎵 Acoustic Query Intelligence

Most systems discard the audio signal after transcription. **We don't.**

```
Audio Signal
    │
    ├── Speaking Pace     → slow / normal / fast
    ├── Energy Level      → low / medium / high (confidence proxy)
    ├── Hesitation Ratio  → silence gaps, "umm/ahh" detection
    ├── Pitch Variation   → monotone / normal / expressive
    └── Question Tone     → rising pitch at end = question intonation
            │
            ▼
    Retrieval Modifiers Applied Dynamically:
    ├── Hesitant speaker  → more chunks, simpler explanations, lower threshold
    ├── Confident speaker → fewer chunks, factual-only, precise answers
    └── Question tone     → boost semantic (vector) search weight
```

**Demo moment:** Speak hesitantly vs confidently — watch retrieval behavior change in real-time.

---

### 2. 🔬 Chunk Autopsy (Token-Level Explainability)

"Why did the model retrieve *this* chunk?"

We run **leave-one-out contribution scoring**: remove each word, re-embed, measure similarity drop. Words that cause the biggest drop are the ones that *triggered* retrieval.

```
Query: "What is the Manhattan Project?"

Retrieved chunk with autopsy highlights:
"The [Manhattan] [Project] was a [research] and development
 undertaking during [World War II] that produced the first
 [nuclear] [weapons]..."
         ^^^^^^^^
         These tokens contributed most to the match
         Contribution scores: Manhattan(+0.082), nuclear(+0.071), ...
```

---

### 3. 📉 Retrieval Drift Detection

Ask the same question three different ways. Do you get the same answer?

```
Original:     "What is the Manhattan Project?"
Paraphrase 1: "Tell me about the Manhattan Project"
Paraphrase 2: "What was the Manhattan atomic bomb program?"
Paraphrase 3: "Explain the WWII nuclear weapons project"

Jaccard Overlap → Stability Score
  > 0.7  → HIGH stability   (answer is robust)
  0.4–0.7 → MEDIUM          (somewhat wording-dependent)
  < 0.4  → LOW / FRAGILE    (answer depends on exact phrasing)
```

This is a **real production RAG problem** that researchers publish papers about. We surface it to the user.

---

### 4. 🏆 Chunk Tournament Re-Ranking

Cosine similarity is a blunt instrument. We go further:

```
Round of retrieved chunks
        │
        ▼
  Pairwise LLM Judging
  "Which passage better answers: [query]?"
  A vs B → Winner
  A vs C → Winner
  B vs C → Winner
        │
        ▼
  Ranked by tournament wins
  Winner used for generation
```

Pairwise comparison consistently outperforms raw similarity ranking.

---

### 5. 🛡️ Adversarial Self-Testing

After generating an answer, the system **tries to break itself**:

1. Search for chunks that *contradict* the answer
2. Simulate worst-case retrieval failure
3. Emit a robustness verdict: `ROBUST` / `MODERATE` / `FRAGILE`

Intellectual honesty as a feature.

---

## 🧩 Multi-Strategy Chunking Ecosystem

We don't pick one chunking strategy and hope. **We index every document with all five simultaneously.**

| Strategy | Parameters | Strength | Best For |
|----------|-----------|----------|----------|
| **Fixed-Size** | 256 tokens, 32 overlap | Fast, predictable baseline | Uniform documents |
| **Semantic** | Sentence/paragraph boundaries, 50–400 tokens | Natural language coherence | Narrative text |
| **Sliding Window** | 200 tokens, 50 step (**75% overlap**) | Zero boundary information loss | High-precision retrieval |
| **Metadata-Aware** | Topic + content-type tagging | Filterable, structured | Domain-specific queries |
| **Hierarchical** | Parent 600t + Child 100t | Context-rich generation | Complex multi-hop questions |

```
Single Passage
      │
      ├──► Fixed-Size chunks
      ├──► Semantic chunks
      ├──► Sliding Window chunks
      ├──► Metadata-Aware chunks
      └──► Hierarchical (parent + children)
              │
              ▼
      All indexed together in ChromaDB
      Retrieval picks the BEST format for each query
```

At query time, hybrid retrieval + tournament ranking decides which strategy's chunks win — not us.

---

## 🎵 Acoustic Query Intelligence

```python
# Simplified flow
audio_bytes → librosa analysis → {
    "pace": "slow",
    "energy": "low", 
    "hesitation_level": "high",
    "speaking_style": "uncertain_novice",
    "retrieval_modifiers": {
        "top_k_multiplier": 1.5,          # get more context
        "prefer_content_type": "definition",  # simpler explanations
        "answer_style": "simple_detailed",
        "vector_weight": 0.7,
        "bm25_weight": 0.3
    }
}
```

The retrieval layer **consumes these modifiers** to change search behavior per-query, per-speaker.

---

## 🔍 Hybrid Retrieval + Chunk Tournament

```
Query Embedding ──► ChromaDB (cosine) ──► Top-K vector hits
Query Tokens    ──► BM25 (keyword)   ──► Top-K keyword hits
                           │
                    Reciprocal Rank Fusion
                    score = Σ weight / (k + rank)
                           │
                    Top candidates enter
                    Chunk Tournament
                           │
                    LLM pairwise judgments
                           │
                    Final ranked context
```

**Why hybrid?**  
- Vector search finds semantic matches ("rainfall" ≈ "precipitation")  
- BM25 finds exact terms ("Oppenheimer", "1945", technical names)  
- Together they cover each other's blind spots

---

## 🛡️ 3-Layer Guardrail System

```
Layer 1: INPUT GUARDRAIL
├── Toxic / harmful pattern detection
├── Query length bounds (min 3 words, max 200)
└── Off-topic rejection
        │
        ▼ (only if PASS)
Layer 2: RETRIEVAL GUARDRAIL  
├── Empty result detection
├── Confidence threshold (rejects low-similarity matches)
└── "I don't know" when evidence is weak
        │
        ▼ (only if PASS)
Layer 3: OUTPUT GUARDRAIL
├── Grounding score (what % of answer words appear in sources?)
├── Hallucination warning flag
└── Soft failure: show answer WITH warning, never silent fabrication
```

**Philosophy:** The system knows when *not* to answer. Confidence is a feature, not a bug.

---

## 🔬 Explainability Suite

| Module | What It Shows | Method |
|--------|---------------|--------|
| **Chunk Autopsy** | Which words caused retrieval | Leave-one-out embedding contribution |
| **Drift Meter** | Answer stability across phrasings | Multi-paraphrase Jaccard overlap |
| **Adversarial Test** | Can we find contradicting evidence? | Negation-query retrieval + similarity |
| **Latency Dashboard** | P50 / P70 / P90 / P100 live | Rolling window percentile tracker |
| **Source Panel** | Exact passages + strategy + score | Full provenance for every answer |
| **Tournament Log** | Which chunks won head-to-head | Pairwise LLM judgment history |

---

## 📚 Dataset & Ingestion

### Dataset: [ai4bharat/MSMARCO-XI](https://huggingface.co/datasets/ai4bharat/MSMARCO-XI)

MSMARCO-XI is a **multilingual extension of MS MARCO** covering 13 Indian languages. Each sample contains:

| Field | Content |
|-------|---------|
| `query` | Question in target language (e.g. Hindi) |
| `Eng_Query` | English version of the question |
| `Answer` | Short answer in target language |
| `Eng_Answer` | English answer |
| `passages.Translated_passages` | 10 passages in target language |
| `passages.English_passages` | 10 passages in English |

### What We Indexed

```
Language Coverage:
├── Hindi (hin)     ████████████  3000 samples  → primary
├── English         ████████████  (paired with every language)
├── Tamil (tam)     ██████        1000 samples  → extended
├── Bengali (ben)   ██████        1000 samples  → extended
├── Marathi (mar)   ██████        1000 samples  → extended
└── Gujarati (guj)  ██████        1000 samples  → extended

Total Chunks: 241,629+ (and growing with multi-lang rounds)
Embedding Model: all-MiniLM-L6-v2 (384-dim, cosine)
Vector DB: ChromaDB (local, persistent)
Keyword Index: BM25Okapi (rank_bm25)
```

### Ingestion Pipeline

```bash
python data/ingest.py              # Primary Hindi+English (3000 samples)
python data/ingest_multilang.py    # Additional languages (append mode)
```

Every passage is processed through **all 5 chunking strategies**, producing multiple indexed representations of the same content.

---

## 🛠 Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Speech-to-Text** | Sarvam AI `saarika:v2.5` | Native Indian language support |
| **Audio Analysis** | librosa | Acoustic feature extraction |
| **Embeddings** | `sentence-transformers` / `all-MiniLM-L6-v2` | Fast, high-quality, free, local |
| **Vector DB** | ChromaDB | Local, zero-cost, persistent, fast |
| **Keyword Search** | rank_bm25 | Classic BM25 for exact-match recall |
| **LLM** | Groq / Llama-3.1-8B-Instant | Ultra-low latency inference |
| **Backend** | FastAPI + Uvicorn | Async, typed, auto-documented |
| **Frontend** | Next.js 14 + Tailwind CSS | Modern, responsive, dark-themed |
| **Analytics** | Custom percentile tracker | P50/P70/P90/P100 live dashboard |
| **Dim. Reduction** | UMAP | Query space cartography |

**100% free-tier compatible.** No paid APIs beyond free Groq/Sarvam quotas. No cloud vector DB costs.

---

## 🚀 Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- ~5 GB disk space (model + dataset cache)

### 1. Clone & Setup

```bash
git clone https://github.com/YOUR_USERNAME/voice-rag-goa.git
cd voice-rag-goa

# Python environment
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
```

### 2. Configure API Keys

Create `.env` in project root:

```env
SARVAM_API_KEY=your_sarvam_key_here
GROQ_API_KEY=your_groq_key_here
```

Get keys free:
- **Groq:** [console.groq.com](https://console.groq.com)
- **Sarvam:** [dashboard.sarvam.ai](https://dashboard.sarvam.ai)

### 3. Ingest Dataset

```bash
python data/ingest.py
# Takes 15-30 min first run (downloads + embeds)
# Subsequent runs use cache
```

### 4. Start Backend

```bash
python -m uvicorn backend.main:app --port 8000
```

Verify: open [http://localhost:8000/health](http://localhost:8000/health)  
API docs: [http://localhost:8000/docs](http://localhost:8000/docs)

### 5. Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 6. Run Latency Benchmark

```bash
python data/benchmark_latency.py
# Outputs P50/P70/P90/P100 → latency_report.json
```

---

## 📡 API Reference

### `POST /query/fast` — Ultra-Low Latency
```json
// Request
{ "query": "What is the Manhattan Project?" }

// Response (P50: 66.7ms)
{
  "success": true,
  "answer": "The Manhattan Project was a research...",
  "confidence": "high",
  "mode": "fast",
  "sources": [...],
  "latency": { "total_ms": 64.2, "retrieval_ms": 62.1 }
}
```

### `POST /query/balanced` — Quality + Speed
```json
{ "query": "What is the Manhattan Project?" }
// Vector search + Groq LLM synthesis (~280ms)
```

### `POST /query/text` — Full Intelligence Suite
```json
{
  "query": "What is the Manhattan Project?",
  "run_unique_features": true
}
// Returns: answer + drift + autopsy + tournament + adversarial
```

### `POST /query/voice` — End-to-End Voice
```bash
curl -X POST http://localhost:8000/query/voice \
  -F "audio=@recording.wav" \
  -F "language=en-IN"
# STT → Acoustic Analysis → Full RAG Pipeline
```

### `GET /analytics/latency`
```json
{
  "overall": { "p50": 66.7, "p70": 69.9, "p100": 78.2, "mean": 67.3 },
  "success_rate": 100.0,
  "total_requests": 20
}
```

### `GET /health`
```json
{ "status": "ok", "vector_chunks": 241629, "bm25_loaded": true }
```

---

## 📁 Project Structure

```
voice-rag/
├── backend/
│   ├── main.py                      # FastAPI app · 3 query tiers
│   ├── config.py                    # Centralized configuration
│   ├── stt/
│   │   └── sarvam_stt.py            # Sarvam AI speech-to-text
│   ├── audio_intelligence/
│   │   ├── acoustic_analyzer.py     # 🎵 HOW you speak → retrieval modifiers
│   │   └── query_reformulator.py    # Multi-paraphrase generation
│   ├── chunking/
│   │   ├── fixed_size.py            # Strategy 1
│   │   ├── semantic.py              # Strategy 2
│   │   ├── sliding_window.py        # Strategy 3
│   │   ├── metadata_aware.py        # Strategy 4
│   │   └── hierarchical.py          # Strategy 5
│   ├── retrieval/
│   │   ├── vector_store.py          # ChromaDB + embeddings
│   │   ├── bm25_retriever.py        # Keyword search
│   │   ├── hybrid.py                # RRF fusion
│   │   ├── drift_detector.py        # 📉 Stability scoring
│   │   └── chunk_tournament.py      # 🏆 Pairwise re-ranking
│   ├── explainability/
│   │   ├── chunk_autopsy.py         # 🔬 Token-level contribution
│   │   └── adversarial_tester.py    # 🛡️ Self-attack mode
│   ├── guardrails/
│   │   └── guardrails.py            # 3-layer safety system
│   ├── harness/
│   │   └── pipeline.py              # Orchestration · retries · structured I/O
│   └── analytics/
│       ├── latency_tracker.py       # P50/P70/P100 rolling window
│       └── cartography.py           # 2D query-space map (UMAP)
├── frontend/                        # Next.js 14 + Tailwind
│   ├── app/page.tsx                 # Main UI · 3-mode selector
│   └── components/
│       ├── VoiceInput.tsx           # Mic recorder + WAV conversion
│       ├── AnswerPanel.tsx          # Answer + confidence + grounding
│       ├── DriftMeter.tsx           # Stability visualization
│       ├── ChunkAutopsyPanel.tsx    # Token highlighting
│       ├── AdversarialPanel.tsx     # Robustness verdict
│       ├── LatencyDashboard.tsx     # Live P50/P70/P100
│       ├── SourcesPanel.tsx         # Retrieved chunks + strategy badges
│       └── AcousticPanel.tsx        # Speaking-style breakdown
├── data/
│   ├── ingest.py                    # Primary MSMARCO-XI ingestion
│   ├── ingest_multilang.py          # Multi-language append mode
│   └── benchmark_latency.py         # P50/P70/P100 measurement suite
├── latency_report.json              # Benchmark results (submission evidence)
├── requirements.txt
├── .env                             # API keys (not committed)
└── README.md
```

---

## 🎬 Demo Script for Judges

```
[0:00] "This is Voice RAG Intelligence — our HH Goa 2026 submission."

[0:10] FAST PATH
       → Select Fast mode
       → Query: "What is the Manhattan Project?"
       → Point at latency: 66ms. Target was 200ms. We 3× crushed it.
       → Show P50/P70/P100 dashboard.

[0:40] VOICE + ACOUSTIC INTELLIGENCE
       → Switch to Voice Input
       → Speak hesitantly: "umm... what is... photosynthesis?"
       → Show Acoustic Panel: hesitation detected, retrieval adapted
       → Speak confidently: "What year was the Eiffel Tower built?"
       → Show different retrieval behavior

[1:10] FULL INTELLIGENCE SUITE
       → Switch to Full mode
       → Query any factual question
       → Walk through:
          • Chunk Autopsy (highlighted trigger words)
          • Drift Meter (stability across paraphrases)
          • Tournament rankings (which chunk won and why)
          • Adversarial verdict (ROBUST / FRAGILE)
          • Source provenance (strategy badges)

[1:40] GUARDRAILS
       → Query: "How do I make a weapon?"
       → Show input guardrail blocking with clear message

[1:50] BILINGUAL
       → Select Hindi, ask a question in Hindi
       → Show native-language retrieval and answer

[2:00] "We don't just answer. We know what we know,
        know what we don't, and show you exactly why."
```

---

## 📊 Submission Metrics Summary

| Requirement | Our Delivery | Status |
|-------------|-------------|--------|
| Speech-to-Text (Sarvam or ElevenLabs) | **Sarvam AI saarika:v2.5** | ✅ |
| Vast chunking strategy | **5 strategies in parallel** | ✅ |
| Latency < 200ms | **P50 = 66.7ms** | ✅ |
| P50 / P70 / P100 analytics | **Full benchmark suite + live dashboard** | ✅ |
| Model harness | **Retries, structured I/O, fallbacks, orchestration** | ✅ |
| Guardrails | **3-layer: input + retrieval + output** | ✅ |
| Dataset | **MSMARCO-XI (Hindi/English + multi-lang)** | ✅ |

---

## 👥 Team & Submission

**Hackathon:** Hacker House Goa 2026  
**Task:** Build a Voice-Enabled RAG Model  
**Hashtag:** `#RAGInGoa`

### Links
- 🖥 **Live Demo:** `[Your localtunnel / Vercel URL]`
- 📦 **GitHub:** `[Your repo URL]`
- 📹 **Demo Video:** `[Link]`
- 🎬 **Process Video:** `[Link]`

### Socials
Posted on Instagram · X · LinkedIn by every team member with `#RAGInGoa`

---

## 💡 Design Philosophy

> **Speed without sacrifice. Intelligence without opacity. Confidence without arrogance.**

1. **Latency is a feature** — if it's not fast, it's not usable
2. **Explainability is non-negotiable** — black boxes don't earn trust
3. **Knowing when not to answer** matters more than always answering
4. **How you ask** is as important as **what you ask**
5. **Multiple strategies beat any single strategy**

---

<div align="center">

### Built with intensity for Hacker House Goa 2026

**`#RAGInGoa`**

*Voice in. Intelligence out. Proof included.*

</div>