# Alex Rivera — Personal Portfolio

A polished personal portfolio site for a full-stack developer. Features a dark "Obsidian Studio" aesthetic with a hero landing page, about page, image gallery with optimized images, project showcase, and a contact page with social links.

## Features

- **Hero Homepage** — Animated gradient hero with stats, skills overview, and featured projects
- **About Page** — Bio, headshot, core values, tech stack, and career timeline
- **Image Gallery** — Filterable masonry grid with lightbox, images served via Netlify Image CDN for automatic format negotiation (WebP/AVIF) and edge caching
- **Projects Showcase** — Full-width project cards with optimized preview images, tags, and links
- **Contact Page** — Netlify Forms-backed contact form + social links sidebar (GitHub, LinkedIn, Twitter, Read.cv)

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) (React + SSR)
- **Routing**: TanStack Router (file-based)
- **Styling**: Tailwind CSS v4 + CSS custom properties
- **Content**: Content Collections (type-safe Markdown)
- **Images**: Netlify Image CDN
- **Forms**: Netlify Forms
- **Deployment**: Netlify

## Running Locally

```bash
npm install
npm run dev          # Dev server at http://localhost:3000
```

Or with Netlify CLI (enables Netlify features locally):

```bash
netlify dev          # Dev server at http://localhost:8888
```

## Project Structure

```
content/projects/    # Markdown files for the project showcase
public/              # Static assets including headshot and form skeleton
src/routes/          # Page components (index, about, gallery, projects, contact)
src/styles.css       # Global styles and design tokens
```
