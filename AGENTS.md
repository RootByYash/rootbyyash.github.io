<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project architecture

- RootByYash is a Next.js App Router portfolio in TypeScript with Tailwind CSS v4. Use Node.js 22 to match GitHub Actions.
- Keep routes, the shared document layout, and the global theme in `app/`. Put reusable UI in `components/` when it has multiple consumers, and public assets in `public/`.
- The root layout supplies the main landmark. Use a descriptive page heading and semantic sections inside it.

## Design system and coding conventions

- Use the semantic tokens in `app/globals.css` for colors, fonts, and panel radius. Keep the dark theme across routes and use Tailwind's spacing scale for responsive layouts.
- Use system sans-serif for prose and system monospace for technical text. Preserve keyboard focus, readable contrast, and reduced-motion behavior. Pair status colors with meaningful text.
- Use the subdued border token for decoration. Use a higher-contrast color for focus rings and essential control boundaries.
- Prefer typed, readable components and server components by default. Use browser-side code only when a feature needs it. Use verified portfolio content supplied by Yash Pagar.

## Static export and security

- Keep `output: "export"` in `next.config.ts`. GitHub Pages publishes `out/` at the root of `rootbyyash.github.io`. Generate any dynamic route paths at build time with `generateStaticParams`.
- Keep features compatible with a static host. Avoid server actions, request-time server behavior, backends, and databases. Use statically available images with the existing unoptimized image configuration.
- Treat the exported site as public. Keep secrets, credentials, and private data out of source, workflow logs, and build output. Avoid unnecessary dependencies.
- Verify Action hashes against the upstream repository before pinning. Scope Pages publishing and identity-token permissions to the deploy job.

## Validation and approvals

- Run `npm run lint`, `npm run typecheck`, and `npm run build` before handing off changes. Confirm that `out/index.html` and `out/404.html` exist. For UI changes, check narrow and wide layouts, keyboard focus, and relevant reduced-motion behavior.
- Get explicit approval from Yash Pagar before committing, pushing, or triggering a deployment. Pushes to `main` trigger GitHub Pages deployment.
