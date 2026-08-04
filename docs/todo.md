# Todo — Kampung Batik Jetis

## Priority Order (highest first)

| # | Task | Dep | Effort | Impact | Status |
|---|------|-----|--------|--------|--------|
| 1 | Scaffold Next.js app + Tailwind v4 | — | M | High | 🔄 IN PROGRESS |
| 2 | Setup design tokens (globals.css) | 1 | S | High | ⏳ |
| 3 | Data files (motifs, experiences, testimonials, articles) | — | M | High | ⏳ |
| 4 | UI primitives (Button, Badge, SectionHeading) | 2 | S | Med | ⏳ |
| 5 | Layout (Header, Footer) | 4 | M | High | ⏳ |
| 6 | Home sections (Hero, About, Features, Experiences, Motifs, Testimonials, Contact) | 3,4,5 | L | High | ⏳ |
| 7 | Articles list + detail page | 3,4 | M | High | ⏳ |
| 8 | SEO (metadata, sitemap, JSON-LD) | 6,7 | S | Med | ⏳ |
| 9 | Test + review + fix | all | M | High | ⏳ |
| 10 | Deploy to Vercel | 9 | S | High | ⏳ |

## Legend
- 🔄 In progress
- ⏳ Pending
- ✅ Done

## Notes
- Task 3 (data) independent — can run parallel
- Deploy blocked on Vercel token availability
- Images placeholder → real later