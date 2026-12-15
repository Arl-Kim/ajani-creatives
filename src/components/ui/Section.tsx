import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import tones from "@/styles/tones.module.css";
import type { Tone } from "@/types/ui";
import { Container } from "./Container";
import styles from "./Section.module.css";

type SectionProps = {
  children: ReactNode;
  /** Anchor target for in-page links. */
  id?: string;
  /** Id of the heading that names this section (makes it a landmark). */
  labelledBy?: string;
  tone?: Tone;
};

/** A full-width page section with consistent spacing and an optional tone. */
export function Section({
  children,
  id,
  labelledBy,
  tone = "plain",
}: SectionProps) {
  const toneClass = tone === "plain" ? styles.plain : tones[tone];

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx(styles.section, toneClass)}
    >
      <Container className={styles.content}>{children}</Container>
    </section>
  );
}
