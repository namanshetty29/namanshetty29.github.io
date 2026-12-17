---
order: 2
code: "02"
title: RAVEN SWFT eVTOL — Aerodynamic Database & Flight-Dynamics Integration
short: "Teaching a NASA-published eVTOL design to fly in simulation: building its forward-flight aerodynamic database in OpenVSP/VSPAERO and plugging it into my 6-DOF framework."
resume: "Building a forward-flight aerodynamic database for a NASA-published lift-plus-cruise eVTOL in OpenVSP/VSPAERO, and wiring it into the 6-DOF framework."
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
  - { wide: true, src: "/projects/raven/raven-longitudinal.svg", caption: "Longitudinal coefficients from my VSPAERO runs (β = 0 slice of the α/β grid). CLα ≈ 4.96 /rad; Cmα ≈ −0.68 /rad about the reference point, so the configuration is statically stable in pitch there. This is a vortex-lattice solution with no stall model, so CL keeps rising linearly past the angle where the real wing would stall.", alt: "Three line plots: lift coefficient rising linearly with angle of attack, a parabolic drag polar, and pitching moment falling with angle of attack and crossing zero near 5 degrees" }
  - { wide: true, src: "/projects/raven/raven-lateral.svg", caption: "Lateral-directional coefficients against sideslip, converted to body axes, at three angles of attack. CYβ ≈ −0.29 /rad and Cnβ ≈ +0.12 /rad (weathercock-stable); Clβ grows more negative with α (stronger dihedral effect at higher lift). Shows the 168 cases exported to the results file, out of the 234-case grid.", alt: "Three line plots against sideslip angle: side force decreasing, rolling moment decreasing with steeper slopes at higher angle of attack, and yawing moment increasing" }
  - { caption: "RAVEN SWFT OpenVSP geometry (lift-plus-cruise configuration)." }
---

## Objective

Produce a forward-flight aerodynamic model of the RAVEN SWFT lift-plus-cruise configuration that the modular 6-DOF framework can fly — a first step toward full eVTOL flight dynamics and controls work.

## What I've done so far

- Created OpenVSP geometry and modeling workflows and analyzed the configuration in **OpenVSP 3.55 / VSPAERO 7.2.2**, starting with wing-borne forward flight.
- Ran **26 angle-of-attack cases** and a separate **234-case α/β grid** at Mach 0.159 (α −4° to 14°, β −10° to 10°); reviewed CL, CD, CY, Cl, Cm, Cn trends and symmetry assumptions.
- Completed steady-stability analysis output and investigated sectional load behavior near flaperon/hinge regions, geometry effects, solution quality and control-surface representation.

## Cross-check: sweep slopes vs. VSPAERO stability derivatives

Before a coefficient table goes into a flight model, I check it against a second, independent route to the same numbers. Here, slopes fitted to the α/β sweep are compared with VSPAERO's own stability-derivative run (α = 2°, same moment reference).

| Derivative | From the sweep | From the `.stab` run | Difference |
|---|---|---|---|
| CLα | 4.96 /rad | 4.95 /rad | 0.2 % |
| Cmα | −0.680 /rad | −0.685 /rad | 0.7 % |
| CYβ | −0.291 /rad | −0.291 /rad | < 0.1 % |
| Cnβ | +0.120 /rad | +0.122 /rad | 1.6 % |

Agreement this close shows the sweep is post-processed consistently: signs, axes and reference point all match. It is **not** validation against wind-tunnel or flight data. VSPAERO is an inviscid vortex-lattice method, and only the lifting surfaces are meshed (no fuselage, nacelles or sponsons). Comparison with NASA's published wind-tunnel data is the stronger test still to come.

## In active development

- Forward-flight coefficient **lookup tables**.
- Stabilator / flaperon / rudder **control effectiveness** and aerodynamic **rate derivatives**.
- Connecting the database to the 6-DOF framework.

## Future / exploratory

- Model-reference adaptive control (**MRAC**) to improve tracking under model uncertainty.
- Rotor thrust/torque models for hover and transition.

> Work in progress: no completed RAVEN MRAC validation or full-envelope hover/transition simulation is claimed. Full rotor-transition modeling remains under development.
