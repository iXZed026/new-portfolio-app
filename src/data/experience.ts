import type { TimelineEntry } from "@/types";

/**
 * Verified milestones only (years come from the existing portfolio and GitHub activity).
 * Newest first. Add roles, internships or freelance work here once there is something to list.
 */
export const education = {
  /** Optional: set an institution name and it will be rendered. */
  institution: null as string | null,
};

export const timeline: TimelineEntry[] = [
  {
    id: "loghanteh",
    year: 2026,
    title: { en: "Loghanteh", fa: "Loghanteh" },
    text: {
      en: "A full-stack application: Next.js frontend, Go backend and PostgreSQL, deployed as two separate projects.",
      fa: "یک اپلیکیشن فول‌استک: فرانت‌اند Next.js، بک‌اند Go و PostgreSQL که به‌صورت دو پروژه‌ی جدا مستقر شده است.",
    },
  },
  {
    id: "english-portfolio",
    year: 2026,
    title: { en: "English Portfolio", fa: "پورتفولیوی انگلیسی" },
    text: {
      en: "A portfolio in English that shows what I can do with Next.js.",
      fa: "یک پورتفولیو به زبان انگلیسی که نشان می‌دهد با Next.js چه کاری از من برمی‌آید.",
    },
  },
  {
    id: "persian-portfolio",
    year: 2025,
    title: { en: "Persian Portfolio", fa: "پورتفولیوی فارسی" },
    text: {
      en: "A Persian-language portfolio to introduce my skills to the job market.",
      fa: "یک پورتفولیوی فارسی برای معرفی مهارت‌هایم به بازار کار.",
    },
  },
  {
    id: "next-mart",
    year: 2025,
    title: { en: "Next Mart", fa: "Next Mart" },
    text: {
      en: "My first Next.js project: an online store with a cart and a database.",
      fa: "اولین پروژه‌ی Next.js من: یک فروشگاه اینترنتی با سبد خرید و پایگاه داده.",
    },
  },
];
