# 1 ULP

A web work about rounding error, by makobouzu (Makoto Amano). Prototype.

Twelve chaotic sequences start from the same value. Where this device's built-in maths rounds differently from an exactly rounded reference (double-double arithmetic), a sequence branches. Where and in which direction each one branches is drawn as a fingerprint-like seal that tells devices apart without any personal data.

In the second part the visitor disguises the seal to pass as a fictional device B (switching how each function is computed, hiding GPU/audio quirks, coarsening the clock, adding last-bit noise) while an on-device tracker keeps trying to recognise them.

- Next.js (App Router). The main piece is plain DOM + canvas in `src/lib/ulp3.ts` (markup `src/components/markup3.ts`), served at `/`. Kept for reference: the single-visitor version without the map (`src/lib/ulp2.ts`) at `/solo`, and the earlier sketch (`src/lib/ulp.ts`) at `/v1`. `/shared` and `/v2` redirect to `/`. Styles in `src/app/globals.css`.
- English by default, Japanese toggle. Fonts: IBM Plex Sans / Mono, self-hosted via `next/font`.
- No API, no database, no analytics: nothing is stored or sent. Security headers (CSP etc.) in `next.config.ts`.
- `EMBED_ALLOWED_ORIGINS` (optional): extra origins allowed to embed the site in an iframe; mako-bouzu.com is always allowed.

## Develop

```
yarn
yarn dev
```

Deployed on Vercel (project `1ulp-jp`, framework preset Next.js) → https://1ulp-jp.vercel.app

## Shared map (main, `/`)

Visitors who agree to share put their seal in a 3D space with everyone else's; seals that round alike sit close together, and escaping means dragging your seal into a crowd. Only the 21 numbers that shape a seal and its ID are stored (no name, IP, location or time of day; the order field is rounded to the day). Visitors can remove their own seal ("Stop sharing"); the delete key stays on their device.

API: `GET/POST/DELETE /api/seals` (Firestore collection `ulp_seals`, same-origin, rate limited).

TODO (manual):
- Vercel → project `1ulp-jp` → Settings → Environment Variables: `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` (or `FIREBASE_SERVICE_ACCOUNT` with the whole JSON). The same Firebase project as the other works is fine. Redeploy afterwards. Without them `/api/seals` answers 503 and the shared space shows only you.
- Firestore security rules: the site talks to Firestore only from the server with the service account, so client access can stay fully denied (`allow read, write: if false;`).

### How the map is laid out
- From the near corner outwards: how exact the browser's 12 functions are — the share of 400 fixed inputs each gets exactly right (`m`) — ranked among everyone on the map; further = more exact.
- Along the other near edge: the same for the 8 GPU functions (one step at x = j/512).
- Height of a card: the device's computing speed at that visit (changes with battery, heat and load; never part of the seal's ID).
- Ground: how many seals round alike — a broad swell from everyone plus sharp hills where seals stand. Contours are drawn from that field.
- Seals with exactly the same numbers share one place and show a count (×n).
- Each seal stores its slip directions (`d`, 20 × `+`/`-`/`0`) so others see the same pattern its owner saw. Seals shared before this get `d` filled in the next time the same device shares.
- The room grows against its cards as seals increase (scale √(places/12), up to 2.6×): cards get smaller in the overview and you zoom in to read them. Seals with the same mean but a different pattern are ordered by which functions slip, so only truly identical seals share a place.
- One seal per browser: it keeps a random name in localStorage (`ulp.dev`); the server stores only its hash as the document ID and updates that document on each visit. Devices of the same model each keep their own seal. Seals from before this (IDs starting with `d`) are no longer listed.
