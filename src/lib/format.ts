import type { Locale } from "@/i18n/config";

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** Renders digits in the script of the active locale (Persian digits on /fa). */
export function localizeDigits(value: number | string, locale: Locale): string {
  const text = String(value);
  if (locale !== "fa") return text;
  return text.replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}
