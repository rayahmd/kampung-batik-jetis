# Information Architecture & User Flows — Kampung Batik Jetis

## Sitemap

```
HOME (/)
├── Hero + CTA utama
├── Tentang / Sejarah (anchor link)
├── Kenapa Jetis? (fitur 3 kolom)
├── Pengalaman Membatik (card grid)
├── Koleksi Motif (card grid 3 motif ikonik)
├── Testimoni / Ulasan (carousel)
├── Lokasi & Kontak (map + form)
└── Footer (link artikel, sosmed, kontak)

ARTIKEL (/artikel)
├── List Artikel (grid infinite scroll / pagination)
├── Kategori (Sejarah, Tips, Workshop, Pengrajin)
└── Search/Filter

ARTIKEL DETAIL (/artikel/[slug])
├── Header (judul, hero image, meta)
├── TOC (sticky)
├── Konten (rich text / markdown rendered)
├── Related Articles (3 card)
└── CTA ke landing / kontak

TAMBAHAN (opsional)
├── /workshop — halaman reservasi detail
├── /galeri — full grid gambar
└── /tentang-kami — about us page
```

## User Flows

### Flow 1: Wisatawan Casual (Maya)
1. Masuk Home via IG/Google
2. Scroll hero → baca "Tentang" → lihat "Pengalaman Membatik"
3. Klik "Lokasi" → buka Maps → simpan
4. Klik CTA "Kunjungi" / "Hubungi" → WhatsApp/Telepon

### Flow 2: Guru Fieldtrip (Pak Sudirman)
1. Masuk Home via search "workshop batik Sidoarjo sekolah"
2. Baca section "Pengalaman Membatik"
3. Klik "Info Workshop" (butuh halaman detail workshop)
4. Klik "Hubungi" → telepon admin

### Flow 3: Kolektor/Pecinta Batik (Bu Linda)
1. Masuk Home → "Koleksi Motif"
2. Klik motif tertentu → perlu halaman detail motif (gallery + harga)
3. Klik "Beli / Pesan" → kontak penjual

### Flow 4: Mahasiswa Riset (Rama)
1. Masuk via /artikel dari Google
2. Baca artikel sejarah/motif
3. Klik related articles → baca beruntun
4. Copy referensi / kontak pengrajin untuk wawancara

## Navigation Structure
- **Desktop:** Logo | Tentang | Pengalaman | Motif | Artikel | Lokasi | CTA
- **Mobile:** Hamburger → drawer nav
- **Sticky header** on scroll
- **Active state** clear

## Content Priorities (MVP vs V2)
| Priority | Page/Feature | Status |
|----------|--------------|--------|
| P0 | Home (all sections) | MVP |
| P0 | Artikel List + Detail | MVP |
| P0 | Mobile responsive | MVP |
| P0 | SEO meta + JSON-LD | MVP |
| P1 | Workshop detail page | V2 |
| P1 | Motif detail page + gallery | V2 |
| P1 | Contact form functional | V2 |
| P2 | Multi-lang (ID/EN) | V2 |
| P2 | CMS integration | V2 |