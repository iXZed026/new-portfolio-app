"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { isLocale, defaultLocale } from "@/i18n/config";
import { notFoundCopy } from "@/i18n/get-dictionary";

export default function LocaleNotFound() {
  const params = useParams<{ locale?: string }>();
  const locale = params.locale && isLocale(params.locale) ? params.locale : defaultLocale;
  const copy = notFoundCopy[locale];

  return (
    <section className="hero">
      <div className="wrap">
        <h1 className="h-section">{copy.title}</h1>
        <p className="mt-4 max-w-md text-ink-2">{copy.text}</p>
        <Link href={`/${locale}`} className="btn btn-primary mt-8">
          {copy.cta}
        </Link>
      </div>
    </section>
  );
}
