# 1 ULP

A web work about rounding error, by makobouzu (Makoto Amano). Prototype.

Twelve chaotic sequences start from the same value. Where this device's built-in maths rounds differently from an exactly rounded reference (double-double arithmetic), a sequence branches. Where and in which direction each one branches is drawn as a fingerprint-like seal that tells devices apart without any personal data.

In the second part the visitor disguises the seal to pass as a fictional device B (switching how each function is computed, hiding GPU/audio quirks, coarsening the clock, adding last-bit noise) while an on-device tracker keeps trying to recognise them.

- Next.js (App Router). The work is plain DOM + canvas in `src/lib/ulp2.ts` (markup `src/components/markup2.ts`), served at `/`. The earlier sketch (`src/lib/ulp.ts`) stays at `/v1`. Styles in `src/app/globals.css`.
- English by default, Japanese toggle. Fonts: IBM Plex Sans / Mono, self-hosted via `next/font`.
- No API, no database, no analytics: nothing is stored or sent. Security headers (CSP etc.) in `next.config.ts`.
- `EMBED_ALLOWED_ORIGINS` (optional): extra origins allowed to embed the site in an iframe; mako-bouzu.com is always allowed.

## Develop

```
yarn
yarn dev
```

Deployed on Vercel (project `1ulp-jp`, framework preset Next.js) → https://1ulp-jp.vercel.app
