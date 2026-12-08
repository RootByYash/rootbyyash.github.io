import ArticlePage, { articleMetadata } from "@/components/writeups/ArticlePage";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WriteupsListing, { listingMetadata } from "@/components/writeups/WriteupsListing";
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
  return articleMetadata(article);
}

export default async function WriteupPage({ params }: PageProps<"/writeups/[[...slug]]">) {
  const { slug } = await params;
  if (!slug?.length) return <WriteupsListing />;
  const article = articleFor(slug);
  return (
    <ArticlePage
      article={article}
      detail={[article.platform, article.difficulty, article.category].join(" · ")}
      backLabel="Back to all write-ups"
      notice="This write-up documents an authorized lab or self-contained practice exercise for educational purposes."
    />
  );
}
