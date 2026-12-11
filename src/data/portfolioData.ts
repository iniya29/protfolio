export interface ProjectItem {
  id: 'pathpilot' | 'medbot' | 'campusdesk';
  title: string;
  subtitle: string;
  category: 'Web & Career' | 'AI & Hardware' | 'Academic Systems';
  description: string;
  features: string[];
  technologies: string[];
  repoNote: string;
  demoNote: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  category: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  subtitle?: string;
  issuer: string;
  date: string;
  durationOrType: string;
  summary: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  summary: string;
  items: {
    name: string;
    context: string;
  }[];
}

export const PROFILE = {
  name: 'INIYA N',
  roleHeadline: 'Computer Science Engineering Student | AI & Technology Enthusiast',
  intro:
    "I'm a Computer Science and Engineering student passionate about Artificial Intelligence, Web Development, Cyber Security, and emerging technologies. I enjoy exploring innovative ideas, building digital experiences, participating in technical events, and continuously learning new technologies.",
  location: 'Salem, Tamil Nadu, India',
  email: 'iniyanagarajan2008@gmail.com',
  linkedin: 'https://www.linkedin.com/in/iniya-nagarajan-571874391/',
  github: 'https://github.com/iniya29',
  resumeUrl: '/assets/aistudio/iniya_resumes_9bda20a4.pdf',
  languages: ['Tamil', 'English'],
};

