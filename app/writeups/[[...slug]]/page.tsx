import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import WriteupImage from "@/components/writeups/WriteupImage";
import WriteupsListing, { listingMetadata } from "@/components/writeups/WriteupsListing";
import { renderWriteup } from "@/lib/writeup-markdown";
import { getPublishedWriteups } from "@/lib/writeups";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: [] }, ...getPublishedWriteups().map(({ slug }) => ({ slug: [slug] }))];
}

function articleFor(slug: string[]) {
  if (slug.length !== 1) notFound();
  const article = getPublishedWriteups().find((entry) => entry.slug === slug[0]);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: PageProps<"/writeups/[[...slug]]">): Promise<Metadata> {
  const { slug } = await params;
  if (!slug?.length) return listingMetadata;
  const article = articleFor(slug);
  const title = `${article.title} | RootByYash`;
  return {
    title,
    description: article.description,
    alternates: { canonical: `/writeups/${article.slug}/` },
    openGraph: { title, description: article.description, siteName: "RootByYash", type: "article", publishedTime: article.date },
  };
}

export default async function WriteupPage({ params }: PageProps<"/writeups/[[...slug]]">) {
  const { slug } = await params;
  if (!slug?.length) return <WriteupsListing />;
  const article = articleFor(slug);
  const { body, toc } = renderWriteup(article);

  return (
    <article className="w-full min-w-0 space-y-8 py-4 wrap-anywhere sm:py-8">
      <Link href="/writeups/" prefetch={false} className="inline-flex min-h-11 items-center rounded-sm text-accent underline underline-offset-4">
        Back to all write-ups
      </Link>
      <header className="max-w-3xl space-y-4">
        <p className="font-mono text-sm text-accent">{article.platform} · {article.difficulty} · {article.category}</p>
        <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">{article.title}</h1>
        <p className="text-lg text-muted">{article.description}</p>
        <p className="text-sm text-muted"><time dateTime={article.date}>{article.date}</time> · {article.readingMinutes} min read</p>
        {article.tags.length > 0 && (
          <ul aria-label="Tags" className="flex flex-wrap gap-2">
            {article.tags.map((tag) => <li key={tag} className="rounded-md border border-border px-2 py-1 font-mono text-xs">{tag}</li>)}
          </ul>
        )}
        {article.cover && <WriteupImage image={article.cover} />}
        <p className="rounded-panel border border-border bg-surface p-4 text-sm text-muted">
          This write-up documents an authorized lab for educational purposes.
        </p>
      </header>
      <div className={toc.length ? "grid min-w-0 gap-8 lg:grid-cols-[14rem_minmax(0,1fr)]" : "min-w-0"}>
        {toc.length > 0 && (
          <nav aria-label="Table of contents" className="min-w-0 self-start rounded-panel border border-border bg-surface p-4">
            <p className="text-sm font-semibold">On this page</p>
            <ul className="mt-3 space-y-2 text-sm">
              {toc.map(({ id, label, depth }) => (
                <li key={id} className={depth === 3 ? "pl-4" : undefined}>
                  <a href={`#${id}`} className="rounded-sm text-accent underline underline-offset-4">{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="min-w-0 max-w-3xl space-y-5 leading-relaxed text-muted">{body}</div>
      </div>
    </article>
  );
}
