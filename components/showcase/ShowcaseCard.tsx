import Image from "next/image";
import type { ReactNode } from "react";
import type { ShowcaseImage } from "@/content/projects";

export function safeExternalHref(value: string | undefined) {
  if (!value || !/^https:\/\/[^/]/i.test(value) || /[\s\\\p{Cc}]/u.test(value)) {
    return undefined;
  }

  try {
    const url = new URL(value);
    if (url.protocol === "https:" && url.hostname && !url.username && !url.password) {
      return url.href;
    }
  } catch {
    return undefined;
  }
}

export default function ShowcaseCard({
  title,
  image,
  detail,
  actions,
  children,
}: {
  title: string;
  image?: ShowcaseImage<"projects" | "certificates">;
  detail?: string;
  actions?: readonly { label: string; url?: string }[];
  children: ReactNode;
}) {
  const links = actions?.flatMap(({ label, url }) => {
    const href = safeExternalHref(url);
    return href ? [{ label, href }] : [];
  });

  return (
    <li className="min-w-0 rounded-panel border border-border bg-surface p-5 wrap-anywhere">
      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          unoptimized
          className="mb-4 h-auto w-full rounded-md border border-border"
        />
      )}
      {detail && <p className="mb-2 font-mono text-xs text-accent">{detail}</p>}
      <h3 className="font-semibold">{title}</h3>
      <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted">{children}</div>
      {links && links.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-x-4">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-accent underline underline-offset-4"
            >
              {label}<span className="sr-only"> for {title}</span>
            </a>
          ))}
        </div>
      )}
    </li>
  );
}
