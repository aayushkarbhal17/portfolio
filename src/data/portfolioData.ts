import resumePdf from "../assets/Aayush_Resume.pdf";

export interface ProjectTechUse {
  name: string;
  purpose: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  videoUrl: string;
  videoOrientation?: "portrait" | "landscape";
  implementation: string[];
  technologies: ProjectTechUse[];
}

export interface OngoingProjectItem {
  id: string;
  title: string;
  focus: string;
  description: string;
  status: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  highlights: string[];
  skills: string[];
  layout?: "card" | "horizontal";
}

export interface TechStackCategory {
  title: string;
  skills: { name: string; highlight?: boolean }[];
}

export const PORTFOLIO_DATA = {
  personal: {
    greeting: "Hello, I'm",
    name: "AAYUSH KARBHAL",
    title:
      "Full Stack Developer building scalable web applications, robust backend systems, and AI-powered solutions.",
    highlightWords: [
      "Full Stack Developer",
      "scalable web applications",
      "Scalable Applications",
      "AI-powered solutions",
      "AI-powered Solutions",
      "robust backend systems",
    ],
    resumeUrl: resumePdf,
    email: "aayushkarbhal5@gmail.com",
    github: "https://github.com/aayushkarbhal17",
    linkedin: "https://www.linkedin.com/in/aayush-karbhal-41454a3a9/",
  },
  about: {
    heading: {
      bold: "About",
      light: "Me",
    },
    paragraphs: [
      "I'm Aayush Karbhal, a Computer Science student with a strong interest in full-stack development and building meaningful software solutions. I enjoy exploring different areas of technology, working on projects, and turning ideas into functional, well-designed applications.",
      "I have experience working with modern web technologies, backend development, databases, and AI-based solutions, and I'm always looking to expand my skills through hands-on learning and real-world challenges. Beyond development, I value good communication, teamwork, and taking initiative. Being involved in college activities, social events, and team coordination has helped me become more confident in working with people and collaborating towards shared goals.",
      "I believe in continuous learning, staying curious, and building things that are not just useful but thoughtfully designed."
    ],
  },
  techStack: [
    {
      title: "Full-Stack Development",
      skills: [
        { name: "React.js", highlight: true },
        { name: "JavaScript", highlight: true },
        { name: "HTML5" },
        { name: "CSS" },
        { name: "Responsive Design" },
        { name: "Framer Motion" },
        { name: "Node.js", highlight: true },
        { name: "REST APIs", highlight: true },
        { name: "JWT Authentication" },
        { name: "Rate Limiting" },
      ],
    },
    {
      title: "Data, Machine Learning & Deployment",
      skills: [
        { name: "Python", highlight: true },
        { name: "NumPy" },
        { name: "Pandas" },
        { name: "scikit-learn", highlight: true },
        { name: "Data Preprocessing" },
        { name: "Model Training" },
        { name: "MongoDB", highlight: true },
        { name: "SQL", highlight: true },
        { name: "Git & GitHub" },
        { name: "Vercel" },
        { name: "Render" },
        { name: "CI/CD Basics" },
      ],
    },
    {
      title: "Creative & Professional Skills",
      skills: [
        { name: "Video Editing", highlight: true },
        { name: "Canva" },
        { name: "Planning" },
        { name: "Communication", highlight: true },
        { name: "Problem Solving", highlight: true },
        { name: "Social Media Management (SMO)" },
      ],
    },
  ] as TechStackCategory[],
  projects: [
    {
      id: "logivision-ai",
      title: "LogiVision AI",
      subtitle: "Logistics Monitoring Platform",
      category: "Full Stack & Logistics",
      videoUrl: "/images/logivison.mp4",
      videoOrientation: "portrait",
      implementation: [
        "Engineered a full-stack logistics monitoring platform covering database architecture, authentication, API integration, and production deployment.",
        "Implemented JWT authentication and request rate limiting while resolving production API routing and CORS configuration issues.",
      ],
      technologies: [
        { name: "MERN Stack", purpose: "Frontend, backend APIs, and database layer." },
        { name: "JWT & Express Rate Limiter", purpose: "Authentication and API security." },
        { name: "Vercel & Render", purpose: "Cloud deployment and reverse proxy." },
        { name: "Framer Motion & CSS", purpose: "Responsive UI and fluid animations." },
      ],
    },
    {
      id: "tender-ai",
      title: "Tender AI",
      subtitle: "Enterprise Tender Management & Compliance Platform",
      category: "Enterprise SaaS & Applied AI",
      videoUrl: "https://github.com/aayushkarbhal17/portfolio/releases/download/v1.0.0-media/legal.mp4",
      videoOrientation: "landscape",
      implementation: [
        "Architected a multi-tenant SaaS platform for tender management, document verification, and AI-assisted eligibility analysis.",
        "Implemented automated document processing, entity extraction, and tender matching powered by RAG pipelines.",
        "Secured tenant data and document access through role-based permissions and authenticated workflows.",
      ],
      technologies: [
        { name: "Python & RAG", purpose: "Document parsing, extraction, and eligibility matching." },
        { name: "Vector Embeddings (1536D)", purpose: "Semantic document search and matching." },
        { name: "PostgreSQL & RLS", purpose: "Database storage and strict tenant isolation." },
        { name: "JWT, RBAC & Argon2", purpose: "Auth, access control, and password security." },
      ],
    },
  ] as ProjectItem[],
  ongoingProjects: [
    {
      id: "neuralos",
      title: "NeuralOS",
      focus: "Commercial Business",
      description:
        "An AI-first operating workspace built for commercial businesses to unify workflows, streamline operations, and drive data-backed decisions.",
      status: "Ongoing",
    },
    {
      id: "signapp",
      title: "SignApp",
      focus: "Deaf Learning",
      description:
        "An interactive, accessibility-focused learning platform designed to make sign language education intuitive and engaging for deaf learners.",
      status: "Ongoing",
    },
  ] as OngoingProjectItem[],
  experience: [
    {
      id: "elevate-labs-aiml",
      period: "Jan 2026",
      role: "AI/ML Intern",
      organization: "Elevate Labs",
      highlights: [
        "Worked on real-world AI/ML tasks, building projects from scratch using Python, NumPy, and Pandas under production-style development workflows.",
        "Applied machine learning concepts hands-on, gaining practical exposure to data preprocessing, model training, and evaluation pipelines using scikit-learn.",
      ],
      skills: ["Python", "NumPy", "Pandas", "scikit-learn"],
      layout: "card",
    },
    {
      id: "datacircle-fullstack",
      period: "August 2026",
      role: "Full-Stack Intern",
      organization: "Datacircle",
      highlights: [
        "Worked with MERN stack to develop and maintain an existing production website, implementing client requirements and managing Postgres database-driven features as well.",
        "Managed separate development and production environments, maintaining Vercel deployments for development and Hostinger hosting for production.",
      ],
      skills: ["Supabase", "MERN Stack", "Vercel", "Full-stack development", "Deployment and Hosting"],
      layout: "card",
    },
    {
      id: "sih-vishvanova",
      period: "Hackathons",
      role: "Participated in Internal Hackathon SIH 26 | SIH 27 | Vishvanova National Level Hackathon, Pune",
      organization: "Mumbai University |MIT WPU, Pune",
      highlights: [],
      skills: ["Team Work and Pitching", "Communication", "Planning"],
      layout: "horizontal",
    },
  ] as ExperienceItem[],
  socials: {
    github: "https://github.com/aayushkarbhal17",
    linkedin: "https://www.linkedin.com/in/aayush-karbhal-41454a3a9/",
    email: "aayushkarbhal5@gmail.com",
  },
};
