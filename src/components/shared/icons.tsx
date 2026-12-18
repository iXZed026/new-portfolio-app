import { Database } from "lucide-react";
import {
  siCss,
  siDocker,
  siGin,
  siGit,
  siGithub,
  siGo,
  siHtml5,
  siInstagram,
  siJavascript,
  siLinux,
  siNextdotjs,
  siPostgresql,
  siReact,
  siRedis,
  siRedux,
  siTailwindcss,
  siTelegram,
  siTypescript,
} from "simple-icons";
import type { SocialId, TechId } from "@/types";

interface IconProps {
  className?: string;
}

function BrandSvg({ symbol, className }: { symbol: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <use href={`#${symbol}`} />
    </svg>
  );
}

const techPaths: Partial<Record<TechId, string>> = {
  react: siReact.path,
  nextjs: siNextdotjs.path,
  typescript: siTypescript.path,
  javascript: siJavascript.path,
  tailwind: siTailwindcss.path,
  redux: siRedux.path,
  html: siHtml5.path,
  css: siCss.path,
  go: siGo.path,
  gin: siGin.path,
  postgresql: siPostgresql.path,
  redis: siRedis.path,
  docker: siDocker.path,
  git: siGit.path,
  github: siGithub.path,
  linux: siLinux.path,
};

/** Brand glyphs inherit currentColor so they follow the theme. GORM has no brand glyph, so it uses a database icon. */
export function TechIcon({ id, className }: { id: TechId } & IconProps) {
  if (!techPaths[id]) return <Database aria-hidden="true" focusable="false" className={className} />;
  return <BrandSvg symbol={`i-${id}`} className={className} />;
}

/** Compact "in" glyph for LinkedIn (brand set icons for it are not distributed with simple-icons). */
const linkedinPath =
  "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.05c.53-.95 1.84-1.95 3.78-1.95 4.04 0 4.79 2.66 4.79 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.32-1.96 2.69V21h-4V9.75Z";

const socialPaths: Record<SocialId, string> = {
  github: siGithub.path,
  linkedin: linkedinPath,
  instagram: siInstagram.path,
  telegram: siTelegram.path,
};

export function SocialIcon({ id, className }: { id: SocialId } & IconProps) {
  return <BrandSvg symbol={`i-${id}`} className={className} />;
}

/**
 * Every brand glyph is declared once here and referenced with <use>, so repeated icons
 * (Hero, Skills, Contact, Footer) do not duplicate their path data in the HTML.
 */
export function IconSprite() {
  const entries: Array<[string, string]> = [
    ...Object.entries(techPaths).map(([id, path]) => [`i-${id}`, path] as [string, string]),
    ...Object.entries(socialPaths).map(([id, path]) => [`i-${id}`, path] as [string, string]),
  ];
  // "github" exists as both a tech and a social glyph with the same path; keep the first.
  const unique = new Map(entries);
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        {[...unique].map(([id, path]) => (
          <symbol key={id} id={id} viewBox="0 0 24 24">
            <path d={path} />
          </symbol>
        ))}
      </defs>
    </svg>
  );
}
