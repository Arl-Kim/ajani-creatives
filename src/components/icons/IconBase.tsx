import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type IconProps = Omit<ComponentPropsWithoutRef<"svg">, "children"> & {
  /** Width and height; a number means pixels. */
  size?: number | string;
};

type IconBaseProps = IconProps & { children: ReactNode };

/**
 * Shared wrapper for every icon: a 24×24 grid, 2px rounded stroke, and
 * the surrounding text color. Decorative by default; give the parent
 * link or button an accessible name instead.
 */
export function IconBase({ size = 24, children, ...props }: IconBaseProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}
