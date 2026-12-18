import { socialLinks } from "@/config/site";
import { SocialIcon } from "@/components/shared/icons";

/** Icon-only social links for the Hero. Each link has a full accessible name. */
export function SocialList({ label, externalLabel }: { label: string; externalLabel: string }) {
  return (
    <ul aria-label={label} className="flex items-center gap-1">
      {socialLinks.map((social) => (
        <li key={social.id}>
          <a
            href={social.href}
            target="_blank"
            rel="me noopener noreferrer"
            aria-label={`${social.label}: ${social.handle} (${externalLabel})`}
            title={social.label}
            className="icon-btn"
          >
            <SocialIcon id={social.id} className="h-5 w-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
