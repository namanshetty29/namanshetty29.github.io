---
order: 6
code: "06"
title: Mach 3 Mixed-Compression Inlet
short: "Designing a Mach 3 inlet with pencil-and-paper shock theory, then letting ANSYS Fluent tell me how close I got: shock structure, pressure recovery and off-design behavior."
resume: "Oblique-shock inlet design by hand, then checked against ANSYS Fluent — shock structure, pressure recovery and off-design behavior."
period: 2022 – 2023
context: R.V. College of Engineering
status: complete
tags: [Gas dynamics, Oblique shocks, ANSYS Fluent, CFD]
metrics:
  - { label: "Design Mach number", value: "3.0", note: "Mixed-compression inlet" }
figures:
  - { caption: "Inlet geometry and ramp/throat sizing." }
  - { caption: "Mesh and boundary conditions." }
  - { caption: "Mach / pressure contours showing shock structure." }
---

## Objective

Design a mixed-compression inlet for Mach 3 flow and check whether first-principles gas dynamics and CFD agree on where the shocks sit and how much total pressure survives.

## Analytical design

- Oblique-shock and compression-ramp calculations, area relations and **throat sizing**.
- Considered **total-pressure recovery** and shock position.

## CFD

- Built ANSYS Fluent cases; compared shock structure, internal pressure fields, off-design interactions and separation behavior with analytical predictions.
- Evaluated geometry changes and documented model limitations.
