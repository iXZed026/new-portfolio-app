import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { projects } from "@/data/projects";
import { localizeDigits } from "@/lib/format";
import { Reveal } from "@/components/shared/reveal";
import { ProjectLinks, ProjectMedia, ProjectTags, ProjectYear } from "./project-parts";

export function Projects({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const feature = projects.find((p) => p.layout === "feature");
  const split = projects.find((p) => p.layout === "split");
  const compact = projects.filter((p) => p.layout === "compact");

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 id="projects-heading" className="h-section">
              {dict.projects.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="text-ink-2 lg:col-span-5 lg:pt-3">
            <p>{dict.projects.intro}</p>
          </Reveal>
        </div>

        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
          {feature ? (
            <article aria-labelledby={`project-${feature.id}`} className="grid gap-8 lg:grid-cols-12 lg:gap-x-10">
              <ProjectMedia
                project={feature}
                locale={locale}
                dict={dict}
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="lg:col-span-12"
              />
              <Reveal className="lg:col-span-5">
                <ProjectYear
                  project={feature}
                  locale={locale}
                  dict={dict}
                  year={localizeDigits(feature.year, locale)}
                />
                <h3 id={`project-${feature.id}`} className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {feature.name[locale]}
                </h3>
              </Reveal>
              <Reveal delay={0.05} className="text-lg text-ink-2 lg:col-span-4">
                <p>{feature.summary[locale]}</p>
              </Reveal>
              <Reveal delay={0.1} className="space-y-5 lg:col-span-3">
                <ProjectTags project={feature} />
                <ProjectLinks project={feature} locale={locale} dict={dict} />
              </Reveal>
            </article>
          ) : null}

          {split ? (
            <article aria-labelledby={`project-${split.id}`} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-x-14">
              <ProjectMedia
                project={split}
                locale={locale}
                dict={dict}
                sizes="(min-width: 1280px) 700px, 100vw"
                className="lg:order-2 lg:col-span-7"
              />
              <Reveal className="space-y-5 lg:order-1 lg:col-span-5">
                <ProjectYear project={split} locale={locale} dict={dict} year={localizeDigits(split.year, locale)} />
                <h3 id={`project-${split.id}`} className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {split.name[locale]}
                </h3>
                <p className="text-lg text-ink-2">{split.summary[locale]}</p>
                <ProjectTags project={split} />
                <ProjectLinks project={split} locale={locale} dict={dict} />
              </Reveal>
            </article>
          ) : null}

          {compact.length > 0 ? (
            <div className="grid gap-16 md:grid-cols-2 md:gap-x-10">
              {compact.map((project, index) => (
                <article
                  key={project.id}
                  aria-labelledby={`project-${project.id}`}
                  className={index % 2 === 1 ? "space-y-6 md:mt-20" : "space-y-6"}
                >
                  <ProjectMedia
                    project={project}
                    locale={locale}
                    dict={dict}
                    sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
                  />
                  <Reveal className="space-y-4">
                    <ProjectYear
                      project={project}
                      locale={locale}
                      dict={dict}
                      year={localizeDigits(project.year, locale)}
                    />
                    <h3 id={`project-${project.id}`} className="text-2xl font-extrabold tracking-tight">
                      {project.name[locale]}
                    </h3>
                    <p className="text-ink-2">{project.summary[locale]}</p>
                    <ProjectTags project={project} />
                    <ProjectLinks project={project} locale={locale} dict={dict} />
                  </Reveal>
                </article>
              ))}
            </div>
          ) : null}
        </div>

        <Reveal className="mt-16">
          <a
            href={`https://github.com/${siteConfig.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link font-semibold"
          >
            {dict.projects.more}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
