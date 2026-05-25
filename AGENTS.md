# AGENTS.md

This document describes the architecture of the Alex Rivera personal portfolio site for AI agents in future sessions.

## Project Overview

A dark-themed personal portfolio site for a fictional developer "Alex Rivera". Built with TanStack Start (React + SSR), deployed on Netlify. Features a hero homepage, about page, image gallery (Netlify Image CDN), project showcase, and contact page with Netlify Forms.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + CSS custom properties |
| UI Components | Radix UI + custom components |
| Content | Content Collections (type-safe markdown) |
| Images | Netlify Image CDN (`/.netlify/images`) |
| Forms | Netlify Forms |
| Language | TypeScript 5.x (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
├── content/
│   ├── blog/               # Blog posts (not featured in main nav)
│   ├── education/          # Education history
│   ├── jobs/               # Work experience
│   └── projects/           # Project showcase content (title, description, tags, image, github, liveUrl)
├── public/
│   ├── contact.html        # Static form skeleton for Netlify Forms detection
│   ├── favicon.ico
│   └── headshot-on-white.jpg
├── src/
│   ├── components/ui/      # Radix UI primitives (badge, card, etc.)
│   ├── lib/utils.ts        # cn() helper
│   ├── routes/
│   │   ├── __root.tsx      # Root layout with Nav + Footer
│   │   ├── index.tsx       # Hero homepage
│   │   ├── about.tsx       # About page with bio, values, skills, timeline
│   │   ├── gallery.tsx     # Image gallery with Netlify Image CDN + lightbox
│   │   ├── projects.tsx    # Project showcase
│   │   ├── contact.tsx     # Contact form (Netlify Forms) + social links
│   │   └── resume.tsx      # Resume page (kept from template)
│   └── styles.css          # Global styles + design tokens
├── content-collections.ts  # Zod schemas for content types
├── netlify.toml            # Build config + remote_images allowlist
└── vite.config.ts          # Vite plugins
```

## Design System

The site uses a custom "Obsidian Studio" dark theme defined via CSS custom properties in `src/styles.css`:

- `--background`: `#08080e` — near-black with slight blue tint
- `--surface` / `--surface-2`: elevated card backgrounds
- `--primary`: `#7c3aed` (violet) — main CTA color
- `--primary-light`: `#a855f7` — lighter violet for text/icons
- `--accent`: `#f59e0b` (amber) — secondary highlight color
- `--border` / `--border-2`: subtle border colors

**Utility classes** (defined in styles.css):
- `.font-display` — Playfair Display serif font
- `.text-gradient` — violet-to-amber gradient text
- `.bg-grid` — subtle dot-grid background
- `.card-hover` — lift + shadow on hover transition

## Key Conventions

### Netlify Image CDN

Images use `/.netlify/images?url=<encoded-url>&w=<px>&h=<px>&fit=cover` pattern. Remote images from `images.unsplash.com` are allowlisted in `netlify.toml`. Never use raw `<img src="unsplash-url">` — always proxy through `/.netlify/images`.

### Netlify Forms

The static form skeleton lives in `public/contact.html` with all field names. The React form in `contact.tsx` POSTs to `/contact.html` with `application/x-www-form-urlencoded`. Both must stay in sync if fields are added.

### Content Collections

Project markdown files in `content/projects/` accept:
- `title`, `description`, `tags[]`, `github?`, `liveUrl?`, `image?` (URL for Netlify Image CDN), `content`

### Routing

All routes are file-based in `src/routes/`. The `__root.tsx` uses `<Outlet />` from TanStack Router (not `{children}`) and renders the persistent Nav + Footer.

## Development Commands

```bash
npm run dev    # Start dev server on :3000 (or netlify dev on :8888)
npm run build  # Production build
```
