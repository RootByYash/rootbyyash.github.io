import { spawnSync } from "node:child_process";
import {
  cpSync, createReadStream, existsSync, lstatSync, mkdirSync, mkdtempSync,
  readdirSync, realpathSync, renameSync, rmSync, statSync,
} from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const project = realpathSync(resolve(dirname(fileURLToPath(import.meta.url)), ".."));
const local = resolve(project, ".local-preview");
const fixtures = resolve(local, "fixtures");
const previewSite = resolve(local, "site");
const lock = resolve(local, "build-lock");
const port = 4174;

function isInside(parent, path) {
  const part = relative(parent, path);
  return part !== "" && part !== ".." && !part.startsWith(`..${sep}`) && !isAbsolute(part);
}

function removeLocal(path) {
  if (!isInside(local, path) || realpathSync(local) !== local) {
    throw new Error("Refusing to remove a path outside .local-preview.");
  }
  rmSync(path, { recursive: true, force: true });
}

function assertNoSymlinks(path) {
  const info = lstatSync(path);
  if (info.isSymbolicLink()) throw new Error(`Preview fixture cannot be a symlink: ${relative(project, path)}`);
  if (info.isDirectory()) {
    for (const name of readdirSync(path)) assertNoSymlinks(resolve(path, name));
  }
}

function build() {
  const site = previewSite;
  if (!existsSync(fixtures)) throw new Error("Add local fixtures under .local-preview/fixtures first.");
  assertNoSymlinks(fixtures);
  mkdirSync(lock);
  let workspace;
  try {
    workspace = mkdtempSync(resolve(local, "build-"));
    for (const path of [
      "app", "components", "content", "lib",
      "package.json", "package-lock.json", "tsconfig.json", "next.config.ts", "postcss.config.mjs",
    ]) {
      cpSync(resolve(project, path), resolve(workspace, path), { recursive: true });
    }
    const publicAssets = resolve(project, "public");
    if (existsSync(publicAssets)) cpSync(publicAssets, resolve(workspace, "public"), { recursive: true });
    for (const path of ["content", "public"]) {
      const overlay = resolve(fixtures, path);
      if (existsSync(overlay)) cpSync(overlay, resolve(workspace, path), { recursive: true });
    }

    const result = spawnSync(process.execPath, [resolve(project, "node_modules/next/dist/bin/next"), "build"], {
      cwd: workspace,
      env: { ...process.env, ROOTBYYASH_LOCAL_PREVIEW: "1" },
      stdio: "inherit",
    });
    if (result.error || result.status !== 0) {
      throw new Error("Local preview build failed. The previous preview was kept.", { cause: result.error });
    }

    const previous = resolve(workspace, "previous-site");
    if (existsSync(site)) renameSync(site, previous);
    try {
      renameSync(resolve(workspace, "out"), site);
    } catch (error) {
      if (existsSync(previous)) renameSync(previous, site);
      throw error;
    }
    console.log("Preview built in .local-preview/site. Run npm run preview:serve.");
  } finally {
    try {
      if (workspace) removeLocal(workspace);
    } finally {
      removeLocal(lock);
    }
  }
}

const contentTypes = new Map([
  [".html", "text/html; charset=utf-8"], [".txt", "text/plain; charset=utf-8"],
  [".xml", "application/xml; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"], [".css", "text/css; charset=utf-8"],
  [".json", "application/json"], [".svg", "image/svg+xml"], [".ico", "image/x-icon"],
  [".png", "image/png"], [".jpg", "image/jpeg"], [".jpeg", "image/jpeg"],
  [".webp", "image/webp"], [".avif", "image/avif"], [".gif", "image/gif"],
]);

function serve(site, listenPort, preview) {
  if (!existsSync(resolve(site, "index.html"))) throw new Error("Build the requested export before serving it.");
  const server = createServer((request, response) => {
    if (request.method !== "GET" && request.method !== "HEAD") {
      response.writeHead(405, { Allow: "GET, HEAD" }).end();
      return;
    }
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname);
    } catch {
      response.writeHead(400).end();
      return;
    }
    if (/[\\\p{Cc}]/u.test(pathname)) {
      response.writeHead(400).end();
      return;
    }
    let file = resolve(site, `.${pathname}`);
    if (file === site || (isInside(site, file) && existsSync(file) && statSync(file).isDirectory())) {
      if (!pathname.endsWith("/")) {
        response.writeHead(308, { Location: `${encodeURI(pathname)}/` }).end();
        return;
      }
      file = resolve(file, "index.html");
    }
    let status = 200;
    if (!isInside(site, file) || !existsSync(file) ||
        !isInside(site, realpathSync(file)) || !statSync(file).isFile()) {
      file = resolve(site, "404.html");
      status = 404;
    }
    const stream = request.method === "HEAD" ? null : createReadStream(file);
    response.writeHead(status, {
      "Content-Type": contentTypes.get(extname(file)) ?? "application/octet-stream",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...(preview && { "X-Robots-Tag": "noindex, nofollow" }),
    });
    if (stream) stream.on("error", () => response.destroy()).pipe(response);
    else response.end();
  });
  server.listen(listenPort, "127.0.0.1", () => console.log(`${preview ? "Local preview" : "Production-format preview"}: http://127.0.0.1:${listenPort}/`));
}

try {
  if (process.env.CI || process.env.GITHUB_ACTIONS) throw new Error("Local preview is disabled in CI.");
  if (existsSync(local) && realpathSync(local) !== local) throw new Error(".local-preview cannot be a symlink.");
  if (process.argv[2] === "build") build();
  else if (process.argv[2] === "serve") serve(previewSite, port, true);
  else if (process.argv[2] === "serve-export") serve(resolve(project, "out"), 4173, false);
  else throw new Error("Use preview:build, preview:serve, or node scripts/local-preview.mjs serve-export.");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
