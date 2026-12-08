import type { Metadata } from "next";
import WriteupCard from "@/components/writeups/WriteupCard";
import WriteupFilter from "@/components/writeups/WriteupFilter";
import { getPublishedWriteups } from "@/lib/writeups";

const title = "CTF Writeups | RootByYash";
const description =
  "Explore cybersecurity challenge documentation, authorized security lab methodologies and technical learning experiences by Yash Pagar.";

export const listingMetadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/writeups/" },
  openGraph: { siteName: "RootByYash", title, description, type: "website" },
};

export default function WriteupsListing() {
  const articles = getPublishedWriteups();

  return (
    <div className="w-full space-y-8 py-4 sm:space-y-10 sm:py-8">
      <header>
        <p className="font-mono text-sm font-medium tracking-widest text-accent">
          04 / CTF WRITEUPS
        </p>
        <h1 className="mt-4 text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          Every challenge teaches something.
        </h1>
        <p className="mt-4 max-w-prose text-muted sm:text-lg">
          Documenting security challenges, methodologies and lessons learned
          through authorized practice.
        </p>
      </header>

      {articles.length ? (
        <WriteupFilter entries={articles.map((article) => ({
          slug: article.slug, title: article.title, description: article.description,
          tags: article.tags, platform: article.platform, difficulty: article.difficulty,
          category: article.category, card: <WriteupCard article={article} detail={[article.platform, article.difficulty, article.category].join(" · ")} />,
        }))} />
      ) : (
        <p className="rounded-panel border border-border bg-surface p-5 text-muted sm:p-6">
          Write-ups are being prepared. Authorized security lab experiences,
          technical findings and lessons learned will be documented here.
        </p>
      )}
    </div>
  );
}
