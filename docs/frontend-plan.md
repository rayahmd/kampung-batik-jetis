# Frontend Plan — Kampung Batik Jetis

## Architecture Decision

**Framework:** Next.js 15 (App Router) + TypeScript + Tailwind CSS v4
**Rationale:**
- App Router: colocated routes, layouts, RSC for SEO
- Tailwind v4: CSS-first tokens, zero-config, faster builds
- Next/Image: optimization, responsive, lazy-load built-in

**Alternative considered:** Vite SPA (faster dev, less SEO) — rejected because landing + articles need SEO-first, SSR required.

## Project Structure
```
kampung-batik-jetis/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, fonts, metadata
│   │   ├── page.tsx            # Landing page
│   │   ├── artikel/
│   │   │   ├── page.tsx        # Articles list
│   │   │   └── [slug]/
│   │   │       └── page.tsx    # Article detail
│   │   ├── globals.css         # Tailwind v4 imports + tokens
│   │   └── sitemap.ts          # SEO sitemap
│   ├── components/
│   │   ├── layout/  (Header, Footer)
│   │   ├── ui/      (Button, Badge, SectionHeading)
│   │   ├── cards/   (FeatureCard, ExperienceCard, MotifCard, ArticleCard)
│   │   ├── home/    (Hero, Testimonials, ContactSection, MapEmbed)
│   │   └── article/ (ArticleCard, ArticleLayout)
│   ├── data/
│   │   ├── motifs.ts        # motif data
│   │   ├── experiences.ts   # workshop data
│   │   ├── testimonials.ts  # social proof
│   │   └── articles.ts      # article index (or .md)
│   ├── lib/
│   │   ├── site.ts          # site config (name, WA, address)
│   │   └── utils.ts         # cn() helper
│   └── styles/
└── public/
    ├── images/ (hero, motifs, articles)
    └── og.png
```

## Data Layer
- **Articles:** static TypeScript array `articles.ts` (typed). No external CMS — keeps deploy simple, content editable by maintainers. V2: migrate to MDX if volume grows.
- **Images:** placeholder via `images.unsplash.com` (remotePatterns config) → swap with real shots later.

## SEO Plan
- `layout.tsx`: metadata (title template, description, OG, canonical)
- `sitemap.ts`: static sitemap
- `robots.ts`: allow all
- Article pages: `generateMetadata` with dynamic title/desc
- JSON-LD `Article` schema on article pages, `LocalBusiness` on home

## Performance Budget
- LCP < 2.5s (hero image priority, preload)
- Total JS < 100KB (RSC, no client-heavy libs)
- Lighthouse ≥ 90 (mobile)

## Deployment
- Vercel (existing pattern with BINGKAI)
- Env vars: none required for static content
- `next/image` remote patterns for Unsplash

## Task Breakdown
1. Scaffold Next.js app (create-next-app) — DONE NEXT
2. Tailwind v4 setup + tokens (globals.css)
3. Data files (motifs, experiences, testimonials, articles)
4. UI primitives (Button, Badge, SectionHeading)
5. Layout (Header, Footer)
6. Home sections (Hero, About, Features, Experiences, Motifs, Testimonials, Contact)
7. Articles list + detail page
8. SEO (metadata, sitemap, JSON-LD)
9. Test + review + fix
10. Deploy to Vercel