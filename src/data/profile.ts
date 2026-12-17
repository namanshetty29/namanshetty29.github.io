// Single source of truth for everything on the home page that is not a project case study.
// Edit freely — the site rebuilds from this file.

export const profile = {
  name: 'Naman Kumar Shetty',
  callsign: 'NKS',
  role: 'Aerospace Engineer',
  headline: 'Flight dynamics · Controls · Simulation · Test',
  tagline:
    'I model, simulate, control and test flight vehicles — from first-principles equations of motion to instrumented hardware on a shaker table.',
  about: [
    'M.S. Aerospace Engineering graduate from Virginia Tech. My flagship work is an aircraft-agnostic, nonlinear six-degree-of-freedom simulation framework with constrained trim and performance optimization, stability analysis and pilot-in-the-loop visualization.',
    'Around that core I have worked on aerodynamic modeling (OpenVSP/VSPAERO, ANSYS Fluent), nonlinear flight control, experimental vibration testing and fatigue, UAV hardware integration, transcritical CO₂ test rigs and CubeSat thermal analysis.',
    'I like problems that run the full loop: physics → model → design → integration → test → correlation → an engineering decision.',
  ],
  location: 'Blacksburg, VA · Open to U.S. relocation',
  email: 'namanshetty29@vt.edu',
  links: {
    linkedin: 'https://www.linkedin.com/in/naman-kumar-shetty/',
    github: 'https://github.com/namanshetty29',
  },
  // Job-search line shown under the name in the hero.
  seeking: 'Seeking full-time roles in flight dynamics, controls and simulation',
  // Public-safe résumé (no phone number). Regenerate the PDF from /cv/ (see README).
  cv: '/Naman_Kumar_Shetty_Resume.pdf' as string | null,
};

// Readouts shown in the hero "HUD" panel. All are model / simulation outputs, labelled as such on the page.
export const readouts = [
  { label: 'DERIV XCHK', value: '≤ 1.6 %', note: 'RAVEN sweep vs VSPAERO stability run' },
  { label: 'TRIM RES', value: '1.16e-7', note: 'normalized residual norm' },
  { label: 'INDI RMSE', value: '0.004°', note: 'vs 1.951° NDI, 40% mismatch' },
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
    org: 'Indian Institute of Science (IISc)',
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
    focus: '2U nanosatellite — student engineering team',
    org: 'Team Antariksh, R.V. College of Engineering',
    place: 'Bengaluru, India',
    period: 'May 2020 – Jun 2023',
    points: [
      'Transient thermal models for a 2U CubeSat in LEO/SSO using STK, MATLAB/Simulink and Thermal Desktop.',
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
    text: 'AeroMania began when a classmate suggested a small event. I offered to take it on, and the idea grew into something bigger: a fest where aerospace students could learn basic flight physics through games and competitions. It started with just a few of us. From there I found volunteers, built the team and shared out the work, got the permissions, and worked on the name, logo, social media and publicity. I also led sponsorship and outreach, bringing in collaborators like the Aeronautical Society of India, who supported the fest with speakers and judges. Closer to the day came the timeline, coordinating people during the fest and setting up backstage. The fest lasted three days; getting there took two months. A core team of about 15 students carried it together, and we raised roughly $30K in sponsorship. It has kept running since and is now a tradition in the department.',
    link: { label: 'AeroMania on Instagram', url: 'https://www.instagram.com/aeromania_rvce/' },
    img: '/img/aeromania-team.webp',
    alt: 'Large group photo of the AeroMania organizing team outdoors, with Naman seated in the centre front',
    caption: 'The AeroMania organizing team, the people who made it happen.',
  },
  {
    kicker: 'Hands-on',
    title: 'Building drones, fixing everything else',
    text: 'Outside of work I build quadcopters by hand: frames, motors, ESCs, wiring and flight controllers. The habit doesn’t stop there. A leaking tap, a light that won’t switch on, a loose wire or a small appliance that needs some soldering: I would rather open it up and fix it myself than call someone. I like living like an engineer, not just working as one.',
    img: '/img/drone-build.webp',
    alt: 'Naman holding a hand-built quadcopter, with drone parts on a table behind him',
    caption: 'With one of my quadcopter builds.',
  },
  {
    kicker: 'Volunteering',
    title: 'Teaching physics with experiments',
    text: 'I have volunteered at rural schools, teaching children fundamental physics through simple experiments they could build and try with their own hands. Watching an idea click the moment a small model actually moves is the best part. It is also a good reminder that the clearest explanation is usually a demonstration.',
    img: '/img/school-physics.webp',
    alt: 'Classroom of school students in blue uniforms gathered around a small model car on a desk; faces blurred',
    caption: 'Students trying out a small model during a physics session. Faces blurred for privacy.',
  },
  {
    kicker: 'On stage',
    title: 'Hosting events',
    text: 'I enjoy being the emcee: keeping a program on time, keeping the audience with you, and handling the moments that go off script. It uses the same skills as presenting technical work: clear words, good timing and staying calm when plans change.',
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
  'Away from the desk I like being on the move: long drives, hikes, and learning the local history of wherever I travel. I enjoy good company too, and I’m usually happy to be the friend who turns up with a toolkit.';

// Smaller pieces of work listed under the main mission cards.
export const moreWork = [
  { title: 'Re-entry aerothermal — vortex-generator heat transfer', tags: 'CFD · inflatable aeroshell', period: 'Academic' },
  { title: 'Hybrid lift-plus-cruise VTOL sizing (exploratory)', tags: 'MATLAB · mission & energy sizing', period: '2026' },
  { title: 'UAV path planning via Deep Q-Learning', tags: 'Python · PyTorch · DQN', period: '2026' },
  { title: 'Classical / modern flight control & LQR', tags: 'MATLAB/Simulink · state space', period: '2025–26' },
  { title: 'Numerical thermal modeling & 1-D FEM', tags: 'Transient conduction · FEM', period: '2025–26' },
];
