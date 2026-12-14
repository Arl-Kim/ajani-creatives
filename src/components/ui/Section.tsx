import type { ReactNode } from "react";
import { Container } from "./Container";
import styles from "./Section.module.css";

type SectionProps = {
  children: ReactNode;
  /** Anchor target for in-page links. */
  id?: string;
  /** Id of the heading that names this section (makes it a landmark). */
  labelledBy?: string;
  tone?: "plain" | "tint" | "dark";
};

/** A full-width page section with consistent spacing and an optional tone. */
export function Section({
  children,
  id,
  labelledBy,
  tone = "plain",
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${styles.section} ${styles[tone]}`}
    >
      <Container className={styles.content}>{children}</Container>
    </section>
  );
}
