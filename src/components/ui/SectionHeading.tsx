import { Eyebrow } from "./Eyebrow";
import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  /** Semantic level only. Each page has exactly one h1; sections use h2. */
  level?: 1 | 2 | 3;
  align?: "start" | "center";
  /** Pass to Section's labelledBy to name the section. */
  id?: string;
};

/** Eyebrow, title and description block that opens a section. */
export function SectionHeading({
  title,
  eyebrow,
  description,
  level = 2,
  align = "start",
  id,
}: SectionHeadingProps) {
  const Heading = `h${level}` as const;

  return (
    <div className={`${styles.heading} ${styles[align]}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading id={id} className={styles.title}>
        {title}
      </Heading>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
