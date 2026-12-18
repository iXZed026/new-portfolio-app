import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildStructuredData } from "@/lib/structured-data";
import { JsonLd } from "@/components/shared/json-ld";
import { Hero } from "@/features/hero";
import { About } from "@/features/about";
import { Skills } from "@/features/skills";
import { Projects } from "@/features/projects";
import { Experience } from "@/features/experience";
import { Contact } from "@/features/contact";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <JsonLd data={buildStructuredData(locale)} />
      <Hero locale={locale} dict={dict} />
      <About dict={dict} />
      <Skills locale={locale} dict={dict} />
      <Projects locale={locale} dict={dict} />
      <Experience locale={locale} dict={dict} />
      <Contact dict={dict} />
    </>
  );
}
