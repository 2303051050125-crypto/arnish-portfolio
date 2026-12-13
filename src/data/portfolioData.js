export const NAV_LINKS = [
  { label: 'About', href: '#about' },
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
    'I build Python-based backend services, AI-enabled applications, and modern full-stack web experiences with React.js and Flask.',
  bio: 'Computer Science and Engineering undergraduate with hands-on experience developing Python-based backend services and web applications, with a practical focus on AI/ML, Generative AI, and user-focused full-stack solutions.',
  location: 'Vadodara, Gujarat, India',
  email: '2303051050125@paruluniversity.ac.in',
  phone: '+91 7600625504',
  resumeUrl: '/Arnish_Saha_Resume.pdf',
  socials: {
    github: 'https://github.com/arnishsaha',
    linkedin: 'https://www.linkedin.com/in/arnish-saha/',
    leetcode: 'https://leetcode.com/u/arnishsaha/',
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
    skills: ['Python Flask', 'REST API Development'],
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
    id: 'ai-ecommerce-assistant',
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
    githubUrl: 'https://github.com/arnishsaha',
    liveUrl: '#projects',
    status: null,
  },
  {
    id: 'track-my-career',
    title: 'TrackMyCareer — Career Management Platform',
    description:
      'A full-stack web platform helping users organize career goals, track skills, and manage job applications through an interactive React.js dashboard powered by a Flask backend.',
    techStack: ['React.js', 'JavaScript', 'Python Flask', 'Vite', 'Tailwind CSS'],
    githubUrl: 'https://github.com/arnishsaha',
    liveUrl: '#projects',
    status: 'In Development',
  },
  {
    id: 'personal-portfolio',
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
    githubUrl: 'https://github.com/arnishsaha',
    liveUrl: '#top',
    status: null,
  },
];

export const CERTIFICATIONS = [
  {
    id: 'aws-cloud-foundations',
    title: 'AWS Academy Graduate - Cloud Foundations',
    issuer: 'AWS Academy',
    meta: '20 hours | Issued: Sep 2025',
    verifyUrl: 'https://www.credly.com/',
    verifyLabel: 'Verify on Credly',
  },
  {
    id: 'soar-ai',
    title: 'SOAR AI to be Aware',
    issuer: 'Microsoft',
    meta: 'Certificate for Skill Competency | 20 hours, NSQF Level 2 | Issued: Nov 2025',
    verifyUrl: null,
    verifyLabel: null,
  },
];
