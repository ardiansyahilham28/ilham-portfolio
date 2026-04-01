export const siteConfig = {
  name: "Muhammad Ilham Ardiansyah",
  title: "Ilham Ardiansyah",
  description: "Full-Stack Developer & Creative Technologist",
  url: "https://ilham-portfolio.vercel.app",
  social: {
    github: "https://github.com/ardiansyahilham28",
    linkedin: "https://linkedin.com/in/ardiansyahilham28",
    email: "ardiansyahilham28@gmail.com",
    telegram: "https://t.me/ilhamardiansyah",
  },
};

export interface Project {
  title: string;
  description: string;
  tech: string[];
  link?: string;
  github?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools" | "other";
}

export const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description:
      "Full-featured e-commerce with real-time inventory, payment integration, and admin dashboard.",
    tech: ["Next.js", "TypeScript", "Prisma", "Stripe", "PostgreSQL"],
    github: "https://github.com/ardiansyahilham28",
    link: "#",
  },
  {
    title: "AI Chat Assistant",
    description:
      "Conversational AI with context memory, multi-model support, and streaming responses.",
    tech: ["React", "Node.js", "OpenAI API", "Redis", "WebSocket"],
    github: "https://github.com/ardiansyahilham28",
  },
  {
    title: "Task Management App",
    description:
      "Collaborative project management tool with real-time updates and Kanban boards.",
    tech: ["Next.js", "Tailwind CSS", "Supabase", "Framer Motion"],
    link: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "Modern personal portfolio with dark mode, smooth animations, and responsive design.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/ardiansyahilham28",
    link: "#",
  },
];

export const experiences: Experience[] = [
  {
    company: "Tech Company",
    role: "Full-Stack Developer",
    period: "2024 - Present",
    description:
      "Building scalable web applications with Next.js and Node.js. Leading frontend architecture decisions and mentoring junior developers.",
  },
  {
    company: "Digital Agency",
    role: "Frontend Developer",
    period: "2022 - 2024",
    description:
      "Developed responsive web applications for various clients. Implemented design systems and improved performance by 40%.",
  },
  {
    company: "Startup Inc",
    role: "Junior Developer",
    period: "2021 - 2022",
    description:
      "Built MVPs and prototypes for early-stage startups. Worked across the full stack with React and Express.",
  },
];

export const skills: Skill[] = [
  { name: "TypeScript", category: "frontend" },
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "HTML/CSS", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "Express", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "Prisma", category: "backend" },
  { name: "REST API", category: "backend" },
  { name: "Git", category: "tools" },
  { name: "Docker", category: "tools" },
  { name: "Vercel", category: "tools" },
  { name: "Figma", category: "tools" },
  { name: "Linux", category: "tools" },
  { name: "CI/CD", category: "tools" },
];

export const skillCategories = [
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "tools", label: "Tools & DevOps" },
  { key: "other", label: "Other" },
] as const;
