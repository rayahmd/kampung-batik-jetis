# Components — Kampung Batik Jetis

## Component Inventory

### 1. Header (SiteHeader)
- **Purpose:** Navigation + brand + mobile menu
- **Variants:** sticky, solid on scroll
- **States:** default, scrolled (blur), mobile open
- **Props:** none
- **Accessibility:** skip-link, ARIA expanded on burger
- **Responsive:** desktop nav row; mobile drawer
- **Interaction:** smooth scroll to sections

### 2. Footer (SiteFooter)
- **Purpose:** Site info, socials, nav links
- **Variants:** 1 (primary)
- **Props:** none
- **Accessibility:** nav landmarks, label
- **Responsive:** 4-col desktop, stacked mobile

### 3. Button (Button)
- **Purpose:** Call to action, form submit
- **Variants:** primary, secondary, ghost
- **States:** default, hover, focus, disabled
- **Props:** variant, size, asChild
- **Accessibility:** visible focus, aria-label when icon-only
- **Interaction:** hover lift + shadow

### 4. Badge (Badge)
- **Purpose:** Label top of hero / category chip
- **Variants:** amber (default), outline, terracotta
- **States:** default only
- **Props:** children
- **Accessibility:** span with role=status where relevant

### 5. SectionHeading
- **Purpose:** Consistent section titles (kicker + H2 + lede)
- **Variants:** center, left
- **Props:** kicker, title, lede, align
- **Responsive:** mobile smaller type

### 6. FeatureCard
- **Purpose:** "Kenapa Jetis" 3-col items
- **Variants:** icon-card
- **States:** hover lift
- **Props:** icon, title, desc
- **Accessibility:** icon aria-hidden, text content only

### 7. ExperienceCard (Workshop/Experience)
- **Purpose:** Highlight "Pengalaman Membatik" activity
- **Variants:** image-card
- **States:** hover scale image + overlay
- **Props:** image, title, desc, link

### 8. MotifCard
- **Purpose:** Showcase motif items (Merak, Beras Utah, Kebon Banyu)
- **Variants:** image-card with tag
- **Props:** image, name, desc, badge

### 9. ArticleCard
- **Purpose:** Blog/artikel list item
- **Variants:** horizontal (list) or vertical (grid)
- **Props:** image, title, excerpt, date, slug, category
- **Interaction:** hover arrow slide

### 10. TestimonialCard / Carousel
- **Purpose:** Social proof
- **Variants:** quote card
- **Props:** quote, name, role
- **Interaction:** auto-rotate + arrows

### 11. ContactSection (Form + Info)
- **Purpose:** Capture leads / kontak
- **Variants:** split layout
- **Props:** address, WA number, form
- **Interaction:** form → prefilled WhatsApp

### 12. MapEmbed
- **Purpose:** Location map
- **Variants:** iframe
- **Props:** src (Google Maps embed URL)
- **Accessibility:** title attr, loading lazy

## Component Rules
- Every component typed (TS)
- Reuse Button everywhere (no raw `<a class=btn>`)
- All icons from Phosphor
- No component exceeds 120 lines
- Dark-mode agnostic (light only, V2)