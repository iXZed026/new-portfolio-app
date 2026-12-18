export const locales = ["en", "fa"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export type Direction = "ltr" | "rtl";

interface LocaleMeta {
  dir: Direction;
  /** Value for <html lang>. */
  htmlLang: string;
  /** Open Graph locale. */
  ogLocale: string;
  /** Language name written in that language. */
  nativeName: string;
}

export const localeMeta: Record<Locale, LocaleMeta> = {
  en: { dir: "ltr", htmlLang: "en", ogLocale: "en_US", nativeName: "English" },
  fa: { dir: "rtl", htmlLang: "fa", ogLocale: "fa_IR", nativeName: "فارسی" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "fa" : "en";
}