export const CYCLING_ROLES = [
  'AI & Technology Enthusiast',
  'Python Programmer',
  'Web Development Learner',
  'Cyber Security Enthusiast',
  'Innovative Thinker',
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ABOUT_HIGHLIGHTS = [
  {
    label: 'Education',
    value: 'B.E. Computer Science and Engineering',
    detail: 'Knowledge Institute of Technology, Salem (2025 – 2029)',
  },
  {
    label: 'Location',
    value: 'Salem, Tamil Nadu, India',
    detail: 'Open to internships, hackathons, and collaborative builds',
  },
  {
    label: 'Focus',
    value: 'AI, Technology & Innovation',
    detail: 'Exploring Python, Web Development, and Cyber Security',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming',
    summary: 'Building problem-solving foundations and scripting workflows.',
    items: [
      {
        name: 'Python',
        context: 'Core programming logic, problem solving, and AI-oriented exploration',
      },
    ],
  },
  {
    id: 'web',
    category: 'Web Development',
    summary: 'Designing responsive web interfaces and modern digital experiences.',
    items: [
      {
        name: 'HTML',
        context: 'Semantic document structure and accessible page markup',
      },
      {
        name: 'CSS',
        context: 'Responsive layouts, typography, and dark-mode visual systems',
      },
      {
        name: 'JavaScript',
        context: 'Interactive DOM behavior, form validation, and UI state',
      },
      {
        name: 'AI-assisted Website Development',
        context: 'Rapid prototyping and building clean web products with AI tools',
      },
    ],
  },
  {
    id: 'interests',
    category: 'Areas of Interest',
    summary: 'Domains actively explored through internships, hackathons, and workshops.',
    items: [
      {
        name: 'Artificial Intelligence',
        context: 'Intelligent systems, automation concepts, and real-world applications',
      },
      {
        name: 'Cyber Security',
        context: 'Security fundamentals and AI-enabled threat awareness',
      },
      {
        name: 'Web Development',
        context: 'User-centered interfaces, dashboards, and career/academic platforms',
      },
      {
        name: 'Emerging Technologies',
        context: 'Hardware-software integration, IoT concepts, and technical symposia',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pathpilot',
    title: 'PathPilot',
    subtitle: 'Career Guidance & Skill Roadmap Web Application',
    category: 'Web & Career',
    description:
      'PathPilot is a career guidance web application that helps users identify missing skills, explore personalized learning roadmaps, track task completion, and discover relevant internship and job opportunities based on their career interests.',
    features: [
      'Career-based skill analysis',
      'Personalized learning roadmaps',
      'Task completion tracking',
      'Progress dashboard',
      'Internship and job opportunities',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    repoNote:
      'Public repository URL has not been linked yet. Visit github.com/iniya29 or reach out via Contact for project walkthroughs.',
    demoNote:
      'Live deployment URL is pending publication. Preview the interface architecture and core workflow below.',
  },
  {
    id: 'medbot',
    title: 'MEDBOT',
    subtitle: 'Intelligent Pill Dispenser and Patient Assistance System',
    category: 'AI & Hardware',
    description:
      'A smart medicine assistance system designed to support medication management through intelligent dispensing, patient assistance, and automated reminders.',
    features: [
      'Medicine management',
      'Medication reminders',
      'Patient assistance',
      'Smart dispensing concept',
    ],
    technologies: ['Python', 'Flask', 'SQLite', 'OpenCV', 'ESP32'],
    repoNote:
      'Repository link is not publicly published yet. Connect via GitHub (github.com/iniya29) or the Contact form to request details.',
    demoNote:
      'Hardware-assisted prototype concept using Python, Flask, OpenCV, and ESP32; no hosted web demo URL is attached.',
  },
  {
    id: 'campusdesk',
    title: 'CampusDesk',
    subtitle: 'Student Record Management System',
    category: 'Academic Systems',
    description:
      'A student record management platform designed to manage student information, academic performance, and administrative records efficiently.',
    features: [
      'Student record management',
      'Search, update, and delete records',
      'Academic information management',
      'Dashboard interface',
    ],
    technologies: ['Web Dashboard', 'CRUD Record Workflows', 'Academic Data'],
    repoNote:
      'Source repository link is placeholder-pending. Reach out via Contact or view github.com/iniya29 for updates.',
    demoNote:
      'Interactive live demo URL has not been supplied yet. Full system features are documented here.',
  },
];

export const EXPERIENCE_ITEMS = [
  {
    role: 'AI Virtual Internship in Cyber Security with AI',
    organization: 'The AI School / ICT Academy',
    duration: 'June 2026 – July 2026',
    exactSpan: '10 June 2026 to 13 July 2026 · 120 Hours',
    highlights: [
      'Successfully completed a 120-hour AI Virtual Internship in Cyber Security with AI.',
      'Learned foundational concepts across Artificial Intelligence and Cyber Security.',
      'Gained structured exposure to technology-focused learning and applied problem solving.',
    ],
  },
];

export const EDUCATION_ITEMS = [
  {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Knowledge Institute of Technology, Salem',
    duration: '2025 – 2029',
    location: 'Salem, Tamil Nadu, India',
    details:
      'Building core engineering foundations while actively participating in hackathons, paper presentations, technical workshops, and virtual training programs.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'yuva-megathon',
    title: "Yuva Megathon '26",
    organization: 'SRM Institute of Science and Technology, Tiruchirappalli',
    date: 'September 2026',
    category: 'National-Level Hackathon',
    description:
      'Participated in a 36-hour national-level hackathon, collaborating under time constraints to ideate and prototype technology-driven solutions.',
  },
  {
    id: 'kalam-award',
    title: 'Dr. Kalam Young Achiever Award 2026',
    organization: 'World Youth Federation',
    date: 'September 2026',
    category: 'Engineering Recognition',
    description:
      'Received a Certificate of Participation for a project demonstrating an aptitude for engineering and applied innovation.',
  },
  {
    id: 'electric-intelligenz',
    title: 'Electric Intelligenz 2K26',
    organization: 'Mahendra Engineering College',
    date: 'March 2026',
    category: 'Paper Presentation',
    description:
      'Participated in the paper presentation event conducted as part of the Electric Intelligenz 2K26 technical symposium.',
  },
  {
    id: 'tenet-2k26',
    title: 'TENET 2K26',
    organization: 'Intercollegiate Meet',
    date: '2026',
    category: 'Technical Workshop',
    description:
      'Workshop participant exploring emerging technical concepts and hands-on engineering practices at an intercollegiate meet.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-ai-cyber',
    title: 'AI Virtual Internship in Cyber Security with AI',
    subtitle: '120 Hours Completion Certificate',
    issuer: 'The AI School / ICT Academy',
    date: 'July 2026',
    durationOrType: '120 Hours · Virtual Internship',
    summary:
      'Completed a 120-hour virtual internship conducted from 10 June 2026 to 13 July 2026, covering Artificial Intelligence and Cyber Security concepts.',
  },
  {
    id: 'cert-kalam',
    title: 'Dr. Kalam Young Achiever Award 2026',
    subtitle: 'Certificate of Participation',
    issuer: 'World Youth Federation',
    date: 'September 2026',
    durationOrType: 'Project Presentation',
    summary:
      'Awarded Certificate of Participation for presenting an engineering project demonstrating practical problem-solving aptitude.',
  },
  {
    id: 'cert-yuva',
    title: "Yuva Megathon '26",
    subtitle: 'Certificate of Participation',
    issuer: 'SRM Institute of Science and Technology',
    date: 'September 2026',
    durationOrType: '36-Hour National Hackathon',
    summary:
      'Recognized for participating in the 36-hour national-level hackathon held at SRM Institute of Science and Technology, Tiruchirappalli.',
  },
  {
    id: 'cert-electric',
    title: 'Electric Intelligenz 2K26',
    subtitle: 'Paper Presentation Participation Certificate',
    issuer: 'Mahendra Engineering College',
    date: 'March 2026',
    durationOrType: 'Technical Symposium',
    summary:
      'Participated in the technical paper presentation event hosted at Mahendra Engineering College during Electric Intelligenz 2K26.',
  },
];
