import { existsSync, lstatSync, readFileSync, readdirSync, realpathSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { cache } from "react";
import type { WriteupImage, WriteupSummary } from "@/content/writeup-types";

const directory = resolve("content/writeups");
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const difficulties = ["Easy", "Medium", "Hard", "Insane"] as const;
const allowedFields = new Set([
  "slug", "title", "description", "platform", "difficulty", "category", "date", "tags", "draft", "cover", "images",
]);

export type Writeup = WriteupSummary & { markdown: string; images: WriteupImage[] };

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown): value is string {
  return typeof value === "string" && value.trim() === value && value.length > 0;
}

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
}

function localImage(value: unknown, slug: string): WriteupImage {
  if (!record(value) || !text(value.src) || !text(value.alt) ||
      typeof value.width !== "number" || !Number.isSafeInteger(value.width) || value.width < 1 ||
      typeof value.height !== "number" || !Number.isSafeInteger(value.height) || value.height < 1 ||
      Object.keys(value).some((key) => !["src", "alt", "width", "height"].includes(key))) {
    throw new Error("images require src, meaningful alt text, and positive integer width and height");
  }

  const prefix = `/writeups/${slug}/`;
  const name = value.src.slice(prefix.length);
  if (!value.src.startsWith(prefix) || !/^[a-z0-9][a-z0-9_-]*\.(?:png|jpe?g|webp|avif|gif)$/i.test(name)) {
    throw new Error(`invalid local image "${value.src}"; expected ${prefix}filename.png (or another supported raster format)`);
  }
  const path = resolve("public", value.src.slice(1));
  if (!existsSync(path) || !lstatSync(path).isFile() || realpathSync(path) !== path) {
    throw new Error(`image "${value.src}" must refer to an existing regular file under public/writeups/${slug}/`);
  }
  return { src: value.src, alt: value.alt, width: value.width, height: value.height };
}

export const getPublishedWriteups = cache((): Writeup[] => {
  if (!existsSync(directory)) return [];
  if (!lstatSync(directory).isDirectory() || realpathSync(directory) !== directory) {
    throw new Error("content/writeups must be a regular directory inside the checkout");
  }

  const slugs = new Set<string>();
  const articles: Writeup[] = [];
  for (const file of readdirSync(directory).filter((name) => name.endsWith(".json")).sort()) {
    try {
      const path = resolve(directory, file);
      if (!lstatSync(path).isFile() || dirname(realpathSync(path)) !== directory) {
        throw new Error("metadata must be a regular file in content/writeups");
      }
      const input: unknown = JSON.parse(readFileSync(path, "utf8"));
      if (!record(input) || typeof input.draft !== "boolean") throw new Error("draft must be a boolean");
      if (input.draft) continue;

      const { slug, title, description, platform, difficulty, category, date, tags } = input;
      if (!text(slug) || !slugPattern.test(slug) || slug.length > 80) throw new Error("slug must be a lowercase ASCII hyphenated identifier of at most 80 characters");
      if (slugs.has(slug)) throw new Error(`duplicate published slug "${slug}"`);
      slugs.add(slug);
      if (file !== `${slug}.json`) throw new Error(`rename the metadata file to "${slug}.json"`);
      if (Object.keys(input).some((key) => !allowedFields.has(key))) throw new Error("unexpected metadata field");
      if (!text(title) || !text(description) || !text(platform) || !text(category)) throw new Error("title, description, platform and category must be nonempty strings");
      const level = difficulties.find((option) => option === difficulty);
      if (!level) throw new Error(`difficulty must be one of ${difficulties.join(", ")}`);
      if (!text(date) || !validDate(date)) throw new Error("date must be a real calendar date in YYYY-MM-DD format");
      if (!Array.isArray(tags) || !tags.every(text) || new Set(tags.map((tag) => tag.toLowerCase())).size !== tags.length) throw new Error("tags must be an array of distinct nonempty strings");
      if (input.images !== undefined && !Array.isArray(input.images)) throw new Error("images must be an array");
      const images: WriteupImage[] = (input.images ?? []).map((image: unknown) => localImage(image, slug));
      if (new Set(images.map(({ src }) => src)).size !== images.length) throw new Error("duplicate image src");
      const cover = input.cover === undefined ? undefined : localImage(input.cover, slug);
      const bodyPath = resolve(directory, `${slug}.md`);
      if (!existsSync(bodyPath) || !lstatSync(bodyPath).isFile() || dirname(realpathSync(bodyPath)) !== directory) {
        throw new Error(`missing regular Markdown file "${slug}.md"`);
      }
      const markdown = readFileSync(bodyPath, "utf8");
      if (!markdown.trim()) throw new Error("Markdown body is empty");
      articles.push({
        slug, title, description, platform, difficulty: level, category, date, tags, cover,
        markdown, images, readingMinutes: Math.max(1, Math.ceil(markdown.trim().split(/\s+/).length / 220)),
      });
    } catch (error) {
      throw new Error(`content/writeups/${file}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  return articles.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
});
