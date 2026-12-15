// 网站文字编辑入口。按 Ctrl+F 搜索网页原句或项目名，替换引号内的文字。
// 中文和英文并排保存在同一个文件。title / titleEn、highlights / highlightsEn 分别是中英文。
// 页面共用经历与项目。roles 决定条目出现在哪些岗位页，order 越小，同一栏目里越靠前。
// 提交到 main 后自动部署。岗位 PDF 在 public/roles/ 上传同名文件即可替换。

// 首页简介、姓名、联系方式及通用简历短句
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

// 岗位页：llm 大模型应用，algo 算法与数据，embedded 嵌入式与机器人
export const roles = {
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

// 首页三张导览卡
export const homeCards = {
  zh: [
      { href: 'research/', title: '科研', desc: '电离层时空预测模型部署于中国气象局业务系统；点云感知毕业论文获 EI 收录。', go: '查看科研经历 →' },
      { href: 'work/', title: '工作', desc: '某研究所软件开发：Java / Spring 后端；RAG（Embedding + Milvus + 混合检索）；Agent 工具调用（Function Calling / MCP）。', go: '查看工作经历 →' },
      { href: 'projects/', title: '独立项目', desc: '墨链 NoteLink（开源 AI 知识库，70 个 MCP 工具）、MailRadar 邮件自动化 Agent、Paper Atlas 论文日报、PinDou 与光伏清洗机器人固件。', go: '查看独立项目 →' },
    ],
  en: [
      { href: 'research/', title: 'Research', desc: 'Ionospheric forecasting deployed at the China Meteorological Administration; EI-indexed LiDAR perception thesis.', go: 'Research →' },
      { href: 'work/', title: 'Work', desc: 'Software engineering at a research institute: Java / Spring backends; RAG with embeddings, Milvus, and hybrid retrieval; agent tool calling with Function Calling and MCP.', go: 'Work →' },
      { href: 'projects/', title: 'Side Projects', desc: 'NoteLink (open-source AI knowledge base with 70 MCP tools), MailRadar (email automation agent), Paper Atlas, PinDou, and PV-cleaning robot firmware.', go: 'Projects →' },
    ],
};

// 各页顶部简介、导航、栏目标题、按钮及页脚
export const ui = {
  zh: {
    'work.metaDescription': "工作经历与技能栈：Java / Spring、RAG、Agent、时空数据挖掘。",
    'work.intro': "现于某研究所从事软件开发与大模型应用研发：Java / Spring 后端、RAG（Embedding + Milvus + 混合检索）、Agent 工具调用（Function Calling / MCP）。",
    'research.metaDescription': "科研经历：电离层时空预测、点云感知、车路协同环境感知。",
    'research.intro': "硕士阶段从事电离层时空数据挖掘与预测建模，成果部署于中国气象局业务系统；本科阶段围绕激光雷达点云与轨道交通环境感知展开。",
    'research.master': "硕士课题",
    'research.undergrad': "本科科研",
    'projects.metaDescription': "项目：墨链 NoteLink AI 知识库、MailRadar 邮件自动化 Agent、Paper Atlas 论文日报、PinDou、光伏清洗机器人固件，以及本科阶段的竞赛项目。",
    'projects.intro': "业余时间做的产品和小工具，以及本科阶段获省级奖项的竞赛项目。",
    'cv.metaDescription': "刘远航的在线简历：教育背景、项目经历、工作经历、科研经历、竞赛获奖与技能。",
    'home.awardsTitle': "竞赛获奖",
    'home.awardsSummary': "全国大学生电子设计竞赛省级一等奖（2020）· 蓝桥杯电子组省级一等奖（2021）· 省级“互联网 +”大赛二等奖（2020）",
    'footer.paperAtlas': "论文日报",
    'roles.label': "岗位视角",
    'nav.home': '首页',
    'nav.research': '科研',
    'nav.work': '工作',
    'nav.projects': '项目',
    'nav.cv': '简历',
    'nav.toggle': 'English',
    'home.resume': '查看简历',
    'home.cvDownload': '下载 PDF 简历',
    'home.awardsLink': '详见简历 →',
    'section.research': '科研',
    'section.work': '工作',
    'section.projects': '项目',
    'section.projectsIndie': '独立项目',
    'section.projectsContest': '竞赛项目',
    'cv.education': '教育背景',
    'cv.work': '工作经历',
    'cv.projects': '项目经历',
    'cv.research': '科研经历',
    'cv.awards': '竞赛与获奖',
    'cv.skills': '技能',
    'cv.downloadZh': '下载中文 PDF',
    'cv.downloadEn': 'Download English PDF',
    'projects.stack': '技术栈',
    'footer.builtWith': '由 Astro 构建，托管于 GitHub Pages',
    'roles.download': '下载该岗位简历 PDF',
    'roles.fullCv': '查看完整简历',
  },
  en: {
    'work.metaDescription': "Work experience and skills: Java / Spring, RAG, agents, spatiotemporal data mining.",
    'work.intro': "Software engineering and LLM application R&D at a research institute in Nanjing: Java / Spring backends, RAG (embeddings, Milvus, hybrid retrieval), and agent tool calling (Function Calling / MCP).",
    'research.metaDescription': "Research experience: ionospheric forecasting, point cloud perception, cooperative perception.",
    'research.intro': "Master's research on ionospheric spatiotemporal data mining, deployed into operational use at the China Meteorological Administration; undergraduate work on LiDAR point cloud perception for rail transit.",
    'research.master': "Master's Research",
    'research.undergrad': "Undergraduate Research",
    'projects.metaDescription': "Projects: NoteLink (AI knowledge base), MailRadar (email automation agent), Paper Atlas, PinDou, PV-cleaning robot firmware, and undergraduate contest projects.",
    'projects.intro': "Products and tools built in my spare time, plus provincial-award-winning contest projects from my undergraduate years.",
    'cv.metaDescription': "CV of Yuanhang Liu: education, projects, experience, research, awards, and skills.",
    'home.awardsTitle': "Contest awards",
    'home.awardsSummary': "NUEDC First Prize, Provincial (2020) · Lanqiao Cup First Prize, Provincial (2021) · \"Internet+\" Contest Second Prize, Provincial (2020)",
    'footer.paperAtlas': "Paper Atlas",
    'roles.label': "Role view",
    'nav.home': 'Home',
    'nav.research': 'Research',
    'nav.work': 'Work',
    'nav.projects': 'Projects',
    'nav.cv': 'CV',
    'nav.toggle': '中文',
    'home.resume': 'View CV',
    'home.cvDownload': 'Download PDF',
    'home.awardsLink': 'See CV →',
    'section.research': 'Research',
    'section.work': 'Work',
    'section.projects': 'Projects',
    'section.projectsIndie': 'Side Projects',
    'section.projectsContest': 'Contest Projects',
    'cv.education': 'Education',
    'cv.work': 'Experience',
    'cv.projects': 'Projects',
    'cv.research': 'Research Experience',
    'cv.awards': 'Awards',
    'cv.skills': 'Skills',
    'cv.downloadZh': '下载中文 PDF',
    'cv.downloadEn': 'Download English PDF',
    'projects.stack': 'Stack',
    'footer.builtWith': 'Built with Astro, hosted on GitHub Pages',
    'roles.download': "Download this role's CV (中文 PDF)",
    'roles.fullCv': 'Full CV',
  },
} as const;

// 工作、教育、技能与获奖。现职的岗位专用描述在 roleHighlights 里。
export const experience = {
  "award-electronics": {
    "title": "全国大学生电子设计竞赛 · 省级一等奖",
    "titleEn": "National Undergraduate Electronic Design Contest · First Prize (Provincial)",
    "kind": "award",
    "period": "2020.09 – 2020.10",
    "order": 1,
    "detail": "项目负责人",
    "detailEn": "Project lead",
    "highlights": [
      "赛题“无线运动传感器节点设计”：设计可穿戴传感器节点，实现体温、心率、运动步数与运动距离的实时采集",
      "作为项目负责人，负责体温读取（LMT70）与运动计步功能的软硬件实现，以及技术文档撰写与答辩"
    ],
    "highlightsEn": [
      "Topic: wireless motion sensor node — designed a wearable sensor node acquiring body temperature, heart rate, step count, and exercise distance in real time",
      "As project lead, implemented the temperature sensing (LMT70) and step-counting functions in both hardware and software, and prepared the technical documentation and final defense"
    ],
    "roles": [
      "embedded"
    ]
  },
  "award-english": {
    "title": "英语 · 六级 542 / 四级 570",
    "titleEn": "English · CET-6: 542 / CET-4: 570",
    "kind": "award",
    "period": "",
    "order": 5
  },
  "award-internetplus": {
    "title": "省级“互联网 +”大学生创新创业大赛 · 二等奖",
    "titleEn": "Provincial \"Internet+\" Innovation & Entrepreneurship Contest · Second Prize",
    "kind": "award",
    "period": "2020.07 – 2020.09",
    "order": 3,
    "detail": "项目负责人",
    "detailEn": "Project lead",
    "highlights": [
      "以大学生创新创业训练计划项目“面向轨道交通无人驾驶的泛在视觉感知与理解系统”参赛，担任项目负责人",
      "负责项目计划书撰写与路演答辩，项目内容为车路协同场景下的激光雷达环境感知技术探索"
    ],
    "highlightsEn": [
      "Entered with the innovation-program project 'Ubiquitous Visual Perception and Understanding System for Rail Transit Autonomous Driving', serving as project lead",
      "Responsible for the project plan and pitch defense; the project explored LiDAR-based environment perception for cooperative autonomous driving"
    ],
    "roles": [
      "embedded"
    ]
  },
  "award-lanqiao": {
    "title": "蓝桥杯全国软件和信息技术专业人才大赛 · 电子组省级一等奖",
    "titleEn": "Lanqiao Cup National Software & IT Talent Contest · First Prize (Provincial, Electronics)",
    "kind": "award",
    "period": "2021.05 – 2021.07",
    "order": 2,
    "highlights": [
      "基于官方开发板独立完成硬件驱动编写与全部赛题功能实现，获省级一等奖"
    ],
    "highlightsEn": [
      "Independently completed driver development and all required contest features on the official dev board, winning a provincial first prize"
    ],
    "roles": [
      "embedded"
    ]
  },
  "award-ncre": {
    "title": "全国计算机等级考试二级",
    "titleEn": "National Computer Rank Examination Level 2",
    "kind": "award",
    "period": "",
    "order": 4
  },
  "research-institute": {
    "title": "软件开发工程师（Java / 大模型应用）",
    "titleEn": "Software Engineer (Java / LLM Applications)",
    "kind": "work",
    "period": "2025.07 – 至今",
    "org": "某研究所（南京）",
    "orgEn": "A research institute, Nanjing",
    "order": 1,
    "stack": [
      "Java",
      "Spring",
      "RAG",
      "Embedding",
      "Milvus",
      "Hybrid Retrieval",
      "Vector Clustering",
      "Function Calling",
      "MCP"
    ],
    "highlights": [
      "后端开发（Java / Spring）：负责信息系统业务模块的设计与实现，含 OA 系统等内部平台的模块开发与迭代维护（涉密项目，细节从略）",
      "RAG 知识问答：负责文档向量化与 Embedding 入库，基于 Milvus 构建向量检索，设计混合检索与向量聚类，完成上下文构建，支撑知识问答应用在生产环境落地",
      "Agent 应用研发：基于 Function Calling 与 MCP 实现大模型工具调用与业务工具接入，推动 Agent 能力工程化落地",
      "专利：相关技术方案形成发明专利 1 项"
    ],
    "highlightsEn": [
      "Backend development (Java / Spring): designed and implemented business modules of information systems, including an internal OA platform (classified project — details omitted)",
      "RAG knowledge Q&A: built the document embedding and ingestion pipeline, implemented vector search on Milvus, designed hybrid retrieval and vector clustering, and owned context construction for a production knowledge-QA application",
      "Agent R&D: implemented LLM tool calling and business-tool integration with Function Calling and MCP, bringing agent capabilities into production",
      "Patent: one invention patent derived from this work"
    ],
    "roles": [
      "llm",
      "algo",
      "embedded"
    ],
    "roleHighlights": {
      "embedded": [
        "负责基于 Java / Spring 的信息系统模块开发，参与大模型应用研发。"
      ]
    },
    "roleHighlightsEn": {
      "embedded": [
        "Designed and implemented business modules in Java and Spring, and contributed to LLM application development."
      ]
    },
    "roleStack": {
      "embedded": []
    }
  },
  "skill-ai": {
    "title": "AI / 深度学习",
    "titleEn": "AI / Deep Learning",
    "kind": "skill",
    "order": 2,
    "highlights": [
      "PyTorch、TensorFlow、机器学习、深度学习、时空数据挖掘"
    ],
    "highlightsEn": [
      "PyTorch, TensorFlow, machine learning, deep learning, spatiotemporal data mining"
    ],
    "roles": [
      "algo",
      "llm"
    ]
  },
  "skill-data": {
    "title": "数据处理与感知",
    "titleEn": "Data Processing & Perception",
    "kind": "skill",
    "order": 4,
    "highlights": [
      "点云处理、时空聚类（ST-DBSCAN）、ConvLSTM 系列模型、OCR 图像处理"
    ],
    "highlightsEn": [
      "Point cloud processing, spatiotemporal clustering (ST-DBSCAN), ConvLSTM family, OCR & image processing"
    ],
    "roles": [
      "algo"
    ]
  },
  "skill-embedded": {
    "title": "嵌入式与硬件",
    "titleEn": "Embedded & Hardware",
    "kind": "skill",
    "order": 7,
    "roles": [
      "embedded"
    ],
    "highlights": [
      "STM32F407、FreeRTOS、SBUS、PID、MPU6050 / INA219、UART / I2C / ADC、KiCad 8、PCB 自动布线（Python / A*）"
    ],
    "highlightsEn": [
      "STM32F407, FreeRTOS, SBUS, PID, MPU6050 / INA219, UART / I2C / ADC, KiCad 8, PCB auto-routing (Python / A*)"
    ]
  },
  "skill-languages": {
    "title": "编程语言",
    "titleEn": "Programming Languages",
    "kind": "skill",
    "order": 1,
    "highlights": [
      "Python、C、Java、TypeScript、MATLAB"
    ],
    "highlightsEn": [
      "Python, C, Java, TypeScript, MATLAB"
    ],
    "roles": [
      "llm",
      "algo",
      "embedded"
    ]
  },
  "skill-llm-tuning": {
    "title": "大模型微调与评测",
    "titleEn": "LLM Fine-tuning & Evaluation",
    "kind": "skill",
    "order": 6,
    "roles": [
      "llm"
    ],
    "highlights": [
      "Qwen2.5-7B、QLoRA、DPO、LawBench、vLLM"
    ],
    "highlightsEn": [
      "Qwen2.5-7B, QLoRA, DPO, LawBench, vLLM"
    ]
  },
  "skill-llm": {
    "title": "LLM 应用与 Agent",
    "titleEn": "LLM Applications & Agents",
    "kind": "skill",
    "order": 3,
    "highlights": [
      "RAG、Embedding、Milvus、混合检索、向量聚类、Function Calling、MCP、SSE 流式"
    ],
    "highlightsEn": [
      "RAG, embeddings, Milvus, hybrid retrieval, vector clustering, function calling, MCP, SSE streaming"
    ],
    "roles": [
      "llm",
      "algo"
    ]
  },
  "skill-tools": {
    "title": "工具与工程",
    "titleEn": "Tooling & Engineering",
    "kind": "skill",
    "order": 5,
    "highlights": [
      "Git、Linux、Docker、FastAPI、React、pytest"
    ],
    "highlightsEn": [
      "Git, Linux, Docker, FastAPI, React, pytest"
    ],
    "roles": [
      "llm",
      "algo",
      "embedded"
    ]
  },
  "suda-bachelor": {
    "title": "轨道交通信号与控制 · 本科（法学双学位）",
    "titleEn": "B.Eng. in Rail Transit Signal & Control (LL.B. Minor)",
    "kind": "education",
    "period": "2018.09 – 2022.06",
    "org": "苏州大学",
    "orgEn": "Soochow University",
    "detail": "GPA 3.7（专业排名 3/35）。辅修法学并获法学学士学位。2022 年优秀毕业论文、2019 年朱敬文奖学金、合和奖学金。",
    "detailEn": "GPA 3.7 (ranked 3rd of 35). Completed a minor in Law and was awarded an LL.B. Outstanding Bachelor's Thesis (2022); Zhujingwen Scholarship and Hehe Scholarship (2019).",
    "order": 2
  },
  "ucas-master": {
    "title": "信息与通信工程 · 硕士（保研）",
    "titleEn": "M.Sc. in Information & Communication Engineering",
    "kind": "education",
    "period": "2022.09 – 2025.06",
    "org": "中国科学院大学",
    "orgEn": "University of Chinese Academy of Sciences",
    "detail": "主修随机过程、信息论、机器学习、深度学习等。获 2022 / 2023 学年三好学生。",
    "detailEn": "Coursework in stochastic processes, information theory, machine learning, and deep learning. Merit Student for 2022–2023 and 2023–2024.",
    "order": 1
  }
};

// 项目。tagline 是标题下的一句话，highlights 是正文。
export const projects = {
  "contest-sensor-node": {
    "title": "无线运动传感器节点设计",
    "titleEn": "Wireless Motion Sensor Node",
    "period": "2020.09 – 2020.10",
    "scope": "竞赛项目 · 全国大学生电子设计竞赛省级一等奖 · 项目负责人",
    "scopeEn": "Contest project · First Prize (Provincial), NUEDC · Project lead",
    "tagline": "可穿戴无线传感器节点，实时采集体温、心率、运动步数与运动距离",
    "taglineEn": "A wearable wireless sensor node acquiring body temperature, heart rate, steps, and exercise distance in real time",
    "stack": [
      "C",
      "LMT70 温度传感",
      "嵌入式硬件"
    ],
    "kind": "contest",
    "order": 6,
    "highlights": [
      "全国大学生电子设计竞赛赛题：设计可穿戴无线传感器节点，实现体温、心率、运动步数与运动距离的实时采集",
      "作为项目负责人，负责体温读取（LMT70）与运动计步功能的软硬件实现，以及技术文档撰写与答辩",
      "获省级一等奖"
    ],
    "highlightsEn": [
      "NUEDC contest task: designed a wearable wireless sensor node acquiring body temperature, heart rate, step count, and exercise distance in real time",
      "As project lead, implemented the temperature sensing (LMT70) and step-counting functions in both hardware and software, and prepared the technical documentation and final defense",
      "Won First Prize (Provincial)"
    ],
    "roles": [
      "embedded"
    ]
  },
  "contest-vision-perception": {
    "title": "面向轨道交通无人驾驶的泛在视觉感知与理解系统",
    "titleEn": "Ubiquitous Visual Perception & Understanding System for Rail Transit Autonomous Driving",
    "period": "2020.07 – 2020.09",
    "scope": "竞赛项目 · 省级“互联网 +”大学生创新创业大赛二等奖 · 项目负责人",
    "scopeEn": "Contest project · Second Prize, Provincial \"Internet+\" Contest · Project lead",
    "tagline": "车路协同场景下的激光雷达环境感知技术探索，以大创项目成果参赛",
    "taglineEn": "Exploring LiDAR environment perception for cooperative autonomous driving, based on our innovation-program project",
    "stack": [
      "激光雷达点云",
      "环境感知"
    ],
    "kind": "contest",
    "order": 7,
    "highlights": [
      "以大学生创新创业训练计划项目成果参加省级“互联网 +”大学生创新创业大赛，担任项目负责人",
      "负责项目计划书撰写、路演材料准备与现场答辩",
      "项目聚焦车路协同场景下的激光雷达环境感知技术探索，获省级二等奖"
    ],
    "highlightsEn": [
      "Entered the Provincial \"Internet+\" Contest with the outcomes of our Undergraduate Innovation & Entrepreneurship Program project, as project lead",
      "Responsible for the project plan, pitch materials, and on-site defense",
      "Focused on LiDAR-based environment perception for cooperative autonomous driving; won Second Prize (Provincial)"
    ],
    "roles": [
      "embedded"
    ]
  },
  "legal-llm": {
    "title": "法律垂域大模型适配（在研）",
    "titleEn": "Legal-domain LLM Adaptation (ongoing)",
    "period": "2026.12 – 至今",
    "scope": "个人项目 · 进行中",
    "scopeEn": "Solo project · in progress",
    "tagline": "基于 Qwen2.5-7B 的指令微调、偏好对齐与评测闭环——从数据构建到推理部署，亲手走完大模型适配全链路",
    "taglineEn": "Instruction tuning, preference alignment, and a reproducible evaluation loop for legal tasks on Qwen2.5-7B — from data construction to inference serving",
    "stack": [
      "Qwen2.5-7B",
      "QLoRA",
      "DPO",
      "LawBench",
      "vLLM"
    ],
    "order": 0,
    "highlights": [
      "正在构建 3–5 万条法律指令数据（裁判文书摘要、法条问答、类案匹配）：公开法律数据集为底座，大模型批量生成 + 人工抽检校验",
      "基于 Qwen2.5-7B 进行 QLoRA 指令微调，规划 DPO 偏好对齐（\"严谨引法条 vs 幻觉编法条\"偏好对，β 与数据量消融）",
      "搭建可复现评测 harness：LawBench 子集 + 类案检索 Recall@10 + 引用忠实性校验（法条存在性/条文号规则校验 + LLM-as-judge 双轨）",
      "目标：vLLM + 量化部署为 OpenAI 兼容 API，接入自研 Agent 系统 NoteLink 完成\"训练-部署-应用\"闭环；训练脚本、评测代码与 LoRA adapter 开源"
    ],
    "highlightsEn": [
      "Building 30–50k legal instruction samples (judgment summaries, statute Q&A, similar-case matching): public legal datasets as the base, LLM-generated augmentation with human spot-checks",
      "QLoRA instruction tuning on Qwen2.5-7B; DPO preference alignment planned (rigorous statute citations vs. hallucinated citations, with ablations on beta and data size)",
      "Building a reproducible evaluation harness: LawBench subset + similar-case Recall@10 + citation faithfulness checks (statute existence and article-number validation, plus LLM-as-judge)",
      "Target: vLLM + quantized serving as an OpenAI-compatible API, wired into my NoteLink agent system to close the train–deploy–apply loop; training scripts, eval code, and LoRA adapters to be open-sourced"
    ],
    "roles": [
      "llm"
    ]
  },
  "mailradar": {
    "title": "MailRadar",
    "titleEn": "MailRadar — Self-hosted Email Automation Agent",
    "period": "2026.10 – 至今",
    "scope": "独立开发 · 开源自托管 · systemd 定时运行",
    "scopeEn": "Solo project · open source · self-hosted with systemd timers",
    "tagline": "邮件自动化与信息监控 Agent：IMAP 增量同步、草稿箱管理、无头 LLM 雷达与多渠道通知",
    "taglineEn": "A self-hosted email automation and information-watch agent: incremental IMAP sync, draft management, headless LLM radar, and multi-channel notifications",
    "stack": [
      "Python 3.9",
      "IMAP",
      "UID Checkpoint",
      "systemd",
      "Headless LLM",
      "ntfy",
      "OpenClaw WeChat",
      "MIT"
    ],
    "link": "https://github.com/yuanhang45127/Email-Agent",
    "order": 2,
    "highlights": [
      "人机协同流水线：把同步、归档、状态回写、草稿、通知拆成可重跑的流水线；草稿只追加到 IMAP 草稿箱，发送始终由人工完成，破坏性操作默认 dry-run",
      "增量与幂等：基于 UID 断点 + UIDVALIDITY 校验实现增量同步，UIDVALIDITY 变化自动全量重扫；本地 Markdown 草稿按（主题, 收件人）去重后 APPEND，重复运行不产生重复草稿",
      "监控与通知：systemd timer 驱动无头 LLM 雷达任务，按内容哈希去重，经 ntfy / OpenClaw 微信推送新增信息；提供零依赖标准库 Web 控制台",
      "可靠性：状态文件 tmp+rename 原子写，通知失败 best-effort 不影响主流程；核心解析与同步逻辑有单元测试"
    ],
    "highlightsEn": [
      "Human-in-the-loop pipeline: sync, archive, status write-back, drafts, and notifications are separate, rerunnable stages; drafts are only appended to the IMAP Drafts folder, sending stays manual, and destructive paths default to dry-run",
      "Incremental and idempotent: UID checkpoints plus UIDVALIDITY validation; a UIDVALIDITY change triggers a full rescan; local Markdown drafts are deduplicated by (subject, recipient) before IMAP APPEND",
      "Monitoring and notifications: systemd timers drive headless LLM radar jobs, deduplicated by content hash and delivered via ntfy / OpenClaw WeChat; a zero-dependency standard-library web console supports sync, draft scanning, and notifications",
      "Reliability: state files use tmp+rename atomic writes, notification failures are best-effort, and the core parsing/sync logic is unit-tested"
    ],
    "roles": [
      "llm",
      "algo"
    ]
  },
  "notelink": {
    "title": "墨链 NoteLink",
    "titleEn": "NoteLink — Open-source AI Knowledge Base",
    "period": "2026.10 – 至今",
    "scope": "独立开发 · 开源自托管 · AGPL-3.0",
    "scopeEn": "Solo project · open source · self-hosted (AGPL-3.0)",
    "tagline": "以 Markdown 为唯一数据源的 AI 笔记系统：多模型流式对话、知识图谱、考试备考与 70 个 MCP 工具",
    "taglineEn": "An AI note system built on plain Markdown: multi-provider streaming chat, knowledge graph, exam prep, and 70 MCP tools",
    "stack": [
      "FastAPI",
      "SSE",
      "OpenAI / Anthropic / Gemini",
      "React 18",
      "TypeScript",
      "Vite",
      "MCP",
      "Docker",
      "pytest"
    ],
    "link": "https://github.com/lorry776/NoteLinked",
    "order": 1,
    "highlights": [
      "模型接入层：抽象 OpenAI 兼容、Anthropic、Gemini 三类流式协议，统一为单一 SSE 输出；支持多 Provider 配置、模型切换、调用日志与后台任务断线重放",
      "Agent 工具层：设计与 Provider 无关的 JSON 工具调用协议，完成工具解析、参数校验、执行与结果回填；内置笔记 CRUD、全文检索、双链图谱、出题判分、arXiv/Zotero 等 70 个工具，并以 5 个 MCP Server（stdio + JSON-RPC）对外暴露",
      "数据与权限：以 Markdown 文件为唯一数据源，实现多用户数据隔离、PBKDF2 口令哈希、HttpOnly Cookie 会话、PDF/EPUB 导入与双链图谱；160+ 项 pytest 覆盖鉴权、隔离、流式与同步逻辑",
      "工程交付：Docker Compose 一键部署 + nginx/HTTPS 文档；约 1.8 万行代码，AGPL-3.0 开源"
    ],
    "highlightsEn": [
      "Model access layer: abstracted the streaming protocols of OpenAI-compatible, Anthropic, and Gemini APIs behind one SSE endpoint, with multi-provider configuration, model switching, call logs, and replayable background tasks",
      "Agent tooling: designed a provider-agnostic JSON tool-calling protocol with parsing, argument validation, execution, and result injection; shipped 70 built-in tools (notes CRUD, full-text search, backlinks, exams, arXiv/Zotero) exposed through 5 MCP servers over stdio + JSON-RPC",
      "Data and auth: Markdown as the single source of truth, multi-user isolation, PBKDF2 password hashing, HttpOnly cookie sessions, PDF/EPUB import, and a backlink graph; 160+ pytest cases cover auth, isolation, streaming, and sync",
      "Delivery: one-command Docker Compose deployment plus nginx/HTTPS docs; ~18k lines of code, open source under AGPL-3.0"
    ],
    "roles": [
      "llm",
      "algo"
    ]
  },
  "paper-atlas": {
    "title": "Paper Atlas · 论文日报",
    "titleEn": "Paper Atlas — Daily arXiv Digest",
    "period": "2026.11 – 至今",
    "scope": "独立开发 · 每日自动更新 · 部署于个人服务器",
    "scopeEn": "Solo project · auto-updated daily · self-hosted",
    "tagline": "每天早上 3 篇 arXiv 精读：大模型 × AI for Law，含中文摘要与「可聊点」",
    "taglineEn": "Three curated arXiv papers every morning (LLMs × AI for Law), with Chinese summaries and discussion prompts",
    "stack": [
      "arXiv",
      "每日自动更新",
      "中文精读",
      "邮件订阅",
      "RSS"
    ],
    "link": "https://paper.obsidianlyh.top",
    "order": 3,
    "highlights": [
      "每天早上 3 篇 arXiv 精读，聚焦大模型与 AI for Law 两个方向",
      "每篇含中文摘要、核心主张与「可聊点」：3 个可以直接拿去和同行讨论的问题",
      "邮件订阅每日 7:30 前送达，支持 RSS，免费退订",
      "副页整理 17 个 LLM 免费 / 开源学习资源，按四类归纳"
    ],
    "highlightsEn": [
      "Three curated arXiv papers every morning, focused on LLMs and AI for Law",
      "Each entry ships with a Chinese summary, core claims, and three talking points ready for discussion",
      "Daily email delivery before 7:30 AM, plus RSS — free to unsubscribe",
      "A companion page curating 17 free / open-source LLM learning resources in four categories"
    ],
    "roles": [
      "llm"
    ]
  },
  "pindou": {
    "title": "拼豆统计 PinDou",
    "titleEn": "PinDou — Perler Bead Inventory & Artwork Toolkit",
    "period": "2026.09 – 至今",
    "scope": "独立开发 · 业余项目 · 部署于个人服务器长期运行",
    "scopeEn": "Solo side project · running on a personal server",
    "tagline": "拼豆爱好者的色卡库存、作品用色与图纸识别工具（微信小程序 + 网页版）",
    "taglineEn": "Inventory, artwork color tracking, and pattern recognition for perler-bead hobbyists (WeChat Mini-Program + web)",
    "stack": [
      "微信小程序原生",
      "Flask",
      "SQLite",
      "JWT",
      "OCR",
      "OpenCV",
      "Lab 色差匹配"
    ],
    "order": 4,
    "highlights": [
      "MARD 221 标准色卡库存、作品用色与扣豆流水管理",
      "淘宝订单截图 OCR 自动入库：连通域定位 + 多阈值变体投票识别",
      "拼豆图纸与成品照片识别统计：图纸网格检测 + Lab 色差逐格匹配最近色卡",
      "Flask + SQLite 后端、JWT 鉴权；原生微信小程序前端（微信登录 / 激励广告 / 会员体系）"
    ],
    "highlightsEn": [
      "Inventory management for the MARD 221 standard color card, artwork color usage, and bead consumption tracking",
      "One-shot OCR ingestion of Taobao order screenshots — connected-component localization with multi-threshold variant voting",
      "Pattern & photo recognition: grid detection plus per-cell nearest-color matching in Lab color space",
      "Flask + SQLite backend with JWT auth; native WeChat Mini-Program frontend (WeChat login, rewarded ads, membership)"
    ],
    "roles": [
      "algo"
    ]
  },
  "stm32-scan-bot": {
    "title": "光伏清洗机器人主控固件 PV-Ctrl V1",
    "titleEn": "PV-Ctrl V1 — Main Controller Firmware for a PV-Cleaning Robot",
    "period": "2026.09 – 至今",
    "scope": "嵌入式全栈 · 固件 / PCB / Android 遥控端 / 行业调研",
    "scopeEn": "Embedded full-stack · firmware / PCB / Android remote / market research",
    "tagline": "光伏清洗机器人 STM32F407 主控：FreeRTOS 固件、宿主机单测体系、自研 PCB 与配套调研",
    "taglineEn": "STM32F407 controller for a PV-cleaning robot — FreeRTOS firmware, host-side unit tests, in-house PCB, and market research",
    "stack": [
      "STM32F407VET6",
      "FreeRTOS",
      "C11",
      "SBUS",
      "PID",
      "MPU6050 / INA219",
      "KiCad",
      "Android"
    ],
    "order": 5,
    "highlights": [
      "分层架构铁律：app / drivers 仅依赖 hal_api.h，所有触碰 STM32 HAL 的代码隔离于 bsp/",
      "宿主机单元测试体系（gcc 直接构建）：SBUS 解析、协议 CRC、PID 收敛与限幅、防跌落表决、MPU6050/INA219 换算等 383 checks 全过（-Wall -Wextra -Werror）",
      "安全分级动作：急停断使能、上电自检、看门狗喂狗、遥控失控保护",
      "自研 PCB 链路：KiCad 工程生成器 + freerouting 自动布线 + 自研双层 A* 补线器，达成 DRC 0 违规、未连接 0 遗留",
      "完成国内光伏清洗机器人行业三轮调研（市场格局 / 双机协同水洗方案 / 标准件选型 BOM）"
    ],
    "highlightsEn": [
      "Strict layering: app/drivers depend only on hal_api.h; all STM32 HAL code is confined to bsp/",
      "Host-side unit-test suite (plain gcc): SBUS parsing, protocol CRC, PID convergence and clamping, anti-fall voting, MPU6050/INA219 conversion — 383 checks passing with -Wall -Wextra -Werror",
      "Safety-tiered actions: emergency-stop de-energizing, power-on self-test, watchdog feeding, and RC failsafe",
      "In-house PCB pipeline: a KiCad project generator + freerouting auto-routing + a custom two-layer A* trace completer, reaching zero DRC violations and zero unconnected nets",
      "Three rounds of market research on China's PV-cleaning robot industry (landscape / dual-machine water-wash scheme / off-the-shelf BOM)"
    ],
    "roles": [
      "embedded"
    ]
  }
};

// 科研经历
export const research = {
  "cross-filter": {
    "title": "一种基于交叉十字滤波法的道路路况感知系统",
    "titleEn": "Road Condition Perception System Based on Cross-Centre Filtering",
    "period": "2019.07 – 2019.08",
    "org": "苏州大学",
    "orgEn": "Soochow University",
    "role": "个人研究",
    "roleEn": "Independent Study",
    "category": "undergrad",
    "order": 5,
    "highlights": [
      "通过交叉十字滤波方法完成复杂场景下轨道交通铁路线提取，成功实现滤波算法与铁道提取"
    ],
    "highlightsEn": [
      "Extracted rail tracks in complex scenes with a cross-centre filtering method, implementing the algorithm end to end"
    ]
  },
  "ionosphere-forecasting": {
    "title": "基于时空数据挖掘算法的\"空间环境\"分析与预测",
    "titleEn": "Space Environment Analysis and Forecasting via Spatiotemporal Data Mining",
    "period": "2022.09 – 2024.06",
    "org": "中国科学院大学 · 硕士课题",
    "orgEn": "University of Chinese Academy of Sciences · Master's Research",
    "role": "主要参与人员",
    "roleEn": "Core Contributor",
    "category": "master",
    "order": 1,
    "highlights": [
      "负责多源空间环境数据的收集、清洗、转换、整合及数据集制备",
      "基于 ST-DBSCAN 算法对全球 GNSS 观测站定位精度及空间环境数据进行时空聚类",
      "在 SAM-ConvLSTM 基础上融合空间环境参数作为辅助预测因子，搭建多特征融合电离层时空预测模型，预测准确性与稳定性明显提升",
      "模型后续部署于中国气象局业务系统并实际运行；完成项目申报材料与技术报告撰写"
    ],
    "highlightsEn": [
      "Curated multi-source space-environment data — collection, cleaning, transformation, cross-source alignment, and dataset preparation",
      "Applied ST-DBSCAN spatiotemporal clustering to global GNSS station positioning accuracy and space-environment data",
      "Built a multi-feature ionospheric forecasting model on SAM-ConvLSTM with space-environment parameters as auxiliary predictors, markedly improving accuracy and stability",
      "The model was deployed into operational use at the China Meteorological Administration; drafted the project proposal and technical reports"
    ],
    "roles": [
      "algo",
      "llm"
    ]
  },
  "pointcloud-perception": {
    "title": "基于多源点云信息的轨道交通异常事件感知方法",
    "titleEn": "Multi-Source Point Cloud Perception of Abnormal Events in Rail Transit",
    "period": "2021.11 – 2022.06",
    "org": "苏州大学 · 本科毕业论文",
    "orgEn": "Soochow University · Bachelor's Thesis",
    "role": "毕业论文项目",
    "roleEn": "Bachelor's Thesis",
    "category": "undergrad",
    "order": 2,
    "highlights": [
      "基于 Matlab 平台对固态激光雷达点云数据进行预处理，使用基于体素中心的差分法感知动态目标",
      "基于人体特征模型及 PointNet 深度学习方法完成人体点云感知，并结合包围框与骨架提取进行行为模式判别",
      "获评优秀毕业论文；论文发表于 MLNLP（EI 收录）"
    ],
    "highlightsEn": [
      "Preprocessed solid-state LiDAR point clouds in MATLAB; detected dynamic targets with a voxel-center differencing method",
      "Performed human-body point cloud recognition with feature models and PointNet, and discriminated behavior patterns via bounding-box and skeleton extraction",
      "Awarded Outstanding Bachelor's Thesis; paper published at MLNLP (EI-indexed)"
    ],
    "roles": [
      "algo",
      "embedded"
    ]
  },
  "ubiquitous-vision": {
    "title": "面向轨道交通无人驾驶的泛在视觉感知与理解系统开发",
    "titleEn": "Ubiquitous Visual Perception and Understanding System for Rail Transit Autonomous Driving",
    "period": "2020.07 – 2020.09",
    "org": "苏州大学 · 大学生创新创业训练计划",
    "orgEn": "Soochow University · Undergraduate Innovation & Entrepreneurship Program",
    "role": "项目负责人",
    "roleEn": "Project Lead",
    "category": "undergrad",
    "order": 4,
    "highlights": [
      "负责项目申请书书写、文件内容完成及无人驾驶理解系统开发",
      "完成面向无人驾驶的车路协同环境感知关键技术中的激光雷达感知与探索"
    ],
    "highlightsEn": [
      "Wrote the proposal and led the development of the perception-and-understanding system",
      "Completed the LiDAR perception component of cooperative environment perception for autonomous driving"
    ]
  },
  "v2x-perception": {
    "title": "面向无人驾驶的车路协同环境感知关键技术研发",
    "titleEn": "Key Technologies of LiDAR-based Cooperative Environment Perception for Autonomous Driving",
    "period": "2019.10 – 2021.06",
    "org": "苏州大学 · 第 22 批大学生课外学术科研基金",
    "orgEn": "Soochow University · 22nd Undergraduate Research Fund",
    "role": "项目负责人",
    "roleEn": "Project Lead",
    "category": "undergrad",
    "order": 3,
    "highlights": [
      "负责项目申请书撰写、文件内容完成及激光雷达环境感知技术探索",
      "完成面向无人驾驶的车路协同环境感知中激光雷达对运动环境的感知与探索"
    ],
    "highlightsEn": [
      "Wrote the project proposal and led the exploration of LiDAR environment perception",
      "Investigated LiDAR perception of moving environments for vehicle-infrastructure cooperative autonomous driving"
    ]
  }
};
