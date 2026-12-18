import { notFound } from "next/navigation";
import { isLocale, locales } from "@/i18n/config";
import { renderOgImage } from "@/lib/og";

export const alt = "Danyal Lotfi (دانیال لطفی), Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return renderOgImage(locale);
}
