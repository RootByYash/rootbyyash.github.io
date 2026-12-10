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

## Resource efficiency

- Inspect only files relevant to the assigned task. Avoid repeated repository-wide analysis.
- Reuse existing components, utilities, and architecture. Avoid unnecessary dependencies and unrelated refactoring.
- Test affected functionality. Repeat a successful check only when subsequent changes invalidate its result. Reserve comprehensive regression testing for major changes and RB-012.
- Avoid unnecessary browser automation, screenshots, and network requests. Reuse valid build artifacts when they match the inputs and settings under review.
- Stop and report persistent blockers after targeted diagnosis. Avoid repeating unsuccessful operations under the same conditions.
- Keep implementation reports under 200 words unless the task needs more detail.

## Development workflow

- Follow the approved scope and ask for clarification only when an important requirement is genuinely ambiguous.
- Preserve existing security, accessibility, and functionality. Keep sandbox protection enabled and respect managed restrictions.

## Validation and approvals

- Before release, ensure `npm run lint`, `npm run typecheck`, and `npm run build` have passed for the release inputs. Reuse recorded results when relevant source files, configuration, dependencies, and build settings still match. Confirm that `out/index.html` and `out/404.html` exist. For UI changes, check narrow and wide layouts, keyboard focus, and relevant reduced-motion behavior.
- Get explicit approval from Yash Pagar before committing, pushing, or triggering a deployment. Pushes to `main` trigger GitHub Pages deployment.

## Git release workflow

- Implement locally and validate with the documented checks. Share preview results and wait for explicit owner deployment approval before staging release changes, committing, or pushing.
- Confirm the branch, expected local and remote baseline, and index state. Stage only reviewed release files by explicit path and run `git diff --cached --check`. Keep local fixtures, environment files, credentials, generated files, and temporary test artifacts outside the commit.
- Use the approved commit message and push to the configured branch without force. Confirm that GitHub Actions builds and deploys the same commit before verifying live routes and reporting production results.
- In managed Windows Codex sessions, a writable project can still have a read-only `.git` directory. If normal staging fails with `.git/index.lock: Permission denied`, check for an existing lock and confirm the effective permissions. Request checkout-scoped access through Codex. If the grant does not allow Git writes and managed policy blocks sandbox escalation, report the blocker and continue release work in a project session whose policy permits per-command approval. Keep the sandbox enabled and leave Git locks and ACLs intact.
- For an owner-approved release in a managed session, request `require_escalated` for each exact Git operation: explicit-path `git add`, `git commit` with the approved message, and `git push origin main`. This worked for all three RB-009 operations. Approval is scoped to the operation and subject to the current session policy.
- Git permission permits an approved operation. Every future release still requires explicit owner approval.

## Project checkpoint

- Latest deployed milestone is RB-011 (Contact and Footer). RB-010 (Hidden CTF Challenge) is deferred. RB-012 changes are local and require separate deployment approval.
- Current production commit is `cb53af9f4564d589c9a33a4d8ec50bdc5bdc413c`. Published routes include Home, About, Projects, Writeups, Journal, Contact and published article pages, plus the branded 404.
- Keep the static-export prefetch workaround until matching artifact and browser traces explain the missing Writeups payload. Browser interaction, accessibility and responsive checks remain open where documented in the local RB-012 retest report.
- Build on Node 22 as declared in `.nvmrc`, preview the export with `node scripts/local-preview.mjs serve-export`, and check robots, sitemap and protected asset references. Keep drafts and private assets outside `public/` and tracked Git history. See README for GitHub Pages response header limits.
- Architecture: Publish the Next.js static export to GitHub Pages. Generate article routes at build time and keep Markdown processing on the build side. Keep local preview fixtures Git-ignored and separate from production output. The portfolio terminal runs a browser-side simulation with a fixed command set and virtual files.
- Update this checkpoint when a milestone, production commit, or known technical debt changes.
