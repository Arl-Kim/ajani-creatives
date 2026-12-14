import { socialIcons } from "@/components/icons/SocialIcons";
import { resolveSocialLinks } from "@/lib/social";
import type { SocialProfiles } from "@/types/site";
import styles from "./SocialLinks.module.css";

type SocialLinksProps = {
  social: SocialProfiles;
};

/** Icon links to every configured social profile. */
export function SocialLinks({ social }: SocialLinksProps) {
  const links = resolveSocialLinks(social);

  if (links.length === 0) return null;

  return (
    <ul className={styles.list} aria-label="Social media profiles">
      {links.map(({ id, label, href }) => {
        const Icon = socialIcons[id];

        return (
          <li key={id}>
            <a
              href={href}
              className={styles.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (opens in a new tab)`}
            >
              <Icon size={20} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
