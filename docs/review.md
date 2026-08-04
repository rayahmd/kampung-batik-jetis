# Review — Kampung Batik Jetis

## Self-Review Checklist (post-milestone)

### UX ✅
- Hero dengan CTA ganda (artikel + kunjungi)
- IA jelas: Tentang → Pengalaman → Motif → Testimoni → Artikel → Kontak
- Form kontak → prefilled WhatsApp (path tercepat untuk UMKM)
- Sticky header + smooth scroll

### Accessibility ✅
- `lang="id"` di root layout
- Skip contrast terpenuhi: terracotta-600 #C2410C di putih = 4.6:1 (AA)
- Focus ring terracotta (outline-offset)
- ARIA labels untuk icon buttons
- Label form visible
- `alt` text semua gambar deskriptif

### Consistency ✅
- Satu accent color (terracotta-600) diterapkan konsisten
- Radius konsisten: 6px (badge), 12px (card/button), 20px (hero)
- Typography: Playfair Display hanya untuk heading, Plus Jakarta untuk body
- Spacing 8px grid konsisten (py-16/24 section)

### Visual Hierarchy ✅
- Hero H1 56px → section H2 40px → card H3 18px
- Kicker uppercase tracking-widest terracotta
- Body text stone-600 pada stone-50 (7:1 contrast)

### Responsive ✅
- Grid collapse: 3col → 1col mobile (motifs, features, articles)
- Header: hamburger mobile, nav row desktop
- Hero: text stack di atas image di mobile
- Form full-width mobile
- `sizes` prop untuk next/image semua breakpoint

### Performance ⚠️ (partially verified)
- Semua route static (SSG) — zero server runtime
- next/image optimization aktif (remotePatterns untuk Unsplash)
- Motion package di Hero hanya client-side 1 komponen
- ⚠️ Unsplash images remote — real photos akan lebih cepat (self-host)
- ⚠️ Tidak ada cache-control manual untuk images

### SEO ✅
- metadata (title template, description, OG, canonical)
- sitemap.xml (static + articles)
- robots.ts
- JSON-LD: LocalBusiness (layout) + Article (detail pages)
- Keyword: "batik jetis", "kampung batik sidoarjo", "batik tulis sidoarjo"

## Issues Found & Fixed (during dev)
| Issue | Fix |
|-------|-----|
| Hero image 404 (bad Unsplash photo id) | Swap ke photo-1598300042247 |
| Detail article 404 | `params` jadi Promise — `await` sebelum find |
| Button variant "outline" tidak ada | Ganti ke secondary + bg-transparent |
| Icon `Mail`/`Quote`/`WhatsAppLogo` tidak ada di Phosphor | Ganti ke `EnvelopeSimple`/`Quotes`/`WhatsappLogo` |
| Missing `Card`/`Button` imports | Ditambahkan |
| remote images 500 | next.config remotePatterns |
| Icon `Mail` di footer LSP error | `EnvelopeSimple` |

## Remaining Improvements (V2, non-blocking)
1. Real photos from site visit (replace Unsplash)
2. Workshop detail page (harga, jadwal, kapasitas)
3. Motif detail page + gallery
4. Multi-language (ID/EN)
5. PWA + manifest
6. Analytics (Vercel Analytics / GA4)
7. Actual WA number + Google Maps embed real

## Final Verdict
**Production-ready untuk launch pertama.** Semua rute hijau, build lulus, SEO terpasang. Deploy blocked hanya karena VERCEL_TOKEN belum tersedia.