import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { LinkItem } from "@/types/site";
import styles from "./ClosingCta.module.css";

type ClosingCtaProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
  emailPrompt: string;
  email: string;
};

export function ClosingCta({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  emailPrompt,
  email,
}: ClosingCtaProps) {
  return (
    <Section tone="primary" labelledBy="closing-heading">
      <div className={styles.cta}>
        <SectionHeading
          id="closing-heading"
          align="center"
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        <div className={styles.actions}>
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
          <ButtonLink href={secondaryCta.href} variant="outline">
            {secondaryCta.label}
          </ButtonLink>
        </div>
        <p className={styles.email}>
          {emailPrompt} <a href={`mailto:${email}`}>{email}</a>
        </p>
      </div>
    </Section>
  );
}
