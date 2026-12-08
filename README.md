# RootByYash

Personal cybersecurity portfolio of Yash Pagar. [Live site](https://rootbyyash.github.io)

## Local development

Use **Node.js 22.x**, the version supported by this project and used in GitHub Actions. Check your version with `node --version`. Run `npm ci` for a fresh checkout, then start the development server.

```sh
npm run dev
```

Open `http://localhost:3000`. Visit a missing route to see the branded 404 page.

### Preview from another device

For a trusted local network, set `ROOTBYYASH_DEV_HOSTNAME` in your ignored `.env.local` to the exact hostname or IPv4 address you use in the browser. Omit the scheme and port. Restart the dev server after adding the value. Leave it unset when using localhost.

RB-BUG-002 was reproduced when Next.js rejected development requests from the network preview hostname. The page showed the server-rendered header, but the menu did not respond. The exact-host setting allows development requests from that address. GitHub Pages serves the static export and does not use this setting.

## Validate and build

```sh
npm run lint
npm run typecheck
npm run build
```

The production build generates Home, About, Projects, Writeups, and the branded 404. Each approved write-up also gets its own static HTML page. GitHub Actions publishes `out/` to GitHub Pages.

## Update portfolio content

Edit `content/profile.ts` to update the profile, biography, approach, and learning journey. The homepage also reads the name, role, and simulated terminal username from this file.

Edit the titles and descriptions in `content/skills.ts` to update the technical-interest cards. Use verified public information and describe learning areas accurately. Run the validation commands above and preview `/about/` after editing.

### Update the Projects showcase

The field names below describe the content schema. Add only verified entries approved for public release.

| File | Required fields | Optional fields |
| --- | --- | --- |
| `content/projects.ts` | `id`, `title`, `description`, `category`, `technologies` | `image`, `status`, `repositoryUrl`, `demoUrl`, `outcomes` |
| `content/certifications.ts` | `id`, `title`, `issuer`, `issueDate` | `expirationDate`, `verificationUrl`, `image`, `publicCredentialId` |
| `content/achievements.ts` | `id`, `title`, `description` | `date`, `organization`, `evidenceUrl` |

Use a stable unique ID for each entry and `YYYY-MM-DD` for dates. List technologies and outcomes as arrays of distinct strings. When projects are present, the category selector offers All and the categories represented by published projects. Empty collections display explanatory messages.

Place approved project images under `public/projects/` and approved certificate images under `public/certificates/`. Set the image's `src` to its site path, such as `/projects/filename.png`, and supply meaningful `alt` text and the image's intrinsic `width` and `height` in pixels. Files under `public/` and in the repository are public. Use redacted certificate images and include only credential IDs intended for public verification.

Optional links must be absolute HTTPS URLs without embedded credentials. Cards omit invalid or absent links. Confirm each destination works before publishing. Run the validation commands above and preview `/projects/` after editing.

### Static-export prefetch workaround

About, Projects, and Writeups links use `prefetch={false}` where they target static exports that could otherwise request a missing route segment. Direct visits and link navigation still work. Revisit the workaround in RB-012 and verify background requests against the production export before re-enabling prefetch.

## Publish a write-up

Create a matching pair under `content/writeups/`, such as `article-slug.json` and `article-slug.md`. JSON metadata is separate from the Markdown body and uses the built-in JSON parser. The required fields are `slug`, `title`, `description`, `platform`, `difficulty`, `category`, `date`, `tags`, and `draft`. Use a unique lowercase slug, an actual calendar date in `YYYY-MM-DD` format, and one of Easy, Medium, Hard, or Insane. Use an array of distinct strings for tags.

**Example metadata template** (documentation only):

```json
{
  "slug": "article-slug",
  "title": "Replace with the approved title",
  "description": "Replace with the approved summary",
  "platform": "Replace with the platform",
  "difficulty": "Easy",
  "category": "Replace with the category",
  "date": "2026-01-01",
  "tags": [],
  "draft": true
}
```

**Markdown template** (documentation only):

```markdown
## Overview

Summarize the authorized lab scope and what you learned.

## Observations

Describe relevant observations. Use a fenced code block for excerpts.

## Lessons learned

Summarize the takeaway.

## References

Add approved HTTPS reference links.
```

The page supplies the H1. Use Markdown H2 and H3 for sections and subsections in the table of contents. Raw HTML is discarded. Fenced code is shown as plain text with a language label and a copy control. References can use credential-free HTTPS URLs.

Optional metadata includes `cover` and `images`. A cover is one image descriptor and `images` is an array of descriptors for inline screenshots. Each descriptor needs `src`, meaningful `alt`, and intrinsic pixel `width` and `height`. Place raster files under `public/writeups/<slug>/` and use their exact site paths, such as `/writeups/article-slug/overview.png`, in the descriptors and Markdown image references. Supply meaningful alt text in the Markdown image too.

Keep `draft: true` until the project owner explicitly approves publication and the platform's rules allow it. Review active-challenge and restricted-solution policies before changing the flag. Draft metadata and article bodies are excluded from the export, but anything committed to the public repository remains public. Files under `public/` are copied into the site regardless of article draft status. Keep private drafts and sensitive screenshots outside the checkout.

Run the validation commands above and serve `out/` to preview `/writeups/` and each published article. The optional catch-all route generates the actual listing even when no articles are published. Missing slugs use the host's branded 404.

## Navigation regression checks

RB-BUG-001 occurred because the brand link relied on the mobile menu losing focus to close. The shared header remained mounted across route changes, so the open state could carry over to Home. The brand and enabled destination links now explicitly close the same menu, and route changes and browser history navigation clear stale state.

For each new route, run these checks at 320px, 390px, and 767px. Confirm desktop navigation starts at 768px.

- Open the menu on the new route and activate the brand with a click and with Enter. Home should open with the menu closed. Repeat brand activation on Home.
- Use the mobile menu to navigate from Home to the new route and from the new route to About. Select the current destination as well. Each action should close the menu and report the correct active page.
- Open the menu, then use Back and Forward. Check that the menu stays closed on the destination. Open it again and use Escape. Focus should return to the toggle.
- Check keyboard focus, skip-to-content, horizontal overflow, and the browser console on both mobile and desktop.

## Preview the static export

### Local demonstration content

The normal site builds with `npm run build` and exports to `out/`. Keep its content collections empty until verified entries are approved.

To review fictional entries locally, run:

```sh
npm run preview:build
npm run preview:serve
```

Open `http://127.0.0.1:4174/`. The preview server binds only to this computer and the site displays a **Local preview** banner. Stop the server with Ctrl+C to end the preview. For regular development, use `npm run dev`. To verify a deployable export, use `npm run build` and serve `out/` as described below.

Keep local fixture files in the ignored `.local-preview/fixtures/` directory. Use `content/` inside it for replacement collections and article pairs, and `public/` inside it for mock assets. Those paths mirror the project layout. This same overlay can hold local Journal fixtures later. The preview command copies project sources and overlays the fixtures in a temporary workspace. The successful export is kept in `.local-preview/site/`. Temporary sources and assets are cleaned up after either a successful or failed build, and a failed build keeps the last successful preview.

Preview builds are blocked in CI. Normal builds and GitHub Actions read the real content and `public/` directories, so fictional entries and mock images never need to be staged there. Keep the preview directory out of Git.

### Standard static export

With Python 3 installed, serve the exported files locally after a build.

```sh
python -m http.server 4173 --bind 127.0.0.1 --directory out
```

Open `http://127.0.0.1:4173/` for the homepage and `http://127.0.0.1:4173/404.html` for the exported 404 page. Visit the 404 file directly because Python's preview server has its own default response for missing paths. Use a static file server for this export. `next start` requires a Next.js production server build.
