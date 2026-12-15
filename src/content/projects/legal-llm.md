---
title: 法律垂域大模型适配（在研）
titleEn: Legal-domain LLM Adaptation (ongoing)
period: 2026.12 – 至今
scope: 个人项目 · 进行中
scopeEn: Solo project · in progress
tagline: 基于 Qwen2.5-7B 的指令微调、偏好对齐与评测闭环——从数据构建到推理部署，亲手走完大模型适配全链路
taglineEn: Instruction tuning, preference alignment, and a reproducible evaluation loop for legal tasks on Qwen2.5-7B — from data construction to inference serving
stack: ['Qwen2.5-7B', 'QLoRA', 'DPO', 'LawBench', 'vLLM']
order: 0
highlights:
  - '正在构建 3–5 万条法律指令数据（裁判文书摘要、法条问答、类案匹配）：公开法律数据集为底座，大模型批量生成 + 人工抽检校验'
  - '基于 Qwen2.5-7B 进行 QLoRA 指令微调，规划 DPO 偏好对齐（"严谨引法条 vs 幻觉编法条"偏好对，β 与数据量消融）'
  - '搭建可复现评测 harness：LawBench 子集 + 类案检索 Recall@10 + 引用忠实性校验（法条存在性/条文号规则校验 + LLM-as-judge 双轨）'
  - '目标：vLLM + 量化部署为 OpenAI 兼容 API，接入自研 Agent 系统 NoteLink 完成"训练-部署-应用"闭环；训练脚本、评测代码与 LoRA adapter 开源'
highlightsEn:
  - 'Building 30–50k legal instruction samples (judgment summaries, statute Q&A, similar-case matching): public legal datasets as the base, LLM-generated augmentation with human spot-checks'
  - 'QLoRA instruction tuning on Qwen2.5-7B; DPO preference alignment planned (rigorous statute citations vs. hallucinated citations, with ablations on beta and data size)'
  - 'Building a reproducible evaluation harness: LawBench subset + similar-case Recall@10 + citation faithfulness checks (statute existence and article-number validation, plus LLM-as-judge)'
  - 'Target: vLLM + quantized serving as an OpenAI-compatible API, wired into my NoteLink agent system to close the train–deploy–apply loop; training scripts, eval code, and LoRA adapters to be open-sourced'
roles: ['llm']
---
