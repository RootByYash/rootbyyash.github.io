import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | RootByYash",
};

export default function NotFound() {
  return (
    <div className="w-full max-w-md rounded-panel border border-border bg-surface p-6 sm:p-10">
      <p className="font-mono text-sm text-accent">RootByYash</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">
        <span className="font-mono">404</span> · Page not found
      </h1>
      <p className="mt-3 text-muted">
        The page you requested could not be found.
      </p>
      <Link
        href="/"
        className="mt-5 inline-flex min-h-11 items-center rounded-sm text-accent underline underline-offset-4"
      >
        Back to homepage
      </Link>
    </div>
  );
}
