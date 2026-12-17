// Single source of truth for everything on the home page that is not a project case study.
// Edit freely — the site rebuilds from this file.

export const profile = {
  name: 'Naman Kumar Shetty',
  callsign: 'NKS',
  role: 'Aerospace Engineer',
  headline: 'Flight dynamics & controls · Simulation · Design & analysis · Test',
  tagline:
    'I model, simulate, control and test flight vehicles, from first-principles equations of motion to instrumented hardware.',
  about: [
    'Aerospace engineer with an M.S. from Virginia Tech (2026) and a B.E. from R.V. College of Engineering, Bengaluru. My work centres on flight dynamics, controls and simulation, backed by hands-on test experience.',
    'My main project is the Aircraft-Agnostic Modular Framework (AAMF), a nonlinear 6-DOF flight simulator: one architecture that flies a Cessna 172, F-16, Boeing 737 and a quadrotor, with constrained trim, performance optimization, stability analysis and pilot-in-the-loop visualization. I have also worked on aerodynamic modeling (OpenVSP/VSPAERO, ANSYS Fluent), nonlinear flight control, vibration testing and fatigue, UAV hardware integration, transcritical CO₂ test rigs and CubeSat thermal analysis.',
    'I work best on problems that run the full loop from physics to model to hardware to test, and I put particular weight on the last step: checking models honestly against reference data.',
  ],
  location: 'Blacksburg, VA · Open to U.S. relocation',
  email: 'namanshetty29@vt.edu',
  links: {
    linkedin: 'https://www.linkedin.com/in/naman-kumar-shetty/',
    github: 'https://github.com/namanshetty29',
  },
  // Job-search line shown under the name in the hero.
  seeking: 'Open to full-time aerospace engineering roles',
  // Public-safe résumé (no phone number). Regenerate the PDF from /cv/ (see README).
  cv: '/Naman_Kumar_Shetty_Resume.pdf' as string | null,
};

// Readouts shown in the hero "HUD" panel. All are model / simulation outputs, labelled as such on the page.
export const readouts = [
  { label: 'DERIV XCHK', value: '≤ 1.6 %', note: 'RAVEN: two VSPAERO routes agree (consistency check)' },
  { label: 'TRIM RES', value: '1.16e-7', note: 'C172 trim solver convergence' },
  { label: 'INDI RMSE', value: '0.004°', note: 'vs 1.951° NDI, no noise (6.93° with noise + disturbance)' },
  { label: 'VSPAERO', value: '234 cases', note: 'α/β grid, RAVEN SWFT' },
];

export const stats = [
  { value: '4', label: 'aircraft classes in one 6-DOF framework' },
  { value: '3', label: 'UAV prototypes built & ground-tested' },
  { value: '120+', label: 'students supported as GTA' },
  { value: '1', label: 'AIAA SciTech 2026 paper' },
];

export const experience = [
  {
    role: 'Graduate Research Assistant',
    focus: 'Experimental vibration, instrumentation & validation',
    org: 'Center for Packaging and Unit Load Design (CPULD), Virginia Tech',
    place: 'Blacksburg, VA',
    period: 'Aug 2025 – Present',
    points: [
      'Designed instrumented spring-platform and cantilever fixtures; ran sine-sweep and random-vibration shaker tests.',
      'Built MATLAB pipelines for road-acceleration records: FFT, Welch PSD, band-limited GRMS, crest factor, kurtosis.',
      'Compared road-to-lab PSD methods and fatigue-equivalent severity (rainflow, Dirlik, Basquin sensitivity).',
      'Presented at the CPULD Annual Meeting, October 2026.',
    ],
  },
  {
    role: 'Graduate Teaching Assistant',
    focus: 'Aircraft design, flight simulation & performance',
    org: 'Dept. of Aerospace and Ocean Engineering, Virginia Tech',
    place: 'Blacksburg, VA',
    period: 'Aug 2024 – May 2026',
    points: [
      'Supported 120+ students on mission sizing, performance, stability/control and MATLAB/Simulink models.',
      'Guided debugging, physical assumptions and validation; supported flight-simulation tutorial material.',
    ],
  },
  {
    role: 'Project Assistant',
    focus: 'Thermal-fluid systems, CAD, integration & commissioning',
    org: 'ICER, Indian Institute of Science (IISc)',
    place: 'Bengaluru, India',
    period: 'Aug 2023 – Jul 2024',
    points: [
      'Supported sizing, fabrication and commissioning of transcritical CO₂ heat-pump and chiller rigs (see project 09).',
      'Produced PTC Creo assemblies, layouts and fabrication drawings; compared measured trends with MATLAB cycle predictions.',
    ],
  },
  {
    role: 'Aerodynamic Research Intern',
    focus: 'Internal-flow CFD & configuration analysis',
    org: 'CEMILAC / DRDO',
    place: 'Bengaluru, India',
    period: 'Sep – Nov 2022',
    points: [
      'ANSYS Fluent studies of internal weapon-bay/cavity flow: separation, recirculation, spoiler/geometry comparisons.',
    ],
  },
  {
    role: 'UAV Development Intern',
    focus: 'Prototype design, PX4 integration & ground testing',
    org: 'CDX Aerospace',
    place: 'Bengaluru, India',
    period: 'Jun 2021 – Sep 2022',
    points: [
      'Designed, integrated and ground-tested three UAV prototypes (PX4, motors/ESCs, sensors, power distribution).',
      'CAD and fabrication changes associated with a reported 15% reduction in prototype cost.',
    ],
  },
  {
    role: 'Thermal Subsystem Engineer',
    focus: 'RVSAT-1, a student-built 2U nanosatellite',
    org: 'Team Antariksh, R.V. College of Engineering',
    place: 'Bengaluru, India',
    period: 'May 2020 – Jun 2023',
    points: [
      'Transient thermal models for the RVSAT-1 2U CubeSat (SSO design orbit) using STK, MATLAB/Simulink and Thermal Desktop.',
      'RVSAT-1 later launched on ISRO’s PSLV-C60 (December 2024).',
    ],
  },
];

