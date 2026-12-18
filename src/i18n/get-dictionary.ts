import type { Locale } from "./config";
import type { Dictionary, NotFoundCopy } from "./types";
import { en } from "./dictionaries/en";
import { fa } from "./dictionaries/fa";

const dictionaries: Record<Locale, Dictionary> = { en, fa };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Kept tiny and separate: the 404 page cannot receive route params, so it picks its copy on the client. */
export const notFoundCopy: Record<Locale, NotFoundCopy> = {
  en: {
    title: "Page not found",
    text: "This page doesn't exist. Head back to Danyal Lotfi's portfolio.",
    cta: "Go to the portfolio",
  },
  fa: {
    title: "صفحه پیدا نشد",
    text: "این صفحه وجود ندارد. به پورتفولیوی دانیال لطفی برگردید.",
    cta: "رفتن به پورتفولیو",
  },
};
