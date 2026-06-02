import { Project, SkillCategory, ExperienceItem } from "./types";

export const DEVELOPER_PROFILE = {
  name: "Priyansh Garg",
  title: "Full-Stack Engineer & Problem Solver",
  email: "priyanshg753@gmail.com",
  githubUrl: "https://github.com/priyansh831", // Custom GitHub from the resume
  linkedinUrl: "https://linkedin.com/in/priyansh-garg",
  resumeUrl: "#", // Smooth anchor link or download trigger
  tagline: "Building beautiful, privacy-centric emergency routes & responsive web architectures.",
  aboutText: "I am a B.Tech Computer Science student at GLA University with a solid CGPA of 7.01. I specialize in the MERN stack, integrating smart services like Gemini AI and creating high-performance, real-time client systems. As a national finalist in algorithmic challenges, I focus on scalable logic, privacy, and exceptional UX.",
};

export const PROJECTS: Project[] = [
  {
    id: "smart-vehicle-tag",
    title: "Smart Vehicle Tag System",
    subtitle: "MERN & Gemini AI Emergency Contact System",
    problem: "When vehicles block traffic, observers need to alert owners immediately without compromising the owner's phone number or privacy on visible windshield stickers.",
    solution: "A web system generating unique encrypted QR codes for car dashboards. Passersby scan the QR code to instantly send categorized, translated SMS alerts to owner terminals while keeping real numbers completely anonymous.",
    description: "Built with the MERN stack. Features deep integration with the Gemini AI API to automate real-time vehicle damage estimation and handle multilingual message transitions, alongside high-efficiency cryptographic hashes for owner lookup.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini AI", "QR Code Generation", "Mongoose"],
    liveUrl: "https://github.com/priyansh831/Smart-Tag-Project.git",
    githubUrl: "https://github.com/priyansh831/Smart-Tag-Project.git",
    category: "AI/System",
    metrics: ["100% Owner Anonymity", "Instant Alert Routing", "Automated Damage Analytics"],
  },
  {
    id: "weather-forecasting",
    title: "React Weather Application",
    subtitle: "Real-time Forecasting Engine",
    problem: "General weather dashboards frequently suffer from high-latency searches, heavy state representations, and poor responsiveness under slow networks.",
    solution: "A dynamic weather forecasting client routing REST payloads from OpenWeatherMap, managing optimized client states using React hooks to maintain a swift and consistent user interface.",
    description: "Highly interactive React weather platform. Engineered modular search layouts, dynamic contextual card styles reflecting index metrics, and debounced request streams to prevent duplicate API costs.",
    techStack: ["React.js", "Tailwind CSS", "OpenWeatherMap API", "JavaScript", "React Hooks"],
    liveUrl: "https://github.com/priyansh831/Weather-Forecasting-Website.git",
    githubUrl: "https://github.com/priyansh831/Weather-Forecasting-Website.git",
    category: "Full-Stack",
    metrics: ["Debounced Search Hooks", "Dynamic UV & Wind Indexes", "Modular Weather Cards"],
  },
  {
    id: "personal-portfolio",
    title: "Personal Portfolio System",
    subtitle: "Interactive Performance Hub",
    problem: "Developers frequently serve heavy, high-churn portfolio sites that load slowly and fail to showcase live database operations or interactive mock environments.",
    solution: "A lightweight, beautiful, responsive showcase engineered with high-contrast layouts, custom micro-interactions, complete sandbox simulators, and a live REST API guestbook inspector.",
    description: "Custom styled with Inter and JetBrains Mono. Provides interactive terminals, matrix digital rain effects, simulated background resource usage widgets, and reactive mail pathways.",
    techStack: ["React.js", "Tailwind CSS", "TypeScript", "motion", "Lucide Icons"],
    liveUrl: "https://priyansh-portfolio-123.netlify.app/",
    githubUrl: "https://github.com/priyansh831/Weather-Forecasting-Website.git",
    category: "AI/System",
    metrics: ["Fluid Layout Transitions", "Live Database Inbox Viewer", "Complete Adaptive Scale"],
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    description: "Core communication syntax and scripting frameworks.",
    skills: [
      { name: "JavaScript", level: 92, icon: "Code2" },
      { name: "HTML5 & CSS3", level: 95, icon: "Layout" },
      { name: "SQL", level: 88, icon: "Database" },
      { name: "Java", level: 85, icon: "Globe" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    description: "Modern modular structures and database connection suites.",
    skills: [
      { name: "React.js", level: 93, icon: "Cpu" },
      { name: "Node.js", level: 90, icon: "Server" },
      { name: "Express", level: 91, icon: "Network" },
      { name: "Angular", level: 80, icon: "Layers" }, // Infosys Springboard Certified
    ],
  },
  {
    title: "Tools, Basics & Soft Skills",
    description: "Version control, algorithms, and collaborative professional leadership.",
    skills: [
      { name: "Data Structures & Algos", level: 90, icon: "Shield" },
      { name: "Git & GitHub", level: 92, icon: "Github" },
      { name: "DBMS / Mongoose", level: 87, icon: "Database" },
      { name: "Effective Communication", level: 95, icon: "Sparkles" },
    ],
  },
];

export const TIMELINE_EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-infosys",
    year: "2024",
    role: "Angular Stack Trainee",
    company: "Infosys Springboard 7.0",
    badge: "Certified Developer",
    description: [
      "Engaged in an intensive training program covering the full Angular application lifecycle and component-based architecture.",
      "Mastered robust client state management and deep TypeScript integration to assemble scalable, enterprise-facing client solutions.",
      "Certified in standard corporate development structures, responsive layout trees, and high-efficiency model routing."
    ],
    tags: ["Angular", "TypeScript", "State Management", "Lifecycle Architecture"],
  },
  {
    id: "exp-3skill",
    year: "2023",
    role: "Web Development Intern",
    company: "3Skill Training",
    badge: "ID: ID-INTERN260498",
    description: [
      "Completed a comprehensive two-month intensive internship prioritizing practical, professional web development skills and project-based paradigms.",
      "Collaborated on modern team-wide tasks aligned with standard industry requirements to deliver fully functional, high-density web systems.",
      "Applied core computer science and UI design rules to standard production-ready client scenarios."
    ],
    tags: ["React.js", "Web Development", "Asynchronous Operations", "Collaboration"],
  },
  {
    id: "exp-metacode",
    year: "2025",
    role: "MetaCode National Finalist",
    company: "IIT Kharagpur (COMPOSIT)",
    badge: "Honored Finalist",
    description: [
      "Shortlisted and competed directly in the prestigious high-pressure MetaCode challenge hosted by IIT Kharagpur COMPOSIT.",
      "Engaged in competitive algorithmic problem solving alongside top-tier national technical talent.",
      "Successfully translated complex data concepts into highly optimized solutions under strict time-boxed environments."
    ],
    tags: ["Competitive Programming", "Advanced Algorithms", "Bit Manipulations", "Time Complexity Optimization"],
  },
  {
    id: "exp-green-bharat",
    year: "2024",
    role: "National Shortlisted Innovator",
    company: "Microsoft Hack For Green Bharat",
    badge: "System Innovator",
    description: [
      "Secured a shortlisted rank under the national Microsoft Hackathon framework for delivering highly sustainable ecosystem tools.",
      "Engineered clean carbon footprint tracking models and responsive map systems to visualize air metrics.",
      "Acquired profound system modeling guidance, optimizing both server pipelines and structured database indexes."
    ],
    tags: ["Green Tech", "Microsoft Green Bharat", "Systems Modularity", "Ecosystem Platforms"],
  }
];
