import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SectionIntro, Service } from "@/types/content";
import { ServiceCard } from "./ServiceCard";
import styles from "./ServicesOverview.module.css";

type ServicesOverviewProps = {
  intro: SectionIntro;
  services: Service[];
};

export function ServicesOverview({ intro, services }: ServicesOverviewProps) {
  return (
    <Section id="services" labelledBy="services-heading">
      <SectionHeading
        id="services-heading"
        eyebrow={intro.eyebrow}
        title={intro.title}
        description={intro.description}
      />
      <ul className={styles.grid}>
        {services.map((service, index) => (
          <li key={service.id} className={styles.item}>
            <Reveal delay={index * 100} className={styles.reveal}>
              <ServiceCard service={service} index={index} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
