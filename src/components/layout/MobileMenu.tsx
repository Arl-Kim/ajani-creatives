"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { IconBase } from "@/components/icons/IconBase";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { LinkItem } from "@/types/site";
import styles from "./MobileMenu.module.css";
import { NavLink } from "./NavLink";

type MobileMenuProps = {
  nav: LinkItem[];
  cta: LinkItem;
};

/** Position in the staggered entrance; the CSS reads it as --i. */
function staggerStyle(index: number): CSSProperties {
  return { "--i": index } as CSSProperties;
}

export function MobileMenu({ nav, cta }: MobileMenuProps) {
  const pathname = usePathname();
  // Open only while the page it was opened on is still showing, so any
  // navigation (links, back/forward) closes it without an effect.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const isOpen = openedOn === pathname;
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = () => setOpenedOn(null);

  // Escape closes the menu and returns focus to the toggle button.
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenedOn(null);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        aria-label="Menu"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setOpenedOn(isOpen ? null : pathname)}
      >
        <IconBase size={22}>
          <line
            className={`${styles.line} ${styles.lineTop}`}
            x1="4"
            y1="7"
            x2="20"
            y2="7"
          />
          <line
            className={`${styles.line} ${styles.lineMiddle}`}
            x1="4"
            y1="12"
            x2="20"
            y2="12"
          />
          <line
            className={`${styles.line} ${styles.lineBottom}`}
            x1="4"
            y1="17"
            x2="20"
            y2="17"
          />
        </IconBase>
      </button>

      <div id={panelId} className={styles.panel} data-open={isOpen}>
        <nav aria-label="Primary">
          <ul className={styles.list}>
            {nav.map((item, index) => (
              <li
                key={item.href}
                className={styles.item}
                style={staggerStyle(index)}
              >
                <NavLink
                  href={item.href}
                  className={styles.link}
                  onClick={close}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.item} style={staggerStyle(nav.length)}>
          <ButtonLink href={cta.href} onClick={close}>
            {cta.label}
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
