import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/writeups/WriteupCard";
import ArticleFilter from "@/components/writeups/WriteupFilter";
import ArticlePage, { articleMetadata } from "@/components/writeups/ArticlePage";
import { getPublishedJournal } from "@/lib/writeups";

const description = "Documenting discoveries, experiments and lessons from the world of cybersecurity.";
const title = "Security Journal | RootByYash";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: [] }, ...getPublishedJournal().map(({ slug }) => ({ slug: [slug] }))];
}

function articleFor(slug: string[]) {
  if (slug.length !== 1) notFound();
  const article = getPublishedJournal().find((entry) => entry.slug === slug[0]);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: PageProps<"/journal/[[...slug]]">): Promise<Metadata> {
  const { slug } = await params;
  if (slug?.length) return articleMetadata(articleFor(slug));
  return {
    title,
    description,
    alternates: { canonical: "/journal/" },
    openGraph: { title, description, siteName: "RootByYash", type: "website" },
  };
}

export default async function JournalPage({ params }: PageProps<"/journal/[[...slug]]">) {
  const { slug } = await params;
  if (slug?.length) {
    const article = articleFor(slug);
    return <ArticlePage article={article} detail={article.category} backLabel="Back to all journal entries" />;
  }
  const articles = getPublishedJournal();
  return (
    <div className="w-full space-y-8 py-4 sm:space-y-10 sm:py-8">
      <header>
        <p className="font-mono text-sm font-medium tracking-widest text-accent">05 / SECURITY JOURNAL</p>
        <h1 className="mt-4 text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          Learning in public.
        </h1>
        <p className="mt-4 max-w-prose text-muted sm:text-lg">{description}</p>
      </header>
      {articles.length ? (
        <ArticleFilter section="journal" entries={articles.map((article) => ({
          slug: article.slug, title: article.title, description: article.description,
          tags: article.tags, category: article.category,
          card: <ArticleCard article={article} section="journal" detail={article.category} />,
        }))} />
      ) : (
        <p className="rounded-panel border border-border bg-surface p-5 text-muted sm:p-6">
          Journal entries are being prepared. Learning notes and experiments will appear here.
        </p>
      )}
    </div>
  );
}
