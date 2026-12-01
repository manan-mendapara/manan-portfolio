export type SkillCategory = 'languages' | 'frameworks' | 'databases';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  categoryLabel: string;
  summary: string;
  usedIn: string[];
}

export type ProjectCategory = 'rest-api' | 'realtime';

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  stackLabel: string;
  category: ProjectCategory;
  categoryLabel: string;
  githubUrl: string;
  summary: string;
  highlights: string[];
  architecture: {
    frontend: string;
    backend: string;
    database: string;
    securityAndValidation: string;
  };
  technologies: string[];
  previewType: 'drivesphere' | 'chatspace';
}

export interface StackLayer {
  id: string;
  layer: string;
  tools: string;
  focus: string;
  details: string;
  appliedIn: string[];
}

export interface WorkshopItem {
  id: string;
  title: string;
  type: string;
  points: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  domain: string;
  description: string;
}

export const RESUME_PDF_PATH = '/assets/aistudio/Manan_Mendapara_CV_479b5961.pdf';

export const PROFILE = {
  name: 'Manan Mendapara',
  role: 'Computer Science & IT Student',
  headline: 'Building practical full-stack web applications.',
  location: 'Ahmedabad, Gujarat',
  phone: '+91 9023060441',
  phoneHref: 'tel:+919023060441',
  email: 'mananmendapara13@gmail.com',
  githubHandle: 'manan-mendapara',
  githubUrl: 'https://github.com/manan-mendapara',
  linkedinHandle: 'manan-mendapara',
  linkedinUrl: 'https://www.linkedin.com/in/manan-mendapara',
  bioPrimary:
    'Computer Science student with a strong interest in web development and software engineering, with hands-on experience using React.js, Node.js, Express.js, and MongoDB through personal projects.',
  bioSecondary:
    'Currently strengthening problem-solving skills through Data Structures and Algorithms while building practical full-stack applications.',
  metrics: [
    { value: '7.56', label: 'CGPA at Silver Oak University' },
    { value: '2024 – Present', label: 'Bachelors in CS & IT' },
    { value: 'MERN', label: 'React, Node, Express & MongoDB' },
    { value: '2 Full-Stack', label: 'End-to-End Web Applications' },
  ],
};

