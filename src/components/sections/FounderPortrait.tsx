import Image from "next/image";
import { getInitials } from "@/lib/initials";
import type { Portrait } from "@/types/content";
import styles from "./FounderPortrait.module.css";

type FounderPortraitProps = {
  name: string;
  /** Without a portrait, a monogram of the initials is shown instead. */
  portrait?: Portrait;
};

export function FounderPortrait({ name, portrait }: FounderPortraitProps) {
  return (
    <div className={styles.portrait}>
      <div className={styles.frame}>
        {portrait ? (
          <Image
            src={portrait.src}
            alt={portrait.alt}
            fill
            sizes="(min-width: 768px) 420px, 90vw"
            className={styles.image}
          />
        ) : (
          <span className={styles.monogram} aria-hidden="true">
            {getInitials(name)}
          </span>
        )}
      </div>
      <span className={styles.accent} aria-hidden="true" />
    </div>
  );
}
