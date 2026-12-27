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

Run `npm run generate` to produce a static site in `.output/public/`, then deploy that directory to a static host. `npm run build` instead produces a Node server build; use `npm run preview` to preview a build locally. The generated `public/_redirects` contains Netlify-compatible 301 rules for the eight old `.html` URLs. Hosts that do not interpret `_redirects` require equivalent host-specific redirect rules; a generic static file server does not implement them. Verify redirects after deployment.

## Contact and source archive

The contact form requires a name, valid email, subject and message. Submitting opens `https://wa.me/6281178711709` with those details URL-encoded in a prefilled message. The visitor must review and send the message in WhatsApp; the site cannot confirm delivery. JavaScript is required. Form contents are passed to WhatsApp in the URL, so visitors should avoid sensitive information.

`html/` is the unchanged reference snapshot, including its own historical documentation; do not deploy it as the Nuxt app.
