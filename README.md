# Samrateq — Freelance Portfolio

A cinematic, Awwwards-style one-page portfolio for **Samrateq** (Samra Ateeque), built with React, Tailwind CSS v4, GSAP and Framer Motion.

## What's inside

- **Hero** — crimson, full-bleed intro with a duotone portrait treatment, floating tech-stack tags, and a line-by-line headline reveal.
- **About** — bio, key stats, and tech stack chips.
- **Services** — editorial hover-rows for Ecommerce / Business Sites / Portfolios / Custom Web Apps.
- **Work** — case studies (Aerie, LeadHawk AI, Awadh Interior, Samrateq) with scroll-driven parallax media blocks.
- **Process** — a real four-stage timeline (Discover → Design → Build → Launch) with an animated scroll-linked line.
- **Testimonials** — an auto-scrolling marquee of client quotes.
- **Contact** — closing CTA with a magnetic email button.

Plus: a custom GSAP-driven cursor, Lenis smooth scroll, and a film-grain texture for atmosphere — all respecting `prefers-reduced-motion`.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build
```

Requires Node 18+.

## Where to customize

Everything text-based lives in **`src/data/content.js`** — edit copy, project list, services, process steps, testimonials, email and social links there without touching component code.

- **Photo**: `src/assets/samra-portrait.jpg`, used in `src/components/Hero.jsx`. Swap the file (keep the same filename, or update the import) to change the hero portrait.
- **Colors**: defined once in `src/index.css` under `@theme` — `--color-crimson`, `--color-ink`, `--color-paper`, etc. Change a value there and it updates everywhere (`bg-crimson`, `text-ink`, …).
- **Fonts**: `Fraunces` (display/serif), `Inter` (body), `JetBrains Mono` (labels/eyebrows) — loaded via Google Fonts in `index.html`. Swap the `<link>` and the `--font-*` variables in `src/index.css` to change typefaces.
- **Testimonials**: the three quotes in `content.js` are placeholders — replace them with real client quotes as you collect them.
- **Work images**: each case study currently uses a generated duotone gradient block instead of a real screenshot (no project screenshots were provided). Drop real images into `src/assets/` and swap the gradient `<div>` in `src/components/Work.jsx` for an `<img>` once you have them.

## Stack

React 18 · Vite 5 · Tailwind CSS v4 · GSAP 3 (+ ScrollTrigger) · Framer Motion · Lenis

## Deploying

This is a static site after `npm run build` — the `dist/` folder can be deployed directly to Vercel, Netlify, GitHub Pages, or any static host.
