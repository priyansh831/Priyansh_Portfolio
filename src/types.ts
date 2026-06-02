export interface TechBadge {
  name: string;
  color?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  category: "Full-Stack" | "Backend" | "AI/System";
  metrics: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: number; // 0-100 percentage
    icon: string; // lucide icon name
  }[];
}

export interface ExperienceItem {
  id: string;
  year: string;
  role: string;
  company: string;
  description: string[];
  badge?: string;
  tags: string[];
}

export interface AnalyticsSummary {
  database: string;
  totalVisits: number;
  byPage: { page: string; count: number }[];
  recent: {
    path: string;
    userAgent: string;
    timestamp: string;
  }[];
}

export interface SavedContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}
