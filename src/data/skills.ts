import type { SkillGroup, TechId } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: { en: "Frontend", fa: "فرانت‌اند" },
    description: {
      en: "Interfaces, state and styling",
      fa: "رابط کاربری، مدیریت وضعیت و استایل",
    },
    items: ["react", "nextjs", "typescript", "javascript", "tailwind", "redux", "html", "css"],
  },
  {
    id: "backend",
    title: { en: "Backend and data", fa: "بک‌اند و داده" },
    description: {
      en: "APIs, persistence and caching",
      fa: "API، ذخیره‌سازی و کش",
    },
    items: ["go", "gin", "gorm", "postgresql", "redis"],
  },
  {
    id: "tooling",
    title: { en: "Tooling and infrastructure", fa: "ابزار و زیرساخت" },
    description: {
      en: "Version control, containers and the OS I work in",
      fa: "کنترل نسخه، کانتینر و سیستم‌عاملی که با آن کار می‌کنم",
    },
    items: ["git", "github", "docker", "linux"],
  },
];

/** Display names. Brand names are not translated. */
export const techLabels: Record<TechId, string> = {
  react: "React.js",
  nextjs: "Next.js",
  typescript: "TypeScript",
  javascript: "JavaScript",
  tailwind: "Tailwind CSS",
  redux: "Redux Toolkit",
  html: "HTML",
  css: "CSS",
  go: "Go",
  gin: "Gin",
  gorm: "GORM",
  postgresql: "PostgreSQL",
  redis: "Redis",
  docker: "Docker",
  git: "Git",
  github: "GitHub",
  linux: "Linux",
};
