import { siteConfig, socialLinks } from "@/config/site";
import type { Dictionary } from "@/i18n/types";
import { SocialIcon } from "@/components/shared/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { CopyEmail } from "./copy-email";

export function Contact({ dict }: { dict: Dictionary }) {
  const { contact } = dict;
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section contrast-panel on-contrast"
    >
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 id="contact-heading" className="h-section">
              {contact.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="muted mt-6 max-w-xl">
            <p>{contact.intro}</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <p className="muted text-sm font-medium">{contact.emailLabel}</p>
            <a href={`mailto:${siteConfig.email}`} className="email-link mt-2 inline-block" lang="en" dir="ltr">
              {siteConfig.email}
            </a>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <CopyEmail email={siteConfig.email} label={contact.copy} doneLabel={contact.copied} />
              <p className="muted text-sm">{contact.responseTime}</p>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:pt-4">
          <Reveal>
            <h3 className="mb-3 text-xl font-bold">{contact.profilesHeading}</h3>
          </Reveal>
          <RevealGroup as="ul">
            {socialLinks.map((social) => (
              <RevealItem as="li" key={social.id}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="social-row"
                >
                  <SocialIcon id={social.id} className="h-5 w-5 flex-none" />
                  <span className="font-semibold">{social.label}</span>
                  <span className="muted ms-auto text-sm" lang="en" dir="ltr">
                    {social.handle}
                  </span>
                  <span className="sr-only-text"> ({dict.a11y.externalLink})</span>
                </a>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
