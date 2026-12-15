---
title: 墨链 NoteLink
titleEn: NoteLink — Open-source AI Knowledge Base
period: 2026.10 – 至今
scope: 独立开发 · 开源自托管 · AGPL-3.0
scopeEn: Solo project · open source · self-hosted (AGPL-3.0)
tagline: '以 Markdown 为唯一数据源的 AI 笔记系统：多模型流式对话、知识图谱、考试备考与 70 个 MCP 工具'
taglineEn: 'An AI note system built on plain Markdown: multi-provider streaming chat, knowledge graph, exam prep, and 70 MCP tools'
stack: ['FastAPI', 'SSE', 'OpenAI / Anthropic / Gemini', 'React 18', 'TypeScript', 'Vite', 'MCP', 'Docker', 'pytest']
link: https://github.com/lorry776/NoteLinked
order: 1
highlights:
  - '模型接入层：抽象 OpenAI 兼容、Anthropic、Gemini 三类流式协议，统一为单一 SSE 输出；支持多 Provider 配置、模型切换、调用日志与后台任务断线重放'
  - 'Agent 工具层：设计与 Provider 无关的 JSON 工具调用协议，完成工具解析、参数校验、执行与结果回填；内置笔记 CRUD、全文检索、双链图谱、出题判分、arXiv/Zotero 等 70 个工具，并以 5 个 MCP Server（stdio + JSON-RPC）对外暴露'
  - '数据与权限：以 Markdown 文件为唯一数据源，实现多用户数据隔离、PBKDF2 口令哈希、HttpOnly Cookie 会话、PDF/EPUB 导入与双链图谱；160+ 项 pytest 覆盖鉴权、隔离、流式与同步逻辑'
  - '工程交付：Docker Compose 一键部署 + nginx/HTTPS 文档；约 1.8 万行代码，AGPL-3.0 开源'
highlightsEn:
  - 'Model access layer: abstracted the streaming protocols of OpenAI-compatible, Anthropic, and Gemini APIs behind one SSE endpoint, with multi-provider configuration, model switching, call logs, and replayable background tasks'
  - 'Agent tooling: designed a provider-agnostic JSON tool-calling protocol with parsing, argument validation, execution, and result injection; shipped 70 built-in tools (notes CRUD, full-text search, backlinks, exams, arXiv/Zotero) exposed through 5 MCP servers over stdio + JSON-RPC'
  - 'Data and auth: Markdown as the single source of truth, multi-user isolation, PBKDF2 password hashing, HttpOnly cookie sessions, PDF/EPUB import, and a backlink graph; 160+ pytest cases cover auth, isolation, streaming, and sync'
  - 'Delivery: one-command Docker Compose deployment plus nginx/HTTPS docs; ~18k lines of code, open source under AGPL-3.0'
roles: ['llm', 'algo']
---
