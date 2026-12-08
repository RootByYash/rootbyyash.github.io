import Link from "next/link";
import type { ArticleSection, ArticleSummary } from "@/content/writeup-types";
import WriteupImage from "./WriteupImage";

export default function ArticleCard({ article, section = "writeups", detail }: { article: ArticleSummary; section?: ArticleSection; detail: string }) {
  return (
    <li className="min-w-0 rounded-panel border border-border bg-surface p-5 wrap-anywhere">
      {article.cover && <WriteupImage image={article.cover} />}
      <p className="font-mono text-xs text-muted">{detail}</p>
      <h2 className="mt-2 text-xl font-semibold">
        <Link href={`/${section}/${article.slug}/`} prefetch={false} className="rounded-sm text-accent underline underline-offset-4">
          {article.title}
        </Link>
      </h2>
      <p className="mt-2 text-muted">{article.description}</p>
      <p className="mt-3 text-sm text-muted">
        <time dateTime={article.date}>{article.date}</time> · {article.readingMinutes} min read
      </p>
      {article.tags.length > 0 && (
        <ul aria-label="Tags" className="mt-3 flex flex-wrap gap-2">
          {article.tags.map((tag) => <li key={tag} className="rounded-md border border-border px-2 py-1 font-mono text-xs">{tag}</li>)}
        </ul>
      )}
    </li>
  );
}
