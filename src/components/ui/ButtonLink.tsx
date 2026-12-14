import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Button.module.css";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "accent" | "primary" | "outline";
  onClick?: () => void;
};

/** A link that looks like a button. */
export function ButtonLink({
  href,
  children,
  variant = "accent",
  onClick,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${styles.button} ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}
