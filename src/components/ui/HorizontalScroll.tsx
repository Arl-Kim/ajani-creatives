"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ArrowRightIcon } from "@/components/icons/UiIcons";
import { cx } from "@/lib/cx";
import tones from "@/styles/tones.module.css";
import type { Tone } from "@/types/ui";
import styles from "./HorizontalScroll.module.css";

type HorizontalScrollItem = {
  id: string;
  content: ReactNode;
};

type HorizontalScrollProps = {
  /** The first panel, usually a section heading. */
  intro: ReactNode;
  /** Panels that slide past, one after another, as the page scrolls. */
  items: HorizontalScrollItem[];
  id?: string;
  labelledBy?: string;
  tone?: Tone;
};

/**
 * A section that pins to the screen while vertical scrolling slides its
 * panels sideways. Ordinary scrolling is never hijacked: the scroll position
 * simply drives a horizontal translate.
 *
 * The effect only switches on with JavaScript, on screens 768px and wider,
 * and without a reduced-motion preference. Otherwise the panels simply stack.
 *
 * Panels must not contain focusable elements (links, buttons, inputs): focus
 * on an off-screen panel would scroll the clipped stage and break alignment.
 */
export function HorizontalScroll({
  intro,
  items,
  id,
  labelledBy,
  tone = "plain",
}: HorizontalScrollProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!section || !stage || !track) return;

    const mediaQuery = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    );
    let travel = 0;
    let stickyTop = 0;
    let frame = 0;

    // Scroll progress through the pinned range, as a number from 0 to 1.
    const update = () => {
      frame = 0;
      const scrolled = stickyTop - section.getBoundingClientRect().top;
      const progress =
        travel > 0 ? Math.min(1, Math.max(0, scrolled / travel)) : 0;
      section.style.setProperty("--progress", String(progress));
    };

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // How far the track must move: its width minus the visible width.
    const measure = () => {
      stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      travel = Math.max(0, track.scrollWidth - stage.clientWidth);
      section.style.setProperty("--travel", `${travel}px`);
      update();
    };

    const resizeObserver = new ResizeObserver(measure);

    const enable = () => {
      section.dataset.enhanced = "true";
      measure();
      window.addEventListener("scroll", requestUpdate, { passive: true });
      resizeObserver.observe(track);
      resizeObserver.observe(stage);
    };

    const disable = () => {
      section.removeAttribute("data-enhanced");
      section.style.removeProperty("--travel");
      section.style.removeProperty("--progress");
      window.removeEventListener("scroll", requestUpdate);
      resizeObserver.disconnect();
      cancelAnimationFrame(frame);
    };

    const sync = () => {
      if (mediaQuery.matches) enable();
      else disable();
    };

    sync();
    mediaQuery.addEventListener("change", sync);

    return () => {
      mediaQuery.removeEventListener("change", sync);
      disable();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={labelledBy}
      className={cx(styles.root, tone !== "plain" && tones[tone])}
    >
      <div ref={stageRef} className={styles.stage}>
        <div ref={trackRef} className={styles.track}>
          <div className={styles.intro}>{intro}</div>
          <ol className={styles.items}>
            {items.map((item) => (
              <li key={item.id} className={styles.item}>
                {item.content}
              </li>
            ))}
          </ol>
        </div>

        <p className={styles.cue} aria-hidden="true">
          Keep scrolling
          <ArrowRightIcon size={16} />
        </p>
        <div className={styles.progress} aria-hidden="true">
          <span className={styles.bar} />
        </div>
      </div>
    </section>
  );
}
