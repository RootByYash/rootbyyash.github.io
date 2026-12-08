"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

type NavigationItem = {
  label: string;
  href?: `/${string}`;
};

const navigationItems: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Projects", href: "/projects/" },
  { label: "Writeups", href: "/writeups/" },
  { label: "Journal" },
];

export default function PrimaryNav() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const isOpen = openPath === pathname;

  if (openPath !== null && !isOpen) setOpenPath(null);

  useEffect(() => {
    if (!isOpen) return;
    const closeMenu = () => setOpenPath(null);
    window.addEventListener("popstate", closeMenu);
    return () => window.removeEventListener("popstate", closeMenu);
  }, [isOpen]);

  return (
    <div className="flex h-16 w-full items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
      <Link
        href="/"
        onClick={() => setOpenPath(null)}
        className="inline-flex min-h-11 items-center rounded-md font-mono font-semibold text-foreground hover:underline"
      >
        <span aria-hidden="true" className="mr-2 text-accent">&gt;</span>
        RootByYash
        <span aria-hidden="true" className="text-accent">_</span>
      </Link>
      <nav
        aria-label="Primary"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpenPath(null);
        }}
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !isOpen) return;
          event.preventDefault();
          setOpenPath(null);
          toggleRef.current?.focus();
        }}
      >
        <button
          ref={toggleRef}
          type="button"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls={menuId}
          onClick={() => setOpenPath(isOpen ? null : pathname)}
          className="grid size-11 place-items-center rounded-md text-foreground hover:bg-background hover:text-accent md:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="size-5"
          >
            <path d={isOpen ? "m6 6 12 12M18 6 6 18" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
        <ul
          id={menuId}
          className={`${isOpen ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-4rem-1px)] flex-col gap-1 overflow-y-auto border-b border-border bg-surface p-4 text-sm md:static md:flex md:max-h-none md:flex-row md:items-center md:gap-2 md:overflow-visible md:border-0 md:p-0`}
        >
          {navigationItems.map(({ label, href }) => (
            <li key={label}>
              {href ? (
                <Link
                  href={href}
                  prefetch={href === "/" ? undefined : false}
                  aria-current={pathname === (href.replace(/\/$/, "") || "/")
                    ? "page"
                    : href === "/writeups/" && pathname.startsWith("/writeups/") ? "location" : undefined}
                  onClick={() => setOpenPath(null)}
                  onNavigate={() => {
                    if (!isOpen) return;
                    document.getElementById("main-content")?.focus();
                  }}
                  className="flex min-h-11 items-center rounded-md px-3 text-foreground hover:bg-background hover:text-accent aria-[current]:font-semibold aria-[current]:text-accent aria-[current]:underline aria-[current]:underline-offset-4"
                >
                  {label}
                </Link>
              ) : (
                <span className="flex min-h-11 flex-wrap items-center gap-x-2 rounded-md px-3 text-muted md:flex-col md:justify-center md:leading-tight">
                  {label}
                  <span className="text-xs">Coming soon</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
