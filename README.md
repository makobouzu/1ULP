# 1 ULP

A web work about rounding error, by makobouzu (Makoto Amano). Prototype.

Twelve chaotic sequences start from the same value. Where this device's built-in maths rounds differently from an exactly rounded reference (double-double arithmetic), a sequence branches. Where and in which direction each one branches is drawn as a fingerprint-like seal that tells devices apart without any personal data.

In the second part the visitor disguises the seal to pass as a fictional device B (switching how each function is computed, hiding GPU/audio quirks, coarsening the clock, adding last-bit noise) while an on-device tracker keeps trying to recognise them.

- Single static page: `index.html` (no build step, no server, nothing is stored or sent)
- English by default, Japanese toggle
- Security headers in `vercel.json` (CSP with `connect-src 'none'`)

## Deploy

Vercel project `1ulp-jp` → https://1ulp-jp.vercel.app (framework preset: Other, no build command).
