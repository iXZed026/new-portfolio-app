import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { skillGroups, techLabels } from "@/data/skills";
import { TechIcon } from "@/components/shared/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";

export function Skills({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section skills-band">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <h2 id="skills-heading" className="h-section">
                {dict.skills.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.05} className="mt-6 text-ink-2">
              <p>{dict.skills.intro}</p>
              <p className="mt-4 text-ink-3">{dict.skills.note}</p>
            </Reveal>
          </div>
        </div>

        <div className="space-y-12 lg:col-span-8">
          {skillGroups.map((group) => (
            <div key={group.id}>
              <Reveal>
                <h3 className="text-xl font-bold">{group.title[locale]}</h3>
                <p className="mt-1 text-sm text-ink-3">{group.description[locale]}</p>
              </Reveal>
              <RevealGroup as="ul" className="mt-4 grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
                {group.items.map((id) => (
                  <RevealItem as="li" key={id} className="skill-item">
                    <TechIcon id={id} />
                    <span lang="en">{techLabels[id]}</span>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
