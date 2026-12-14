"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type NavLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
};

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** A link that marks itself as the current page for assistive tech and CSS. */
export function NavLink({ href, children, className, onClick }: NavLinkProps) {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      className={className}
      onClick={onClick}
      aria-current={isActive(pathname, href) ? "page" : undefined}
    >
      {children}
    </Link>
  );
}
