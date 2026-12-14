"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cssVars } from "@/lib/css";
import { cx } from "@/lib/cx";
import styles from "./Reveal.module.css";

type RevealProps = {
  children: ReactNode;
  /** Delay in milliseconds, for staggering siblings. */
  delay?: number;
  className?: string;
};

/**
 * Fades its children up as they scroll into view.
 *
 * Content is visible by default. Only blocks that start below the fold are
 * hidden (after hydration) and revealed later, so there is no flicker, and
 * no-JS and reduced-motion users simply see the content.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const startsBelowTheFold =
      element.getBoundingClientRect().top >= window.innerHeight;

    if (prefersReducedMotion || !startsBelowTheFold) return;

    // Set on the DOM node directly: no re-render, and React never owns it.
    element.dataset.reveal = "hidden";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.dataset.reveal = "visible";
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cx(styles.reveal, className)}
      style={
        delay > 0 ? cssVars({ "--reveal-delay": `${delay}ms` }) : undefined
      }
    >
      {children}
    </div>
  );
}
