---
label: 'Algorithms & Data'
title: 'Algorithm Engineer (Spatiotemporal Data Mining / ML)'
summary: 'First-author SCI Q2 paper and operational deployment at the China Meteorological Administration; spatiotemporal forecasting, graph neural networks, and multi-source data engineering.'
focus:
  - 'Spatiotemporal forecasting'
  - 'GAT / TCN / ConvLSTM'
  - 'Multi-source data'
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

### NoteLink — Open-source AI Knowledge Base

**Solo project · open source · self-hosted (AGPL-3.0)  · github.com/lorry776/NoteLinked → · 2026.10 – 至今**

> An AI note system built on plain Markdown: multi-provider streaming chat, knowledge graph, exam prep, and 70 MCP tools

- Model access layer: abstracted the streaming protocols of OpenAI-compatible, Anthropic, and Gemini APIs behind one SSE endpoint, with multi-provider configuration, model switching, call logs, and replayable background tasks
- Agent tooling: designed a provider-agnostic JSON tool-calling protocol with parsing, argument validation, execution, and result injection; shipped 70 built-in tools (notes CRUD, full-text search, backlinks, exams, arXiv/Zotero) exposed through 5 MCP servers over stdio + JSON-RPC
- Data and auth: Markdown as the single source of truth, multi-user isolation, PBKDF2 password hashing, HttpOnly cookie sessions, PDF/EPUB import, and a backlink graph; 160+ pytest cases cover auth, isolation, streaming, and sync
- Delivery: one-command Docker Compose deployment plus nginx/HTTPS docs; ~18k lines of code, open source under AGPL-3.0

**Stack**: FastAPI · SSE · OpenAI / Anthropic / Gemini · React 18 · TypeScript · Vite · MCP · Docker · pytest

### MailRadar — Self-hosted Email Automation Agent

**Solo project · open source · self-hosted with systemd timers  · github.com/yuanhang45127/Email-Agent → · 2026.10 – 至今**

> A self-hosted email automation and information-watch agent: incremental IMAP sync, draft management, headless LLM radar, and multi-channel notifications

- Human-in-the-loop pipeline: sync, archive, status write-back, drafts, and notifications are separate, rerunnable stages; drafts are only appended to the IMAP Drafts folder, sending stays manual, and destructive paths default to dry-run
- Incremental and idempotent: UID checkpoints plus UIDVALIDITY validation; a UIDVALIDITY change triggers a full rescan; local Markdown drafts are deduplicated by (subject, recipient) before IMAP APPEND
- Monitoring and notifications: systemd timers drive headless LLM radar jobs, deduplicated by content hash and delivered via ntfy / OpenClaw WeChat; a zero-dependency standard-library web console supports sync, draft scanning, and notifications
- Reliability: state files use tmp+rename atomic writes, notification failures are best-effort, and the core parsing/sync logic is unit-tested

**Stack**: Python 3.9 · IMAP · UID Checkpoint · systemd · Headless LLM · ntfy · OpenClaw WeChat · MIT

### PinDou — Perler Bead Inventory & Artwork Toolkit

**Solo side project · running on a personal server · 2026.09 – 至今**

> Inventory, artwork color tracking, and pattern recognition for perler-bead hobbyists (WeChat Mini-Program + web)

- Inventory management for the MARD 221 standard color card, artwork color usage, and bead consumption tracking
- One-shot OCR ingestion of Taobao order screenshots — connected-component localization with multi-threshold variant voting
- Pattern & photo recognition: grid detection plus per-cell nearest-color matching in Lab color space
- Flask + SQLite backend with JWT auth; native WeChat Mini-Program frontend (WeChat login, rewarded ads, membership)

**Stack**: 微信小程序原生 · Flask · SQLite · JWT · OCR · OpenCV · Lab 色差匹配

## Research Experience

### Space Environment Analysis and Forecasting via Spatiotemporal Data Mining

**University of Chinese Academy of Sciences · Master's Research · Core Contributor · 2022.09 – 2024.06**

- Curated multi-source space-environment data — collection, cleaning, transformation, cross-source alignment, and dataset preparation
- Applied ST-DBSCAN spatiotemporal clustering to global GNSS station positioning accuracy and space-environment data
- Built a multi-feature ionospheric forecasting model on SAM-ConvLSTM with space-environment parameters as auxiliary predictors, markedly improving accuracy and stability
- The model was deployed into operational use at the China Meteorological Administration; drafted the project proposal and technical reports

### Multi-Source Point Cloud Perception of Abnormal Events in Rail Transit

**Soochow University · Bachelor's Thesis · Bachelor's Thesis · 2021.11 – 2022.06**

- Preprocessed solid-state LiDAR point clouds in MATLAB; detected dynamic targets with a voxel-center differencing method
- Performed human-body point cloud recognition with feature models and PointNet, and discriminated behavior patterns via bounding-box and skeleton extraction
- Awarded Outstanding Bachelor's Thesis; paper published at MLNLP (EI-indexed)

## Skills

**Programming Languages** — Python, C, Java, TypeScript, MATLAB

**AI / Deep Learning** — PyTorch, TensorFlow, machine learning, deep learning, spatiotemporal data mining

**LLM Applications & Agents** — RAG, embeddings, Milvus, hybrid retrieval, vector clustering, function calling, MCP, SSE streaming

**Data Processing & Perception** — Point cloud processing, spatiotemporal clustering (ST-DBSCAN), ConvLSTM family, OCR & image processing

**Tooling & Engineering** — Git, Linux, Docker, FastAPI, React, pytest

## Education

### M.Sc. in Information & Communication Engineering

**University of Chinese Academy of Sciences · 2022.09 – 2025.06**

Coursework in stochastic processes, information theory, machine learning, and deep learning. Merit Student for 2022–2023 and 2023–2024.

### B.Eng. in Rail Transit Signal & Control (LL.B. Minor)

**Soochow University · 2018.09 – 2022.06**

GPA 3.7 (ranked 3rd of 35). Completed a minor in Law and was awarded an LL.B. Outstanding Bachelor's Thesis (2022); Zhujingwen Scholarship and Hehe Scholarship (2019).
