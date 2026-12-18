interface PlaceholderArtProps {
  variant: "portrait" | "project";
  alt: string;
  label: string;
  /** Project name, drawn inside the project wireframe. */
  title?: string;
}

/**
 * Designed stand-in for a missing image. Theme-aware (uses CSS variables) and sized by its parent,
 * so it reserves exactly the same space as the real image will.
 */
export function PlaceholderArt({ variant, alt, label, title }: PlaceholderArtProps) {
  if (variant === "portrait") {
    return (
      <div className="ph" role="img" aria-label={alt}>
        <svg
          viewBox="0 0 400 500"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="200" cy="200" r="76" fill="currentColor" opacity="0.16" />
          <path d="M52 520c0-100 62-158 148-158s148 58 148 158Z" fill="currentColor" opacity="0.16" />
          <path d="M52 520c0-100 62-158 148-158" fill="none" stroke="var(--accent)" strokeWidth="2" opacity="0.7" />
        </svg>
        <span className="ph-label ph-label-top">{label}</span>
      </div>
    );
  }

  return (
    <div className="ph" role="img" aria-label={alt}>
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="0" y="0" width="800" height="44" fill="currentColor" opacity="0.1" />
        <circle cx="28" cy="22" r="6" fill="currentColor" opacity="0.28" />
        <circle cx="50" cy="22" r="6" fill="currentColor" opacity="0.28" />
        <circle cx="72" cy="22" r="6" fill="currentColor" opacity="0.28" />
        <rect x="64" y="130" width="330" height="22" rx="3" fill="currentColor" opacity="0.2" />
        <rect x="64" y="168" width="250" height="14" rx="3" fill="currentColor" opacity="0.14" />
        <rect x="64" y="194" width="290" height="14" rx="3" fill="currentColor" opacity="0.14" />
        <rect x="64" y="244" width="120" height="36" rx="3" fill="var(--accent)" opacity="0.75" />
        <rect x="440" y="104" width="296" height="196" rx="3" fill="currentColor" opacity="0.12" />
        <rect x="64" y="346" width="200" height="104" rx="3" fill="currentColor" opacity="0.1" />
        <rect x="284" y="346" width="200" height="104" rx="3" fill="currentColor" opacity="0.1" />
        <rect x="504" y="346" width="232" height="104" rx="3" fill="currentColor" opacity="0.1" />
      </svg>
      {title ? (
        <span
          aria-hidden="true"
          className="absolute start-6 top-14 text-xl font-bold text-ink sm:text-2xl"
          style={{ opacity: 0.9 }}
        >
          {title}
        </span>
      ) : null}
      <span className="ph-label">{label}</span>
    </div>
  );
}
