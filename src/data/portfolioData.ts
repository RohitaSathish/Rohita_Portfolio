export interface PersonalInfo {
  name: string;
  phone: string;
  email: string;
  titles: string[];
  roleTitle: string;
  headline: string;
  status: string;
  bio: string[];
  education: {
    institution: string;
    degree: string;
    branch: string;
    cgpa: string;
    batch: string;
    yearSemester: string;
    schooling: {
      name: string;
      percentage: string;
      batch: string;
    }[];
  };
  internships: {
    role: string;
    organization: string;
    period: string;
    description: string;
    highlights: string[];
  }[];
  codingProfiles: {
    platform: string;
    stat: string;
  }[];
  certifications: {
    title: string;
    issuer: string;
    year: string;
  }[];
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
    phone: string;
    email: string;
    location: string;
    github: string;
    linkedin: string;
    resumePdf: string;
  };
}

export interface SkillCategory {
  title: string;
  badge: string;
  skills: {
    name: string;
  }[];
}

export interface Project {
  id: string;
  title: string;
  category: 'Full Stack' | 'AI / Machine Learning' | 'Web App';
  year: string;
  techStack: string;
  description: string;
  tags: string[];
  githubUrl: string;
  demoUrl: string;
  featured?: boolean;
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
  name: "Rohita S",
  phone: "+91 9080214005",
  email: "rohita.s2024cse@sece.ac.in",
  titles: [
    "Full Stack Developer",
    "AI/ML Enthusiast",
    "Research Intern at NIELIT Calicut"
  ],
  roleTitle: "Full Stack Developer | AI/ML Enthusiast",
  headline: "Building Digital Experiences. Exploring Intelligent Solutions.",
  status: "Open to Internships & Opportunities",
  bio: [
    "I am a Computer Science & Engineering undergraduate at Sri Eshwar College of Engineering, passionate about engineering robust, responsive, and high-performance web applications combined with intelligent machine learning systems.",
    "My primary focus is Full Stack Development—building end-to-end architectures from scalable RESTful APIs, JWT-secured authentication, and relational/document databases to intuitive user interfaces. Concurrently, I actively explore Artificial Intelligence and Multi-Agent AI systems.",
    "Currently, I am working as a Research Intern in AIML at NIELIT Calicut, conducting research involving literature reviews, research gap identification, model development, and experimental evaluations targeted for IEEE publication."
  ],
  education: {
    institution: "Sri Eshwar College of Engineering",
    degree: "Bachelor of Engineering (BE)",
    branch: "Computer Science and Engineering (CSE)",
    cgpa: "7.22 (IVth-sem)",
    batch: "2024 - 2028",
    yearSemester: "3rd Year | 5th Semester",
    schooling: [
      {
        name: "Honey Bunch Senior Secondary School",
        percentage: "65%",
        batch: "2022 - 2024"
      },
      {
        name: "Honey Bunch Senior Secondary School",
        percentage: "73%",
        batch: "2021 - 2022"
      }
    ]
  },
  internships: [
    {
      role: "Research Intern – AIML",
      organization: "NIELIT Calicut",
      period: "November 2026 – Present",
      description: "Working on an AI/ML-based research project involving literature review, research gap identification, model development, and experimental evaluation. Preparing a research paper based on the project outcomes, targeting IEEE publication.",
      highlights: [
        "Conducting in-depth literature review and research gap identification in AIML",
        "Developing experimental models and evaluating performance benchmarks",
        "Authoring an academic research paper targeted for IEEE publication"
      ]
    },
    {
      role: "Full Stack MERN Intern",
      organization: "Web Development Division",
      period: "Completed",
      description: "Built and deployed a full-stack web application using the MERN stack (React, Node.js, Express, MongoDB) with secure JWT-based authentication. Handled end-to-end API development, seamless frontend–backend integration, and production deployment on Render.",
      highlights: [
        "End-to-end RESTful API development and JWT-based authentication",
        "Seamless frontend-to-backend integration with React.js and responsive UI design",
        "Database modeling with MongoDB & SQL, and production build deployment on Render"
      ]
    }
  ],
  codingProfiles: [
    {
      platform: "LeetCode",
      stat: "Solved 100+ problems"
    },
    {
      platform: "SkillRack",
      stat: "Solved 1150+ problems | 455+ Bronzes"
    }
  ],
  certifications: [
    {
      title: "Thinking Prime",
      issuer: "NPTEL",
      year: "2026"
    },
    {
      title: "Certificate for the Completion of C++ Training",
      issuer: "IIT Bombay",
      year: "2025"
    },
    {
      title: "Certificate for the Completion of C Training",
      issuer: "IIT Bombay",
      year: "2025"
    },
    {
      title: "Introduction to Java",
      issuer: "Sololearn",
      year: "2025"
    },
    {
      title: "Mastering Data Structures and Algorithms Using C and C++",
      issuer: "Udemy",
      year: "2025"
    }
  ],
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
    phone: "9080214005",
    email: "rohita.s2024cse@sece.ac.in",
    location: "Tamil Nadu, India",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    resumePdf: "/Rohita_Sathish_Resume.pdf"
  }
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    badge: "Languages",
    skills: [
      { name: "C" },
      { name: "JavaScript" },
      { name: "JAVA" },
      { name: "HTML" },
      { name: "Tailwind CSS" }
    ]
  },
  {
    title: "Web Technologies",
    badge: "Primary Focus",
    skills: [
      { name: "ReactJS" },
      { name: "NodeJS" },
      { name: "Express.js" },
      { name: "RESTful APIs" },
      { name: "JWT Authentication" }
    ]
  },
  {
    title: "Core CS Concepts",
    badge: "Foundations",
    skills: [
      { name: "Data Structures & Algorithms" },
      { name: "OOPS" },
      { name: "DBMS" }
    ]
  },
  {
    title: "Databases",
    badge: "Data & Storage",
    skills: [
      { name: "MongoDB" },
      { name: "MySQL" },
      { name: "SQL" }
    ]
  },
  {
    title: "AI / Machine Learning",
    badge: "Secondary Focus",
    skills: [
      { name: "Python" },
      { name: "Machine Learning" },
      { name: "Multi-Agent AI" },
      { name: "Generative AI & LLMs" },
      { name: "Pandas & Scikit-learn" }
    ]
  },
  {
    title: "Tools & Platforms",
    badge: "Workflow & Cloud",
    skills: [
      { name: "VSCode" },
      { name: "GitHub & Git" },
      { name: "Render" },
      { name: "Vercel" },
      { name: "Canva" },
      { name: "Excel" }
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: "thermo-trace",
    title: "Thermo Trace",
    category: "Full Stack",
    year: "2026",
    techStack: "Node.js, Express.js, SQL",
    description: "AI-powered thermal monitoring and analysis platform designed to track temperature variations and identify potential thermal anomalies. It provides intelligent insights from real-time thermal data to support proactive monitoring and improve system safety and efficiency.",
    tags: ["Node.js", "Express.js", "SQL", "Thermal Analytics", "Real-Time Monitoring"],
    githubUrl: "https://github.com",
    demoUrl: "#",
    featured: true
  },
  {
    id: "travelverse-ai",
    title: "TravelVerse AI",
    category: "AI / Machine Learning",
    year: "2026",
    techStack: "Python, Generative AI, Multi-Agent AI, LLMs, APIs, MongoDB",
    description: "AI-powered travel planning platform that uses multiple specialized AI agents to research destinations, plan personalized itineraries, and provide travel recommendations based on user preferences, budget, and duration. The system demonstrates agent-to-agent coordination for intelligent and context-aware travel assistance.",
    tags: ["Python", "Generative AI", "Multi-Agent AI", "LLMs", "MongoDB", "APIs"],
    githubUrl: "https://github.com",
    demoUrl: "#",
    featured: true
  },
  {
    id: "agroclimate",
    title: "AgroClimate — Crop Climate Impact Prediction",
    category: "AI / Machine Learning",
    year: "2025",
    techStack: "Python, Machine Learning, Pandas, Scikit-learn",
    description: "Machine learning-based platform that analyzes climate and agricultural data to predict the impact of climatic conditions on crops. It processes environmental factors and historical agricultural data to generate insights that support better crop planning and decision-making.",
    tags: ["Python", "Machine Learning", "Pandas", "Scikit-learn", "Predictive Analytics"],
    githubUrl: "https://github.com",
    demoUrl: "#",
    featured: true
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: "nielit-internship",
    type: "experience",
    title: "Research Intern – AIML",
    organization: "NIELIT Calicut",
    subtitle: "AI/ML Research Division",
    period: "November 2026 – Present",
    statusBadge: "Active Research Role",
    description: "Working on an AI/ML-based research project involving literature review, research gap identification, model development, and experimental evaluation.",
    bullets: [
      "Literature review and research gap identification in cutting-edge AI/ML domains.",
      "Model development and experimental evaluation of performance metrics.",
      "Preparing a comprehensive research paper based on project outcomes, targeting IEEE publication."
    ]
  },
  {
    id: "mern-internship",
    type: "experience",
    title: "Full Stack MERN Intern",
    organization: "Web Development",
    subtitle: "MERN Stack Application Development",
    period: "Completed",
    statusBadge: "Production Project",
    description: "Built and deployed a full-stack web application using the MERN stack with secure JWT-based authentication.",
    bullets: [
      "Built end-to-end API development and seamless frontend–backend integration using React.js and Node.js.",
      "Implemented secure JWT authentication and user session management.",
      "Configured database architectures with MongoDB & SQL, and orchestrated production deployment on Render."
    ]
  },
  {
    id: "college-education",
    type: "education",
    title: "Bachelor of Engineering (BE)",
    organization: "Sri Eshwar College of Engineering",
    subtitle: "Computer Science and Engineering (CSE)",
    period: "2024 – 2028 | 7.22 CGPA (IVth-sem)",
    statusBadge: "3rd Year | 5th Sem",
    description: "Pursuing Bachelor of Engineering in Computer Science and Engineering with rigorous academic grounding in core computing subjects.",
    bullets: [
      "Academic Performance: 7.22 CGPA through the 4th semester.",
      "Core Coursework: Data Structures & Algorithms, Object-Oriented Programming (OOPS), Database Management Systems (DBMS).",
      "Competitive Coding: 100+ LeetCode problems solved, 1150+ SkillRack problems solved with 455+ Bronzes."
    ]
  }
];

export const achievementsData: Achievement[] = [
  {
    id: "hackbattle-26",
    title: "Hackbattle 26 - Runners (350+ teams)",
    position: "Runners-Up",
    organizer: "VIT Vellore",
    year: "2026",
    highlight: true,
    description: "Secured Runners-Up place among 350+ competing teams at Hackbattle 26, showcasing high-caliber technical execution, rapid prototyping, and engineering architecture.",
    badge: "Runners-Up (350+ Teams)"
  },
  {
    id: "build-with-ai",
    title: "Top 25 in Build with AI Hackathon",
    position: "Top 25 Team",
    organizer: "Presidency University",
    year: "2026",
    highlight: false,
    description: "Ranked among the Top 25 Teams at the Build with AI hackathon presented by Presidency University for developing an innovative artificial intelligence prototype.",
    badge: "Top 25 Finalist"
  }
];
