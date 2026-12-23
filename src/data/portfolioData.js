export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const PERSONAL_INFO = {
  brand: 'Arnish.',
  name: 'Arnish Saha',
  badge: 'Open to Software Engineering & AI/ML Opportunities',
  headline: "Hi, I'm Arnish Saha",
  subheadline: 'Computer Science Engineer | AI/ML & Software Development',
  intro:
    'I build Python-based backend services, AI-enabled applications, and modern full-stack web experiences with React.js, FastAPI, and Flask — including FogSignal, an AI-powered winter road safety platform.',
  bio: 'Computer Science and Engineering undergraduate with hands-on experience developing Python-based backend services and web applications, with a practical focus on AI/ML, Generative AI, and user-focused full-stack solutions such as FogSignal.',
  location: 'Vadodara, Gujarat, India',
  email: 'arnishsaha0@gmail.com',
  phone: '+91 7600625504',
  resumeUrl: '/Arnish_Saha_Resume.pdf',
  highlightedProject: {
    label: 'Featured Project: FogSignal',
    summary: 'AI-Powered Winter Road Safety & Fog Intelligence Platform',
    href: '#projects',
  },
  socials: {
    github: 'https://github.com/2303051050125-crypto',
    linkedin: 'https://www.linkedin.com/in/arnish-saha-37105a287/',
    leetcode: 'https://leetcode.com/u/ayan_arnish_saha_05/',
  },
};

export const EDUCATION = {
  degree: 'B.Tech in Computer Science and Engineering',
  institution: 'Parul University, Vadodara, Gujarat',
  expectedGraduation: '2027',
};

export const COURSEWORK = [
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Operating Systems',
  'Theory of Computation',
  'Big Data Analytics',
];

export const EXPERIENCES = [
  {
    id: 'karvis-intern-2027',
    role: 'Incoming Full Stack Engineering Intern',
    company: 'KARVIS Creative Solutions',
    location: 'Hyderabad, Telangana, India (In-office)',
    duration: '2 January 2027 – 2 April 2027',
    status: 'Incoming / Internship Offered',
    note: 'Internship offered — scheduled to commence on 2 January 2027 (not yet started).',
    description:
      'Selected for a three-month Full Stack Engineering Internship involving web application development, backend services, database integration, API development and software testing.',
    focusAreas: [
      'Web Application Development',
      'Backend Services',
      'Database Integration',
      'API Development',
      'Software Testing',
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages & problem solving',
    span: 'md:col-span-2 lg:col-span-2',
    skills: ['Python', 'C++', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive & animated interfaces',
    span: 'md:col-span-2 lg:col-span-2',
    skills: ['React.js', 'HTML5', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs & server-side architecture',
    span: 'md:col-span-2 lg:col-span-2',
    skills: ['Python Flask', 'FastAPI', 'REST API Development'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Structured data & querying',
    span: 'md:col-span-1 lg:col-span-2',
    skills: ['SQL'],
  },
  {
    id: 'tools-focus',
    title: 'Tools & Focus',
    subtitle: 'Ecosystem & specialization areas',
    span: 'md:col-span-3 lg:col-span-4',
    skills: [
      'Vite',
      'Framer Motion',
      'lucide-react',
      'AI/ML',
      'Generative AI',
      'Full Stack Development',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'fogsignal',
    featured: true,
    title: 'FogSignal – AI-Powered Winter Road Safety & Fog Intelligence Platform',
    description:
      'An AI-powered winter road safety platform that transforms community-reported fog and visibility conditions into explainable road-risk intelligence. It provides interactive fog maps, hazard reporting, risk assessment, route awareness and safety insights.',
    features: [
      'Interactive fog and road-risk map.',
      'Community-based fog and visibility reporting.',
      'Explainable AI road-risk assessment.',
      'Risk scores, severity levels and confidence indicators.',
      'Route corridor awareness.',
      'Structured AWS Lambda Powertools logging and metrics integration.',
    ],
    techStack: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Python',
      'FastAPI',
      'Pydantic',
      'Leaflet',
      'OpenStreetMap',
      'AWS Lambda Powertools',
      'Mangum',
      'Pytest',
    ],
    demoNote:
      'Currently operates using demo data for fog reports, risk scoring, and route intelligence (no live roadside sensor integration or live AWS CloudWatch/X-Ray deployment).',
    githubUrl: 'https://github.com/2303051050125-crypto/FogSignal',
    githubLabel: 'GitHub Repository',
    liveUrl: 'https://fogsignal-winter-safety.vercel.app/',
    liveLabel: 'Live Demo',
    status: 'Featured • Live Demo',
  },
  {
    id: 'ai-ecommerce-assistant',
    featured: false,
    title:
      'AI-Powered Conversational E-Commerce Assistant & Purchase Management System',
    description:
      'Developed Python and Flask backend services for an AI-enabled shopping application, featuring a product recommendation engine that ranks items based on user requirements and conversational shopping flows for product discovery.',
    techStack: [
      'Python',
      'Flask',
      'AI Integration',
      'Recommendation Systems',
    ],
    githubUrl: 'https://github.com/2303051050125-crypto',
    githubLabel: 'GitHub',
    liveUrl: null,
    liveLabel: 'Demo Unavailable',
    status: null,
  },
  {
    id: 'track-my-career',
    featured: false,
    title: 'TrackMyCareer — Career Management Platform',
    description:
      'A full-stack web platform helping users organize career goals, track skills, and manage job applications through an interactive React.js dashboard powered by a Flask backend.',
    techStack: ['React.js', 'JavaScript', 'Python Flask', 'Vite', 'Tailwind CSS'],
    githubUrl: 'https://github.com/2303051050125-crypto',
    githubLabel: 'GitHub',
    liveUrl: null,
    liveLabel: 'Demo Unavailable',
    status: 'In Development',
  },
  {
    id: 'personal-portfolio',
    featured: false,
    title: 'Personal Portfolio Website',
    description:
      'A responsive developer portfolio built to showcase engineering projects, technical skills, and certifications with smooth interface animations and clean iconography.',
    techStack: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'lucide-react',
    ],
    githubUrl: 'https://github.com/2303051050125-crypto',
    githubLabel: 'GitHub',
    liveUrl: '#top',
    liveLabel: 'Live Site',
    status: null,
  },
];

export const CERTIFICATIONS = [
  {
    id: 'aws-winter-hacks-2026',
    title: 'AWS Winter Hacks 2026 – Certificate of Participation',
    issuer: 'WeMakeDevs × AWS Builder Center',
    meta: 'Issued: 21 December 2026',
    description:
      'Participated in AWS Winter Hacks 2026 and developed FogSignal, an AI-powered winter road safety and fog intelligence platform.',
    badgeType: 'aws',
    category: 'Hackathon Achievement',
    verifyUrl: null,
    verifyLabel: null,
  },
  {
    id: 'aws-cloud-foundations',
    title: 'AWS Academy Graduate - Cloud Foundations',
    issuer: 'AWS Academy',
    meta: '20 hours | Issued: Sep 2025',
    description: null,
    badgeType: 'aws',
    category: 'Certification',
    verifyUrl: 'https://www.credly.com/',
    verifyLabel: 'Verify on Credly',
  },
  {
    id: 'soar-ai',
    title: 'SOAR AI to be Aware',
    issuer: 'Microsoft',
    meta: 'Certificate for Skill Competency | 20 hours, NSQF Level 2 | Issued: Nov 2025',
    description: null,
    badgeType: 'award',
    category: 'Certification',
    verifyUrl: null,
    verifyLabel: null,
  },
];
