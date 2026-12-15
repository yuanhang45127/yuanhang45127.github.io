---
label: '算法 / 数据'
title: '算法工程师（时空数据挖掘 / 机器学习）'
summary: '一作 SCI Q2 论文与气象局业务系统部署；时序 / 时空预测、图神经网络与多源数据工程。'
focus:
  - '时空预测'
  - 'GAT / TCN / ConvLSTM'
  - '多源数据工程'
  - 'SCI Q2 一作'
---

## 核心能力

- **时空 / 序列建模**：PyTorch、TensorFlow；ConvLSTM 系列、SegED 分割网络、图注意力网络（GAT）、TCN；完整科研训练——数据制备、特征分析、消融实验、论文写作，一作 SCI Q2。
- **多源数据工程**：多源异构监测数据的采集、清洗、跨源对齐、质量管控与数据集制备；时空聚类（ST-DBSCAN）；点云处理（体素差分、PointNet）；OCR 图像算法。
- **业务化落地**：模型成果部署于中国气象局业务系统并实际运行；具备从数据管线到业务交付的完整经历。
- **工程实现**：Python / MATLAB / C / Java；Milvus 向量检索、混合检索与向量聚类；RAG / Agent 工具调用（Function Calling / MCP）生产落地。

## 科研经历

**基于时空数据挖掘算法的“空间环境”分析与预测｜中国科学院大学 · 硕士课题（主要参与人）｜2022.09 – 2024.06**

- 负责多源空间环境数据的收集、清洗、转换、整合及数据集制备。
- 基于 ST-DBSCAN 算法对全球 GNSS 观测站定位精度及空间环境数据进行时空聚类。
- 在 SAM-ConvLSTM 基础上融合空间环境参数作为辅助预测因子，搭建多特征融合电离层时空预测模型，预测准确性与稳定性明显提升；一作发表于 *Remote Sensing*（SCI Q2）。
- 模型后续部署于中国气象局业务系统并实际运行；完成项目申报材料与技术报告撰写。

**SBAS 完好性参数预测（GAT + TCN）｜中国科学院 · 合作研究｜2023 – 2024**

- 面向卫星导航增强系统（SBAS）的完好性参数（GIVE）预测，图注意力网络（GAT）建模站点网络拓扑 + TCN 时序特征；论文发表于 *Space Weather*（SCI Q2，四作）。

**基于多源点云信息的轨道交通异常事件感知方法｜苏州大学 · 本科毕业论文｜2021.11 – 2022.06**

- 基于 MATLAB 对固态激光雷达点云数据预处理，使用基于体素中心的差分法感知动态目标。
- 基于人体特征模型及 PointNet 深度学习方法完成人体点云感知，并结合包围框与骨架提取进行行为模式判别；获评优秀毕业论文，论文发表于 MLNLP（EI 收录，四作）。

## 工作经历

**软件开发工程师（Java / 大模型应用）｜中国电子科技集团公司第二十八研究所（南京）｜2025.07 – 至今**

- **RAG 知识问答**：负责文档向量化与 Embedding 入库，基于 Milvus 构建向量检索，设计混合检索与向量聚类，完成上下文构建，支撑知识问答应用在生产环境落地。
- **Agent 应用研发**：基于 Function Calling 与 MCP 实现大模型工具调用与业务工具接入，推动 Agent 能力工程化落地。
- **后端开发**：Java / Spring 业务模块设计与实现（内部信息系统 / OA 平台；涉密项目，细节从略）；发明专利 1 项。

## 工程实践（补充）

- **墨链 NoteLink**（2026.10 – 至今，开源）：AI 知识库系统，FastAPI + Milvus 向量检索 + 70 个 MCP 工具，约 1.8 万行代码，160+ 项 pytest。
- **MailRadar**（2026.10 – 至今，开源）：IMAP 增量同步（UID 断点 + UIDVALIDITY 校验）与去重幂等草稿推送，systemd 定时运行，核心逻辑有单元测试。
- **拼豆统计 PinDou**（2026.09 – 至今）：微信小程序 + Flask / SQLite；淘宝订单截图 OCR（连通域定位 + 多阈值投票）、图纸网格检测 + Lab 色差逐格匹配。

## 教育背景

- **2022.09 – 2025.06　中国科学院大学　信息与通信工程　硕士（保研）**
- **2018.09 – 2022.06　苏州大学　轨道交通信号与控制　本科**（GPA 3.7，专业排名 3/35）
- **2019.09 – 2021.06　苏州大学　法学　双学位**（法学学士）

## 学术论文

1. **一作**，*Remote Sensing*（SCI Q2）：A New and Tested Ionospheric TEC Prediction Method Based on SegED-ConvLSTM
2. 四作，*Space Weather*（SCI Q2）：A GIVE Prediction Method in SBAS Based on GAT-TCN
3. 四作，*MLNLP*（EI）：Perception Method of Abnormal Events in Rail Transit Based on Multi-source Point Cloud Information

## 技能

- 编程与框架：Python、MATLAB、C、Java；PyTorch、TensorFlow
- 算法：ConvLSTM / SegED、GAT、TCN、ST-DBSCAN、PointNet、OCR 图像处理
- 工程：Git、Linux、Docker、Milvus、FastAPI、pytest
- 其他：CET-6 542；国科大 2022 / 2023 学年三好学生；2022 年优秀毕业论文；全国大学生电子设计竞赛省级一等奖、蓝桥杯电子组省级一等奖
