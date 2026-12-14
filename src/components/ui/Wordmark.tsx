import styles from "./Wordmark.module.css";

/** Text logo. Colors can be inverted by setting --wordmark-* on a parent. */
export function Wordmark() {
  return (
    <span className={styles.wordmark}>
      <span className={styles.primary}>Ajani</span>
      <span className={styles.secondary}>Creatives</span>
    </span>
  );
}