export const education = [
  {
    school: 'Virginia Tech',
    degree: 'M.S. Aerospace Engineering (non-thesis project)',
    detail: 'GPA 3.72 / 4.00',
    period: 'May 2026',
  },
  {
    school: 'R.V. College of Engineering, Bengaluru',
    degree: 'B.E. Aerospace Engineering',
    detail: 'CGPA 8.64 / 10',
    period: 'Aug 2023',
  },
];

export const publications = [
  {
    kind: 'Conference paper',
    citation:
      'S. Nerella and N. K. Shetty, “Ballistic Capture Dynamics and Trajectory Optimization for Observation of Enceladus,” AIAA SciTech 2026 Forum, AIAA 2026-0283, 2026. doi:10.2514/6.2026-0283',
    url: 'https://doi.org/10.2514/6.2026-0283' as string | null,
  },
  {
    kind: 'Presentation',
    citation:
      'Laboratory reproduction of field-vibration response — road-to-lab excitation, instrumented response testing, PSD and fatigue-equivalent methods. CPULD Annual Meeting, October 2026.',
    url: null as string | null,
  },
];

export const skills = [
  {
    system: 'FLT-SCI',
    title: 'Flight sciences',
    items: ['Nonlinear 6-DOF dynamics', 'Trim & equilibrium', 'Stability & eigenmodes', 'Flight envelopes', 'Climb / glide / turn performance', 'Propulsion & mass modeling'],
  },
  {
    system: 'CTRL',
    title: 'Controls & numerics',
    items: ['PID / LQR / state-space', 'NDI / INDI', 'Thrust allocation', 'fmincon (SQP), fsolve, lsqnonlin', 'Linearization', 'Sensitivity studies'],
  },
  {
    system: 'SIM',
    title: 'Simulation & code',
    items: ['MATLAB / Simulink / OOP', 'Python · NumPy', 'S-functions', 'JSBSim · FlightGear · CesiumJS', 'UDP / WebSocket telemetry', 'Git'],
  },
  {
    system: 'AERO',
    title: 'Aero, CAD & thermal',
    items: ['OpenVSP / VSPAERO', 'DATCOM data', 'ANSYS Fluent', 'PTC Creo · SolidWorks', 'STK · Thermal Desktop', 'FEM fundamentals'],
  },
  {
    system: 'TEST',
    title: 'Experimental test',
    items: ['PX4 UAV integration', 'Accelerometers & shakers', 'NI DAQ / LabVIEW', 'FFT · Welch PSD · GRMS', 'Rainflow / Dirlik fatigue', 'Model-to-test correlation'],
  },
];

