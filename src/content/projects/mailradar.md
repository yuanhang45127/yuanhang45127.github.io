---
title: MailRadar
titleEn: MailRadar — Self-hosted Email Automation Agent
period: 2026.10 – 至今
scope: 独立开发 · 开源自托管 · systemd 定时运行
scopeEn: Solo project · open source · self-hosted with systemd timers
tagline: '邮件自动化与信息监控 Agent：IMAP 增量同步、草稿箱管理、无头 LLM 雷达与多渠道通知'
taglineEn: 'A self-hosted email automation and information-watch agent: incremental IMAP sync, draft management, headless LLM radar, and multi-channel notifications'
stack: ['Python 3.9', 'IMAP', 'UID Checkpoint', 'systemd', 'Headless LLM', 'ntfy', 'OpenClaw WeChat', 'MIT']
link: https://github.com/yuanhang45127/Email-Agent
order: 2
highlights:
  - '人机协同流水线：把同步、归档、状态回写、草稿、通知拆成可重跑的流水线；草稿只追加到 IMAP 草稿箱，发送始终由人工完成，破坏性操作默认 dry-run'
  - '增量与幂等：基于 UID 断点 + UIDVALIDITY 校验实现增量同步，UIDVALIDITY 变化自动全量重扫；本地 Markdown 草稿按（主题, 收件人）去重后 APPEND，重复运行不产生重复草稿'
  - '监控与通知：systemd timer 驱动无头 LLM 雷达任务，按内容哈希去重，经 ntfy / OpenClaw 微信推送新增信息；提供零依赖标准库 Web 控制台'
  - '可靠性：状态文件 tmp+rename 原子写，通知失败 best-effort 不影响主流程；核心解析与同步逻辑有单元测试'
highlightsEn:
  - 'Human-in-the-loop pipeline: sync, archive, status write-back, drafts, and notifications are separate, rerunnable stages; drafts are only appended to the IMAP Drafts folder, sending stays manual, and destructive paths default to dry-run'
  - 'Incremental and idempotent: UID checkpoints plus UIDVALIDITY validation; a UIDVALIDITY change triggers a full rescan; local Markdown drafts are deduplicated by (subject, recipient) before IMAP APPEND'
  - 'Monitoring and notifications: systemd timers drive headless LLM radar jobs, deduplicated by content hash and delivered via ntfy / OpenClaw WeChat; a zero-dependency standard-library web console supports sync, draft scanning, and notifications'
  - 'Reliability: state files use tmp+rename atomic writes, notification failures are best-effort, and the core parsing/sync logic is unit-tested'
roles: ['llm', 'algo']
---
