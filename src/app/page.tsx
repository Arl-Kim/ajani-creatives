import styles from "./page.module.css";

// Temporary page to visually verify the design tokens. Replaced in Step 6.
export default function HomePage() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Ajani Creatives</h1>
      <p className={styles.lead}>Site coming soon.</p>

      <ul className={styles.swatches}>
        <li className={`${styles.swatch} ${styles.orange}`}>
          Princeton Orange
        </li>
        <li className={`${styles.swatch} ${styles.teal}`}>Stormy Teal</li>
        <li className={`${styles.swatch} ${styles.graphite}`}>Graphite</li>
        <li className={`${styles.swatch} ${styles.orangeTint}`}>Orange tint</li>
        <li className={`${styles.swatch} ${styles.tealTint}`}>Teal tint</li>
      </ul>
    </main>
  );
}
