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

The production build generates `out/index.html`, `out/404.html`, and their assets. GitHub Actions publishes the contents of `out/` to GitHub Pages.

## Preview the static export

With Python 3 installed, serve the exported files locally after a build.

```sh
python -m http.server 4173 --bind 127.0.0.1 --directory out
```

Open `http://127.0.0.1:4173/` for the homepage and `http://127.0.0.1:4173/404.html` for the exported 404 page. Visit the 404 file directly because Python's preview server has its own default response for missing paths. Use a static file server for this export. `next start` requires a Next.js production server build.
