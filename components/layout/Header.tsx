import Link from "next/link";
import PrimaryNav from "./PrimaryNav";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-10 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2 focus:text-accent"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-md font-mono font-semibold text-foreground hover:underline"
        >
          <span aria-hidden="true" className="mr-2 text-accent">&gt;</span>
          RootByYash
          <span aria-hidden="true" className="text-accent">_</span>
        </Link>
        <PrimaryNav />
      </div>
    </header>
  );
}
