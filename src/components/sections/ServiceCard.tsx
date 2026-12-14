import Link from "next/link";
import { serviceIcons } from "@/components/icons/ServiceIcons";
import { ArrowRightIcon } from "@/components/icons/UiIcons";
import utilities from "@/styles/utilities.module.css";
import type { Service } from "@/types/content";
import styles from "./ServiceCard.module.css";

type ServiceCardProps = {
  service: Service;
  index: number;
};

/**
 * Front: icon, title and teaser. Back: summary, highlights and a link.
 * On hover-capable devices the card flips; elsewhere both faces are stacked.
 */
export function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = serviceIcons[service.icon];
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className={styles.card}>
      <div className={styles.inner}>
        <div className={`${styles.face} ${styles.front}`}>
          <div className={styles.meta}>
            <span className={styles.icon}>
              <Icon size={28} />
            </span>
            <span className={styles.number} aria-hidden="true">
              {number}
            </span>
          </div>
          <h3 className={styles.title}>{service.title}</h3>
          <p className={styles.teaser}>{service.teaser}</p>
          <p className={styles.hint} aria-hidden="true">
            Hover to explore
            <ArrowRightIcon size={16} />
          </p>
        </div>

        <div className={`${styles.face} ${styles.back}`}>
          <p>{service.summary}</p>
          <ul className={styles.highlights}>
            {service.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <Link href={`/services#${service.id}`} className={styles.link}>
            <span>
              Learn more
              <span className={utilities.visuallyHidden}>
                {" "}
                about {service.title}
              </span>
            </span>
            <ArrowRightIcon size={18} className={styles.arrow} />
          </Link>
        </div>
      </div>
    </article>
  );
}
