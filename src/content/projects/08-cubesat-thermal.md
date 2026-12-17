---
order: 8
code: "08"
title: 2U CubeSat Thermal Subsystem
short: "Keeping a student satellite comfortable in orbit: transient thermal models through sunlight and eclipse, and the trade between passive and active temperature control."
resume: "Transient orbital thermal models for a student nanosatellite — solar, albedo and Earth-IR loads through eclipse, and passive vs active control trades."
period: May 2020 – Jun 2023
context: Thermal Subsystem Engineer — Team Antariksh, R.V. College of Engineering
status: complete
tags: [STK, Thermal Desktop, MATLAB/Simulink, MLI, Orbital thermal]
metrics:
  - { label: "Orbit regime", value: "LEO / SSO", note: "Eclipse transitions modeled" }
figures:
  - { caption: "Orbital heat-flux profile (solar, albedo, Earth IR) through eclipse." }
  - { caption: "Transient temperature response of key components." }
---

## Objective

Keep a 2U CubeSat's batteries, payload and avionics inside their temperature limits across sun-synchronous orbit conditions.

## What I did

- Thermal models for LEO/SSO: **solar input, Earth albedo and IR, eclipse transitions**, transient external and internal temperatures.
- Used **STK, MATLAB/Simulink and Thermal Desktop** to estimate fluxes and compare thermal-control options against component limits.
- Traded passive options — surface properties, insulation/**MLI**, radiation and conduction paths — and simplified active regulation / PID models.
- Coordinated thermal interfaces with power, avionics, payload and mechanical teams; prepared subsystem review material and MATLAB thermal-environment workflows.
