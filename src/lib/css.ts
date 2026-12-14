import type { CSSProperties } from "react";

/** Sets CSS custom properties through the style prop, e.g. cssVars({ "--i": 2 }). */
export function cssVars(
  vars: Record<`--${string}`, string | number>,
): CSSProperties {
  return vars as CSSProperties;
}
