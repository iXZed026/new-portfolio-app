import type { Locale } from "@/i18n/config";

/** A string that exists in every supported language. */
export type Localized<T = string> = Record<Locale, T>;

export type SocialId = "github" | "linkedin" | "instagram" | "telegram";

export interface SocialLink {
  id: SocialId;
  label: string;
  /** Visible handle, e.g. "@iXZed026". */
  handle: string;
  href: string;
}

export interface ImageAsset {
  /** Absolute https URL or a path inside /public. `null` shows the designed placeholder. */
  src: string | null;
  /** Intrinsic dimensions: they reserve layout space and set the aspect ratio. */
  width: number;
  height: number;
  alt: Localized;
}

export type TechId =
  | "react"
  | "nextjs"
  | "typescript"
  | "javascript"
  | "tailwind"
  | "redux"
  | "html"
  | "css"
  | "go"
  | "gin"
  | "gorm"
  | "postgresql"
  | "redis"
  | "docker"
  | "git"
  | "github"
  | "linux";

export type ProjectId = "loghanteh" | "next-mart" | "persian-portfolio" | "english-portfolio";

export type ProjectLinkKind = "live" | "code" | "codeFrontend" | "codeBackend";

export interface ProjectLink {
  kind: ProjectLinkKind;
  href: string;
}

export interface Project {
  id: ProjectId;
  layout: "feature" | "split" | "compact";
  year: number;
  tech: TechId[];
  links: ProjectLink[];
  name: Localized;
  category: Localized;
  summary: Localized;
}

export interface SkillGroup {
  id: "frontend" | "backend" | "tooling";
  title: Localized;
  description: Localized;
  items: TechId[];
}

export interface TimelineEntry {
  id: string;
  year: number;
  title: Localized;
  text: Localized;
}
