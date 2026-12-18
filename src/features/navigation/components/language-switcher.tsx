import Link from "next/link";
import { localeMeta, otherLocale, type Locale } from "@/i18n/config";

/** Plain crawlable link to the other language version (no redirects, no cookies). */
export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const target = otherLocale(locale);
  const meta = localeMeta[target];
  return (
    <Link
      href={`/${target}`}
      hrefLang={meta.htmlLang}
      lang={meta.htmlLang}
      title={label}
      className="inline-flex h-10 items-center rounded-md border border-transparent px-3 text-sm font-semibold text-ink-2 transition-colors hover:border-line-strong hover:text-accent-ink"
    >
      {meta.nativeName}
    </Link>
  );
}
