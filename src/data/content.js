// src/data/content.js
import { Linkedin, Mail, GraduationCap, Shield } from 'lucide-react'

export const PROFILE = {
  name: 'Alfonso Fabio Mitilini',
  role: 'Electronic Engineer • Control Systems • Military Officer',
  location: 'Turin, IT',
  headline: {
    IT: 'Ingegnere elettronico, Ufficiale dell’Esercito e ricercatore in controllo robusto, logistica UAV–UGV e sistemi aerospaziali. Ponte tra ricerca accademica, applicazioni industriali ed expertise in difesa.',
    EN: 'Electronic Engineer and Army Officer. I bridge research, industrial solutions, and military operations through robust, mission-oriented engineering.',
  },
  avatar: 'https://avatars.githubusercontent.com/u/9919?s=200&v=4',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fabio-mitilini-04a5a2328', icon: Linkedin },
    { label: 'Email',    href: 'mailto:fabiomitilini@gmail.com',                       icon: Mail     },
  ],
}

export const SUMMARY = {
  IT: `Ingegnere con forte background in sistemi di controllo e esperienza pratica in aerospazio e automotive. Combino MPC robusto, identificazione di sistema e embedded per soluzioni “safe-by-design” per spazio e logistica difensiva. Esperienza in mission planning per rifornimento UAV–UGV, simulatori NTN/HAPS e calibrazione adattiva di mappe ECU diesel (Dumarey).`,
  EN: `Engineer with a strong control-systems background and hands-on experience across aerospace and automotive. I combine robust MPC, system identification and embedded know-how to deliver safe-by-design solutions for space systems and defense logistics. Experienced in mission planning for UAV–UGV resupply, NTN/HAPS simulators, and adaptive calibration of diesel ECU maps (Dumarey).`,
}

export const EDUCATION = [
  {
    slug: 'unimore-bsc-electronic-engineering',
    school: 'Università degli Studi di Modena e Reggio Emilia (UNIMORE)',
    degree: { IT: 'Laurea Triennale in Ingegneria Elettronica', EN: 'B.Sc. in Electronic Engineering' },
    time: 'Sep 2020 – Sep 2023',
    points: {
      IT: ['Fondamenti di elettronica, automazione e sistemi di controllo'],
      EN: ['Foundations in electronics, automation, and control systems'],
    },
    icon: GraduationCap,
    image: '/assets/edu-unimore.jpg',
      protectedImage: true,
      imagePassword: 'privato',
      passwordHint: 'Utente privilegiato 👔',
    details: {
      EN: 'Core courses in signals, control, embedded and systems engineering. Final thesis on drone resilience under jamming.',
      IT: 'Corsi su segnali, controllo, embedded e sistemi. Tesi sulla resilienza dei droni contro il jamming.',
    },
    attachments: [
      { label: 'CV (PDF)', href: '/AlfonsoFabioMitiliniCV.pdf' },
      { label: 'Piano di studi (PDF)', href: '/docs/unimore-plan.pdf' },
      { label: 'Tesi (PDF)', href: '/docs/unimore-thesis-drone-resilience.pdf' },
    ],
  },
  {
    slug: 'polito-msc-electronic-micro-nano-systems',
    school: 'Politecnico di Torino',
    degree: { IT: 'M.Sc. Electronic Micro & Nano Systems', EN: 'M.Sc. Electronic Micro & Nano Systems' },
    time: 'Oct 2023 – Present',
    points: {
      IT: [
        'Elettronica per la produzione e design digitale',
        'Project: robustezza e resilienza di sistemi complessi',
      ],
      EN: [
        'Electronics for manufacturing and digital design',
        'Project: robustness and resilience of complex systems',
      ],
    },
    icon: GraduationCap,
    image: '/assets/edu-polito.jpg',
      protectedImage: true,
      imagePassword: 'privato',
      passwordHint: 'Utente privilegiato 👔',
    details: {
      EN: 'Specialization focused on micro/nano electronics processes and digital design. Completed Linux 1 & 2 certifications.',
      IT: 'Specializzazione su processi micro/nano e design digitale. Completate le certificazioni Linux 1 & 2.',
    },
      attachments: [
        { label: 'Transcript (PDF)', href: '/docs/polito-transcript.pdf' },
        { label: 'Sintesi esperienza (PDF)', href: '/polito-summary.pdf', preview: true },
      ],
  },
  {
    slug: 'accademia-militare-modena',
    school: { IT: 'Accademia Militare di Modena', EN: 'Military Academy of Modena' },
    degree: { IT: 'Corso di Formazione Ufficiale', EN: 'Officer Training Course' },
    time: '2020 – 2023',
    points: {
      IT: ['Leadership, formazione accademica, discipline militari', 'Fondamenti di strategie operative e gestione risorse'],
      EN: ['Leadership, academic formation, military disciplines', 'Fundamentals of operational strategies and resource management'],
    },
    icon: Shield,
    image: '/assets/army-academy.jpg',
    protectedImage: true,
    imagePassword: 'genio',
    passwordHint: 'Password: corpo di appartenenza 😉',
    details: {
      EN: 'Officer academy training focusing on leadership, military theory and foundational technical-military skills.',
      IT: 'Formazione accademica mirata su leadership, teoria militare e competenze tecnico-militari fondamentali.',
    },
  },
  {
    slug: 'scuola-ufficiali-esercito',
    school: { IT: 'Scuola Ufficiali dell\'Esercito (SU)', EN: 'Army Officers School (SU)' },
    degree: { IT: 'Corso di Specializzazione Ufficiale', EN: 'Officer Specialization Course' },
    time: '2023 – 2026',
    points: {
      IT: ['Operazioni tattiche e strategiche', 'Logistica avanzata, comando e controllo', 'Expertise tecnico nel Genio Militare'],
      EN: ['Tactical and strategic operations', 'Advanced logistics, command and control', 'Technical expertise in Military Engineering'],
    },
    icon: Shield,
    image: '/assets/army-officers-school.jpg',
    protectedImage: true,
    imagePassword: 'genio',
    passwordHint: 'Password: corpo di appartenenza 😉',
    details: {
      EN: 'Advanced officer specialization focused on operational command, military logistics, and technical expertise in military engineering (Genio Militare).',
      IT: 'Specializzazione Ufficiale avanzata focalizzata su comando operativo, logistica militare e expertise tecnico nel Genio Militare.',
    },
  },
]

