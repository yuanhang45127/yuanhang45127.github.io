---
label: '大模型应用 / 算法数据'
title: '大模型应用 / 算法工程师'
summary: '聚焦 RAG 检索、Agent 工具调用与垂域模型微调，同时具备时序 / 时空预测与多源数据工程经验：一作 SCI Q2，成果部署于中国气象局业务系统。'
focus:
  - 'RAG / Agent'
  - 'QLoRA / DPO'
  - '时空预测'
  - 'SCI Q2 一作'
---

## 工作经历

**软件开发工程师（Java / 大模型应用）｜中国电子科技集团公司第二十八研究所（南京）｜2025.07 – 至今**

- **RAG 知识问答**：负责文档向量化与 Embedding 入库，构建 Milvus 向量检索、混合检索与向量聚类，完成上下文构建，支撑生产环境落地。
- **Agent 应用研发**：基于 Function Calling 与 MCP 实现大模型工具调用与业务工具接入，推动 Agent 能力工程化落地。
- **后端开发**：Java / Spring 业务模块设计与实现（含 OA 等内部平台；涉密项目，细节从略）；相关技术方案形成**发明专利 1 项**。

## 核心能力

- **RAG 与检索**：生产环境 Embedding 入库、Milvus 向量检索、混合检索、向量聚类与评测。
- **Agent 工具调用**：Function Calling / MCP 工程化落地；70 个工具的 AI 知识库（5 个 MCP Server）；多 Provider 流式协议统一为单一 SSE。
- **大模型微调与评测**：Qwen2.5-7B QLoRA、DPO、LawBench / 检索 / 引用忠实性评测 harness（在研）；vLLM 量化部署。
- **时空建模与数据工程**：PyTorch / TensorFlow；ConvLSTM、SegED、GAT、TCN；一作 SCI Q2，多源数据工程与业务化落地；Java / Spring + Python / FastAPI 全栈；发明专利 1 项；法学双学位。

## 项目经历

**1. 法律垂域大模型适配｜个人项目（进行中）｜2026.12 – 至今**

- 基于 Qwen2.5-7B 的指令微调、偏好对齐与评测闭环：正在构建 3–5 万条法律指令数据（裁判文书摘要、法条问答、类案匹配），公开数据集为底座，大模型批量生成 + 人工抽检校验。
- QLoRA 指令微调，规划 DPO 偏好对齐（“严谨引法条 vs 幻觉编法条”偏好对，β 与数据量消融）；评测 harness 覆盖 LawBench 子集 + 类案检索 Recall@10 + 引用忠实性校验（规则校验 + LLM-as-judge 双轨）。
- 目标：vLLM + 量化部署为 OpenAI 兼容 API，接入 NoteLink 完成闭环；训练脚本、评测代码与 LoRA adapter 开源。

**2. 墨链 NoteLink｜独立开发 · 开源自托管 · AGPL-3.0｜2026.10 – 至今｜github.com/yuanhang45127/NoteLinked**

- **文献阅读与知识图谱**：支持 arXiv 检索、Zotero 同步与 PDF 转 Markdown 笔记；划选术语即可由 AI 结合原文生成概念页，概念自动双链并在知识图谱中展示引用关系。
- **个性化出题与备考**：勾选笔记、概念等资料，通过对话指定题型与难度；选择题自动判分，简答题由大模型评阅并给出逐题解析，按考点清单的掌握情况计算覆盖度。
- **Agent 工具调用**：设计与模型无关的 JSON 工具调用协议（解析、参数校验、白名单执行、结果回填），对话助手可多轮检索笔记、按章节读取原文、把生成内容写回笔记。
- **MCP 集成**：用 Python 标准库实现 5 个 MCP Server、约 70 个工具，Cursor / Claude Desktop 等客户端可直接读写笔记库、查询图谱、检索论文、出卷判分。
- **多模型接入与工程交付**：将 OpenAI 兼容、Anthropic、Gemini 三类流式协议统一为单一 SSE，支持模型切换、后台生成任务与调用日志、多用户数据隔离；160+ 项 pytest，Docker Compose 一键部署。

