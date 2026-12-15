import Link from "next/link";
import type { ReactNode } from "react";
import utilities from "@/styles/utilities.module.css";
import styles from "./Button.module.css";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "accent" | "primary" | "outline";
  onClick?: () => void;
};

function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

/** A link that looks like a button. External URLs open in a new tab. */
export function ButtonLink({
  href,
  children,
  variant = "accent",
  onClick,
}: ButtonLinkProps) {
  const className = `${styles.button} ${styles[variant]}`;

  if (isExternal(href)) {
    return (
      <a
        href={href}
        className={className}
        onClick={onClick}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
        <span className={utilities.visuallyHidden}> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
