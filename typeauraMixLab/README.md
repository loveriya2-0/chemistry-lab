# Virtual Chemistry Lab — website

Marketing site for the Virtual Chemistry Lab Android app. Built with Astro and a
plain CSS design system. The visual language is inspired by TypeAura; all content
is chemistry-specific.

## Local development

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:4321/`.

```bash
npm run build
npm run preview
```

## Experiment data

`src/data/labs.json` is generated from the app's checked content library:

```bash
npm run labs
```

That script reads `../assets/content/library/lab-reactions.json` and
`../assets/content/library/practical-guides.json`, so run it from a checkout that
includes the app content.

## Deployment

`.github/workflows/deploy-site.yml` builds this folder and deploys it to GitHub
Pages whenever `typeauraMixLab/**` is pushed to `main`.

In the repository, set **Settings → Pages → Build and deployment → Source** to
**GitHub Actions**. The project site is served from:

`https://loveriya2-0.github.io/chemistry-lab/`

The workflow passes the Pages origin and base path to Astro:

- `SITE_URL` → canonical URLs, Open Graph tags and the sitemap
- `BASE_PATH` → the `/chemistry-lab/` prefix used by every internal link

For a custom domain, set `SITE_URL` to that domain and `BASE_PATH` to `/` in the
workflow (or in `astro.config.mjs` defaults), then rebuild.
