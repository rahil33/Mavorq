# MavorQ — Appearance Care

Next.js (App Router) + GSAP/ScrollTrigger. Routes: `/` (home, automotive-first, with aviation offered at the bottom) and `/aviation`. `/automotive` and `/services` redirect to `/`.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build check
```

Node 20.9 or newer (`.nvmrc` included). Deploy to Vercel by importing the folder; no settings or environment variables needed.

## Where things are

```
lib/content.ts      all copy, prices, contact details — change BRAND here to rename the business
lib/logo.ts         the MavorQ logo as vector paths (traced from the supplied artwork)
components/Logo.tsx the logo component (tints with currentColor: light on dark pages, dark on the aviation page)
app/globals.css     the whole stylesheet (colour tokens at the top; aviation's light theme is `.world-air`)

```

Motion: preloader, curtain page transitions, masked heading reveals, scroll-scrubbed statements, magnetic buttons,
cursor dot, smooth scroll and progress bar. All of it is switched off for `prefers-reduced-motion`.
