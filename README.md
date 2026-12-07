# RootByYash

Personal cybersecurity portfolio of Yash Pagar. [Live site](https://rootbyyash.github.io)

## Local development

Use **Node.js 22.x**, the version supported by this project and used in GitHub Actions. Check your version with `node --version`. Run `npm ci` for a fresh checkout, then start the development server.

```sh
npm run dev
```

Open `http://localhost:3000`. Visit a missing route to see the branded 404 page.

## Validate and build

```sh
npm run lint
npm run typecheck
npm run build
```

The production build generates the Home, About, Projects, and 404 static HTML files and their assets. GitHub Actions publishes the contents of `out/` to GitHub Pages.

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

The About and Projects links in the primary navigation and homepage use `prefetch={false}`. The Next.js static export attempted to prefetch an About route segment that was absent from `out/`. Direct visits and link navigation still work. Revisit the workaround in RB-012 and verify background requests against the production export before re-enabling prefetch.

## Navigation regression checks

RB-BUG-001 occurred because the brand link relied on the mobile menu losing focus to close. The shared header remained mounted across route changes, so the open state could carry over to Home. The brand and enabled destination links now explicitly close the same menu, and route changes and browser history navigation clear stale state.

For each new route, run these checks at 320px, 390px, and 767px. Confirm desktop navigation starts at 768px.

- Open the menu on the new route and activate the brand with a click and with Enter. Home should open with the menu closed. Repeat brand activation on Home.
- Use the mobile menu to navigate from Home to the new route and from the new route to About. Select the current destination as well. Each action should close the menu and report the correct active page.
- Open the menu, then use Back and Forward. Check that the menu stays closed on the destination. Open it again and use Escape. Focus should return to the toggle.
- Check keyboard focus, skip-to-content, horizontal overflow, and the browser console on both mobile and desktop.

## Preview the static export

With Python 3 installed, serve the exported files locally after a build.

```sh
python -m http.server 4173 --bind 127.0.0.1 --directory out
```

Open `http://127.0.0.1:4173/` for the homepage and `http://127.0.0.1:4173/404.html` for the exported 404 page. Visit the 404 file directly because Python's preview server has its own default response for missing paths. Use a static file server for this export. `next start` requires a Next.js production server build.
