# QR Code Generator (IBM-style) – Cloudflare Pages Ready

A minimal QR code generator built with Next.js 14 and React, styled in an IBM‑inspired UI. Optimized for deployment on **Cloudflare Pages** using static export.

## Features

- Enter any URL and instantly generate a QR code.
- Automatically prepends `https://` if missing.
- Client-side validation of URLs.
- Download the QR code as a PNG.
- Fully static build (`output: 'export'`).

## Tech Stack

- [Next.js 14](https://nextjs.org/)
- [React 18](https://react.dev/)
- [qrcode.react](https://github.com/zpao/qrcode.react)
- Deployed on [Cloudflare Pages](https://pages.cloudflare.com/)

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Build

```bash
npm run build
```

This uses Next.js static export (`output: 'export'`) and generates a static site in the `out` directory.

## Deploy to Cloudflare Pages

1. Push this project to GitHub (or another git provider supported by Cloudflare).
2. In the Cloudflare Dashboard, go to **Pages** → **Create a project**.
3. Connect your repository and select this project.
4. Configure build settings:
   - **Framework preset**: `Next.js`
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
5. Save and deploy.

Cloudflare Pages will install dependencies, run the build, and serve the static content from `out`.

## Notes

- The app is fully client-side; no server‑side rendering or API routes are used.
- There are no required environment variables.