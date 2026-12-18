import { siteConfig, socialLinks } from "@/config/site";
import { siteAssets } from "@/config/assets";
import { locales, localeMeta, defaultLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { absoluteUrl, localeUrl } from "./seo";

const personId = absoluteUrl("/#person");
const websiteId = absoluteUrl("/#website");

function portraitUrl(): string | undefined {
  const src = siteAssets.heroPortrait.src;
  if (!src) return undefined;
  return src.startsWith("http") ? src : absoluteUrl(src);
}

/**
 * One consistent entity graph per language version: Person, WebSite and ProfilePage.
 * Only verified facts. `image` is omitted until a real portrait is configured.
 * BreadcrumbList is intentionally not emitted: the site is a single-page portfolio per language.
 */
export function buildStructuredData(locale: Locale) {
  const dict = getDictionary(locale);
  const pageUrl = localeUrl(locale);
  const image = portraitUrl();

  const person = {
    "@type": "Person",
    "@id": personId,
    name: siteConfig.name,
    alternateName: [siteConfig.nameFa],
    givenName: "Danyal",
    familyName: "Lotfi",
    url: localeUrl(defaultLocale),
    jobTitle: siteConfig.jobTitle[locale],
    description: dict.meta.description,
    ...(image ? { image } : {}),
    knowsAbout: siteConfig.knowsAbout,
    knowsLanguage: locales.map((l) => localeMeta[l].htmlLang),
    sameAs: socialLinks.map((s) => s.href),
  };

  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    url: localeUrl(defaultLocale),
    name: siteConfig.name,
    alternateName: [`${siteConfig.name} Portfolio`, siteConfig.nameFa, `پورتفولیو ${siteConfig.nameFa}`],
    inLanguage: locales.map((l) => localeMeta[l].htmlLang),
    publisher: { "@id": personId },
    author: { "@id": personId },
  };

  const profilePage = {
    "@type": "ProfilePage",
    "@id": `${pageUrl}#profilepage`,
    url: pageUrl,
    name: dict.meta.title,
    description: dict.meta.description,
    inLanguage: localeMeta[locale].htmlLang,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
  };

  return { "@context": "https://schema.org", "@graph": [person, website, profilePage] };
}