// "Beyond the lab" section: leadership, workshops, life outside work.
export const offDuty = [
  {
    kicker: 'Leadership',
    title: 'From a classroom idea to a department tradition',
    text: [
      'It started with a classmate’s offhand suggestion: what if we ran a small event? I said I’d take it on, and somewhere along the way “small” stopped being the plan. We pictured a fest where aerospace students could learn flight physics by playing games and competing, not by sitting through another lecture.',
      'At first it was just a few of us around a table. Then came the long list: finding volunteers, building a team and sharing out the work, chasing permissions, giving it a name and a logo, running social media and publicity, and knocking on doors for sponsorship. The Aeronautical Society of India joined us as a collaborator, bringing speakers and judges. In the final weeks it was timelines and checklists; during the fest, it was coordinating people and setting up backstage.',
      'Three days of fest, two months of work, a core team of about 15 and roughly $30K raised. It has kept running ever since and is now a tradition in the department. That is still my favourite part of the story.',
    ],
    link: { label: 'AeroMania on Instagram', url: 'https://www.instagram.com/aeromania_rvce/' },
    img: '/img/aeromania-team.webp',
    alt: 'Large group photo of the AeroMania organizing team outdoors, with Naman seated in the centre front',
    caption: 'The AeroMania organizing team, the people who made it happen.',
  },
  {
    kicker: 'Hands-on',
    title: 'Building drones, fixing everything else',
    text: [
      'Give me a leaking tap, a light that refuses to switch on or a gadget with a loose wire, and I’ll reach for a screwdriver before I reach for the phone. A bit of plumbing, some rewiring, a quick soldering job: I genuinely enjoy opening things up and making them work again.',
      'Drones are the bigger version of the same habit. Frame, motors, ESCs, wiring and flight controller, all put together by hand until the thing finally lifts off. I don’t just want to work as an engineer; I like living like one.',
    ],
    img: '/img/drone-build.webp',
    alt: 'Naman holding a hand-built quadcopter, with drone parts on a table behind him',
    caption: 'With one of my quadcopter builds.',
  },
  {
    kicker: 'Volunteering',
    title: 'Teaching physics with experiments',
    text: [
      'Some of my favourite teaching happened far from any university: in rural school classrooms, with a handful of simple materials and a room full of curious kids. We built small experiments together and watched physics happen right there on the desk.',
      'There is a moment when a little model starts to move and a student’s face changes, because the idea has finally clicked. That moment taught me more about explaining things than any lecture did. The clearest explanation is almost always a demonstration.',
    ],
    img: '/img/school-physics.webp',
    alt: 'Classroom of school students in blue uniforms gathered around a small model car on a desk; faces blurred',
    caption: 'Students trying out a small model during a physics session. Faces blurred for privacy.',
  },
  {
    kicker: 'On stage',
    title: 'Hosting events',
    text: [
      'Hand me a microphone and I’m happy. I love being the emcee: keeping the program moving, reading the room, and smoothing things over when something goes off script, which it always does.',
      'It turns out to be the same muscle as presenting engineering work. Say it clearly, time it well, and stay calm when the plan changes.',
    ],
    img: '/img/emcee.webp',
    alt: 'Naman at a wooden podium with a microphone, in front of a blue stage backdrop',
    caption: 'Hosting on stage.',
  },
];

// Hobbies / interests: shown as chips in "Beyond the lab" when the list is not empty.
export const hobbies: string[] = [
  'Building drones',
  'Home repairs: plumbing & wiring',
  'Soldering small electronics',
  'Emceeing events',
  'Volunteer teaching',
  'Long drives',
  'Hiking',
  'Local history wherever I travel',
];

// Short personality note shown above the hobby chips.
export const offDutyNote =
  'When I’m not building or fixing something, I’m probably on the road. I love long drives and a good hike, and wherever I travel I end up digging into the local history, because the old stories are what make a place feel alive. I’m good company at a party too, and usually the friend who turns up with a toolkit, just in case.';

// Smaller pieces of work listed under the main mission cards.
export const moreWork = [
  { title: 'Re-entry aerothermal — vortex-generator heat transfer', tags: 'CFD · inflatable aeroshell', period: 'Academic' },
  { title: 'Hybrid lift-plus-cruise VTOL sizing (exploratory)', tags: 'MATLAB · mission & energy sizing', period: '2026' },
  { title: 'UAV path planning via Deep Q-Learning', tags: 'Python · PyTorch · DQN', period: '2026' },
  { title: 'Classical / modern flight control & LQR', tags: 'MATLAB/Simulink · state space', period: '2025–26' },
  { title: 'Numerical thermal modeling & 1-D FEM', tags: 'Transient conduction · FEM', period: '2025–26' },
];
