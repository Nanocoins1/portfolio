# Raimondas — Portfolio

Personal portfolio site for Raimondas — FinTech full-stack engineer based in Vilnius, Lithuania.

## Stack

- Next.js 16 (App Router) + React 19
- TypeScript
- Tailwind CSS v4
- Geist font (sans + mono)
- Deployed on Vercel

## Develop

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Build

```bash
npm run build
npm run start
```

## Deploy

Push to `main` on this repo — Vercel auto-deploys via the GitHub integration.

## Updating content

All copy + featured projects live as `const` arrays at the top of [`app/page.tsx`](app/page.tsx). Edit the `PROFILE`, `ABOUT`, `CASE_STUDIES`, `SKILLS`, and `HOW_I_WORK` constants and push — the page rebuilds itself.
