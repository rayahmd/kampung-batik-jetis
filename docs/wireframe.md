# Wireframe — Kampung Batik Jetis Landing

## Desktop Wireframe (High-level)
- **Header**: logo (left), nav links (center), CTA button (right)
- **Hero**: 2‑col grid
  - Left: headline, sub‑headline, CTA primary + secondary
  - Right: placeholder image (hero‑photo)
- **Section – Tentang** (center, max‑w‑650)
  - H2 + short paragraph, optional quote
- **Section – Kenapa Jetis?** (3‑col feature cards)
  - Icon + title + 2‑line description
- **Section – Pengalaman Membatik** (grid 2‑col)
  - Card with image, title, short copy, CTA "Reservasi"
- **Section – Koleksi Motif** (grid 3‑col)
  - Card image placeholder, name, short desc
- **Section – Testimoni** (carousel, 2‑col on desktop)
  - Quote, name, photo (optional)
- **Section – Lokasi & Kontak** (2‑col)
  - Left: address, jam, map placeholder (embed)
  - Right: CTA WA + form (name,email, pesan minimal)
- **Footer**: links (Artikel, Instagram, WA), copyright, small‑text

## Mobile Wireframe (Stacked)
- Header collapses to hamburger + logo center
- Hero becomes single column (image on top, text below)
- All sections stack vertically, full‑width cards
- CTA button sticky bottom (WhatsApp)
- Map full‑width, scrollable
- Footer minimal (social icons)

## Component Sketches
- **Button**: primary (terracotta bg) / secondary (border)
- **Card**: shadow sm, hover md, rounded md, image top
- **Badge**: floating badge on hero (e.g. "Official" )
- **NavLink**: underline on hover, active state bold
- **Carousel**: Motion auto‑slide, pause on hover
- **Form**: 2‑field (email + message), minimal

## Interaction Details
- Hero CTA scroll‑smooth to "Lokasi"
- Card hover lift 2px, shadow increase
- Carousel auto‑loop 5s, manual arrows
- Form submit → WhatsApp link with prefilled message
- Mobile sticky header after scroll 100px

## Visual Style (from research)
- **Palette**: terracotta #C2410C, amber #D97706, neutral #FAFAFA / #FFFFFF, text #1C1917
- **Typography**: Playfair Display (serif) for H1/H2, Plus Jakarta Sans for body
- **Spacing**: 24px vertical rhythm, 16px horizontal padding
- **Radius**: 12px (cards), 20px (hero image)
- **Shadow**: soft elevation (sm) and lifted on hover (md)

## Asset List (placeholders for now)
- hero‑photo.jpg (2800×1600)
- motif‑merak.jpg, motif‑beras‑utah.jpg, motif‑kebon‑banyu.jpg
- workshop‑photo.jpg
- testimoni‑1.jpg, testimoni‑2.jpg
- map‑placeholder.png
- logo‑jetis.svg

## Notes
- All images later replaced with real shots (shoot on site)
- Use `next/image` for lazy‑load & responsive sizes
- Add `alt` attributes with SEO keywords
- Ensure WCAG AA contrast (terracotta on white: 4.6:1)
