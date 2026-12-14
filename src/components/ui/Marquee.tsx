import styles from "./Marquee.module.css";

type MarqueeProps = {
  items: string[];
};

/** A continuously scrolling band of short phrases. */
export function Marquee({ items }: MarqueeProps) {
  return (
    <div className={styles.marquee}>
      <ul className={styles.track}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {/* A second copy makes the loop seamless; hidden from assistive tech */}
      <ul className={styles.track} aria-hidden="true">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
