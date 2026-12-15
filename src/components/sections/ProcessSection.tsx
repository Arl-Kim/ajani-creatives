import { HorizontalScroll } from "@/components/ui/HorizontalScroll";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProcessStep, SectionIntro } from "@/types/content";
import styles from "./ProcessSection.module.css";

type ProcessSectionProps = {
  intro: SectionIntro;
  steps: ProcessStep[];
};

export function ProcessSection({ intro, steps }: ProcessSectionProps) {
  return (
    <HorizontalScroll
      id="process"
      labelledBy="process-heading"
      tone="dark"
      intro={
        <SectionHeading
          id="process-heading"
          eyebrow={intro.eyebrow}
          title={intro.title}
          description={intro.description}
        />
      }
      items={steps.map((step, index) => ({
        id: step.id,
        content: (
          <article className={styles.step}>
            <span className={styles.number} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.description}>{step.description}</p>
          </article>
        ),
      }))}
    />
  );
}
