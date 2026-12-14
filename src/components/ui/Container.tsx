import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Container.module.css";

type ContainerProps = {
  children: ReactNode;
  /** Layout-only extras; do not override width, margin or padding. */
  className?: string;
};

export function Container({ children, className }: ContainerProps) {
  return <div className={cx(styles.container, className)}>{children}</div>;
}