**3. MailRadar｜智能邮件跟进与信息监控 Agent｜独立开发 · 开源 MIT｜2026.10 – 至今｜github.com/yuanhang45127/Email-Agent**

- **自动化邮件跟进**：面向求职投递、学术联络等多联系人场景，自动关联邮件与联系人、归档往来邮件、更新联络进度，支持批量草稿管理与人工审核发送。
- **主动式信息监控**：基于 LLM Agent 定时监控重要邮件及外部公告，筛选目标信息、生成摘要并推送至微信；基于 Python + IMAP 实现增量同步与去重，支持 Web 管理及自托管部署。

**4. Paper Atlas · 论文日报｜独立开发 · 每日自动更新｜2026.11 – 至今｜paper.obsidianlyh.top**

- 每天早上 3 篇 arXiv 精读（大模型 × AI for Law）：中文摘要、核心主张与 3 个「可聊点」；邮件订阅每日 7:30 前送达，支持 RSS。

**5. 拼豆统计 PinDou｜独立开发｜2026.09 – 至今**

- 微信小程序 + Flask / SQLite；淘宝订单截图 OCR（连通域定位 + 多阈值投票）、图纸网格检测 + Lab 色差逐格匹配。

## 科研经历

**基于时空数据挖掘算法的“空间环境”分析与预测｜中国科学院大学 · 硕士课题（主要参与人）｜2022.09 – 2024.06**

- 负责多源空间环境数据的收集、清洗、转换、整合及数据集制备；基于 ST-DBSCAN 对全球 GNSS 观测站定位精度及空间环境数据做时空聚类。
- 在 SAM-ConvLSTM 基础上融合空间环境参数，搭建多特征融合电离层时空预测模型，预测准确性与稳定性明显提升；一作发表于 *Remote Sensing*（SCI Q2）。
- 模型部署于中国气象局业务系统并实际运行。

**SBAS 完好性参数预测（GAT + TCN）｜中国科学院 · 合作研究｜2023 – 2024**

- 面向卫星导航增强系统（SBAS）的完好性参数（GIVE）预测，图注意力网络（GAT）建模站点网络拓扑 + TCN 时序特征；论文发表于 *Space Weather*（SCI Q2，四作）。

**基于多源点云信息的轨道交通异常事件感知｜苏州大学 · 本科毕业论文｜2021.11 – 2022.06**

- 固态激光雷达点云预处理（MATLAB），体素中心差分法感知动态目标；人体特征模型 + PointNet 完成人体点云感知与行为模式判别；优秀毕业论文，MLNLP（EI，四作）。

## 教育背景

- **2022.09 – 2025.06　中国科学院大学　信息与通信工程　硕士（保研）**
- **2018.09 – 2022.06　苏州大学　轨道交通信号与控制　本科**（GPA 3.7，专业排名 3/35）
- **2019.09 – 2021.06　苏州大学　法学　双学位**（法学学士）

## 学术论文

1. **一作**，*Remote Sensing*（SCI Q2）：A New and Tested Ionospheric TEC Prediction Method Based on SegED-ConvLSTM
2. 四作，*Space Weather*（SCI Q2）：A GIVE Prediction Method in SBAS Based on GAT-TCN
3. 四作，*MLNLP*（EI）：Perception Method of Abnormal Events in Rail Transit Based on Multi-source Point Cloud Information

## 技能

- 编程与框架：Python、Java、TypeScript、C、MATLAB；PyTorch、TensorFlow
- 大模型：RAG、Embedding、Milvus、混合检索、向量聚类、Function Calling、MCP、SSE、vLLM、QLoRA / DPO、LawBench
- 算法与数据：ConvLSTM / SegED、GAT、TCN、ST-DBSCAN、PointNet、OCR、多源数据工程；FastAPI、React、Docker、pytest、Linux、Git
- 其他：CET-6 542；国科大 2022 / 2023 学年三好学生；2022 年优秀毕业论文；电子设计竞赛省级一等奖、蓝桥杯电子组省级一等奖
