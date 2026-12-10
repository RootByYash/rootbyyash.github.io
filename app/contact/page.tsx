import type { Metadata } from "next";
import { contact, contactEmailHref } from "@/content/contact";

const title = "Contact | RootByYash";
const description = "Connect with Yash Pagar about cybersecurity internships, learning opportunities, and collaborations.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact/" },
  openGraph: { siteName: "RootByYash", title, description, type: "website" },
};

export default function ContactPage() {
  const channels = [
    { label: "Email", href: contactEmailHref, text: contact.email },
    ...contact.socials.map(({ label, href }) => ({
      label,
      href,
      text: href.replace(/^https:\/\//, "").replace(/\/$/, ""),
    })),
  ];

  return (
    <div className="w-full space-y-10 py-4 sm:space-y-12 sm:py-8">
      <header>
        <p className="font-mono text-sm font-medium tracking-widest text-accent">06 / CONTACT</p>
        <h1 className="mt-4 text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          Let&apos;s connect.
        </h1>
        <p className="mt-4 max-w-prose text-muted sm:text-lg">
          I&apos;m {contact.name}, a Computer Engineering student interested in cybersecurity internships,
          opportunities to learn from security practitioners, and collaborations on security-focused projects.
        </p>
      </header>

      <ul aria-label="Contact options" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {channels.map(({ label, href, text }) => (
          <li key={label} className="min-w-0">
            <a href={href} className="block h-full rounded-panel border border-border bg-surface p-5 hover:border-accent">
              <h2 className="text-lg font-semibold">{label}</h2>
              <p className="mt-2 text-sm break-all text-accent underline underline-offset-4">{text}</p>
            </a>
          </li>
        ))}
        <li className="rounded-panel border border-border bg-surface p-5">
          <h2 className="text-lg font-semibold">Resume</h2>
          <p className="mt-2 text-sm text-muted">Currently unavailable</p>
        </li>
      </ul>
    </div>
  );
}