export const CERTIFICATIONS = [
  {
    slug: 'linux-level-1',
    title: { IT: 'Linux Certificate – Livello 1', EN: 'Linux Certificate – Level 1' },
    issuer: 'Politecnico di Torino',
    year: '2024',
    image: '/assets/cert-linux-1.jpg',
    protectedImage: true,
    imagePassword: 'tux',
    passwordHint: 'Mascotte del pinguino 🐧',
    details: {
      EN: 'Foundational Linux administration: shell, permissions, basic networking.',
      IT: 'Fondamenti di amministrazione Linux: shell, permessi, basi di rete.',
    },
    attachments: [{ label: 'Attestato (PDF)', href: '/docs/linux-l1.pdf' }],
  },
  {
    slug: 'linux-level-2',
    title: { IT: 'Linux Certificate – Livello 2', EN: 'Linux Certificate – Level 2' },
    issuer: 'Politecnico di Torino',
    year: '2024',
    image: '/assets/cert-linux-2.jpg',
    protectedImage: true,
    imagePassword: 'root',
    passwordHint: 'Utente privilegiato 😉',
    details: {
      EN: 'Advanced Linux: services, systemd, scripting, security.',
      IT: 'Linux avanzato: servizi, systemd, scripting, sicurezza.',
    },
    attachments: [{ label: 'Attestato (PDF)', href: '/docs/linux-l2.pdf' }],
  },
  {
    slug: 'project-management-ai',
    title: { IT: 'Project Management nell’era dell’AI', EN: 'Project Management in the AI era' },
    issuer: '—',
    year: '2024',
    image: '/assets/cert-pm-ai.jpg',
    protectedImage: false,
    details: {
      EN: 'Modern PM frameworks with AI-augmented planning and risk.',
      IT: 'Framework PM moderni con pianificazione e rischio potenziati da AI.',
    },
    attachments: [{ label: 'Attestato (PDF)', href: '/docs/pm-ai.pdf' }],
  },
  {
    slug: 'coursera-various',
    title: { IT: 'Certificazioni Coursera (selezione)', EN: 'Coursera certifications (selection)' },
    issuer: 'Coursera',
    year: '2023–2025',
    image: '/assets/cert-coursera.jpg',
    protectedImage: false,
    details: {
      EN: 'Selected courses completed across data, ML and systems.',
      IT: 'Corsi selezionati completati tra data, ML e sistemi.',
    },
    attachments: [{ label: 'Lista PDF', href: '/docs/coursera-list.pdf' }],
  },
]

