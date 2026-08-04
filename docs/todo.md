# Todo — Kampung Batik Jetis

## Priority Order (highest first)

| # | Task | Dep | Effort | Impact | Status |
|---|------|-----|--------|--------|--------|
| 1 | Scaffold Next.js app + Tailwind v4 | — | M | High | ✅ DONE |
| 2 | Setup design tokens (globals.css) | 1 | S | High | ✅ DONE |
| 3 | Data files (motifs, experiences, testimonials, articles) | — | M | High | ✅ DONE |
| 4 | UI primitives (Button, Badge, SectionHeading) | 2 | S | Med | ✅ DONE |
| 5 | Layout (Header, Footer) | 4 | M | High | ✅ DONE |
| 6 | Home sections (Hero, About, Features, Experiences, Motifs, Testimonials, Contact) | 3,4,5 | L | High | ✅ DONE |
| 7 | Articles list + detail page | 3,4 | M | High | ✅ DONE |
| 8 | SEO (metadata, sitemap, JSON-LD) | 6,7 | S | Med | ✅ DONE |
| 9 | Test + review + fix | all | M | High | ✅ DONE |
| 10 | Deploy to Vercel | 9 | S | High | 🔄 IN PROGRESS |

## Legend
- 🔄 In progress
- ⏳ Pending
- ✅ Done

## Notes
- Task 3 (data) independent — can run parallel
- Deploy blocked on Vercel token availability
- Images placeholder → real later