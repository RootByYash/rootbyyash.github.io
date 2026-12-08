import Link from "next/link";
import type { WriteupSummary } from "@/content/writeup-types";
import WriteupImage from "./WriteupImage";

export default function WriteupCard({ article }: { article: WriteupSummary }) {
  return (
    <li className="min-w-0 rounded-panel border border-border bg-surface p-5 wrap-anywhere">
      {article.cover && <WriteupImage image={article.cover} />}
      <p className="font-mono text-xs text-muted">{article.platform} · {article.difficulty} · {article.category}</p>
      <h2 className="mt-2 text-xl font-semibold">
        <Link href={`/writeups/${article.slug}/`} prefetch={false} className="rounded-sm text-accent underline underline-offset-4">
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
