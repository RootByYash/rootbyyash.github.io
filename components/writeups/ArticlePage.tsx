import type { Metadata } from "next";
import Link from "next/link";
import WriteupImage from "./WriteupImage";
import { renderArticle } from "@/lib/writeup-markdown";
import type { Article } from "@/lib/writeups";

export function articleMetadata(article: Article): Metadata {
  const title = `${article.title} | RootByYash`;
  return {
    title,
    description: article.description,
    alternates: { canonical: `/${article.section}/${article.slug}/` },
    openGraph: { title, description: article.description, siteName: "RootByYash", type: "article", publishedTime: article.date, tags: article.tags },
  };
}

export default function ArticlePage({ article, detail, backLabel, notice }: {
  article: Article;
  detail: string;
  backLabel: string;
  notice?: string;
}) {
  const { body, toc } = renderArticle(article);
  return (
    <article className="w-full min-w-0 space-y-8 py-4 wrap-anywhere sm:py-8">
      <Link href={`/${article.section}/`} prefetch={false} className="inline-flex min-h-11 items-center rounded-sm text-accent underline underline-offset-4">
        {backLabel}
      </Link>
      <header className="max-w-3xl space-y-4">
        <p className="font-mono text-sm text-accent">{detail}</p>
        <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">{article.title}</h1>
        <p className="text-lg text-muted">{article.description}</p>
        <p className="text-sm text-muted"><time dateTime={article.date}>{article.date}</time> · {article.readingMinutes} min read</p>
        {article.tags.length > 0 && (
          <ul aria-label="Tags" className="flex flex-wrap gap-2">
            {article.tags.map((tag) => <li key={tag} className="rounded-md border border-border px-2 py-1 font-mono text-xs">{tag}</li>)}
          </ul>
        )}
        {article.cover && <WriteupImage image={article.cover} />}
        {notice && <p className="rounded-panel border border-border bg-surface p-4 text-sm text-muted">{notice}</p>}
      </header>
      <div className={toc.length ? "grid min-w-0 gap-8 lg:grid-cols-[14rem_minmax(0,1fr)]" : "min-w-0"}>
        {toc.length > 0 && (
          <nav aria-label="Table of contents" className="min-w-0 self-start rounded-panel border border-border bg-surface p-4">
            <p className="text-sm font-semibold">On this page</p>
            <ul className="mt-3 space-y-2 text-sm">
              {toc.map(({ id, label, depth }) => (
                <li key={id} className={depth === 3 ? "pl-4" : undefined}>
                  <Link href={`#${id}`} prefetch={false} className="rounded-sm text-accent underline underline-offset-4">{label}</Link>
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
