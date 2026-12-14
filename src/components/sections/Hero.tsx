import { Fragment } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cssVars } from "@/lib/css";
import { cx } from "@/lib/cx";
import type { LinkItem } from "@/types/site";
import styles from "./Hero.module.css";

type HeroProps = {
  eyebrow: string;
  /** The headline; each word rises into place in turn. */
  title: string;
  lead: string;
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
};

export function Hero({
  eyebrow,
  title,
  lead,
  primaryCta,
  secondaryCta,
}: HeroProps) {
  const words = title.split(" ");

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <Container className={styles.inner}>
        <div className={styles.enter}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>

        <h1 id="hero-heading" className={styles.title}>
          {words.map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              <span className={styles.mask}>
                <span
                  className={cx(
                    styles.word,
                    index === words.length - 1 && styles.accent,
                  )}
                  style={cssVars({ "--i": index })}
                >
                  {word}
                </span>
              </span>{" "}
            </Fragment>
          ))}
        </h1>

        <p
          className={`${styles.lead} ${styles.enter}`}
          style={cssVars({ "--delay": "650ms" })}
        >
          {lead}
        </p>

        <div
          className={`${styles.actions} ${styles.enter}`}
          style={cssVars({ "--delay": "800ms" })}
        >
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
          <ButtonLink href={secondaryCta.href} variant="outline">
            {secondaryCta.label}
          </ButtonLink>
        </div>
      </Container>

      <div className={styles.shapes} aria-hidden="true">
        <span className={styles.orb} />
        <span className={styles.ring} />
        <span className={styles.dot} />
      </div>
    </section>
  );
}
