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
      <PrimaryNav />
    </header>
  );
}
