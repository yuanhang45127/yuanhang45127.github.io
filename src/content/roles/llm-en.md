---
label: 'LLM Applications / Algorithms & Data'
title: 'LLM Application / Algorithm Engineer'
summary: 'Production RAG / agent engineering and domain model fine-tuning, plus spatiotemporal forecasting and multi-source data engineering: a first-author SCI Q2 paper, deployed at the China Meteorological Administration.'
focus:
  - 'RAG / Agents'
  - 'QLoRA / DPO'
  - 'Spatiotemporal forecasting'
  - 'First-author SCI Q2'
---

## Experience

### Software Engineer (Java / LLM Applications)

**A research institute, Nanjing · 2025.07 – 至今**

- Backend development (Java / Spring): designed and implemented business modules of information systems, including an internal OA platform (classified project — details omitted)
- RAG knowledge Q&A: built the document embedding and ingestion pipeline, implemented vector search on Milvus, designed hybrid retrieval and vector clustering, and owned context construction for a production knowledge-QA application
- Agent R&D: implemented LLM tool calling and business-tool integration with Function Calling and MCP, bringing agent capabilities into production
- Patent: one invention patent derived from this work

**Stack**: Java · Spring · RAG · Embedding · Milvus · Hybrid Retrieval · Vector Clustering · Function Calling · MCP

## Projects

### 1. Legal-domain LLM Adaptation (ongoing)

**Solo project · in progress · 2026.12 – 至今**

> Instruction tuning, preference alignment, and a reproducible evaluation loop for legal tasks on Qwen2.5-7B — from data construction to inference serving

- Building 30–50k legal instruction samples (judgment summaries, statute Q&A, similar-case matching): public legal datasets as the base, LLM-generated augmentation with human spot-checks
- QLoRA instruction tuning on Qwen2.5-7B; DPO preference alignment planned (rigorous statute citations vs. hallucinated citations, with ablations on beta and data size)
- Building a reproducible evaluation harness: LawBench subset + similar-case Recall@10 + citation faithfulness checks (statute existence and article-number validation, plus LLM-as-judge)
- Target: vLLM + quantized serving as an OpenAI-compatible API, wired into my NoteLink agent system to close the train–deploy–apply loop; training scripts, eval code, and LoRA adapters to be open-sourced

**Stack**: Qwen2.5-7B · QLoRA · DPO · LawBench · vLLM

### 2. NoteLink — AI Learning & Note-Taking System

**Solo project · self-hosted · AGPL-3.0 · github.com/yuanhang45127/NoteLinked → · 2026.10 – 至今**

> A Markdown-first AI learning and note-taking system: literature reading, knowledge graph, personalized exam prep, and ~70 MCP tools

- Literature reading and knowledge graph: arXiv search, Zotero sync, and PDF-to-Markdown import; selecting a term lets AI generate a concept page grounded in the source, auto-link it, and show its references in the knowledge graph
- Personalized practice: select notes and concept pages as source material, then specify question types and difficulty in chat; multiple-choice questions are auto-graded, short-answer questions are reviewed by an LLM with per-question explanations, and coverage is computed from the user's marked mastery of exam points
- Agent tool calling: designed a model-agnostic JSON tool-calling protocol (parsing, argument validation, allow-listed execution, result injection); the assistant can search notes across turns, read a note by section, and write generated summaries back to notes
- MCP integration: implemented 5 MCP servers and ~70 tools using only the Python standard library, letting clients such as Cursor and Claude Desktop read and write the note vault, query the graph, search papers, and generate and grade exams
- Multi-model access and delivery: unified OpenAI-compatible, Anthropic, and Gemini streaming protocols behind one SSE endpoint, with model switching, background generation jobs, call logs, and multi-user data isolation; 160+ pytest tests and Docker Compose deployment

**Stack**: FastAPI · SSE · OpenAI / Anthropic / Gemini · React 18 · TypeScript · Vite · MCP · Docker · pytest

### 3. MailRadar — Self-hosted Email Automation Agent

**Solo project · open source · self-hosted with systemd timers · github.com/yuanhang45127/Email-Agent → · 2026.10 – 至今**

> A self-hosted email automation and information-watch agent: incremental IMAP sync, draft management, headless LLM radar, and multi-channel notifications

- Human-in-the-loop pipeline: sync, archive, status write-back, drafts, and notifications are separate, rerunnable stages; drafts are only appended to the IMAP Drafts folder, sending stays manual, and destructive paths default to dry-run
- Incremental and idempotent: UID checkpoints plus UIDVALIDITY validation; a UIDVALIDITY change triggers a full rescan; local Markdown drafts are deduplicated by (subject, recipient) before IMAP APPEND
- Monitoring and notifications: systemd timers drive headless LLM radar jobs, deduplicated by content hash and delivered via ntfy / OpenClaw WeChat; a zero-dependency standard-library web console supports sync, draft scanning, and notifications
- Reliability: state files use tmp+rename atomic writes, notification failures are best-effort, and the core parsing/sync logic is unit-tested

