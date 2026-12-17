export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  architectureFocus: string[];
  badge: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  category: string;
  description: string;
  highlights: string[];
  architectureNotes: string;
  techStack: string[];
  playStoreUrl: string;
  layoutVariant: 'flagship' | 'operations' | 'security' | 'precision';
  accentMetric?: string;
}

export interface SkillItem {
  name: string;
  context: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export const PROFILE = {
  name: 'Anshika Pandey',
  initials: 'AP',
  title: 'React Native Developer',
  subtitle: 'Mobile Application Developer | FinTech & Enterprise',
  location: 'Delhi, India',
  experienceYears: '2.5+',
  email: 'anshika3025@gmail.com',
  phone: '+91 9454041058',
  linkedinUrl: 'https://www.linkedin.com/in/anshika-pandey-971605244',
  linkedinDisplay: 'linkedin.com/in/anshika-pandey-971605244',
  resumeUrl: '/Anshika_Pandey_Resume.pdf',
  availability: 'Open to React Native opportunities',
  heroHeadlineLine1: 'Building digital experiences,',
  heroHeadlineLine2: 'one interaction at a time.',
  heroIntro:
    'React Native Developer with 2.5+ years of experience crafting production mobile applications in TypeScript across FinTech and enterprise government systems—from ground-up V2 rewrites to encrypted field workflows.',
  education: {
    degree: 'B.Tech, Computer Science and Engineering',
    institution: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
    period: '2020 – 2024',
    score: 'SGPA: 7.5',
  },
};

export interface AboutFact {
  value: string;
  odometer?: {
    target: number;
    suffix: string;
  };
  label: string;
  detail: string;
}

export const ABOUT_FACTS: AboutFact[] = [
  {
    value: '2.5+ Yrs',
    label: 'Production Mobile Engineering',
    detail: 'End-to-end delivery across Android & iOS',
  },
  {
    value: '10000+ Users',
    odometer: { target: 10000, suffix: '+ Users' },
    label: 'BondsPe V2 Live Scale',
    detail: 'Rebuilt screen by screen from scratch',
  },
  {
    value: '8+ Apps',
    odometer: { target: 8, suffix: '+ Apps' },
    label: 'Managed & Deployed',
    detail: 'Including 4 built from ground zero at PCS',
  },
  {
    value: 'Sole Dev',
    label: 'Full Mobile Ownership',
    detail: 'Architecture, APIs, security & store releases',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'bondspe',
    company: 'BondsPe Financial Services Pvt. Ltd.',
    role: 'React Native Developer',
    period: 'Aug 2026 – Present',
    location: 'FinTech · Production Mobile',
    badge: 'Current Role',
    summary:
      'Leading the ground-up redevelopment of BondsPe Version 2, delivering a modernised FinTech investment experience now live with 10K users.',
    highlights: [
      'Rebuilt the app (Version 2) from scratch, redesigning and implementing every screen; V2 is live with 10K users.',
      'Implemented a feature-based architecture with guidance from the Tech Lead to improve maintainability and scalability.',
      'Manage app state with Zustand and integrate backend services through REST APIs.',
      'Built the Mutual Funds module end to end alongside MPIN and biometric authentication.',
    ],
    architectureFocus: [
      'Feature-Based Architecture',
      'Zustand',
      'TypeScript',
      'REST APIs',
      'Biometric & MPIN Auth',
    ],
  },
  {
    id: 'pcs',
    company: 'PCS Management Consultancy',
    role: 'React Native Developer',
    period: 'May 2024 – Jul 2026',
    location: 'Enterprise & Uttar Pradesh Government',
    badge: '2+ Years · Sole App Developer',
    summary:
      'Served as the sole mobile application developer owning architecture, feature engineering, backend integration, and store deployments across 7+ enterprise and government apps.',
    highlights: [
      'Managed, developed and deployed 7+ apps, building 4 from scratch, for enterprise and Uttar Pradesh government use.',
      'Worked as the sole app developer, collaborating directly with a backend team from requirements through production release.',
      'Published and maintained builds through Google Play Console and App Store Connect.',
      'Engineered real-time Socket.IO vehicle tracking (Yansarthi), AES-256 encrypted survey tools (ACMS), and HRMS compatibility fixes.',
    ],
    architectureFocus: [
      'React Native CLI',
      'TypeScript',
      'Context API',
      'Socket.IO',
      'AES-256 & OTP',
      'Play Console & App Store Connect',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bondspe',
    index: '01',
    name: 'BondsPe',
    subtitle: 'Bonds & Mutual Funds Investment App',
    category: 'FinTech · Wealth & Investment',
    description:
      'A FinTech investment platform for discovering and investing in bonds and mutual funds. Rebuilt Version 2 from scratch screen by screen—now live with 10K users.',
    highlights: [
      'BondsPe V2 complete redevelopment from scratch with redesigned screens and feature-based architecture.',
      'Built the Mutual Funds module end to end, covering investment workflows and portfolio management.',
      'Integrated MPIN and biometric authentication via react-native-biometrics as an added layer of app security.',
      'Managed application state cleanly with Zustand and integrated backend services through REST APIs.',
    ],
    architectureNotes:
      'Structured around isolated domain modules (Bonds, Mutual Funds, Auth/Security, Portfolio) with Zustand stores and strict TypeScript contracts.',
    techStack: [
      'React Native',
      'TypeScript',
      'Zustand',
      'REST APIs',
      'react-native-biometrics',
      'MPIN',
    ],
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.bondspeapp',
    layoutVariant: 'flagship',
    accentMetric: 'V2 Live · 10K Users',
  },
  {
    id: 'yansarthi',
    index: '02',
    name: 'Yansarthi',
    subtitle: 'Vehicle Tracking & Maintenance',
    category: 'Enterprise Fleet · Real-Time Operations',
    description:
      'End-to-end fleet maintenance and job card platform connecting field engineers, mechanics, storekeepers, and timekeepers through real-time operational workflows.',
    highlights: [
      'Built role-based dashboards and workflows for Junior Engineers, Mechanics, Storekeepers, and Timekeepers.',
      'Delivered complete job card lifecycles from assignment through inspection, approval, parts issuance, and completion certificates.',
      'Integrated Socket.IO real-time updates, maps, geolocation, and photo evidence capture.',
      'Managed multi-role application state using Context API.',
    ],
    architectureNotes:
      'Event-driven synchronization using Socket.IO channels mapped to job-card state transitions and role permissions.',
    techStack: [
      'React Native',
      'TypeScript',
      'Socket.IO',
      'Context API',
      'Maps & Geolocation',
      'Camera Evidence',
    ],
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.yansarthi.app',
    layoutVariant: 'operations',
    accentMetric: '4 Operational Roles · Real-Time',
  },
  {
    id: 'acms',
    index: '03',
    name: 'ACMS',
    subtitle: 'Anganwadi Construction Management System',
    category: 'GovTech · Encrypted Field Survey',
    description:
      'Built from scratch in React Native and TypeScript to digitise field data collection and construction verification for Anganwadi centres.',
    highlights: [
      'Built from scratch in React Native and TypeScript to digitise field data collection for Anganwadi centres.',
      'Implemented AES-256 encryption for API payloads alongside token-based sessions and OTP verification.',
      'Created custom camera capture that stamps verified timestamp and GPS coordinates directly onto images, with multipart uploads.',
    ],
    architectureNotes:
      'Security-first mobile pipeline combining encrypted payload transport, OTP session gating, and tamper-evident geo-stamped media.',
    techStack: [
      'React Native',
      'TypeScript',
      'AES-256 Encryption',
      'OTP & Token Sessions',
      'GPS Camera Stamp',
      'Multipart Upload',
    ],
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.pcs.acms',
    layoutVariant: 'security',
    accentMetric: 'AES-256 · Geo-Stamped Evidence',
  },
  {
    id: 'hrms',
    index: '04',
    name: 'HRMS',
    subtitle: 'Human Resource Management System',
    category: 'Enterprise Workforce · Platform Reliability',
    description:
      'Enterprise attendance, leave validation, and employee dashboard application engineered for compliance and modern Google Play SDK stability.',
    highlights: [
      'Added late-attendance tracking, leave validation rules, and employee dashboard features.',
      'Resolved Android SDK, Gradle build pipeline, and Google Play API-level compatibility issues for production releases.',
    ],
    architectureNotes:
      'Focused on deterministic attendance validation rules and native Android Gradle/SDK target compatibility.',
    techStack: [
      'React Native',
      'Android SDK',
      'Gradle',
      'Google Play Console',
      'REST APIs',
    ],
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.pcs.HRMSApp',
    layoutVariant: 'precision',
    accentMetric: 'Android SDK & Play Compliance',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'mobile',
    index: '01',
    title: 'Mobile Development',
    description: 'Cross-platform native mobile engineering for Android & iOS production builds.',
    skills: [
      { name: 'React Native (CLI)', context: 'Primary framework across BondsPe V2, Yansarthi, ACMS, and HRMS' },
      { name: 'Expo', context: 'Rapid prototyping and managed mobile workflows' },
      { name: 'React Navigation', context: 'Multi-stack, tab, and role-gated navigation architectures' },
      { name: 'NativeWind (Tailwind CSS)', context: 'Consistent utility-driven mobile UI styling' },
      { name: 'Android', context: 'Native SDK alignment, permissions, and Play Store production releases' },
      { name: 'iOS', context: 'Cross-platform parity and App Store Connect release pipelines' },
    ],
  },
  {
    id: 'languages',
    index: '02',
    title: 'Programming Languages',
    description: 'Strongly typed application logic and modern ECMAScript.',
    skills: [
      { name: 'TypeScript', context: 'Strict domain typing across FinTech & government production apps' },
      { name: 'JavaScript', context: 'Async flows, native bridge integration, and React runtime' },
    ],
  },
  {
    id: 'state',
    index: '03',
    title: 'State Management',
    description: 'Predictable client state synchronized with complex business workflows.',
    skills: [
      { name: 'Zustand', context: 'Feature-based state stores in BondsPe V2' },
      { name: 'Context API', context: 'Role-scoped state management in Yansarthi' },
      { name: 'React Hooks', context: 'Reusable custom hooks for forms, auth, and device sensors' },
    ],
  },
  {
    id: 'apis',
    index: '04',
    title: 'APIs & Backend Integration',
    description: 'Reliable RESTful transport and real-time bidirectional synchronization.',
    skills: [
      { name: 'REST APIs', context: 'End-to-end financial, HR, and field survey service integration' },
      { name: 'Fetch', context: 'Multipart uploads and lightweight request handling' },
      { name: 'Axios', context: 'Intercepted token sessions and structured API clients' },
      { name: 'Socket.IO', context: 'Real-time vehicle job-card & status updates in Yansarthi' },
    ],
  },
  {
    id: 'security',
    index: '05',
    title: 'Security',
    description: 'Defense-in-depth for financial transactions and sensitive government field data.',
    skills: [
      { name: 'Biometric Authentication', context: 'Integrated via react-native-biometrics in BondsPe' },
      { name: 'MPIN', context: 'Secure PIN authentication layer for FinTech investment access' },
      { name: 'OTP', context: 'Verified field-agent login and transaction confirmation' },
      { name: 'AES-256', context: 'API payload encryption in ACMS field survey workflows' },
      { name: 'RSA', context: 'Asymmetric cryptographic key exchange & payload protection' },
    ],
  },
  {
    id: 'device',
    index: '06',
    title: 'Device Capabilities',
    description: 'Native hardware integration for field verification and fleet operations.',
    skills: [
      { name: 'Camera', context: 'Custom capture stamping timestamps & coordinates in ACMS' },
      { name: 'Maps', context: 'Live spatial tracking and site visualization in Yansarthi' },
      { name: 'Geolocation', context: 'GPS coordinate embedding on field evidence & fleet logs' },
    ],
  },
  {
    id: 'tools',
    index: '07',
    title: 'Development & Deployment Tools',
    description: 'Crash telemetry, native build tooling, and app store distribution.',
    skills: [
      { name: 'Firebase Crashlytics', context: 'Production stability monitoring and crash diagnostics' },
      { name: 'Git', context: 'Structured branching and collaborative engineering' },
      { name: 'Gradle', context: 'Android build config and SDK/API-level compatibility fixes' },
      { name: 'Google Play Console', context: 'End-to-end Android release management & compliance' },
      { name: 'App Store Connect', context: 'iOS build distribution and release management' },
    ],
  },
];
