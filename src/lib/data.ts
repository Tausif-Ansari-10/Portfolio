import type { Experience, FAQItem, Project, Skill } from '../types';
import config from './config';

export const portfolioData = {
  name: 'Tausif Ansari',
  role: 'Full Stack Developer',
  taglines: [
    'Full Stack Developer',
    'MERN Stack Engineer',
    'React.js Developer',
    'Node.js Engineer',
  ],
  email: 't.ansari85112@gmail.com',
  phone: '+91 7990232223',
  github: config.github,
  linkedin: config.linkedin,
  location: 'Surat, Gujarat, India',
  flag: 'IN',
  timezone: 'IST (UTC+5:30)',
  available: true,
  stack: 'MERN | Next.js | TypeScript',
  status: 'Open for Hire',
  resume: config.resume,
  bio: 'Full Stack Developer focused on fast, scalable web products. I work across modern frontend systems, production-ready backends, and user experiences that feel polished without sacrificing performance.',
  education: {
    degree: 'Bachelor of Computer Science and Engineering',
    institution: 'Bhagwan Mahavir University, Surat',
    cgpa: '8.81/10',
    year: '2021 - 2025',
  },
  stats: [
    { label: 'Year Experience', value: '1+' },
    { label: 'Projects Built', value: '5+' },
    { label: 'CGPA', value: '8.81' },
  ],
  codeSnippet: `const developer = {
  name: "Tausif Ansari",
  stack: "MERN | Next.js | TypeScript",
  status: "Open to New Opportunities",
  passion: true
};`,
};

export const skillsData: Record<string, Skill[]> = {
  Frontend: [
    {
      name: 'React.js',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      level: 90,
      years: 1,
    },
    {
      name: 'Next.js',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
      level: 90,
      years: 1,
    },
    {
      name: 'TypeScript',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
      level: 90,
      years: 1,
    },
    {
      name: 'JavaScript',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
      level: 95,
      years: 1,
    },
    {
      name: 'Tailwind CSS',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
      level: 90,
      years: 1,
    },
    {
      name: 'HTML5',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
      level: 95,
      years: 2,
    },
    {
      name: 'CSS3',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
      level: 90,
      years: 2,
    },
    { name: 'GSAP', icon: '/icons/gsap.svg', level: 75, years: 1 },
    {
      name: 'Bootstrap',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
      level: 90,
      years: 2,
    },
  ],
  Backend: [
    {
      name: 'Node.js',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
      level: 85,
      years: 1.5,
    },
    { name: 'Express.js', icon: '/icons/express.svg', level: 85, years: 1.5 },
    {
      name: 'NestJS',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg',
      level: 70,
      years: 0.5,
    },
    { name: 'REST API', icon: '/icons/rest-api.svg', level: 90, years: 1.5 },
  ],
  Database: [
    {
      name: 'MongoDB',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
      level: 85,
      years: 1.5,
    },
    {
      name: 'MySQL',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
      level: 85,
      years: 1,
    },
  ],
  Tools: [
    {
      name: 'Git',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
      level: 90,
      years: 2,
    },
    { name: 'GitHub', icon: '/icons/github.svg', level: 90, years: 2 },
    {
      name: 'Postman',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg',
      level: 90,
      years: 1.5,
    },
  ],
};

export const projectsData: Project[] = [
  {
    id: 1,
    title: 'SMC Web Portal',
    description:
      'A school management platform for scheduling meetings, tracking roles, and organizing records with a practical full stack architecture.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
    category: 'Full Stack',
    status: 'completed',
    github: config.project1Github,
    live: null,
    image: '/assets/smc-portal-preview.svg',
    featured: true,
  },
  {
    id: 2,
    title: 'Portfolio',
    description:
      'A premium developer portfolio built with Next.js 16, strong SEO foundations, fast loading patterns, and polished interaction design.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Sonner'],
    category: 'Full Stack',
    status: 'completed',
    github: config.project2Github,
    live: config.project2Live || null,
    image: '/assets/portfolio-preview.svg',
    featured: true,
  },
];

export const experienceData: Experience[] = [
  {
    id: 1,
    title: 'Jr. Full Stack Developer',
    company: 'Knovator Technologies Pvt Ltd',
    companyUrl: config.knovator || null,
    type: 'full-time',
    period: 'Nov 2025 - Present',
    location: 'Surat, Gujarat, India',
    current: true,
    description: [
      'Builds production-focused MERN stack features for high-performance web applications.',
      'Develops scalable REST APIs and backend modules with Node.js and NestJS.',
      'Collaborates on modern frontend systems using React.js and Next.js.',
      'Ships responsive and interactive UI work for client-facing portals.',
    ],
    tech: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'NestJS', 'MongoDB', 'MySQL'],
  },
  {
    id: 2,
    title: 'Full Stack Developer Intern',
    company: 'Knovator Technologies Pvt Ltd',
    companyUrl: config.knovator || null,
    type: 'internship',
    period: 'Apr 2025 - Oct 2025',
    location: 'Surat, Gujarat, India',
    current: false,
    description: [
      'Completed a six-month internship focused on real-world MERN stack delivery.',
      'Improved backend workflows using Express.js and MySQL.',
      'Contributed to frontend development for internal tools built with Next.js.',
    ],
    tech: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MySQL', 'Git'],
  },
  {
    id: 3,
    title: 'MERN Stack Developer Intern',
    company: 'We Clocks Technology',
    companyUrl: null,
    type: 'internship',
    period: 'Jan 2025 - Apr 2025',
    location: 'Surat, Gujarat, India',
    current: false,
    description: [
      'Completed three months of MERN stack training and project work.',
      'Built CRUD applications and learned core NoSQL data modeling patterns.',
      'Took part in agile meetings and regular code reviews.',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
  },
  {
    id: 4,
    title: 'B.Tech in Computer Science',
    company: 'Bhagwan Mahavir University',
    companyUrl: null,
    type: 'education',
    period: '2021 - 2025',
    location: 'Surat, Gujarat, India',
    current: false,
    completed: true,
    description: [
      "Graduated with a Bachelor's degree in Computer Science and Engineering and an 8.81 CGPA.",
      'Maintained strong academic performance throughout the degree program.',
      'Focused final-year work on full stack web development.',
      'Qualified for Smart India Hackathon internal rounds.',
    ],
    tech: ['Computer Science', 'Software Engineering', 'MERN Stack'],
  },
];

export const faqData: FAQItem[] = [
  {
    q: "What is Tausif's primary expertise?",
    a: 'Tausif is a Full Stack Developer focused on the MERN stack, Next.js, scalable backend systems, and polished frontend experiences built for production use.',
  },
  {
    q: 'What projects has Tausif built?',
    a: "Tausif has built full stack products including the SMC Web Portal and this modern portfolio, with work spanning React.js, Next.js, Node.js, MySQL, and strong UI performance optimization.",
  },
  {
    q: 'Is Tausif available for hire or freelance work?',
    a: 'Yes. Tausif is open to full-time engineering roles and selective freelance projects involving product UI, frontend modernization, or full stack web development.',
  },
  {
    q: "What is Tausif's educational background?",
    a: 'Tausif completed a Bachelor of Computer Science and Engineering from Bhagwan Mahavir University in Surat with a final CGPA of 8.81 out of 10.',
  },
  {
    q: 'How can I get in touch with Tausif?',
    a: 'The fastest option is the contact form on this site. You can also reach out directly by email for project discussions, collaborations, or role opportunities.',
  },
];
