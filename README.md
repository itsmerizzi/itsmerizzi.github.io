# itsmerizzi.github.io

Personal portfolio landing page: experience, projects, skills, education and contact links. Static output, no backend, trackers, CDNs or web fonts. Live at https://itsmerizzi.github.io.

## Stack

Vite, React, TypeScript, Tailwind CSS, [shadcn/ui](https://ui.shadcn.com) and [motion](https://motion.dev), with lucide and [simple-icons](https://simpleicons.org) for icons. Text lives in `src/content.ts`. The light/dark toggle is remembered in `localStorage`; `public/theme.js` applies it before the first paint.

## Run and build

Node runs only inside Docker:

```sh
node() { docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD":/app -w /app "$@"; }

node node:22-alpine npm ci
node -p 127.0.0.1:5173:5173 node:22-alpine npm run dev -- --host   # http://localhost:5173
node node:22-alpine npm test
node node:22-alpine npm run build                                  # output in dist/
```

Preview the production build at http://localhost:8088 (Ctrl+C to stop):

```sh
docker run --rm -p 127.0.0.1:8088:80 -v "$PWD/dist":/usr/share/nginx/html:ro nginx:alpine
```

The production build adds a same-origin Content-Security-Policy meta tag; the dev server does not.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which tests, builds and publishes `dist` to GitHub Pages. In the repository settings, the Pages source must be **GitHub Actions**.

Every committed file is public, so never commit private data here.
