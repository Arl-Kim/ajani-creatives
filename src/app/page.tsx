import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./page.module.css";

// Temporary preview of the layout primitives. Replaced in Step 6.
const blocks = ["One", "Two", "Three"];

export default function HomePage() {
  return (
    <>
      <Section labelledBy="intro-heading">
        <SectionHeading
          id="intro-heading"
          level={1}
          eyebrow="Preview"
          title="Sections, headings and reveals"
          description="Scroll down to watch the blocks fade in one after another."
        />
        <div className={styles.spacer} aria-hidden="true" />
      </Section>

      <Section labelledBy="reveal-heading">
        <SectionHeading
          id="reveal-heading"
          eyebrow="Reveal"
          title="Fades up as you scroll"
          description="Blocks below the fold hide after load, then appear as they approach."
        />
        <div className={styles.grid}>
          {blocks.map((label, index) => (
            <Reveal key={label} delay={index * 120}>
              <div className={styles.block}>{label}</div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="tint" labelledBy="tint-heading">
        <SectionHeading
          id="tint-heading"
          align="center"
          eyebrow="Tint tone"
          title="A soft teal wash"
          description="Text, eyebrow and spacing stay consistent across tones."
        />
      </Section>

      <Section tone="dark" labelledBy="dark-heading">
        <SectionHeading
          id="dark-heading"
          align="center"
          eyebrow="Dark tone"
          title="Everything re-themes itself"
          description="The eyebrow turns orange and muted text stays readable."
        />
        <div className={styles.actions}>
          <ButtonLink href="/contact">Accent button</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Outline button
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
