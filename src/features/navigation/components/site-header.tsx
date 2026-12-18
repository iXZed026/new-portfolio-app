import { siteConfig } from "@/config/site";
import type { SectionId } from "@/config/sections";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { HeaderNav } from "./header-nav";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const labels: Record<SectionId, string> = dict.nav;
  const monogram = locale === "fa" ? "د ل" : "DL";
  const displayName = locale === "fa" ? siteConfig.nameFa : siteConfig.name;

  return (
    <header className="site-header">
      <div className="wrap flex h-full items-center gap-3">
        <a
          href="#home"
          className="order-1 flex items-center gap-3 font-bold tracking-tight text-ink no-underline"
        >
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center rounded-md bg-accent text-sm font-extrabold text-on-accent"
          >
            {monogram}
          </span>
          <span className="sr-only text-lg sm:not-sr-only">{displayName}</span>
        </a>

        <HeaderNav
          labels={labels}
          navLabel={dict.a11y.mainNavigation}
          openLabel={dict.a11y.menuOpen}
          closeLabel={dict.a11y.menuClose}
        />

        <div className="order-3 ms-auto flex items-center gap-1 lg:ms-6">
          <LanguageSwitcher locale={locale} label={dict.a11y.languageSwitch} />
          <ThemeToggle label={dict.a11y.themeSwitch} />
        </div>
      </div>
    </header>
  );
}
