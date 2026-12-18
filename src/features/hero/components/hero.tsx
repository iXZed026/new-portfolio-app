import type { CSSProperties } from "react";
import { siteConfig } from "@/config/site";
import { siteAssets } from "@/config/assets";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { MediaFrame } from "@/components/shared/media-frame";
import { SocialList } from "@/components/ui/social-list";

interface HeroProps {
  locale: Locale;
  dict: Dictionary;
}

const delay = (value: string) => ({ "--d": value }) as CSSProperties;

export function Hero({ locale, dict }: HeroProps) {
  const isFa = locale === "fa";
  const [first, last] = isFa ? ["دانیال", "لطفی"] : ["Danyal", "Lotfi"];
  const secondary = isFa ? siteConfig.name : siteConfig.nameFa;
  const secondaryLang = isFa ? "en" : "fa";
  const availability = siteConfig.availability?.[locale];

  return (
    <section id="home" aria-labelledby="hero-heading" className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="hero-role enter-fade" style={delay("0.05s")}>
            {dict.hero.role}
          </p>

          <h1 id="hero-heading" className="lockup mt-4">
            <span className="lockup-row enter-rise" style={delay("0.08s")}>
              {first}
            </span>{" "}
            <span className="lockup-row enter-rise" style={delay("0.16s")}>
              <span>{last}</span>{" "}
              <span className="lockup-leader" aria-hidden="true" />{" "}
              <span className="lockup-secondary" lang={secondaryLang}>
                {secondary}
              </span>
            </span>
          </h1>

          <p className="hero-intro enter-fade mt-6" style={delay("0.3s")}>
            {dict.hero.intro}
          </p>

          <div className="enter-fade mt-8 flex flex-wrap items-center gap-x-3 gap-y-4" style={delay("0.4s")}>
            <a href="#projects" className="btn btn-primary">
              {dict.hero.ctaProjects}
            </a>
            <a href="#contact" className="btn btn-ghost">
              {dict.hero.ctaContact}
            </a>
            <div className="ms-1">
              <SocialList label={dict.a11y.socialProfiles} externalLabel={dict.a11y.externalLink} />
            </div>
          </div>

          {availability ? (
            <p className="enter-fade mt-6 flex items-center gap-2 text-sm font-medium text-ink-2" style={delay("0.5s")}>
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
              {availability}
            </p>
          ) : null}
        </div>

        <div className="enter-fade" style={delay("0.2s")}>
          <div className="portrait">
            <div className="portrait-keyline" aria-hidden="true" />
            <div className="portrait-frame">
              <MediaFrame
                asset={siteAssets.heroPortrait}
                locale={locale}
                variant="portrait"
                priority
                sizes="(min-width: 1024px) 34vw, 90vw"
                placeholderLabel={dict.hero.portraitPlaceholder}
              />
            </div>
            <div className="portrait-plate">
              <p className="text-xs font-medium text-ink-3">{dict.hero.stackLabel}</p>
              <ul className="stack-list mt-1">
                {dict.hero.stack.map((item) => (
                  <li key={item}>
                    <span lang="en">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
