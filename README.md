# Jauhariandev portfolio

Nuxt 4 portfolio migrated from the preserved static snapshot in `html/`. The application uses Nuxt UI and Tailwind; Inter Variable and Poppins (local 400, 600 and 700 weights) are bundled from Fontsource. The archive stylesheet is retained for the original visual utilities and colors.

## Development

Clone the repository and run these commands from its root. Install dependencies with `npm ci`; Playwright's Chromium installation is only needed for browser tests. The development server prints its local URL when ready.

Use a Node version supported by the locked Nuxt package: `^22.22.3`, `^24.15.0`, or `>=26.0.0`. This migration was tested with Node 26.15.1 and npm 12.2.2.

```sh
npm ci
npx playwright install chromium
npm run dev
npm run test:e2e
npm run build
npm run generate
```

## Deployment

On Vercel, import the repository root as a **Nuxt** project, not Next.js. `vercel.json` selects the `nuxtjs` framework preset and configures 301 redirects for the eight legacy `.html` URLs. Use the default Nuxt build settings and a Node version supported by the locked dependencies (see Development). Check the Vercel project settings for overrides if the build fails, and consult the build logs for the actual error. Verify each redirect on the deployed site.

For a local Vercel build, install the Vercel CLI, run `vercel pull` to retrieve the target project's settings, and then run `vercel build`. These commands require a linked Vercel project and authentication; `vercel build` alone does not deploy.

Alternatively, run `npm run generate` to produce a static site in `.output/public/` for a static host. `npm run build` instead produces a server build; use `npm run preview` to preview a build locally. `public/_redirects` contains Netlify-compatible 301 rules for the same legacy URLs; keep it and `vercel.json` in sync when changing redirects. Other hosts may require equivalent host-specific rules; a generic static file server does not implement them.

## Contact and source archive

The contact form requires a name, valid email, subject and message. Submitting opens `https://wa.me/6281178711709` with those details URL-encoded in a prefilled message. The visitor must review and send the message in WhatsApp; the site cannot confirm delivery. JavaScript is required. Form contents are passed to WhatsApp in the URL, so visitors should avoid sensitive information.

`html/` is the unchanged reference snapshot, including its own historical documentation; do not deploy it as the Nuxt app.
