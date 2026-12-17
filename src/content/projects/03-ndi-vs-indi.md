---
order: 3
code: "03"
title: Nonlinear Flight Control — NDI vs INDI Under Model Mismatch
short: How much does incremental dynamic inversion buy you when the control-effectiveness model is 40% wrong? A pitch-axis study with noise, disturbances and filtering trade-offs.
card: "Which controller copes better when its model is 40% wrong? A pitch-axis study with noise and disturbances."
period: 2025 – 2026
context: Virginia Tech nonlinear systems / independent study
featured: true
status: complete
tags: [NDI, INDI, MATLAB/Simulink, Robustness, Filtering]
metrics:
  - { label: "Tracking RMSE, clean mismatch case", value: "0.004°", note: "INDI vs 1.951° for NDI" }
  - { label: "RMSE with noise + step disturbance", value: "6.93°", note: "INDI vs 10.06° for NDI" }
  - { label: "Control-effectiveness mismatch", value: "~40%", note: "20° reference maneuver" }
figures:
  - { caption: "NDI and INDI controller block diagrams." }
  - { caption: "Pitch tracking time histories — NDI vs INDI under mismatch." }
  - { caption: "RMSE comparison across clean / noisy / disturbed cases." }
---

## Objective

Classical nonlinear dynamic inversion (NDI) relies on an accurate onboard model. Incremental NDI (INDI) uses measured acceleration instead, trading model dependence for sensor dependence. I wanted to quantify that trade.

## Method

- Derived and simulated **NDI and INDI** on a simplified pitch-axis model.
- Included control-effectiveness uncertainty, angular-acceleration estimation, actuator effects and **second-order low-pass filtering**.
- 20° reference maneuver with ~40% modeled control-effectiveness mismatch; scenarios with sensor noise and a step disturbance.

## Results

| Case | NDI RMSE | INDI RMSE |
|---|---|---|
| Clean, 40% mismatch | 1.951° | **0.004°** |
| Noise + step disturbance | 10.056° | **6.931°** |

Studied uncertainty sensitivity, disturbance rejection and filter/noise trade-offs, with qualitative Lyapunov perturbation arguments.

> Scope: results apply to a SISO pitch model, not a validated six-degree-of-freedom eVTOL controller.
