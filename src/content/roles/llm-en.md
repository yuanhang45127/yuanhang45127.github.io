---
label: 'LLM Applications'
title: 'LLM Application Engineer / AI Agent Engineer'
summary: 'Focused on RAG retrieval, agent tool calling, and domain model fine-tuning: production RAG / agent engineering plus NoteLink, MailRadar, and a legal-domain LLM project.'
focus:
  - 'RAG retrieval'
  - 'Agents / MCP'
  - 'QLoRA / DPO'
  - 'Legal domain'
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

### Legal-domain LLM Adaptation (ongoing)

**Solo project · in progress · 2026.12 – 至今**

> Instruction tuning, preference alignment, and a reproducible evaluation loop for legal tasks on Qwen2.5-7B — from data construction to inference serving

- Building 30–50k legal instruction samples (judgment summaries, statute Q&A, similar-case matching): public legal datasets as the base, LLM-generated augmentation with human spot-checks
- QLoRA instruction tuning on Qwen2.5-7B; DPO preference alignment planned (rigorous statute citations vs. hallucinated citations, with ablations on beta and data size)
- Building a reproducible evaluation harness: LawBench subset + similar-case Recall@10 + citation faithfulness checks (statute existence and article-number validation, plus LLM-as-judge)
- Target: vLLM + quantized serving as an OpenAI-compatible API, wired into my NoteLink agent system to close the train–deploy–apply loop; training scripts, eval code, and LoRA adapters to be open-sourced

**Stack**: Qwen2.5-7B · QLoRA · DPO · LawBench · vLLM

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

### Paper Atlas — Daily arXiv Digest

**Solo project · auto-updated daily · self-hosted  · paper.obsidianlyh.top → · 2026.11 – 至今**

> Three curated arXiv papers every morning (LLMs × AI for Law), with Chinese summaries and discussion prompts

- Three curated arXiv papers every morning, focused on LLMs and AI for Law
- Each entry ships with a Chinese summary, core claims, and three talking points ready for discussion
- Daily email delivery before 7:30 AM, plus RSS — free to unsubscribe
- A companion page curating 17 free / open-source LLM learning resources in four categories

**Stack**: arXiv · 每日自动更新 · 中文精读 · 邮件订阅 · RSS

## Research Experience

### Space Environment Analysis and Forecasting via Spatiotemporal Data Mining

**University of Chinese Academy of Sciences · Master's Research · Core Contributor · 2022.09 – 2024.06**

- Curated multi-source space-environment data — collection, cleaning, transformation, cross-source alignment, and dataset preparation
- Applied ST-DBSCAN spatiotemporal clustering to global GNSS station positioning accuracy and space-environment data
- Built a multi-feature ionospheric forecasting model on SAM-ConvLSTM with space-environment parameters as auxiliary predictors, markedly improving accuracy and stability
- The model was deployed into operational use at the China Meteorological Administration; drafted the project proposal and technical reports

## Skills

**Programming Languages** — Python, C, Java, TypeScript, MATLAB

**AI / Deep Learning** — PyTorch, TensorFlow, machine learning, deep learning, spatiotemporal data mining

**LLM Applications & Agents** — RAG, embeddings, Milvus, hybrid retrieval, vector clustering, function calling, MCP, SSE streaming

**Tooling & Engineering** — Git, Linux, Docker, FastAPI, React, pytest

**LLM Fine-tuning & Evaluation** — Qwen2.5-7B, QLoRA, DPO, LawBench, vLLM

## Education

### M.Sc. in Information & Communication Engineering

**University of Chinese Academy of Sciences · 2022.09 – 2025.06**

Coursework in stochastic processes, information theory, machine learning, and deep learning. Merit Student for 2022–2023 and 2023–2024.

### B.Eng. in Rail Transit Signal & Control (LL.B. Minor)

**Soochow University · 2018.09 – 2022.06**

GPA 3.7 (ranked 3rd of 35). Completed a minor in Law and was awarded an LL.B. Outstanding Bachelor's Thesis (2022); Zhujingwen Scholarship and Hehe Scholarship (2019).
