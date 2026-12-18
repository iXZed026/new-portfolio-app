import { siteConfig, socialLinks } from "@/config/site";
import { sectionIds } from "@/config/sections";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { localizeDigits } from "@/lib/format";
import { SocialIcon } from "@/components/shared/icons";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = localizeDigits(new Date().getFullYear(), locale);
  const displayName = locale === "fa" ? siteConfig.nameFa : siteConfig.name;
  const otherName = locale === "fa" ? siteConfig.name : siteConfig.nameFa;

  return (
    <footer className="contrast-panel on-contrast border-t border-contrast-line">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-2xl font-extrabold tracking-tight">
              {displayName} <span lang={locale === "fa" ? "en" : "fa"} className="muted text-lg font-semibold">{otherName}</span>
            </p>
            <p className="muted mt-3 max-w-sm">{dict.footer.tagline}</p>
          </div>

          <nav aria-label={dict.footer.navTitle} className="md:col-span-3">
            <p className="text-sm font-semibold">{dict.footer.navTitle}</p>
            <ul className="mt-3 space-y-2">
              {sectionIds.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className="muted transition-colors hover:text-accent">
                    {dict.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="text-sm font-semibold">{dict.footer.connectTitle}</p>
            <ul className="mt-3 space-y-2">
              {socialLinks.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="muted inline-flex items-center gap-2 transition-colors hover:text-accent"
                    aria-label={`${social.label}: ${social.handle} (${dict.a11y.externalLink})`}
                  >
                    <SocialIcon id={social.id} className="h-4 w-4" />
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="muted mt-12 flex flex-col gap-3 border-t border-contrast-line pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {displayName}. {dict.footer.rights}
          </p>
          <p>{dict.footer.builtWith}</p>
          <a href="#home" className="hover:text-accent">
            {dict.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
