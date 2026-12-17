---
label: 'Computer Vision / Autonomous Driving'
title: 'Perception Engineer | LiDAR, Image Recognition and Spatiotemporal Modeling'
summary: 'I hold a master’s in Information and Communication Engineering from the University of Chinese Academy of Sciences. My projects include pedestrian recognition in LiDAR point clouds, screenshot OCR and pattern recognition. My first-author research in Remote Sensing led to a forecasting model deployed at the China Meteorological Administration.'
focus:
  - 'LiDAR / PointNet'
  - 'Image processing / OCR'
  - 'ConvLSTM'
  - 'Robot sensing and control'
---

## Perception and modeling projects

**Rail transit event detection | Outstanding undergraduate thesis | Nov 2021 – Jun 2022**

- Preprocessed solid-state LiDAR point clouds in MATLAB and identified moving objects by differencing voxel centers.
- Combined human shape features and PointNet to identify people, then extracted bounding boxes and skeletons to classify behavior. Fourth author of the related MLNLP paper.

**PinDou | Screenshot OCR and pattern recognition | Sep 2026 – Present**

- Located text regions in order screenshots using connected components and combined OCR results by voting across thresholds.
- Detected pattern grids, matched each cell to a palette by Lab color distance and counted beads by color. Integrated the pipeline with web and WeChat clients using Flask and SQLite.

**Ionospheric total electron content forecasting | Sep 2022 – Jun 2024**

- Aligned observations from multiple sources and modeled global TEC maps with latitude-specific encoders and ConvLSTM.
- With the same SegED-ConvLSTM architecture, six inputs instead of one reduced RMSE from 3.10 to 2.97 TECU (4.2%) and MAE from 1.67 to 1.35 TECU (19.2%). [First-author paper, Table 3](https://doi.org/10.3390/rs17050885)

**PV-Ctrl | Solar panel cleaning robot | Sep 2026 – Present**

- Developed six-channel ultrasonic ranging and voting logic for edge detection and staged stopping on STM32F407 with FreeRTOS. Designed a 10 ms incremental PID speed loop using wheel encoders.
- Passed 383 host checks covering ranging, sensor conversion and PID behavior. Board bring-up and full robot integration are pending.

## Work experience

**Software Engineer | 28th Research Institute of CETC, Nanjing | Jul 2025 – Present**

- Developed Java/Spring modules for internal systems and implemented document embedding, Milvus hybrid retrieval and tool integration for enterprise question answering.

## Education and skills

- **University of Chinese Academy of Sciences** — MS, Information and Communication Engineering, 2022–2025
- **Soochow University** — Rail Transit Signaling and Control, ranked 3/35, 2018–2022
- **Tools** — Python, MATLAB, C, Java, PyTorch, TensorFlow, Linux, Git, Docker
- **Awards** — Provincial first prizes in the National Undergraduate Electronics Design Contest and Lanqiao Cup electronics competition. CET-6 score of 542.
