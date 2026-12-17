---
order: 1
code: "01"
title: Aircraft-Agnostic Modular Framework (AAMF)
short: "A nonlinear 6-DOF flight simulator — one architecture flying a Cessna 172, F-16, Boeing 737 and a quadrotor, with constrained trim, performance optimization and pilot-in-the-loop visualization."
card: "One 6-DOF flight simulator that flies a Cessna 172, F-16, Boeing 737 and quadrotor, with trim, performance and pilot-in-the-loop."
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
  - { wide: true, src: "/projects/six-dof/architecture.svg", caption: "AAMF architecture. Each aircraft is assembled from interchangeable modules into one Aircraft object, and every analysis and simulation uses that same object. Its control inputs can come from a precomputed trim solution, a pilot or a controller.", alt: "Block diagram: geometry, mass, aerodynamics, propulsion and control modules feed one Aircraft object, which feeds trim and performance analysis and the Simulink 6-DOF simulation, which drives the visualization. A control input vector feeds the Aircraft object and takes its values from precomputed trim, the pilot in the loop, or a controller that uses state feedback from the simulation." }
  - { wide: true, src: "/projects/six-dof/c172-climb.svg", caption: "Cessna 172 climb check against the handbook. Correcting how engine power falls with altitude removes about 2,700 ft of the ceiling error. The offset already present at sea level points to the propeller model.", alt: "Line plot of best rate of climb against altitude. The handbook curve is lowest, the corrected model lies between it and the original model, and both model curves start at 884 feet per minute at sea level against 730 in the handbook." }
  - { caption: "Flying AAMF in the pilot-in-the-loop station: rudder pedals and controls feed the Simulink model, and the aircraft is rendered over real terrain in CesiumJS on the curved display.", src: "/projects/six-dof/sim-station-flying.webp", alt: "Naman seated at a flight-simulator rig with rudder pedals and a laptop, a curved monitor showing an aircraft flying over satellite terrain" }
  - { caption: "Pilot-in-the-loop station: HOTAS stick, throttle and rudder pedals driving the simulation, with a C172 rendered in CesiumJS.", src: "/projects/six-dof/hotas-cockpit.webp", alt: "Flight simulator station with curved monitor showing a Cessna 172 over terrain, side monitors with MATLAB, joystick, throttle quadrant and rudder pedals" }
  - { caption: "F-16 model flying in CesiumJS alongside the MATLAB/Simulink model during development.", src: "/projects/six-dof/cesium-f16-simulink.webp", alt: "Monitor showing an F-16 rendered in CesiumJS next to MATLAB code and a Simulink diagram" }
  - { caption: "Video: the AAMF quadrotor flying over a runway, rendered in CesiumJS.", src: "/projects/six-dof/quadrotor-cesium.mp4", alt: "Screen recording of a simulated quadrotor flying above a runway, seen from several camera angles" }
  - { caption: "Trim solver convergence / normalized residual history." }
  - { caption: "Performance sweep: required vs available power and specific excess power." }
---

## Objective

Build the Aircraft-Agnostic Modular Framework (AAMF), one reusable flight-dynamics platform that any aircraft can be dropped into — fixed-wing or multirotor — so trim, stability, performance and control studies don't have to be rewritten per vehicle.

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

## Key results: model vs. handbook

| Cessna 172, 2,550 lb | Original model | Corrected engine lapse | Cessna handbook |
|---|---|---|---|
| Climb rate at sea level | 884 ft/min | 884 ft/min | **730 ft/min** |
| Service ceiling | 19,960 ft (+43%) | **17,300 ft (+24%)** | **14,000 ft** |
| Absolute ceiling | 22,710 ft | 19,740 ft | not published |

Handbook values are from the Cessna 172S Pilot's Operating Handbook ([published specifications](https://cessna.txtav.com/en/piston/cessna-skyhawk)). Cruise trim at 1,500 m and Mach 0.15 converges to a residual norm of 1.16e-7, which shows the solver works, not that the model is accurate.

### Tracing the ceiling error

1. **Engine power at altitude (corrected).** The original model reduced power in direct proportion to air density. A real piston engine loses power faster, because its friction losses do not shrink with altitude. The standard Gagg–Farrar correction, P/P₀ = σ − (1 − σ)/7.55, lowers the service ceiling by about 2,700 ft.
2. **Propeller match (open).** The model already climbs 154 ft/min too fast at sea level, where the altitude correction has no effect. At full throttle and zero airspeed it turns about 2,570 RPM, while the handbook gives 2,300–2,400 RPM. The modeled propeller lets the engine run too fast and deliver too much power.
3. **Next step.** The propeller table is provisional: it was scaled to a single cruise point and represents a different propeller from the one in the handbook. It will be replaced and checked against both the RPM range and the full climb table.

> The corrected model still overpredicts the ceiling by 24%, so it is shown as a calibration in progress, not a performance claim. All model values are simulation outputs, not flight-test results.

## My contribution

Framework architecture, the 6-DOF dynamics, trim and performance optimization, stability analysis, controller examples, the pilot-in-the-loop pipeline and the verification workflow — documented with assumptions, solver settings and known limitations in Git.

## Working with

AAMF was my M.S. project at Virginia Tech. My committee:

- **Dr. Darshan Sarojini** (chair), Assistant Professor, Aerospace and Ocean Engineering, Virginia Tech
- **Dr. Nicholas F. Polys**, Director of Visualization, Advanced Research Computing, Virginia Tech
- **Dr. Mehdi Vahab**, Manager, Mechanical and Aerospace Engineering, MathWorks

**Ben Sandbrook**, also from Virginia Tech, helped with the project and with setting it up.
