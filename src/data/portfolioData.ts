export interface PersonalInfo {
  name: string;
  titles: string[];
  roleTitle: string;
  headline: string;
  status: string;
  bio: string[];
  education: {
    degree: string;
    branch: string;
    status: string;
    yearSemester: string;
  };
  internship: {
    role: string;
    organization: string;
    period: string;
    description: string;
    highlights: string[];
  };
  interests: {
    primary: {
      name: string;
      description: string;
    };
    secondary: {
      name: string;
      description: string;
    };
  };
  contact: {
    email: string;
    location: string;
    github: string;
    linkedin: string;
    resumeUrl: string;
  };
}

export interface SkillCategory {
  title: string;
  badge: string;
  skills: {
    name: string;
    icon?: string;
  }[];
}

export interface Project {
  id: string;
  title: string;
  category: 'Full Stack' | 'AI / Machine Learning' | 'Fintech' | 'Web App';
  description: string;
  tags: string[];
  githubUrl: string;
  demoUrl: string;
  featured?: boolean;
  accentColor?: string;
}

export interface ExperienceItem {
  id: string;
  type: 'experience' | 'education';
  title: string;
  organization: string;
  subtitle: string;
  period: string;
  statusBadge: string;
  description: string;
  bullets: string[];
}

export interface Achievement {
  id: string;
  title: string;
  position: string;
  organizer: string;
  year?: string;
  highlight?: boolean;
  description: string;
  badge: string;
}

