import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Founder } from "@/types/content";
import type { LinkItem } from "@/types/site";
import { FounderPortrait } from "./FounderPortrait";
import styles from "./FounderSpotlight.module.css";

type FounderSpotlightProps = {
  founder: Founder;
  eyebrow: string;
  cta: LinkItem;
};

export function FounderSpotlight({
  founder,
  eyebrow,
  cta,
}: FounderSpotlightProps) {
  return (
    <Section tone="tint" labelledBy="founder-heading">
      <div className={styles.layout}>
        <Reveal>
          <FounderPortrait name={founder.name} portrait={founder.portrait} />
        </Reveal>

        <Reveal delay={150}>
          <div className={styles.text}>
            <SectionHeading
              id="founder-heading"
              eyebrow={eyebrow}
              title={founder.name}
              description={founder.summary}
            />
            <ul className={styles.values}>
              {founder.values.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
            <ButtonLink href={cta.href} variant="primary">
              {cta.label}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
