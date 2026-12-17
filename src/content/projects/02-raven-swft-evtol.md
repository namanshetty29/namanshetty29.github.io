---
order: 2
code: "02"
title: RAVEN SWFT eVTOL — Aerodynamic Database & Flight-Dynamics Integration
short: Building a forward-flight aerodynamic database for a NASA-published lift-plus-cruise eVTOL in OpenVSP/VSPAERO, and wiring it into the 6-DOF framework.
period: 2026 – Present
context: Independent work on a NASA-published research configuration (not NASA employment or sponsored research)
status: in-progress
featured: true
tags: [OpenVSP 3.55, VSPAERO 7.2.2, Aero database, Stability derivatives, MATLAB]
metrics:
  - { label: "α/β sweep cases", value: "234", note: "Mach 0.159, α −4°…14°, β −10°…10°" }
  - { label: "Angle-of-attack cases", value: "26", note: "Separate α sweep" }
  - { label: "Coefficients reviewed", value: "6", note: "CL · CD · CY · Cl · Cm · Cn" }
figures:
  - { caption: "RAVEN SWFT OpenVSP geometry (lift-plus-cruise configuration)." }
  - { caption: "CL, CD and Cm vs angle of attack from the VSPAERO sweep." }
  - { caption: "Lateral-directional coefficients (CY, Cl, Cn) across the sideslip grid." }
---

## Objective

Produce a forward-flight aerodynamic model of the RAVEN SWFT lift-plus-cruise configuration that the modular 6-DOF framework can fly — a first step toward full eVTOL flight dynamics and controls work.

## What I've done so far

- Created OpenVSP geometry and modeling workflows and analyzed the configuration in **OpenVSP 3.55 / VSPAERO 7.2.2**, starting with wing-borne forward flight.
- Ran **26 angle-of-attack cases** and a separate **234-case α/β grid** at Mach 0.159 (α −4° to 14°, β −10° to 10°); reviewed CL, CD, CY, Cl, Cm, Cn trends and symmetry assumptions.
- Completed steady-stability analysis output and investigated sectional load behavior near flaperon/hinge regions, geometry effects, solution quality and control-surface representation.

## In active development

- Forward-flight coefficient **lookup tables**.
- Stabilator / flaperon / rudder **control effectiveness** and aerodynamic **rate derivatives**.
- Connecting the database to the 6-DOF framework.

## Future / exploratory

- Model-reference adaptive control (**MRAC**) to improve tracking under model uncertainty.
- Rotor thrust/torque models for hover and transition.

> Work in progress: no completed RAVEN MRAC validation or full-envelope hover/transition simulation is claimed. Full rotor-transition modeling remains under development.
