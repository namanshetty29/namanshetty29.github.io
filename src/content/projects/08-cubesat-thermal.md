---
order: 8
code: "08"
title: RVSAT-1 — 2U CubeSat Thermal Subsystem
short: "Orbital thermal models for RVSAT-1, a student-built microbiology nanosatellite that launched on ISRO's PSLV-C60 in December 2024."
period: May 2020 – Jun 2023
context: Thermal Subsystem Engineer — Team Antariksh, R.V. College of Engineering
status: complete
tags: [STK, Thermal Desktop, MATLAB/Simulink, MLI, Orbital thermal]
metrics:
  - { label: "Launched on PSLV-C60 (POEM-4)", value: "Dec 2024", note: "After I graduated" }
  - { label: "CubeSat with a microbiology payload", value: "2U", note: "1.88 kg, about 100 × 100 × 233 mm" }
  - { label: "Design orbit", value: "LEO / SSO", note: "Flew at 350 km, 55° on POEM-4" }
links:
  - { label: "RVSAT-1 mission page", url: "https://www.teamantariksh.in/rvsat/" }
figures:
  - { caption: "Orbital heat-flux profile (solar, albedo, Earth IR) through eclipse." }
  - { caption: "Transient temperature response of key components." }
---

## The mission

RVSAT-1 is a 2U nanosatellite built by students of [Team Antariksh](https://www.teamantariksh.in/rvsat/) at R.V. College of Engineering to study how bacteria grow in microgravity. It launched on **30 December 2024** on ISRO's PSLV-C60 and flew on POEM-4, the rocket's reused fourth stage, at 350 km and a 55° inclination ([news report](https://newsable.asianetnews.com/amp/india/empowering-private-space-nges-ride-on-in-space-back-in-pslv-c60-spadex-mission-dmn-spcywh)). I worked on the thermal subsystem from 2020 to 2023 and left the student team when I graduated, before the launch.

## Objective

Keep the satellite's batteries, payload and avionics inside their temperature limits through the sunlit and eclipse parts of a **sun-synchronous orbit (SSO)**, the orbit we designed for. The flight itself used a different low Earth orbit, the one available on POEM-4.

## What I did

- Thermal models for LEO/SSO: **solar input, Earth albedo and IR, eclipse transitions**, transient external and internal temperatures.
- Used **STK, MATLAB/Simulink and Thermal Desktop** to estimate fluxes and compare thermal-control options against component limits.
- Traded passive options — surface properties, insulation/**MLI**, radiation and conduction paths — and simplified active regulation / PID models.
- Coordinated thermal interfaces with power, avionics, payload and mechanical teams; prepared subsystem review material and MATLAB thermal-environment workflows.
