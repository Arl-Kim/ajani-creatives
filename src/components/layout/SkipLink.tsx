import styles from "./SkipLink.module.css";

/** Lets keyboard users jump past the header straight to the content. */
export function SkipLink() {
  return (
    <a href="#main" className={styles.skipLink}>
      Skip to main content
    </a>
  );
}
