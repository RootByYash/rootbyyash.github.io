import type { ReactNode } from "react";

const focusAreas = ["Linux", "Networking", "Web Security", "Penetration Testing"];

export default function Hero({ children }: { children?: ReactNode }) {
  return (
    <section
      aria-labelledby="hero-title"
      className={`grid w-full gap-10 py-4 sm:py-8 lg:py-12 ${children ? "lg:grid-cols-2 lg:items-center lg:gap-12" : ""}`}
    >
      <div className="min-w-0 max-w-3xl">
        <p className="font-mono text-sm font-medium tracking-widest text-accent">
          01 / HELLO, WORLD!
        </p>
        <h1
          id="hero-title"
          className="mt-5 text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          Hi, I&apos;m Yash Pagar.
        </h1>
        <p className="mt-3 text-xl leading-tight font-semibold text-accent sm:text-2xl lg:text-3xl">
          Cybersecurity Enthusiast.
        </p>
        <p className="mt-6 max-w-prose text-base text-muted sm:text-lg">
          Computer Engineering student exploring ethical hacking, penetration
          testing and security research through hands-on learning.
        </p>
        <p className="mt-4 text-sm font-medium text-foreground sm:text-base">
          Learning security. Building skills. Exploring systems.
        </p>
        <ul aria-label="Focus areas" className="mt-7 flex flex-wrap gap-2">
          {focusAreas.map((area) => (
            <li
              key={area}
              className="rounded-md border border-border bg-surface px-3 py-1 font-mono text-xs text-muted sm:text-sm"
            >
              {area}
            </li>
          ))}
        </ul>
      </div>
      {children}
    </section>
  );
}
