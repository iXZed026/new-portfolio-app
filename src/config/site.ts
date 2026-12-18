import type { SocialLink } from "@/types";
import type { Localized } from "@/types";

/**
 * Single source of truth for personal information.
 * Everything here is verified against the existing portfolio and the GitHub profile.
 */
const DEFAULT_SITE_URL = "https://danyal-lotfi-dev-portfolio.vercel.app";

export const siteConfig = {
  name: "Danyal Lotfi",
  nameFa: "دانیال لطفی",
  jobTitle: {
    en: "Full-Stack Developer (Frontend-focused)",
    fa: "توسعه‌دهنده فول‌استک (با تمرکز بر فرانت‌اند)",
  } satisfies Localized,
  /** Canonical production origin. Override with NEXT_PUBLIC_SITE_URL on Vercel. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL).replace(/\/+$/, ""),
  email: "danyal.lotfi2183@gmail.com",
  github: "iXZed026",
  /** Bump when content changes meaningfully; used for the sitemap lastModified value. */
  contentUpdated: "2026-12-17",
  /** Search Console and webmaster verification (empty means the tag is not rendered). */
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "jgw4BTnZgpAnCXZK7Bamh8NmY6xXgc60NlN_Q7HJwGc",
    bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ?? "",
  },
  /**
   * Optional availability badge in the Hero. Leave `null` to hide it.
   * Example: { en: "Open to collaborations", fa: "آماده‌ی همکاری" }
   */
  availability: null as Localized | null,
  /** Topics used for JSON-LD knowsAbout. */
  knowsAbout: [
    "Web development",
    "Frontend development",
    "Full-stack development",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Redux Toolkit",
    "Go",
    "Gin",
    "GORM",
    "PostgreSQL",
    "Redis",
    "Docker",
    "Git",
    "Linux",
    "Software architecture",
    "Web performance",
  ],
} as const;

export const socialLinks: SocialLink[] = [
  { id: "github", label: "GitHub", handle: "iXZed026", href: "https://github.com/iXZed026" },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Danyal Lotfi",
    href: "https://www.linkedin.com/in/danyal-lotfi-831913354",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@danyal_xzdev",
    href: "https://instagram.com/danyal_xzdev",
  },
  { id: "telegram", label: "Telegram", handle: "@iXZed026", href: "https://t.me/iXZed026" },
];