export const STACK_LAYERS: StackLayer[] = [
  {
    id: 'frontend',
    layer: '01. Frontend Interface',
    tools: 'React.js · JavaScript · Responsive CSS',
    focus: 'Component-driven responsive UIs',
    details:
      'Builds clean, responsive user interfaces supporting real-time messaging layouts, automotive catalog browsing, search, filters, and variant exploration.',
    appliedIn: ['DriveSphere', 'Chat-Space'],
  },
  {
    id: 'backend',
    layer: '02. Backend & APIs',
    tools: 'Node.js · Express.js · REST Architecture',
    focus: 'Structured APIs & authentication',
    details:
      'Designs RESTful backend endpoints for car inventory data, user management, secure authentication, request validation, and real-time user connectivity.',
    appliedIn: ['DriveSphere', 'Chat-Space'],
  },
  {
    id: 'data',
    layer: '03. Data & Persistence',
    tools: 'MongoDB · SQL',
    focus: 'Scalable schema & data management',
    details:
      'Implements structured database integration and scalable application data models across NoSQL document stores and relational SQL foundations.',
    appliedIn: ['DriveSphere', 'Chat-Space'],
  },
  {
    id: 'fundamentals',
    layer: '04. Core Problem Solving',
    tools: 'JavaScript · Python · DSA',
    focus: 'Algorithmic thinking & clean code',
    details:
      'Actively strengthening core software engineering fundamentals through Data Structures and Algorithms, inter-college hackathons, and security CTF workshops.',
    appliedIn: ['Mini-Hackathon', 'Ethical Hacking Workshop'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'drivesphere',
    indexLabel: '01',
    title: 'DriveSphere',
    subtitle: 'Full-Stack Automotive Discovery Platform',
    stackLabel: 'MERN Stack · React.js · Node.js · Express.js · MongoDB',
    category: 'rest-api',
    categoryLabel: 'Full-Stack Web & REST APIs',
    githubUrl: 'https://github.com/manan-mendapara',
    summary:
      'A full-stack car web application built with React.js, Node.js, Express.js, and MongoDB for browsing vehicles, exploring variants, and managing automotive records through a structured RESTful architecture.',
    highlights: [
      'Developed a responsive frontend for car browsing, search, filters, and variants.',
      'Built a RESTful backend with APIs for car data, user management, authentication, and application functionality.',
      'Implemented database integration, API communication, validation, and structured backend architecture for scalable data management.',
      'Designed a clean, responsive UI for a smooth automotive user experience.',
    ],
    architecture: {
      frontend:
        'Responsive React.js interface featuring multi-criteria vehicle search, instant filtering, and structured variant comparisons across desktop and mobile viewports.',
      backend:
        'Modular Node.js and Express.js REST API layer organizing routes and controllers for automotive catalog endpoints and user account flows.',
      database:
        'MongoDB collections modeling vehicle listings, trim variants, and user records with structured queries for scalable data management.',
      securityAndValidation:
        'Request validation and user authentication flows safeguarding user management and application functionality.',
    },
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    previewType: 'drivesphere',
  },
  {
    id: 'chat-space',
    indexLabel: '02',
    title: 'Chat-Space',
    subtitle: 'Real-Time Instant Messaging Platform',
    stackLabel: 'MERN Stack · Real-Time Communication · Secure Auth',
    category: 'realtime',
    categoryLabel: 'Real-Time Messaging',
    githubUrl: 'https://github.com/manan-mendapara',
    summary:
      'A real-time communication platform designed for seamless, instant messaging, enabling users to connect and exchange messages through a clean, responsive interface backed by a scalable MERN architecture.',
    highlights: [
      'Designed for seamless, instant messaging allowing users to connect and exchange messages effortlessly.',
      'Built with the MERN stack, focusing on real-time communication, secure authentication, and a scalable backend architecture.',
      'Combines instant messaging, user connectivity, and a clean interface within a scalable application structure.',
    ],
    architecture: {
      frontend:
        'Clean, responsive React.js chat workspace built for rapid message exchange, clear conversation readability, and smooth mobile adaptability.',
      backend:
        'Express.js and Node.js backend focused on real-time message delivery, user connectivity, and scalable session handling.',
      database:
        'MongoDB persistence storing user profiles, conversations, and message history for reliable synchronization.',
      securityAndValidation:
        'Secure user authentication ensuring protected account access and trustworthy peer-to-peer communication.',
    },
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    previewType: 'chatspace',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'languages',
    categoryLabel: 'Programming Language',
    summary: 'Primary language across full-stack frontend interfaces, REST APIs, and asynchronous application logic.',
    usedIn: ['DriveSphere', 'Chat-Space'],
  },
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    categoryLabel: 'Programming Language',
    summary: 'Applied for problem-solving, Data Structures and Algorithms practice, and technical scripting.',
    usedIn: ['DSA Practice', 'Academic Coursework'],
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'frameworks',
    categoryLabel: 'Framework & Library',
    summary: 'Component-based architecture for responsive interfaces, interactive filtering, and messaging views.',
    usedIn: ['DriveSphere', 'Chat-Space'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'frameworks',
    categoryLabel: 'Runtime & Framework',
    summary: 'Server-side JavaScript runtime powering scalable backend services and real-time communication.',
    usedIn: ['DriveSphere', 'Chat-Space'],
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    category: 'frameworks',
    categoryLabel: 'Framework & Library',
    summary: 'Structured RESTful routing, middleware validation, authentication workflows, and API orchestration.',
    usedIn: ['DriveSphere', 'Chat-Space'],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'databases',
    categoryLabel: 'Database',
    summary: 'Document-oriented database integration for flexible automotive variants, users, and chat persistence.',
    usedIn: ['DriveSphere', 'Chat-Space'],
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'databases',
    categoryLabel: 'Database',
    summary: 'Relational querying, structured schema design, and foundational database management concepts.',
    usedIn: ['Computer Science & IT Curriculum'],
  },
];

export const EDUCATION = {
  institution: 'Silver Oak University',
  degree: 'Bachelors in Computer Science & Information Technology',
  period: '2024 – Present',
  location: 'Ahmedabad, Gujarat',
  cgpa: '7.56',
  focus:
    'Building strong foundations in Computer Science, Data Structures & Algorithms, database systems, and full-stack software engineering.',
};

export const WORKSHOPS: WorkshopItem[] = [
  {
    id: 'ethical-hacking',
    title: 'Ethical Hacking Workshop',
    type: 'Cybersecurity & CTF',
    points: [
      'Learned ethical hacking concepts through Capture the Flag (CTF) challenges and the basics of cyberattacks.',
      'Explored cybersecurity threats, the Dark Web, and safe methods of accessing and navigating it.',
    ],
  },
  {
    id: 'mini-hackathon',
    title: 'Mini-Hackathon (Inter-College)',
    type: 'Team Engineering Sprint',
    points: [
      'Participated in a mini-hackathon and collaborated with a team to build a solution within a limited time.',
      'Applied problem-solving, teamwork, and development skills to create and present the project.',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'volleyball',
    title: 'Volleyball',
    domain: 'Competitive Athletics',
    description:
      'Actively participated in volleyball competitions, developing teamwork, coordination, and leadership skills.',
  },
  {
    id: 'nss',
    title: 'NSS',
    domain: 'Community & Social Service',
    description:
      'Actively participated in social and community service activities, contributing to community development and social awareness.',
  },
  {
    id: 'ncc',
    title: 'NCC',
    domain: 'Discipline & Leadership',
    description:
      'Actively participated in NCC activities, developing discipline, teamwork, responsibility, and a strong sense of commitment.',
  },
];
