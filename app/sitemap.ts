import type { MetadataRoute } from "next";
import { contact } from "@/content/contact";
import { validatePublicationAssets } from "@/lib/publication-assets";
import { getPublishedJournal, getPublishedWriteups } from "@/lib/writeups";

const pagePaths = ["/", "/about/", "/projects/", "/writeups/", "/journal/", "/contact/"];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = [...getPublishedWriteups(), ...getPublishedJournal()];
  validatePublicationAssets(articles);

  if (process.env.ROOTBYYASH_LOCAL_PREVIEW === "1") return [];

  return [...pagePaths, ...articles.map(({ section, slug }) => `/${section}/${slug}/`)]
    .map((path) => ({ url: new URL(path, contact.website).href }));
}
