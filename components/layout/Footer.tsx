import Link from "next/link";
import { contact, contactEmailHref } from "@/content/contact";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 text-sm sm:grid-cols-2 sm:px-6 lg:px-8">
        <div className="min-w-0">
          <Link href="/" className="inline-flex min-h-11 items-center rounded-md font-mono font-semibold hover:underline">
            RootByYash
          </Link>
          <p className="text-muted">Learn. Explore. Secure.</p>
          <p className="mt-3 text-muted">© {new Date().getUTCFullYear()} {contact.name}</p>
        </div>
        <div className="min-w-0">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5">
              <li className="min-w-0">
                <a href={contactEmailHref} className="inline-flex min-h-11 items-center rounded-md break-all text-accent underline underline-offset-4">
                  {contact.email}
                </a>
              </li>
              {contact.socials.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="inline-flex min-h-11 items-center rounded-md text-accent underline underline-offset-4">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="max-w-prose text-muted">
            To report a security issue with this site, please email me privately and omit sensitive data. Only test systems you have permission to assess.
          </p>
        </div>
      </div>
    </footer>
  );
}
