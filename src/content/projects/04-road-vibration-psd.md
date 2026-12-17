---
order: 4
code: "04"
title: Road Vibration → Laboratory PSD & Fatigue Equivalence
short: "A truck ride, recreated on a shaker table. Measured road vibration becomes a lab test profile, and then the real question: is the lab version as harsh as the road, spectrally and in fatigue?"
resume: "Turning measured truck/road acceleration into laboratory random-vibration profiles, then checking spectral fidelity and fatigue-equivalent severity on instrumented shaker fixtures."
period: Aug 2025 – Present
context: Graduate Research Assistant — CPULD, Virginia Tech
status: in-progress
featured: false
tags: [MATLAB, Welch PSD, GRMS, Rainflow, Dirlik, Shaker testing, Accelerometers]
metrics:
  - { label: "Fixture target band", value: "3–25 Hz", note: "Cantilever natural-frequency design" }
  - { label: "Profile methods compared", value: "4", note: "Shires · NTL · Rouillard · Charles-style" }
  - { label: "Basquin sensitivity", value: "m = 4, 6, 8", note: "Illustrative exponents" }
figures:
  - { caption: "Instrumented spring-platform / cantilever fixture on the shaker." }
  - { caption: "Raw road acceleration time history with segmentation / rejection." }
  - { caption: "Field PSD vs candidate laboratory drive profiles." }
  - { caption: "Fatigue-equivalent severity comparison across methods." }
---

## Objective

Laboratory random-vibration tests should reproduce what a package actually experiences on the road. The question: which method of converting field acceleration into a lab drive profile best preserves **frequency content, GRMS and fatigue damage** — especially when road vibration is non-Gaussian?

## Signal processing pipeline

MATLAB pipelines for measured truck/road records:

- segmentation, clipping and low-signal rejection, detrending, filtering
- FFT and **Welch power spectral density**
- band-limited **GRMS**, peak/RMS statistics, crest factor and **kurtosis**

## Road-to-lab profiles & fatigue

- Built candidate laboratory profiles and compared PSD/GRMS fidelity and fatigue-equivalent severity across **Shires, NTL, Rouillard and Charles-style** approaches.
- Evaluated **rainflow counting and Dirlik** fatigue indicators and examined Basquin exponent sensitivity (illustrative m = 4, 6, 8), with attention to non-Gaussian characteristics and damage-equivalence assumptions.

## Fixtures & hardware

- Designed and assembled instrumented **spring-platform and cantilever** fixtures; chose sensor and mounting locations; ran sine-sweep and random-vibration shaker experiments with control/response accelerometers.
- Built a **parameter-fitted cantilever natural-frequency model** (free length, beam mass, tip sensor mass) and used length/mass sweeps to pick settings targeting 3–25 Hz.
- Investigated the effect of ~7–8 g sensor mass, clamp/boundary conditions, material, geometry and placement; explored aluminum and stainless-steel candidates.
- Troubleshot DAQ setup and signal-quality issues.

## Output

Presented at the **CPULD Annual Meeting, October 2026** — road-to-lab excitation, instrumented response testing, PSD and fatigue-equivalent methods, and fixture/model development.
