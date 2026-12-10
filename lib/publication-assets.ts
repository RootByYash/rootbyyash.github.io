import { existsSync, lstatSync, readdirSync, realpathSync } from "node:fs";
import { resolve } from "node:path";
import { certifications } from "@/content/certifications";
import { projects } from "@/content/projects";
import type { Article } from "@/lib/writeups";

const protectedDirectories: readonly string[] = ["projects", "certificates", "writeups", "journal"];
const rasterPath = /^(?:[a-z0-9][a-z0-9_-]*\/)*[a-z0-9][a-z0-9_-]*\.(?:png|jpe?g|webp|avif|gif)$/i;

function publishingError(path: string, reason: string): never {
  throw new Error(`Publication asset ${path}: ${reason}. Reference an approved image from published content or move unpublished files out of public/.`);
}

export function validatePublicationAssets(articles: readonly Article[]) {
  const approved = new Set<string>();

  function approve(directory: string, image: { src: string; alt: string; width: number; height: number }) {
    const prefix = `/${directory}/`;
    if (!image.src.startsWith(prefix) || !rasterPath.test(image.src.slice(prefix.length))) {
      publishingError(image.src, `expected a local raster image under public/${directory}/`);
    }
    if (!image.alt.trim() || ![image.width, image.height].every((size) => Number.isSafeInteger(size) && size > 0)) {
      publishingError(image.src, "expected meaningful alt text and positive integer dimensions");
    }
    approved.add(image.src);
  }

  for (const project of projects) {
    if (project.image) approve("projects", project.image);
  }
  for (const certificate of certifications) {
    if ("image" in certificate && certificate.image) approve("certificates", certificate.image);
  }
  for (const article of articles) {
    for (const image of article.images) approve(article.section, image);
    if (article.cover) approve(article.section, article.cover);
  }

  const publicRoot = resolve("public");
  if (existsSync(publicRoot)) {
    if (!lstatSync(publicRoot).isDirectory() || realpathSync(publicRoot) !== publicRoot) {
      publishingError("public/", "expected a regular directory");
    }

    function inspect(path: string) {
      const file = resolve(publicRoot, path.slice(1));
      const stat = lstatSync(file);
      if (stat.isDirectory() && realpathSync(file) === file) {
        for (const name of readdirSync(file).sort()) inspect(`${path}/${name}`);
        return;
      }
      if (!stat.isFile() || realpathSync(file) !== file || !approved.delete(path)) {
        publishingError(`public${path}`, "unexpected, unreferenced, or non-regular protected file");
      }
    }

    for (const name of readdirSync(publicRoot).sort()) {
      if (!protectedDirectories.includes(name.toLowerCase())) continue;
      if (!protectedDirectories.includes(name)) {
        publishingError(`public/${name}`, "protected directory names must be lowercase");
      }
      inspect(`/${name}`);
    }
  }

  for (const path of approved) publishingError(`public${path}`, "referenced image is missing");
}
