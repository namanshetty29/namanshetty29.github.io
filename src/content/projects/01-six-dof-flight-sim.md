---
order: 1
code: "01"
title: Modular 6-DOF Flight Dynamics, Controls & Performance Framework
short: "One simulation framework, four very different aircraft. A Cessna 172, an F-16, a Boeing 737 and a quadrotor all fly on the same equations, with trim, performance optimization, and a pilot seat to fly them from."
resume: "An aircraft-agnostic nonlinear simulation platform — one architecture flying a Cessna 172, F-16, Boeing 737 and a quadrotor, with constrained trim, performance optimization and pilot-in-the-loop visualization."
period: 2025 – 2026
context: M.S. project — Intelligent Design Optimization Laboratory, Virginia Tech
status: complete
featured: true
tags: [MATLAB OOP, Simulink, S-functions, fmincon (SQP), Python, CesiumJS, FlightGear, JSBSim]
metrics:
  - { label: "Cruise trim residual norm", value: "1.16e-7", note: "C172, 1,500 m, Mach 0.15" }
  - { label: "States in the nonlinear rigid-body model", value: "12", note: "Position, velocity, attitude, body rates" }
  - { label: "Aircraft classes on one framework", value: "4", note: "C172 · F-16 · 737 · quadrotor" }
links:
  - { label: "Framework repo (Idopt-Lab)", url: "https://github.com/Idopt-Lab/aircraft-flight-simulator" }
figures:
  - { caption: "Flying my framework in the pilot-in-the-loop station: rudder pedals and controls feed the Simulink model, and the aircraft is rendered over real terrain in CesiumJS on the curved display.", src: "/projects/six-dof/sim-station-flying.webp", alt: "Naman seated at a flight-simulator rig with rudder pedals and a laptop, a curved monitor showing an aircraft flying over satellite terrain" }
  - { caption: "Pilot-in-the-loop station: HOTAS stick, throttle and rudder pedals driving the simulation, with a C172 rendered in CesiumJS.", src: "/projects/six-dof/hotas-cockpit.webp", alt: "Flight simulator station with curved monitor showing a Cessna 172 over terrain, side monitors with MATLAB, joystick, throttle quadrant and rudder pedals" }
  - { caption: "F-16 model flying in CesiumJS alongside the MATLAB/Simulink model during development.", src: "/projects/six-dof/cesium-f16-simulink.webp", alt: "Monitor showing an F-16 rendered in CesiumJS next to MATLAB code and a Simulink diagram" }
  - { caption: "Framework architecture — components, loads, actuators, environment and state integration." }
  - { caption: "Trim solver convergence / normalized residual history." }
  - { caption: "Performance sweep: required vs available power and specific excess power." }
---

## Objective

Build one reusable flight-dynamics platform that any aircraft can be dropped into — fixed-wing or multirotor — so trim, stability, performance and control studies don't have to be rewritten per vehicle.

## What I built

### Architecture & physics
- Object-oriented MATLAB/Simulink framework where **geometry, aerodynamic and propulsive loads, actuators, environment, fuel, mass/inertia and state integration** talk through reusable interfaces.
- **Twelve-state nonlinear rigid-body propagation**: 6-DOF translational/rotational equations, Euler-angle kinematics, wind/body/NED transformations, moment transport, CG effects and consistent force/moment aggregation.
- Interchangeable aerodynamic models: coefficient lookups and aircraft-level force/moment interfaces, DATCOM-derived data, α/β effects, stability derivatives and control deflections.
- Propulsion models for **piston/propeller, turbofan, afterburning turbojet and multirotor**, with throttle/actuator dynamics, fuel flow and changing mass properties.
- A generalized **Simulink S-function interface** carrying state, named control inputs, body forces/moments, fuel flow, mass and inertia — no hard-coded vehicle.

### Trim, stability & performance
- Reusable trim solver for longitudinal and coupled states, solving **normalized force/moment residuals** with α, β, control surfaces, throttle and optional flight-path angle as decision variables; compared nonlinear algorithms and convergence.
- Performance posed as **constrained optimization** (fmincon SQP) with the equations of motion, control/aero/propulsion limits — best-rate climb, power-off best glide / max L/D, feasible operating points.
- Velocity/altitude sweeps: required vs available thrust and power, specific excess power, range/endurance, stall and high-speed limits, turn performance, trim-control demand; optimal climb schedules to estimate **service and absolute ceilings**.
- Linearized state-space models and eigenmodes: **short-period, phugoid, Dutch roll, roll subsidence, spiral**.

### Control, pilot-in-the-loop & verification
- PI/PID loops for speed, altitude, attitude and heading; multirotor attitude/altitude control with thrust allocation, rate limits, saturation and disturbances.
- **HOTAS/joystick pilot-in-the-loop** environment: Python/pygame → Simulink S-functions → FlightGear / CesiumJS over UDP/WebSocket.
- Verification via force/moment equilibrium, trim residuals, analytical checks, published reference data, **JSBSim comparisons**, parameter sweeps and repeatable diagnostic plots.

## Key results: model vs. reference

| Quantity (C172, 2,550 lb) | Model | Published reference | Status |
|---|---|---|---|
| Cruise trim, 1,500 m, M 0.15 | residual norm **1.16e-7** | (solver convergence check) | Converged |
| Service ceiling | **19,963 ft** (6,085 m) | **14,000 ft** ([Cessna Skyhawk spec](https://cessna.txtav.com/en/piston/cessna-skyhawk)) | **Open: model ~43%&nbsp;high** |
| Absolute ceiling | 22,714 ft (6,923 m) | not published | No reference |

> **The ceiling mismatch is a known open item, not a result.** The model predicts about 6,000 ft more ceiling than the published figure. That means it has too much excess power at altitude. The parts of the model that set high-altitude climb rate are engine power lapse with density, propeller efficiency and drag. The next step is to reconcile them one at a time against published rate-of-climb data. Until that is done, the ceiling is shown here as a calibration gap, not a performance claim. All model values are outputs of the configured model, not flight-test results.

## My contribution

Framework architecture, the 6-DOF dynamics, trim and performance optimization, stability analysis, controller examples, the pilot-in-the-loop pipeline and the verification workflow — documented with assumptions, solver settings and known limitations in Git.
