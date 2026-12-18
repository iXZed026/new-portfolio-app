import { ArrowUpRight } from "lucide-react";
import { siteAssets } from "@/config/assets";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { techLabels } from "@/data/skills";
import type { Project, ProjectLinkKind } from "@/types";
import { MediaFrame } from "@/components/shared/media-frame";
import { RevealMedia } from "@/components/shared/reveal";

interface PartProps {
  project: Project;
  locale: Locale;
  dict: Dictionary;
}

export function ProjectMedia({
  project,
  locale,
  dict,
  sizes,
  className,
}: PartProps & { sizes: string; className?: string }) {
  const asset = siteAssets.projects[project.id];
  return (
    <RevealMedia className={className}>
      <div className="project-media" style={{ aspectRatio: `${asset.width} / ${asset.height}` }}>
        <MediaFrame
          asset={asset}
          locale={locale}
          variant="project"
          sizes={sizes}
          placeholderLabel={dict.projects.placeholder}
          title={project.name[locale]}
        />
      </div>
    </RevealMedia>
  );
}

export function ProjectTags({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {project.tech.map((id) => (
        <li key={id} className="tag" lang="en">
          {techLabels[id]}
        </li>
      ))}
    </ul>
  );
}

export function ProjectLinks({ project, locale, dict }: PartProps) {
  const labels: Record<ProjectLinkKind, string> = {
    live: dict.projects.live,
    code: dict.projects.code,
    codeFrontend: dict.projects.codeFrontend,
    codeBackend: dict.projects.codeBackend,
  };
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {project.links.map((link) => (
        <li key={link.kind}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="
            btn-primary
            flex items-center gap-2
            transition-all
            px-3 py-2
            rounded-lg
            text-sm
            font-semibold
          "
            aria-label={`${labels[link.kind]}: ${project.name[locale]} (${dict.a11y.externalLink})`}
          >
            {labels[link.kind]}
            <ArrowUpRight size={16} aria-hidden="true" className="rtl:-scale-x-100" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ProjectYear({ project, locale, dict, year }: PartProps & { year: string }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 text-sm text-ink-3">
      <span>
        <span className="sr-only-text">{dict.projects.yearLabel}: </span>
        <time dateTime={String(project.year)} className="font-semibold">
          {year}
        </time>
      </span>
      <span className="border-s border-line-strong ps-3 font-medium text-ink-2">{project.category[locale]}</span>
    </p>
  );
}
