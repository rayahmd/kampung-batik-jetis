# Design System — Kampung Batik Jetis

## Design Read
**Reading this as:** Heritage / cultural landing page for a multi-century batik village, with an editorial-but-warm language, leaning toward the existing terracotta palette + Playfair Display serif as established brand.

**Dials (overridden from baseline 8/6/4):**
- VARIANCE: 7 — Heritage site, not artsy chaos, not perfectly symmetric
- MOTION: 4 — Restrained, dignified, no flashy GSAP scrolls
- DENSITY: 3 — Airy, museum-like, generous breathing room

## Color Tokens

### Brand (Locked — present in existing HTML)
- **Terracotta-600** `#C2410C` — primary CTA, accent
- **Terracotta-700** `#9A3412` — hover, deeper accents
- **Amber-600** `#D97706` — secondary highlight, badge text
- **Amber-100** `#FEF3C7` — badge background, light accent

### Neutrals (Stone / Warm Gray)
- **Stone-50** `#FAFAFA` — page background
- **Stone-100** `#F5F5F4` — section background alt
- **Stone-200** `#E7E5E4` — borders, dividers
- **Stone-700** `#44403C` — body text muted
- **Stone-900** `#1C1917` — heading text

### Semantic
- **Success** — `#15803D` (rare usage)
- **Warning** — `#D97706` (Amber)
- **Error** — `#B91C1C`

### Contrast (WCAG)
- `#C2410C` on `#FFFFFF`: 4.61:1 ✅ AA
- `#1C1917` on `#FAFAFA`: 16.8:1 ✅ AAA
- `#57534E` on `#FAFAFA`: 7.4:1 ✅ AAA (body text)

## Typography

### Stack
- **Display / H1-H2:** Playfair Display (Google Font, fallback: Georgia, serif)
- **Body / UI:** Plus Jakarta Sans (Google Font, fallback: system-ui, sans-serif)

### Scale (desktop → mobile)
- H1: 56px / 40px / 36px — line-height 1.1 — weight 700
- H2: 40px / 32px / 28px — line-height 1.2 — weight 600
- H3: 24px / 22px / 20px — line-height 1.3 — weight 600
- Body L: 18px — line-height 1.7
- Body M: 16px — line-height 1.6 (default)
- Body S: 14px — line-height 1.5
- Caption: 12px — line-height 1.4 — weight 500

### Weight
- 400 (regular) body
- 500 (medium) nav links, captions
- 600 (semibold) sub-headings
- 700 (bold) headlines

## Spacing (8px base)
- `0.5` = 4px (hairline only)
- `1` = 8px (icon-to-text)
- `2` = 16px (between list items)
- `3` = 24px (within section tight)
- `4` = 32px (between paragraph + heading)
- `6` = 48px (section min-padding top/bottom)
- `8` = 64px (section padding y default)
- `12` = 96px (hero padding)
- `16` = 128px (large section breathing)

## Grid & Layout

### Container
- `max-w-7xl mx-auto px-4 md:px-6 lg:px-8` for content
- `max-w-[1200px]` for inner sections (matching existing)

### Breakpoints
- `sm` 640px
- `md` 768px
- `lg` 1024px
- `xl` 1280px
- `2xl` 1536px

### Page Hero
- `min-h-[100dvh] md:min-h-[80vh]` (no scroll jump on mobile)
- Hero top padding max `pt-24` desktop

## Radius
- `rounded-sm` 6px — small UI (badges)
- `rounded-md` 12px — buttons, inputs, cards
- `rounded-lg` 20px — hero image, large cards

## Elevation
- `shadow-sm`: `0 1px 2px rgba(28,25,23,0.05)` — default
- `shadow-md`: `0 4px 12px -2px rgba(28,25,23,0.08)` — hover state
- `shadow-lg`: `0 12px 24px -4px rgba(28,25,23,0.12)` — modal, floating badge
- `shadow-xl`: `0 24px 48px -8px rgba(28,25,23,0.16)` — reserved for floating CTA

## Border
- 1px solid `#E7E5E4` — light divider
- 2px solid `#C2410C` — accent border (CTA hover)

## Iconography
- **Library:** `@phosphor-icons/react` (weights: regular)
- **Style:** 1.5 stroke, 24px default, 20px in dense contexts
- **Color:** inherits from text by default; never recolored per-instance
- **NO emoji** in code/markup (use icons)

## Motion
- Default easing: `cubic-bezier(0.16, 1, 0.3, 1)` (out-expo-like)
- Duration scale: 150ms (micro), 300ms (default), 500ms (page reveal)
- Hover transform: `translate-y-[-2px]` + shadow-md
- Reduced motion: all transforms collapse to instant
- Carousel auto-play 5s, pause on hover/focus

## Accessibility
- Color contrast WCAG AA minimum (verified above)
- Focus ring: 2px offset `outline-2 outline-offset-2 outline-terracotta-600`
- ARIA labels for icon buttons
- Skip-link to main content
- Form labels visible above inputs (no placeholder-only)
- Motion respects `prefers-reduced-motion`

## Tailwind Tokens (extending config)
```ts
colors: {
  terracotta: { 600: '#C2410C', 700: '#9A3412' },
  amber: { 100: '#FEF3C7', 600: '#D97706' },
  stone: { 50: '#FAFAFA', 100: '#F5F5F4', 200: '#E7E5E4', 700: '#44403C', 900: '#1C1917' },
}
fontFamily: {
  serif: ['Playfair Display', 'Georgia', 'serif'],
  sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
}
```

## One Accent Rule (mandated)
- **Accent color = Terracotta-600** — used on CTAs, links, key icons
- **Secondary = Amber-600** — only in badges, decorative
- No other accent colors in v1. Apply consistently page-wide.

## Shape Lock
- **Cards** — rounded-md (12px)
- **Buttons** — rounded-md (12px)
- **Hero image** — rounded-lg (20px)
- **Inputs** — rounded-md (12px)
- One radius scale. No mixing.

## Page Theme Lock
- **Light mode default** — `bg-stone-50` page, `bg-white` cards
- Dark mode deferred to V2 (no business need now)