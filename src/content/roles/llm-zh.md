---
label: '大模型应用'
title: '大模型应用工程师 / AI Agent 工程师'
summary: '聚焦 RAG 检索、Agent 工具调用与垂域模型微调：生产环境 RAG / Agent 研发，加上 NoteLink、MailRadar 与法律垂域大模型适配项目。'
focus:
  - 'RAG 检索'
  - 'Agent / MCP'
  - 'QLoRA / DPO'
  - '法律垂域'
---

## 核心能力

- **RAG 检索**：生产环境 Embedding 入库、Milvus 向量检索、混合检索、向量聚类与上下文构建；检索召回与评测。
- **Agent 工具调用**：Function Calling / MCP 工程化落地；70 个工具的 AI 知识库（5 个 MCP Server）；多 Provider 流式协议统一为单一 SSE。
- **微调与评测**：Qwen2.5-7B QLoRA、DPO 偏好对齐、LawBench / 检索 / 引用忠实性评测 harness（在研）；vLLM 量化部署。
- **工程与复合背景**：Java / Spring + Python / FastAPI 全栈；发明专利 1 项；法学双学位。

## 工作经历

**软件开发工程师（Java / 大模型应用）｜中国电子科技集团公司第二十八研究所（南京）｜2025.07 – 至今**

- **RAG 知识问答**：负责文档向量化与 Embedding 入库，基于 Milvus 构建向量检索，设计混合检索与向量聚类，完成上下文构建，支撑知识问答应用在生产环境落地。
- **Agent 应用研发**：基于 Function Calling 与 MCP 实现大模型工具调用与业务工具接入，推动 Agent 能力工程化落地。
- **后端开发**：Java / Spring 业务模块设计与实现（含 OA 等内部平台；涉密项目，细节从略）；相关技术方案形成**发明专利 1 项**。

## 项目经历

**法律垂域大模型适配｜个人项目（进行中）｜2026.12 – 至今**

- 基于 Qwen2.5-7B 的指令微调、偏好对齐与评测闭环：正在构建 3–5 万条法律指令数据（裁判文书摘要、法条问答、类案匹配），公开数据集为底座，大模型批量生成 + 人工抽检校验。
- QLoRA 指令微调，规划 DPO 偏好对齐（“严谨引法条 vs 幻觉编法条”偏好对，β 与数据量消融）；搭建可复现评测 harness：LawBench 子集 + 类案检索 Recall@10 + 引用忠实性校验（法条存在性 / 条文号规则校验 + LLM-as-judge 双轨）。
- 目标：vLLM + 量化部署为 OpenAI 兼容 API，接入 NoteLink 完成“训练–部署–应用”闭环；训练脚本、评测代码与 LoRA adapter 将开源。

**墨链 NoteLink｜独立开发 · 开源自托管 · AGPL-3.0｜2026.10 – 至今｜github.com/lorry776/NoteLinked**

- 以 Markdown 为唯一数据源的 AI 笔记系统：多模型流式对话、知识图谱、考试备考与 70 个 MCP 工具；约 1.8 万行代码。
- **模型接入层**：抽象 OpenAI 兼容、Anthropic、Gemini 三类流式协议，统一为单一 SSE 输出；多 Provider 配置、模型切换、调用日志与后台任务断线重放。
- **Agent 工具层**：与 Provider 无关的 JSON 工具调用协议（解析、参数校验、执行、结果回填）；笔记 CRUD、全文检索、双链图谱、出题判分、arXiv / Zotero 等 70 个工具，以 5 个 MCP Server（stdio + JSON-RPC）对外暴露。
- **数据与交付**：多用户数据隔离、PBKDF2 口令哈希、HttpOnly Cookie 会话、PDF/EPUB 导入；160+ 项 pytest；Docker Compose 一键部署。

**MailRadar｜独立开发 · 开源自托管 · MIT｜2026.10 – 至今｜github.com/yuanhang45127/Email-Agent**

- 邮件自动化与信息监控 Agent：IMAP 增量同步（UID 断点 + UIDVALIDITY 校验，变化自动全量重扫）、草稿箱管理、无头 LLM 雷达与 ntfy / OpenClaw 微信通知。
- 人机协同流水线：同步、归档、状态回写、草稿、通知拆成可重跑流水线；草稿只追加到 IMAP 草稿箱、发送始终由人工完成，破坏性操作默认 dry-run。
- 本地 Markdown 草稿按（主题, 收件人）去重后 APPEND，重复运行不产生重复草稿；systemd timer 驱动、内容哈希去重；零依赖标准库 Web 控制台；核心解析与同步逻辑有单元测试。

**Paper Atlas · 论文日报｜独立开发 · 每日自动更新｜2026.11 – 至今｜paper.obsidianlyh.top**

- 每天早上 3 篇 arXiv 精读（大模型 × AI for Law）：中文摘要、核心主张与 3 个「可聊点」；邮件订阅每日 7:30 前送达，支持 RSS。

## 科研经历

**多源时空数据挖掘与空间环境预测｜中国科学院大学（主要参与人）｜2022.09 – 2024.06**

- 多源空间环境数据收集、清洗、跨源整合与数据集制备；ST-DBSCAN 时空聚类；多特征融合电离层时空预测模型（SegED-ConvLSTM），成果部署于中国气象局业务系统。
- 一作论文发表于 *Remote Sensing*（SCI Q2）；合作论文发表于 *Space Weather*（SCI Q2，GAT-TCN，四作）。

## 教育背景

- **2022.09 – 2025.06　中国科学院大学　信息与通信工程　硕士（保研）**
- **2018.09 – 2022.06　苏州大学　轨道交通信号与控制　本科**（GPA 3.7，专业排名 3/35）
- **2019.09 – 2021.06　苏州大学　法学　双学位**（法学学士）

## 技能

- 编程：Python、Java、TypeScript、C、MATLAB
- 大模型：RAG、Embedding、Milvus、混合检索、向量聚类、Function Calling、MCP、SSE 流式、vLLM、QLoRA / DPO、LawBench
- 工程：FastAPI、React、Docker、pytest、Linux、Git
- 论文：Remote Sensing（SCI Q2，一作）· Space Weather（SCI Q2，四作）· MLNLP（EI，四作）
- 其他：CET-6 542；国科大 2022 / 2023 学年三好学生；2022 年校级优秀毕业论文
