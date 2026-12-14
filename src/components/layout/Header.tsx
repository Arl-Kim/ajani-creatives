import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/ui/Wordmark";
import { siteConfig } from "@/data/site";
import styles from "./Header.module.css";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";

export function Header() {
  const { name, nav, cta } = siteConfig;

  return (
    <header className={styles.header}>
      <Container className={styles.bar}>
        <Link href="/" className={styles.brand} aria-label={`${name} home`}>
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className={styles.desktopNav}>
          <ul className={styles.list}>
            {nav.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} className={styles.link}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.cta}>
          <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
        </div>

        <MobileMenu nav={nav} cta={cta} />
      </Container>
    </header>
  );
}
