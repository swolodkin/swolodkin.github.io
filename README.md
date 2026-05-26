# Personal site

A simple Next.js + Tailwind landing page with hero, about, projects, and socials. Statically exported and deployable to GitHub Pages.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Customize

All page content lives in [app/site.config.ts](app/site.config.ts). Edit the `YOUR_*` placeholders:

- `name`, `tagline`, `location`, `url`
- `about` — array of paragraphs
- `socials` — remove any you don't use (each key maps to an icon: `github`, `twitter`, `linkedin`, `email`)
- `projects` — add/remove cards with `title`, `description`, `tags`, and `links.github` / `links.live`

To add or change social platforms beyond the four built in, edit [app/icons.tsx](app/icons.tsx) and the `socialIcons` / `socialLabels` maps in [app/page.tsx](app/page.tsx).

## Deploying to GitHub Pages

1. Push this directory to a new GitHub repository.
2. In the repo settings, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow at [.github/workflows/deploy.yml](.github/workflows/deploy.yml) will build and publish the site.

The workflow auto-detects the base path:

- Repo named `<your-username>.github.io` → deployed at `https://<your-username>.github.io/`
- Any other repo name → deployed at `https://<your-username>.github.io/<repo-name>/` (the base path is set via `NEXT_PUBLIC_BASE_PATH` at build time)

## Building locally for static export

```bash
npm run build
# Output goes to ./out
```

If your repo is not `<user>.github.io`, build with the base path set:

```bash
NEXT_PUBLIC_BASE_PATH=/your-repo-name npm run build
```
