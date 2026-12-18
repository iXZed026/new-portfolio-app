import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { siteAssets } from "@/config/assets";
import { locales, localeMeta, defaultLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export function absoluteUrl(path = ""): string {
  return `${siteConfig.url}${path}`;
}

export function localeUrl(locale: Locale): string {
  return absoluteUrl(`/${locale}`);
}

/** hreflang map: every language version plus x-default (the English version). */
export function languageAlternates(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const locale of locales) map[locale] = localeUrl(locale);
  map["x-default"] = localeUrl(defaultLocale);
  return map;
}

export function buildMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  const meta = localeMeta[locale];
  const canonical = localeUrl(locale);
  const alternateLocale = locales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale);
  const staticOg = siteAssets.ogImage.src;

  return {
    metadataBase: new URL(siteConfig.url),
    title: { absolute: dict.meta.title },
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: localeUrl(defaultLocale) }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    alternates: { canonical, languages: languageAlternates() },
    openGraph: {
      type: "profile",
      url: canonical,
      siteName: siteConfig.name,
      title: dict.meta.title,
      description: dict.meta.ogDescription,
      locale: meta.ogLocale,
      alternateLocale,
      firstName: "Danyal",
      lastName: "Lotfi",
      username: siteConfig.github,
      ...(staticOg ? { images: [{ url: staticOg, width: 1200, height: 630, alt: dict.meta.title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.ogDescription,
      ...(staticOg ? { images: [staticOg] } : {}),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    verification: {
      ...(siteConfig.verification.google ? { google: siteConfig.verification.google } : {}),
      ...(siteConfig.verification.bing ? { other: { "msvalidate.01": siteConfig.verification.bing } } : {}),
    },
    formatDetection: { email: false, address: false, telephone: false },
  };
}
