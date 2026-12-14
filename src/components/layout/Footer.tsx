import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Wordmark } from "@/components/ui/Wordmark";
import { siteConfig } from "@/data/site";
import { telHref, whatsAppHref } from "@/lib/contact";
import utilities from "@/styles/utilities.module.css";
import styles from "./Footer.module.css";

// Evaluated when the site is built, so the year updates on each deploy.
const currentYear = new Date().getFullYear();

export function Footer() {
  const { name, tagline, location, contact, nav, social, developer } =
    siteConfig;

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.about}>
            <Link href="/" className={styles.brand} aria-label={`${name} home`}>
              <Wordmark />
            </Link>
            <p className={styles.tagline}>{tagline}</p>
          </div>

          <nav aria-label="Footer">
            <h2 className={styles.heading}>Explore</h2>
            <ul className={styles.list}>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={styles.heading}>Get in touch</h2>
            <ul className={styles.list}>
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <a href={telHref(contact.phone.e164)}>
                  {contact.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={whatsAppHref(contact.phone.e164)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp us
                  <span className={utilities.visuallyHidden}>
                    {" "}
                    (opens in a new tab)
                  </span>
                </a>
              </li>
              <li className={styles.muted}>
                {location.city}, {location.country}
                {location.remote ? " · Working remotely" : ""}
              </li>
            </ul>
          </div>

          {social.platforms.length > 0 && (
            <div>
              <h2 className={styles.heading}>Follow</h2>
              <SocialLinks social={social} />
            </div>
          )}
        </div>

        <div className={styles.legal}>
          <p>
            © {currentYear} {name}. All rights reserved.
          </p>
          <p>
            Powered By{" "}
            <a href={developer.href} target="_blank" rel="noopener noreferrer">
              {developer.label}
              <span className={utilities.visuallyHidden}>
                {" "}
                (opens in a new tab)
              </span>
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
