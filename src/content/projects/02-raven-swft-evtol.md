---
order: 2
code: "02"
title: RAVEN SWFT eVTOL — Flight Dynamics & Nonlinear Control in AAMF
short: "A collaboration to fly a NASA-published lift-plus-cruise eVTOL in AAMF, my 6-DOF flight simulator, and compare nonlinear controllers on it. I build the aerodynamic database and the RAVEN model, and validate its flight dynamics."
card: "A NASA-published eVTOL in AAMF, built to compare nonlinear controllers. I lead the aerodynamics, the model and its validation."
cover: "/projects/raven/cover.webp"
resume: "Building the aerodynamic database (OpenVSP/VSPAERO) and flight-dynamics model of a NASA-published lift-plus-cruise eVTOL in AAMF, as the test aircraft for a collaborative nonlinear control comparison."
period: 2026 – Present
context: Independent collaboration with Balachandar Guduri on a NASA-published research configuration (not NASA employment or sponsored research)
status: in-progress
featured: true
tags: [OpenVSP 3.55, VSPAERO 7.2.2, Aero database, Stability derivatives, MATLAB, Nonlinear control]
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

Fly the RAVEN SWFT lift-plus-cruise configuration in [AAMF](/projects/01-six-dof-flight-sim/), my modular 6-DOF flight simulator, then use it as a common test aircraft for **nonlinear flight control**: apply different control methods to the same model and compare how each one behaves.

## Who does what

This is a collaboration with [Balachandar Guduri](https://www.linkedin.com/in/balachandar-guduri/), who brings the control-systems experience.

| Part of the project | Lead |
|---|---|
| Aerodynamic data extraction (OpenVSP / VSPAERO) | Naman |
| RAVEN model development in AAMF | Naman |
| Flight-dynamics validation of the RAVEN model | Naman |
| Adaptive controllers: MRAC, robust MRAC (RMRAC) and modular robust MRAC (MR-MRAC) | Balachandar |
| INDI controller and controller comparison | Naman and Balachandar |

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
- Building the **RAVEN model in AAMF** from this database.

## Next steps

- **Validate the flight dynamics** of the RAVEN model in AAMF before any controller is judged on it.
- **Compare nonlinear controllers** on the validated model. The key candidates are the model-reference adaptive controllers (**MRAC**) built by Balachandar: standard MRAC, **robust MRAC (RMRAC)** and **modular robust MRAC (MR-MRAC)**.
- Include **INDI** (incremental nonlinear dynamic inversion) as the comparison point for the adaptive controllers, which we are working on together. I studied it earlier on a [pitch-axis model](/projects/03-ndi-vs-indi/).
- Rotor thrust/torque models for hover and transition.

> Work in progress: no validated RAVEN flight-dynamics model, controller comparison or full-envelope hover/transition simulation is claimed yet. Full rotor-transition modeling remains under development.
