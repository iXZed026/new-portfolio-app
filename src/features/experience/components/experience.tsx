import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { education, timeline } from "@/data/experience";
import { localizeDigits } from "@/lib/format";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";

export function Experience({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { experience } = dict;
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section skills-band">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 id="experience-heading" className="h-section">
              {experience.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="mt-6 text-ink-2">
            <p>{experience.intro}</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 border-s-4 border-accent ps-5">
            <h3 className="text-sm font-semibold text-ink-3">{experience.educationHeading}</h3>
            <p className="mt-1 text-2xl font-extrabold tracking-tight">{experience.educationTitle}</p>
            <p className="font-semibold text-accent-ink">{experience.educationRole}</p>
            {education.institution ? <p className="mt-1 text-ink-2">{education.institution}</p> : null}
            <p className="mt-3 text-ink-2">{experience.educationText}</p>
          </Reveal>

          <Reveal delay={0.15} className="mt-8">
            <a
              href={`https://github.com/${siteConfig.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link font-semibold"
            >
              {experience.githubCta}
            </a>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <h3 className="mb-8 text-xl font-bold">{experience.timelineHeading}</h3>
          </Reveal>
          <RevealGroup as="ul" className="timeline">
            {timeline.map((entry) => (
              <RevealItem as="li" key={entry.id} className="timeline-item">
                <time dateTime={String(entry.year)} className="text-sm font-bold text-accent-ink">
                  {localizeDigits(entry.year, locale)}
                </time>
                <h4 className="mt-1 text-xl font-bold">{entry.title[locale]}</h4>
                <p className="mt-1 max-w-xl text-ink-2">{entry.text[locale]}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
