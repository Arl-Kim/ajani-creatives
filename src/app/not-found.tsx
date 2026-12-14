import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <Container className={styles.wrapper}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>This page wandered off.</h1>
      <p className={styles.text}>
        The page you are looking for does not exist or has moved. Let us get you
        back to the good stuff.
      </p>
      <ButtonLink href="/">Back to home</ButtonLink>
    </Container>
  );
}