**Stack**: Python 3.9 · IMAP · UID Checkpoint · systemd · Headless LLM · ntfy · OpenClaw WeChat · MIT

### 4. Paper Atlas — Daily arXiv Digest

**Solo project · auto-updated daily · self-hosted · paper.obsidianlyh.top → · 2026.11 – 至今**

> Three curated arXiv papers every morning (LLMs × AI for Law), with Chinese summaries and discussion prompts

- Three curated arXiv papers every morning, focused on LLMs and AI for Law
- Each entry ships with a Chinese summary, core claims, and three talking points ready for discussion
- Daily email delivery before 7:30 AM, plus RSS — free to unsubscribe
- A companion page curating 17 free / open-source LLM learning resources in four categories

**Stack**: arXiv · 每日自动更新 · 中文精读 · 邮件订阅 · RSS

### 5. PinDou — Perler Bead Inventory & Artwork Toolkit

**Solo side project · 2026.09 – 至今**

- WeChat Mini-Program + Flask / SQLite; OCR ingestion of Taobao order screenshots (connected-component localization with multi-threshold voting) and grid detection plus per-cell nearest-color matching in Lab color space

**Stack**: 微信小程序原生 · Flask · SQLite · JWT · OCR · OpenCV · Lab 色差匹配

## Research Experience

### Space Environment Analysis and Forecasting via Spatiotemporal Data Mining

**University of Chinese Academy of Sciences · Master's Research · Core Contributor · 2022.09 – 2024.06**

- Curated multi-source space-environment data — collection, cleaning, transformation, cross-source alignment, and dataset preparation
- Applied ST-DBSCAN spatiotemporal clustering to global GNSS station positioning accuracy and space-environment data
- Built a multi-feature ionospheric forecasting model on SAM-ConvLSTM with space-environment parameters as auxiliary predictors, markedly improving accuracy and stability
- The model was deployed into operational use at the China Meteorological Administration; drafted the project proposal and technical reports

### SBAS Integrity Parameter Prediction (GAT + TCN)

**Chinese Academy of Sciences · Collaborative Research · 2023 – 2024**

- Predicted the integrity parameter (GIVE) for satellite-based augmentation systems (SBAS) with a graph attention network (GAT) over station topology and TCN temporal features; published in Space Weather (SCI Q2, fourth author)

### Multi-Source Point Cloud Perception of Abnormal Events in Rail Transit

**Soochow University · Bachelor's Thesis · 2021.11 – 2022.06**

- Preprocessed solid-state LiDAR point clouds in MATLAB; detected dynamic targets with a voxel-center differencing method
- Performed human-body point cloud perception with feature models and PointNet, and discriminated behavior patterns via bounding-box and skeleton extraction
- Awarded Outstanding Bachelor's Thesis; paper published at MLNLP (EI-indexed)

## Education

### M.Sc. in Information & Communication Engineering

**University of Chinese Academy of Sciences · 2022.09 – 2025.06**

Coursework in stochastic processes, information theory, machine learning, and deep learning. Merit Student for 2022–2023 and 2023–2024.

### B.Eng. in Rail Transit Signal & Control (LL.B. Minor)

**Soochow University · 2018.09 – 2022.06**

GPA 3.7 (ranked 3rd of 35). Completed a minor in Law and was awarded an LL.B. Outstanding Bachelor's Thesis (2022); Zhujingwen Scholarship and Hehe Scholarship (2019).

## Publications

1. First author, *Remote Sensing* (SCI Q2): A New and Tested Ionospheric TEC Prediction Method Based on SegED-ConvLSTM
2. Fourth author, *Space Weather* (SCI Q2): A GIVE Prediction Method in SBAS Based on GAT-TCN
3. Fourth author, *MLNLP* (EI): Perception Method of Abnormal Events in Rail Transit Based on Multi-source Point Cloud Information

## Skills

**Programming Languages** — Python, C, Java, TypeScript, MATLAB

**AI / Deep Learning** — PyTorch, TensorFlow, machine learning, deep learning, spatiotemporal data mining

**LLM Applications & Agents** — RAG, embeddings, Milvus, hybrid retrieval, vector clustering, function calling, MCP, SSE streaming

**LLM Fine-tuning & Evaluation** — Qwen2.5-7B, QLoRA, DPO, LawBench, vLLM

**Data Processing & Perception** — Point cloud processing, spatiotemporal clustering (ST-DBSCAN), ConvLSTM family, OCR & image processing

**Tooling & Engineering** — Git, Linux, Docker, FastAPI, React, pytest