export const personalInfo: PersonalInfo = {
  name: "Rohita Sathish",
  titles: [
    "Full Stack Developer",
    "AI/ML Enthusiast",
    "Research Intern at NIELIT"
  ],
  roleTitle: "Full Stack Developer | AI/ML Enthusiast",
  headline: "Building Digital Experiences. Exploring Intelligent Solutions.",
  status: "Open to Internships & Opportunities",
  bio: [
    "I am a Computer Science & Engineering undergraduate passionate about engineering robust, responsive, and aesthetically pleasing web applications, backed by algorithmic and intelligent machine learning systems.",
    "My primary focus lies in Full Stack Development—crafting end-to-end architectures from scalable backend microservices and databases to intuitive, high-performance user interfaces. Simultaneously, I actively explore Artificial Intelligence and Machine Learning to integrate smart capabilities into real-world software.",
    "Currently, I am expanding my domain knowledge as an AIML Research Intern at NIELIT, conducting project research and exploring machine learning methodologies to solve practical computing challenges."
  ],
  education: {
    degree: "Bachelor of Engineering (BE)",
    branch: "Computer Science and Engineering (CSE)",
    status: "Currently in 3rd Year",
    yearSemester: "5th Semester"
  },
  internship: {
    role: "AIML Research Intern",
    organization: "NIELIT",
    period: "Current / Ongoing",
    description: "Engaged in hands-on research and exploration of AI/ML technologies, working on analytical workflows, model exploration, and practical applications of machine learning.",
    highlights: [
      "Exploration of state-of-the-art machine learning algorithms and practical use-cases",
      "Applied research on real-world datasets using Python and scientific ML libraries",
      "Hands-on project development bridging theoretical concepts with intelligent solutions"
    ]
  },
  interests: {
    primary: {
      name: "Full Stack Development",
      description: "Primary Interest — End-to-end web architectures, REST APIs, reactive client applications, state management, and modern component design."
    },
    secondary: {
      name: "Artificial Intelligence & Machine Learning",
      description: "Secondary Interest — Data analysis, predictive models, intelligent agents, and machine learning model integration."
    }
  },
  contact: {
    email: "rohita.sathish@example.com",
    location: "India",
    github: "https://github.com/rohita-sathish",
    linkedin: "https://linkedin.com/in/rohita-sathish",
    resumeUrl: "#resume"
  }
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    badge: "Primary Focus",
    skills: [
      { name: "React.js" },
      { name: "JavaScript (ES6+)" },
      { name: "Tailwind CSS" },
      { name: "HTML5" },
      { name: "CSS3" }
    ]
  },
  {
    title: "Backend Development",
    badge: "Primary Focus",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "Python" },
      { name: "Django" },
      { name: "Spring Boot" }
    ]
  },
  {
    title: "Databases",
    badge: "Data & Storage",
    skills: [
      { name: "MongoDB" },
      { name: "MySQL" },
      { name: "PostgreSQL" }
    ]
  },
  {
    title: "AI & Machine Learning",
    badge: "Secondary Focus",
    skills: [
      { name: "Python" },
      { name: "Pandas" },
      { name: "NumPy" },
      { name: "Scikit-learn" },
      { name: "Machine Learning" },
      { name: "Deep Learning" }
    ]
  },
  {
    title: "Tools & Platforms",
    badge: "DevOps & Workflow",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Google Colab" },
      { name: "Figma" }
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: "hemora",
    title: "Hemora",
    category: "Full Stack",
    description: "A comprehensive digital health solution designed for streamlined data management and intuitive user access. Engineered with modern responsive architecture to ensure security, rapid response times, and accessible interfaces.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com/rohita-sathish/hemora",
    demoUrl: "https://hemora-demo.example.com",
    featured: true,
    accentColor: "from-rose-500/20 to-purple-500/20"
  },
  {
    id: "ecommerce-pharmacy",
    title: "E-Commerce Pharmacy",
    category: "Full Stack",
    description: "Full-stack MERN online pharmacy platform featuring dynamic catalog management, digital cart workflows, secure checkout systems, and organized order monitoring with role-based dashboard views.",
    tags: ["MERN Stack", "React.js", "Express.js", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/rohita-sathish/ecommerce-pharmacy",
    demoUrl: "https://pharmacy-mern.example.com",
    featured: true,
    accentColor: "from-emerald-500/20 to-teal-500/20"
  },
  {
    id: "agroclimate",
    title: "AgroClimate – Crop Prediction",
    category: "AI / Machine Learning",
    description: "Intelligent agricultural assistant leveraging machine learning predictive models to suggest optimal crop varieties and yield expectations based on climatic patterns, soil properties, and weather parameters.",
    tags: ["Python", "Scikit-learn", "Pandas", "NumPy", "Flask / FastAPI"],
    githubUrl: "https://github.com/rohita-sathish/agroclimate-crop-prediction",
    demoUrl: "https://agroclimate.example.com",
    featured: true,
    accentColor: "from-amber-500/20 to-emerald-500/20"
  },
  {
    id: "fintech-tracker",
    title: "Fintech – Finance Tracker",
    category: "Fintech",
    description: "A modern personal finance and expense analytics web application enabling users to categorize financial transactions, track recurring subscriptions, and visualize budget distribution with responsive interactive charts.",
    tags: ["React.js", "Tailwind CSS", "Node.js", "PostgreSQL", "Charts API"],
    githubUrl: "https://github.com/rohita-sathish/fintech-tracker",
    demoUrl: "https://fintech-tracker.example.com",
    featured: false,
    accentColor: "from-blue-500/20 to-indigo-500/20"
  },
  {
    id: "project-report-transparency",
    title: "Project Report Transparency",
    category: "Web App",
    description: "A digital accountability and reporting framework aimed at ensuring transparency across student and collaborative technical submissions, tracking milestones, evaluation logs, and documentation versioning.",
    tags: ["Full Stack", "React.js", "Node.js", "MySQL", "Tailwind CSS"],
    githubUrl: "https://github.com/rohita-sathish/project-report-transparency",
    demoUrl: "https://transparency-report.example.com",
    featured: false,
    accentColor: "from-violet-500/20 to-cyan-500/20"
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: "nielit-internship",
    type: "experience",
    title: "AIML Research Intern",
    organization: "NIELIT (National Institute of Electronics & Information Technology)",
    subtitle: "Research & Development Division",
    period: "Current / Ongoing",
    statusBadge: "Active Internship",
    description: "Engaging in AI/ML technological exploration, applied research methodologies, and building practical algorithmic experiments.",
    bullets: [
      "Conducting exploratory data analysis and model assessment across diverse machine learning problem sets.",
      "Working with scientific computing stacks including Python, NumPy, Pandas, and Scikit-learn.",
      "Synthesizing research findings into reproducible codebases and practical software demonstrations."
    ]
  },
  {
    id: "be-cse-education",
    type: "education",
    title: "Bachelor of Engineering (BE)",
    organization: "Computer Science and Engineering (CSE)",
    subtitle: "Engineering Undergraduate",
    period: "3rd Year | 5th Semester",
    statusBadge: "In Progress",
    description: "Undergoing rigorous core curriculum in computer science theory, algorithms, database systems, software engineering, and web architectures.",
    bullets: [
      "Core Coursework: Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, Software Engineering.",
      "Primary academic and practical emphasis on Full Stack Web Architectures.",
      "Active participant and team lead in competitive hackathons and engineering technical forums."
    ]
  }
];

export const achievementsData: Achievement[] = [
  {
    id: "hackbattel-2026",
    title: "Runner-Up – HackBattel-2026 Hackathon",
    position: "Runner-Up",
    organizer: "VIT Vellore Institution",
    year: "2026",
    highlight: true,
    description: "Secured the Runner-Up title at HackBattel-2026, competing against premier engineering institutions in designing an innovative technological solution under strict time constraints.",
    badge: "Major Accomplishment"
  },
  {
    id: "builtwithai",
    title: "Top 5 Team – BuiltWithAI Hackathon",
    position: "Top 5 Finalist",
    organizer: "Presidency University, Bangalore",
    highlight: false,
    description: "Recognized among the Top 5 Teams for ideating and implementing an intelligent AI-enabled software prototype addressing modern automation needs.",
    badge: "Top 5 Finalist"
  },
  {
    id: "agentverse-travelverse",
    title: "AgentVerse Hackathon",
    position: "Project: TravelVerse AI",
    organizer: "AgentVerse",
    highlight: false,
    description: "Engineered 'TravelVerse AI', an autonomous agent-driven workflow designed to assist in travel itinerary formulation, discovery, and logistical orchestration.",
    badge: "Innovative Agent Solution"
  }
];

