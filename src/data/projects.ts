import type { Project } from "@/types";

/**
 * Project content. Links come from the existing portfolio and the iXZed026 GitHub profile.
 * Order = display order. `layout` picks the composition used in the Projects section.
 */
export const projects: Project[] = [
  {
    id: "loghanteh",
    layout: "feature",
    year: 2026,
    tech: ["nextjs", "typescript", "go", "postgresql"],
    links: [
      { kind: "live", href: "https://loghanteh-frontend.vercel.app" },
      { kind: "codeFrontend", href: "https://github.com/iXZed026/loghanteh-frontend" },
      { kind: "codeBackend", href: "https://github.com/iXZed026/loghanteh-backend" },
    ],
    name: { en: "Loghanteh", fa: "Loghanteh" },
    category: { en: "Full-stack application", fa: "اپلیکیشن فول‌استک" },
    summary: {
      en: "A full-stack application with a Next.js frontend and a Go backend on PostgreSQL. The frontend and the API live in separate repositories and are deployed independently on Vercel.",
      fa: "یک اپلیکیشن فول‌استک با فرانت‌اند Next.js و بک‌اند Go روی PostgreSQL. فرانت‌اند و API در دو مخزن جدا نگهداری می‌شوند و مستقل از هم روی Vercel مستقر شده‌اند.",
    },
  },
  {
    id: "next-mart",
    layout: "split",
    year: 2025,
    tech: ["nextjs", "typescript"],
    links: [
      { kind: "live", href: "https://next-mart-three.vercel.app" },
      { kind: "code", href: "https://github.com/iXZed026/nextMart" },
    ],
    name: { en: "Next Mart", fa: "Next Mart" },
    category: { en: "Online store", fa: "فروشگاه اینترنتی" },
    summary: {
      en: "My first Next.js project, so it is intentionally simple: an online store with a shopping cart and a database behind it.",
      fa: "اولین پروژه‌ی Next.js من، برای همین عمداً ساده است: یک فروشگاه اینترنتی با سبد خرید و پایگاه داده.",
    },
  },
  {
    id: "persian-portfolio",
    layout: "compact",
    year: 2025,
    tech: ["typescript"],
    links: [
      { kind: "live", href: "https://portfolio-xz.vercel.app" },
      { kind: "code", href: "https://github.com/iXZed026/portfolio" },
    ],
    name: { en: "Persian Portfolio", fa: "پورتفولیوی فارسی" },
    category: { en: "Personal website", fa: "وب‌سایت شخصی" },
    summary: {
      en: "A Persian-language portfolio built as a sample of my work for the job market, with about, contact and résumé sections.",
      fa: "یک پورتفولیوی فارسی به‌عنوان نمونه‌کار برای بازار کار، با بخش‌های درباره من، تماس و رزومه.",
    },
  },
  {
    id: "english-portfolio",
    layout: "compact",
    year: 2026,
    tech: ["nextjs", "typescript", "tailwind"],
    links: [
      { kind: "live", href: "https://new-portfolio-app-seven.vercel.app" },
      { kind: "code", href: "https://github.com/iXZed026/new-portfolio-app" },
    ],
    name: { en: "Portfolio", fa: "پورتفولیو" },
    category: { en: "Personal website", fa: "وب‌سایت شخصی" },
    summary: {
      en: "An English portfolio built to show my Next.js skills, with lazy loading and sections for skills and projects.",
      fa: "یک پورتفولیوی انگلیسی برای نمایش مهارت‌هایم در Next.js، با بارگذاری تنبل و بخش‌هایی برای مهارت‌ها و پروژه‌ها.",
    },
  },
];
