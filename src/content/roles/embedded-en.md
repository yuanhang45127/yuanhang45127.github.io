---
label: 'Embedded & Robotics'
title: 'Embedded Software Engineer / Motor Control / Robotics'
summary: 'STM32F407 / FreeRTOS firmware, an in-house controller board, and 383 host-side unit checks; NUEDC and Lanqiao Cup provincial first prizes.'
focus:
  - 'STM32 / FreeRTOS'
  - 'Motor control & safety interlocks'
  - 'KiCad PCB'
  - 'Firmware unit tests'
---

## Projects

### PV-Ctrl V1 — Main Controller Firmware for a PV-Cleaning Robot

**Embedded full-stack · firmware / PCB / Android remote / market research · 2026.09 – 至今**

> STM32F407 controller for a PV-cleaning robot — FreeRTOS firmware, host-side unit tests, in-house PCB, and market research

- Strict layering: app/drivers depend only on hal_api.h; all STM32 HAL code is confined to bsp/
- Host-side unit-test suite (plain gcc): SBUS parsing, protocol CRC, PID convergence and clamping, anti-fall voting, MPU6050/INA219 conversion — 383 checks passing with -Wall -Wextra -Werror
- Safety-tiered actions: emergency-stop de-energizing, power-on self-test, watchdog feeding, and RC failsafe
- In-house PCB pipeline: a KiCad project generator + freerouting auto-routing + a custom two-layer A* trace completer, reaching zero DRC violations and zero unconnected nets
- Three rounds of market research on China's PV-cleaning robot industry (landscape / dual-machine water-wash scheme / off-the-shelf BOM)

**Stack**: STM32F407VET6 · FreeRTOS · C11 · SBUS · PID · MPU6050 / INA219 · KiCad · Android

### Wireless Motion Sensor Node

**Contest project · First Prize (Provincial), NUEDC · Project lead · 2020.09 – 2020.10**

> A wearable wireless sensor node acquiring body temperature, heart rate, steps, and exercise distance in real time

- NUEDC contest task: designed a wearable wireless sensor node acquiring body temperature, heart rate, step count, and exercise distance in real time
- As project lead, implemented the temperature sensing (LMT70) and step-counting functions in both hardware and software, and prepared the technical documentation and final defense
- Won First Prize (Provincial)

**Stack**: C · LMT70 温度传感 · 嵌入式硬件

### Ubiquitous Visual Perception & Understanding System for Rail Transit Autonomous Driving

**Contest project · Second Prize, Provincial "Internet+" Contest · Project lead · 2020.07 – 2020.09**

> Exploring LiDAR environment perception for cooperative autonomous driving, based on our innovation-program project

- Entered the Provincial "Internet+" Contest with the outcomes of our Undergraduate Innovation & Entrepreneurship Program project, as project lead
- Responsible for the project plan, pitch materials, and on-site defense
- Focused on LiDAR-based environment perception for cooperative autonomous driving; won Second Prize (Provincial)

**Stack**: 激光雷达点云 · 环境感知

## Research Experience

### Multi-Source Point Cloud Perception of Abnormal Events in Rail Transit

**Soochow University · Bachelor's Thesis · Bachelor's Thesis · 2021.11 – 2022.06**

- Preprocessed solid-state LiDAR point clouds in MATLAB; detected dynamic targets with a voxel-center differencing method
- Performed human-body point cloud recognition with feature models and PointNet, and discriminated behavior patterns via bounding-box and skeleton extraction
- Awarded Outstanding Bachelor's Thesis; paper published at MLNLP (EI-indexed)

## Experience

### Software Engineer (Java / LLM Applications)

**A research institute, Nanjing · 2025.07 – 至今**

- Designed and implemented business modules in Java and Spring, and contributed to LLM application development.

## Skills

**Programming Languages** — Python, C, Java, TypeScript, MATLAB

**Tooling & Engineering** — Git, Linux, Docker, FastAPI, React, pytest

**Embedded & Hardware** — STM32F407, FreeRTOS, SBUS, PID, MPU6050 / INA219, UART / I2C / ADC, KiCad 8, PCB auto-routing (Python / A*)

## Awards

### National Undergraduate Electronic Design Contest · First Prize (Provincial)

**2020.09 – 2020.10**

Project lead

- Topic: wireless motion sensor node — designed a wearable sensor node acquiring body temperature, heart rate, step count, and exercise distance in real time
- As project lead, implemented the temperature sensing (LMT70) and step-counting functions in both hardware and software, and prepared the technical documentation and final defense

### Lanqiao Cup National Software & IT Talent Contest · First Prize (Provincial, Electronics)

**2021.05 – 2021.07**

- Independently completed driver development and all required contest features on the official dev board, winning a provincial first prize

### Provincial "Internet+" Innovation & Entrepreneurship Contest · Second Prize

**2020.07 – 2020.09**

Project lead

- Entered with the innovation-program project 'Ubiquitous Visual Perception and Understanding System for Rail Transit Autonomous Driving', serving as project lead
- Responsible for the project plan and pitch defense; the project explored LiDAR-based environment perception for cooperative autonomous driving

## Education

### M.Sc. in Information & Communication Engineering

**University of Chinese Academy of Sciences · 2022.09 – 2025.06**

Coursework in stochastic processes, information theory, machine learning, and deep learning. Merit Student for 2022–2023 and 2023–2024.

### B.Eng. in Rail Transit Signal & Control (LL.B. Minor)

**Soochow University · 2018.09 – 2022.06**

GPA 3.7 (ranked 3rd of 35). Completed a minor in Law and was awarded an LL.B. Outstanding Bachelor's Thesis (2022); Zhujingwen Scholarship and Hehe Scholarship (2019).