export const SKILLS = [
  'Robust MPC & Adaptive Control',
  'Guidance, Navigation & Control (GNC)',
  'UAV–UGV Logistics CONOPS',
  'Embedded Systems & ECU calibration',
  'Signal Processing & System Identification',
  'Python, MATLAB/Simulink, C, C++, Java',
  'PyTorch, TensorFlow',
  'LaTeX / Overleaf',
]

export const LANGUAGES = [
  { name: 'Italian', level: { IT: 'Madrelingua', EN: 'Native' } },
  { name: 'English', level: { IT: 'Fluente (C1)', EN: 'Fluent (C1)' } },
]

export const PROGRAMMING = [
  { name: 'Python', level: 90 },
  { name: 'MATLAB/Simulink', level: 85 },
  { name: 'C/C++', level: 75 },
  { name: 'Java', level: 60 },
]

export const KPIS = [
  { label: { IT: 'Anni di esperienza', EN: 'Years Experience' }, value: '6+' },
  { label: { IT: 'Pubblicazioni', EN: 'Publications' }, value: '10+' },
  { label: { IT: 'Progetti', EN: 'Projects' }, value: '25+' },
  { label: { IT: 'Army Officer', EN: 'Army Officer' }, value: 'Army Officer' },
]

export const EXPERIENCE = [
  {
    slug: 'polito-research-fellow-gnc-ugv-uav',
    org: 'Politecnico di Torino',
    role: { IT: 'Assegnista di Ricerca – GNC & Logistica UAV–UGV', EN: 'Research Fellow – GNC & UAV–UGV Logistics' },
    time: '2024 – Present',
    points: {
      IT: ['Mission planning e CONOPS per rifornimento UAV–UGV in FOB', 'Framework NTN/HAPS e modelli di ottimizzazione'],
      EN: ['Mission planning and CONOPS for UAV–UGV FOB resupply', 'NTN/HAPS simulation frameworks and optimization models'],
    },
    image: '/assets/exp-polito.jpg',
      protectedImage: true,
      imagePassword: 'privato',
      passwordHint: 'Utente privilegiato 👔',
    details: {
      EN: 'Research activities on autonomous logistics and robust planning, including risk modeling and performance metrics.',
      IT: 'Ricerca su logistica autonoma e pianificazione robusta, con modellazione del rischio e metriche prestazionali.',
    },
  },
  {
    slug: 'thales-alenia-space-lisa-control',
    org: 'Thales Alenia Space',
    role: { IT: 'Ingegnere di Controllo (Missione LISA)', EN: 'Control Engineer (LISA Mission)' },
    time: '2023 – 2024',
    points: {
      IT: ['Progettazione e tuning controllori robusti secondo standard ESA', 'Campagne di μ-analisi e report di design/justification'],
      EN: ['Designed and tuned robust controllers to ESA standards', 'μ-analysis campaigns and design/justification reports'],
    },
    image: '/assets/exp-tas-lisa.jpg',
    protectedImage: true,
    imagePassword: 'esa',
    passwordHint: 'Agenzia europea…',
    details: {
      EN: 'Robust control design and analysis pipeline integration for a space mission (LISA).',
      IT: 'Progettazione robusta e integrazione della pipeline di analisi per missione spaziale (LISA).',
    },
  },
  {
    slug: 'dumarey-ecu-doe-adaptive-sampling',
    org: 'Dumarey Automotive',
    role: { IT: 'Tirocinio – DOE & Adaptive Sampling ECU Diesel', EN: 'Intern – DOE & Adaptive Sampling for Diesel ECU' },
    time: 'Apr 2025 – Present',
    points: {
      IT: [
        'Analisi DOE per calibrazione ECU Diesel',
        'Adaptive sampling con Gaussian Processes per interrogare aree ad alta incertezza',
      ],
      EN: [
        'DOE analysis for Diesel ECU calibration',
        'Adaptive sampling with Gaussian Processes targeting high-uncertainty regions',
      ],
    },
    image: '/assets/exp-dumarey.jpg',
          protectedImage: true,
          imagePassword: 'privato',
          passwordHint: 'Utente privilegiato 👔',
    details: {
      EN: 'ML-driven adaptive sampling strategy to build accurate engine models with fewer experiments.',
      IT: 'Strategia di campionamento adattivo basata su ML per costruire modelli motore accurati con meno esperimenti.',
    },
    attachments: [{ label: 'Sintesi progetto (PDF)', href: '/dumarey-summary.pdf', preview: true }],
  },
  {
    slug: 'hellenic-air-force-uav-common-module',
    org: 'Hellenic Air Force Academy (Athens)',
    role: { IT: 'COMMON MODULE su UAS', EN: 'COMMON MODULE on UAS' },
    time: '12–16 May 2025',
    points: {
      IT: ['Partecipazione al modulo internazionale su UAS, missioni e safety'],
      EN: ['Participation in an international UAS module, missions and safety'],
    },
    image: '/assets/exp-hafa-uas.jpg',
    protectedImage: true,
    imagePassword: 'athens',
    passwordHint: 'Città ospitante…',
    details: {
      EN: 'International program focused on UAS operations, regulation and safety best practices.',
      IT: 'Programma internazionale incentrato su operazioni UAS, regolazione e best practice di safety.',
    },
    attachments: [
      { label: 'Sintesi esperienza (PDF)', href: '/hafa-summary.pdf', preview: true }
    ],
  },
]

