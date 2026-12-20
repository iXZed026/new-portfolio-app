import type { ImageAsset, ProjectId } from "@/types";
import type { Locale } from "@/i18n/config";

/**
 * Every image on the site is declared here.
 *
 * To use a real image, replace `src: null` with an absolute https URL or a path in /public
 * (for example "/images/portrait.jpg"). For remote URLs, add the hostname to
 * NEXT_PUBLIC_IMAGE_HOSTS (see .env.example). Keep width/height at the true aspect ratio:
 * they reserve layout space and prevent layout shift.
 */
export const siteAssets: {
  heroPortrait: ImageAsset;
  projects: Record<ProjectId, ImageAsset>;
  ogImages: Record<Locale, string>;
} = {
  heroPortrait: {
    src: "/images/me.jpeg",
    width: 960,
    height: 1200,
    alt: {
      en: "Portrait of Danyal Lotfi, full-stack developer",
      fa: "پرتره دانیال لطفی، توسعه‌دهنده فول‌استک",
    },
  },
  projects: {
    loghanteh: {
      src: "/images/loghanteh_project.png",
      width: 1920,
      height: 1080,
      alt: {
        en: "Screenshot of Loghanteh, a full-stack app by Danyal Lotfi",
        fa: "تصویر پروژه‌ی Loghanteh، اپلیکیشن فول‌استک ساخته‌ی دانیال لطفی",
      },
    },
    "next-mart": {
      src: "/images/nextmart_project.png",
      width: 1920,
      height: 1080,
      alt: {
        en: "Screenshot of Next Mart, an online store built with Next.js",
        fa: "تصویر پروژه‌ی Next Mart، فروشگاه اینترنتی ساخته‌شده با Next.js",
      },
    },
    "persian-portfolio": {
      src: "/images/persian_portfolio_project.png",
      width: 1920,
      height: 1080,
      alt: {
        en: "Screenshot of the Persian Portfolio website",
        fa: "تصویر وب‌سایت پورتفولیوی فارسی",
      },
    },
    "english-portfolio": {
      src: "/images/portfolio_project.png",
      width: 1920,
      height: 1080,
      alt: {
        en: "Screenshot of the English Portfolio website",
        fa: "تصویر وب‌سایت پورتفولیوی انگلیسی",
      },
    },
  },
  ogImages: {
    en: "/images/open_graph_en.png",
    fa: "/images/open_graph_fa.png",
  },
};
