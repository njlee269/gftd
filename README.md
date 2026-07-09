# GFTD — art, gifted ✼

A curated online gallery where artists sell without giving up half.

**Live demo:** deployed to GitHub Pages on every push to `main` (see Actions tab).

<p>
  <img src="public/brand/flowerboi.png" width="140" alt="flower boi, the GFTD mascot" />
</p>

## Why this exists

Galleries and curators routinely take **50%** of an artwork's price. GFTD flips
the split: the artist keeps **85%**, and the 15% platform fee covers curation,
AI product photography, gift packaging and payments.

- **Shoot it** — the artist photographs their piece with a phone; AI lifts it
  onto a clean white product shot.
- **Price it honestly** — an AI suggests a fair price from materials, size,
  the artist's sales history and comparable sales, with a visible breakdown.
- **Get curated** — one human (with very specific taste) approves every piece
  before it goes on the wall. Curated, not crowded.
- **Gift it** — every purchase can ship gift-wrapped with the artist's
  handwritten note. That's the GFTD in the name.

## Business model (v1 decision)

Curated marketplace, not open storefronts. Artists have accounts and submit
work; nothing is public until the curator approves it. Artist profile pages
become de-facto stores as the catalog grows — so the open-marketplace option
stays available later without a rebuild.

Fulfillment v1: artist ships to the GFTD studio (Songdo) → condition check →
gift packaging → insured courier to the buyer. Dropship with GFTD packaging
kits is the scale-up path.

## This repo

Web demo built with Vite + React + TypeScript + framer-motion. Matte-glass UI
on gallery white; all artwork images are real pieces by JL / 온갓 (ON GOD).

```bash
npm install
npm run dev     # local dev on http://localhost:5173
npm run build   # production build to dist/
```

Deployment: `.github/workflows/deploy.yml` builds and publishes `dist/` to
GitHub Pages on every push to `main`.

### Pages

| Route | What it shows |
| --- | --- |
| `#/` | Landing — floating pieces, manifesto, how it works |
| `#/gallery` | The wall — filterable, SOLD states |
| `#/art/:id` | Piece detail — story, AI fair-price breakdown, gift checkout |
| `#/sell` | Artist flow — photo → AI cleanup → details → AI price → submit |
| `#/curate` | Curator mode — the yes/no taste filter |
| `#/about` | Manifesto + fulfillment + business info |

## Roadmap

- [ ] **Backend** — Supabase (auth, artwork DB, storage, curation queue)
- [ ] **Payments** — Toss Payments / KakaoPay (KR), Stripe (intl)
- [ ] **Real AI pricing** — Claude API: image + comps → price with reasoning
- [ ] **Real AI photo cleanup** — background removal → white product shot
- [ ] **iPhone app** — React Native / Expo, sharing the design system
- [ ] **Artist dashboards** — sales, payouts, submission status
- [ ] **Gift flow** — recipient address links, scheduled delivery, notes

---

상호: 온갓 (ON GOD) · 사업자등록번호 766-69-00562 · 통신판매업 신고 · Songdo, Incheon, KR
