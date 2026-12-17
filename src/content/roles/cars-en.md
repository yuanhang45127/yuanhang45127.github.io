---
label: 'Autonomous Driving / Reinforcement Learning and AI Infrastructure'
title: 'Perception Engineer | Reinforcement Learning and AI Infrastructure'
summary: 'I hold a master’s in Information and Communication Engineering from the University of Chinese Academy of Sciences. I have worked on model integrations, spatiotemporal data and LiDAR perception, and tried introductory reinforcement learning experiments. I am interested in RL infrastructure for end-to-end driving, especially collecting simulation data, evaluating policies and post-training driving foundation models.'
focus:
  - 'Career focus · RL Infra'
  - 'Data and model evaluation'
  - 'Model APIs and tool calling'
  - 'LiDAR perception'
---

## Data and model infrastructure

**NoteLink | Model integrations and tool execution | Independent project | Oct 2026 – Present**

- Normalized streaming responses from OpenAI-compatible APIs, Anthropic and Gemini into server-sent events. Supported model switching, background generation, call logging and user data isolation.
- Designed a JSON tool protocol with argument validation, allowlisted execution and result feedback. Built five Python MCP servers with about 70 tools, wrote over 160 pytest tests and supported deployment with Docker Compose.

**Ionospheric forecasting | Dataset preparation, training and evaluation | Sep 2022 – Jun 2024**

- Collected, cleaned, aligned and quality-checked space environment data from multiple sources. Modeled global total electron content (TEC) maps with latitude-specific encoders and ConvLSTM.
- With the same SegED-ConvLSTM architecture, six inputs instead of one reduced RMSE from 3.10 to 2.97 TECU and MAE from 1.67 to 1.35 TECU (19.2%). The China Meteorological Administration deployed the model. [First-author paper in Remote Sensing](https://doi.org/10.3390/rs17050885)

## Driving perception and robot control

**LiDAR perception | Soochow University**

- **Cooperative perception (Oct 2019 – Jun 2021)** Led a student project on vehicle–infrastructure cooperation for autonomous driving. Wrote the proposal and explored LiDAR perception methods.
- **Pedestrian recognition (Nov 2021 – Jun 2022)** Used MATLAB and voxel-center differencing to extract moving objects from solid-state LiDAR data. Identified pedestrians with shape features and PointNet and classified behavior using bounding boxes and skeletons. Outstanding undergraduate thesis and fourth author of the related MLNLP paper.

**PV-Ctrl | Robot control and automated verification | Independent project | Sep 2026 – Present**

- Designed a dual-wheel PID speed loop and six-channel ultrasonic edge detection with staged stopping on STM32 and FreeRTOS. Decoupled control logic from hardware interfaces. All 383 host checks passed, including ranging and PID tests. Full robot integration is pending.

**PinDou | Image recognition and data extraction | Independent project | Sep 2026 – Present**

- Combined connected components and voting across thresholds for order screenshot OCR. Detected grids and matched cells to a palette in Lab color space to calculate bead counts by color.

## Work experience

**Software Engineer | 28th Research Institute of CETC, Nanjing | Jul 2025 – Present**

- Built document embedding, Milvus hybrid retrieval and context assembly for an enterprise assistant. Integrated business tools through function calling and MCP and developed Java/Spring modules for internal systems.

## Education and skills

- **University of Chinese Academy of Sciences** — MS, Information and Communication Engineering, 2022–2025
- **Soochow University** — Rail Transit Signaling and Control, ranked 3/35, 2018–2022
- **Tools** — Python, PyTorch, TensorFlow, C, Java, MATLAB, Linux, Git, Docker, pytest
