import type { Dictionary } from "@/i18n/types";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";

export function About({ dict }: { dict: Dictionary }) {
  const { about } = dict;
  return (
    <section id="about" aria-labelledby="about-heading" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 id="about-heading" className="h-section">
              {about.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="mt-8">
            <p className="lede">{about.lede}</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 max-w-xl space-y-4 text-ink-2">
            {about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
          <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <a href="#projects" className="text-link font-semibold">
              {about.linkProjects}
            </a>
            <a href="#skills" className="text-link font-semibold">
              {about.linkSkills}
            </a>
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:pt-3">
          <Reveal>
            <h3 className="mb-5 text-xl font-bold">{about.principlesHeading}</h3>
          </Reveal>
          <RevealGroup>
            {about.principles.map((principle) => (
              <RevealItem key={principle.title} className="principle">
                <h4 className="text-lg font-bold">{principle.title}</h4>
                <p className="mt-2 text-ink-2">{principle.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
