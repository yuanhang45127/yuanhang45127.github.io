// 站点级个人信息。改这里 = 全站生效。
export const profile = {
  nameZh: '刘远航',
  nameEn: 'Yuanhang Liu',
  // 部署前改成你的 GitHub 用户名：决定 Pages 地址与站点仓库链接
  githubUsername: 'yuanhang45127',
  email: '2878765600@qq.com',
  locationZh: '江苏南京',
  locationEn: 'Nanjing, China',
  taglineZh: '算法 · 时空数据挖掘 · 独立开发者',
  taglineEn: 'Algorithms · Spatiotemporal Data Mining · Indie Hacker',
  bioZh:
    '国科大硕士（信息与通信工程），现于某研究所从事软件开发与大模型应用研发，方向为 RAG、Agent 与工具调用；独立开发开源 AI 知识库 NoteLink 与邮件自动化 Agent MailRadar。硕士期间的多特征融合电离层时空预测模型部署于中国气象局业务系统。',
  bioEn:
    'M.Sc. in Information & Communication Engineering (UCAS). Currently a software engineer at a research institute in Nanjing, working on LLM application engineering — RAG, agents, and tool calling. I build NoteLink (an open-source AI knowledge base) and MailRadar (an email automation agent) on the side. My master’s research on multi-feature ionospheric forecasting was deployed into operational use at the China Meteorological Administration.',
};

export const roleKeys = ['llm', 'algo', 'embedded'] as const;
export type RoleKey = (typeof roleKeys)[number];

export interface RoleInfo {
  labelZh: string;
  labelEn: string;
  titleZh: string;
  titleEn: string;
  summaryZh: string;
  summaryEn: string;
  focusZh: string[];
  focusEn: string[];
  resumePdf: string;
}

export const roles: Record<RoleKey, RoleInfo> = {
  llm: {
    labelZh: '大模型应用',
    labelEn: 'LLM Applications',
    titleZh: '大模型应用工程师 / AI Agent 工程师',
    titleEn: 'LLM Application Engineer / AI Agent Engineer',
    summaryZh:
      '聚焦 RAG 检索、Agent 工具调用与垂域模型微调：生产环境 RAG / Agent 研发，加上 NoteLink、MailRadar 与法律垂域大模型适配项目。',
    summaryEn:
      'Focused on RAG retrieval, agent tool calling, and domain model fine-tuning: production RAG / agent engineering plus NoteLink, MailRadar, and a legal-domain LLM project.',
    focusZh: ['RAG 检索', 'Agent / MCP', 'QLoRA / DPO', '法律垂域'],
    focusEn: ['RAG retrieval', 'Agents / MCP', 'QLoRA / DPO', 'Legal domain'],
    resumePdf: 'roles/resume-llm.pdf',
  },
  algo: {
    labelZh: '算法 / 数据',
    labelEn: 'Algorithms & Data',
    titleZh: '算法工程师（时空数据挖掘 / 机器学习）',
    titleEn: 'Algorithm Engineer (Spatiotemporal Data Mining / ML)',
    summaryZh:
      '一作 SCI Q2 论文与气象局业务系统部署；时序 / 时空预测、图神经网络与多源数据工程。',
    summaryEn:
      'First-author SCI Q2 paper and operational deployment at the China Meteorological Administration; spatiotemporal forecasting, graph neural networks, and multi-source data engineering.',
    focusZh: ['时空预测', 'GAT / TCN / ConvLSTM', '多源数据工程', 'SCI Q2 一作'],
    focusEn: ['Spatiotemporal forecasting', 'GAT / TCN / ConvLSTM', 'Multi-source data', 'First-author SCI Q2'],
    resumePdf: 'roles/resume-algo.pdf',
  },
  embedded: {
    labelZh: '嵌入式 / 机器人',
    labelEn: 'Embedded & Robotics',
    titleZh: '嵌入式软件工程师 / 电机控制 / 机器人系统',
    titleEn: 'Embedded Software Engineer / Motor Control / Robotics',
    summaryZh:
      'STM32F407 / FreeRTOS 固件、自研主控板与 383 项宿主机单测；电赛省一、蓝桥杯省一。',
    summaryEn:
      'STM32F407 / FreeRTOS firmware, an in-house controller board, and 383 host-side unit checks; NUEDC and Lanqiao Cup provincial first prizes.',
    focusZh: ['STM32 / FreeRTOS', '电机控制与安全联锁', 'KiCad PCB', '固件单元测试'],
    focusEn: ['STM32 / FreeRTOS', 'Motor control & safety interlocks', 'KiCad PCB', 'Firmware unit tests'],
    resumePdf: 'roles/resume-embedded.pdf',
  },
};
