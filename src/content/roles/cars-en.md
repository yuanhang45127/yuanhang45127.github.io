---
label: 'Autonomous Driving / RL Infrastructure'
title: 'Perception Engineer | Reinforcement Learning and AI Infrastructure'
summary: 'I build enterprise search and question-answering software. I also developed a service for running tasks across multiple models and led a student project on cooperative perception. The China Meteorological Administration deployed the forecasting model from my master’s research. After introductory reinforcement learning experiments, I am pursuing RL infrastructure roles in end-to-end driving, with a focus on simulation data, policy evaluation and post-training driving foundation models.'
focus:
  - 'Asynchronous tasks and event replay'
  - 'Training data and model evaluation'
  - 'LiDAR perception'
  - 'Robot control and testing'
---

## Work experience

**Software Engineer | 28th Research Institute of CETC, Nanjing | Jul 2025 – Present**

- **Enterprise search** — Built document embedding and indexing workflows for a production assistant. Designed hybrid search and vector clustering with Milvus and assembled retrieved passages into context for the model.
- **Tool integration** — Connected internal services to the assistant through function calling and MCP. Developed business modules in Java and Spring.

## Model services and training data

**NoteLink | Independent project | Oct 2026 – Present** · [Source code](https://github.com/yuanhang45127/NoteLinked)

- **Asynchronous tasks** — Normalized streaming responses from OpenAI-compatible APIs, Anthropic and Gemini into server-sent events. Server-side coroutines buffer events so clients can reconnect after a page refresh, replay past output and receive new events.
- **Logging and isolation** — Isolated task history by user. Logged model and tool calls when events were recorded to avoid duplicate entries on replay. Wrote tests for cancellation, error propagation and logging failures as part of a backend suite of over 160 pytest tests.
- **Tool execution** — Implemented five Python MCP servers with about 70 tools. Validated arguments and restricted execution to approved tools so the assistant can search notes, read paper sections and save summaries in one task.

**Global ionospheric forecasting | Master’s research** · [First-author paper in Remote Sensing](https://doi.org/10.3390/rs17050885)

- **Dataset construction** — Aligned ionospheric, geomagnetic and space weather observations from 2012–2024 to hourly intervals. Used Gaussian process regression for spatial interpolation of geomagnetic data. Each 60-day window contained 40 training days and 20 test days.
- **Evaluation** — Encoded latitude bands separately and used SegED-ConvLSTM to forecast total electron content. With the architecture fixed, switching from one input feature to six reduced MAE from 1.67 to 1.35 TECU (19.2%) and RMSE from 3.10 to 2.97 TECU (4.2%).

## Perception and robot control

**LiDAR perception | Soochow University**

- **Pedestrian recognition (Nov 2021 – Jun 2022)** — Processed solid-state LiDAR data in MATLAB, extracted moving objects by differencing voxel centers, identified pedestrians with shape features and PointNet, and classified behavior using bounding boxes and skeletons. Received an outstanding thesis award and co-authored an EI-indexed MLNLP paper as fourth author.
- **Cooperative perception (Oct 2019 – Jun 2021)** — Led a student project on vehicle–infrastructure cooperation for autonomous driving. Wrote the proposal and investigated LiDAR perception methods.

**PV-Ctrl | Solar panel cleaning robot | Independent project | Sep 2026 – Present**

- Designed a dual-wheel PID speed loop and six-channel ultrasonic edge detection with staged stopping on STM32 and FreeRTOS. Separated hardware access from control logic. All 383 host checks passed, including ranging and PID tests. Full robot integration is pending.

**PinDou | Image recognition | Independent project | Sep 2026 – Present**

- Combined connected components and voting across thresholds for screenshot OCR. Detected pattern grids and matched cells to a palette in Lab color space to count beads by color.

## Education and skills

- **University of Chinese Academy of Sciences** — MS, Information and Communication Engineering, 2022–2025
- **Soochow University** — Rail Transit Signaling and Control, ranked 3/35, 2018–2022
- **Tools** — Python, PyTorch, TensorFlow, C, Java, Linux, Docker, Git, pytest. CET-6 score of 542.
