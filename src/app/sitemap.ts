import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { locales } from "@/i18n/config";
import { languageAlternates, localeUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: localeUrl(locale),
    lastModified: siteConfig.contentUpdated,
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages: languageAlternates() },
  }));
}