export const PROJECTS = [
  {
    name: 'UAV–UGV Resupply Simulator',
    desc: { IT: 'Mission planner, modellazione del rischio, metriche comparative in scenari asimmetrici.', EN: 'Mission planner, risk modeling, comparative metrics for asymmetric scenarios.' },
    link: '#',
    tags: ['UAV', 'UGV', 'Logistics'],
  },
  {
    name: 'Diesel ECU Adaptive Learning',
    desc: { IT: 'Calibrazione adattiva di mappe motore con Dumarey Automotive.', EN: 'Adaptive calibration of engine maps with Dumarey Automotive.' },
    link: '#',
    tags: ['Automotive', 'Control'],
  },
  {
    name: 'Multi-HAPS Capacity Planner',
    desc: { IT: 'Simulazione della capacità NTN con meteo su Parigi.', EN: 'Weather-aware NTN capacity simulation over Paris.' },
    link: '#',
    tags: ['HAPS', 'NTN', 'Simulation'],
  },
  {
    name: 'Robust Guidance Toolkit',
    desc: { IT: 'Template di Tube MPC con hook per μ-analisi.', EN: 'Tube MPC templates with μ-analysis hooks.' },
    link: '#',
    tags: ['Control', 'Aerospace'],
  },
]

export const PUBLICATIONS = [
  {
    title: 'Resilience of UAS Guidance Under Jamming',
    desc: {
      IT: 'Strategie per aumentare la resilienza del segnale contro jamming senza ricorrere a soli amplificatori operazionali.',
      EN: 'Strategies to improve signal resilience against jamming, beyond simple op-amp amplification.',
    },
    venue: 'Thesis — UNIMORE, 2023',
    year: 2023,
    tags: ['UAS', 'Robustness', 'Signal Processing'],
    pdf: '/docs/thesis-uas-jamming.pdf',
    link: '#',
  },
  {
    title: 'Robust Guidance with Tube MPC',
    desc: {
      IT: 'Approccio Tube MPC per guidance robusta con analisi μ.',
      EN: 'Tube MPC approach for robust guidance with μ-analysis hooks.',
    },
    venue: 'IEEE Conference (2025)',
    year: 2025,
    tags: ['Tube MPC', 'μ-analysis', 'Control'],
    pdf: '/docs/robust-guidance-tubempc.pdf',
    link: '#',
  },
  {
    title: 'HAPS NTN Modeling',
    desc: {
      IT: 'Modelli meteo-consapevoli per capacità NTN su piattaforme HAPS.',
      EN: 'Weather-aware NTN capacity modeling for HAPS networks.',
    },
    venue: 'Journal (2025)',
    year: 2025,
    tags: ['HAPS', 'NTN', 'Simulation'],
    pdf: '/docs/haps-ntn-modeling.pdf',
    link: '#',
  },
]

// 👇 Mantengo questo export anche se non usato, per evitare crash se altrove viene ancora importato.
export const ROADMAP = []

// Export mancante per evitare crash in InteractiveCV.jsx
export const AWARDS = []
