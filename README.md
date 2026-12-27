# Jauhariandev portfolio

Nuxt 4 portfolio migrated from the preserved static snapshot in `html/`. The application uses Nuxt UI and Tailwind; Inter Variable and Poppins (local 400, 600 and 700 weights) are bundled from Fontsource. The archive stylesheet is retained for the original visual utilities and colors.

## Development

Use a Node version supported by the locked Nuxt package: `^22.22.3`, `^24.15.0`, or `>=26.0.0`. This migration was tested with Node 26.15.1 and npm 12.2.2.

```sh
npm ci
npx playwright install chromium
npm run dev
npm run test:e2e
npm run build
npm run generate
```

The static site is in `.output/public/`. Deploy that directory to a static host. The generated `public/_redirects` contains Netlify-compatible 301 rules for the eight old `.html` URLs. Hosts that do not interpret `_redirects` require equivalent host-specific redirect rules; a generic static file server does not implement them. Verify redirects after deployment.

## Contact and source archive

The contact form is a demonstration only and does not transmit data. Use the listed direct channels or the original website. Implementing delivery requires choosing and configuring a provider separately. `html/` is the unchanged reference snapshot, including its own historical documentation; do not deploy it as the Nuxt app.
