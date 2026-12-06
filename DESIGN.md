# DESIGN.md — Only Gas (Flagship Auto Workshop Template)

## 1. Aesthetic Thesis
**European Mechanical Precision Meets Honest Neighborhood Craft.**  
Inspired by the editorial grid discipline of Porsche.com and BMW.es (`1px` architectural hairlines, generous breathing room, crisp monochrome contrast slabs, monospace telemetry indices `01 / 02 / 03`, and restrained Framer Motion choreography) while remaining 100% grounded in an authentic independent workshop in Delicias, Valladolid (`Calle Carmelo, 12`).  
No fake supercars, no showroom clichés, no cheesy stock models—only real European diagnostic craft, transparent pricing, and immediate local utility (direct WhatsApp booking, click-to-call, continuous hours `08:00 – 16:00`).

---

## 2. Color & Surface Tokens (4 Modular Presets in `src/data/themePresets.ts`)

### Preset 1 (Default for Only Gas): `swiss-precision`
- **Primary Surface (`--surface`):** `#F4F4F5` (architectural zinc stone)
- **Elevated Surface (`--surface-elevated`):** `#FFFFFF`
- **Contrast Slab (`--surface-contrast`):** `#09090B` (obsidian dark blocks for booking & footer contrast)
- **Primary Ink / Muted Ink:** `#09090B` / `#52525B`
- **Surgical Accent (`--accent`):** `#C81E1E` (racing-red surgical accent, hover `#A61818`, accent ink `#FFFFFF`)
- **Hairline Border (`--border-hairline`):** `rgba(9, 9, 11, 0.12)`
- **Surface Texture:** `24px × 24px` subtle architectural CSS grid (`rgba(9, 9, 11, 0.045)`).

### Preset 2: `obsidian-racing`
- **Primary / Elevated / Contrast:** `#09090B` / `#111114` / `#18181B`
- **Primary Ink / Muted Ink:** `#FAFAFA` / `#A1A1AA`
- **Accent:** `#EA580C` (copper-orange, hover `#C2410C`, accent ink `#FFFFFF`)
- **Hairline Border:** `rgba(250, 250, 250, 0.12)`
- **Corner Radius:** `0px` sharp architectural edges
- **Surface Texture:** `24px × 24px` subtle carbon micro-grid (`rgba(255, 255, 255, 0.04)`).

### Preset 3: `luxury-detailing`
- **Primary / Elevated / Contrast:** `#111113` / `#18181C` / `#0A0A0C`
- **Primary Ink / Muted Ink:** `#F5F5F4` / `#A8A29E`
- **Accent:** `#D4AF37` (warm champagne gold, hover `#B89427`, accent ink `#0A0A0C`)
- **Hairline Border:** `rgba(212, 175, 55, 0.18)`
- **Surface Texture:** Subtle radial champagne dot matrix (`radial-gradient` `22px` pitch).

### Preset 4: `industrial-garage`
- **Primary / Elevated / Contrast:** `#E7E5E4` (warm concrete stone) / `#F5F5F4` / `#0C0A09` (jet-black cards)
- **Primary Ink / Muted Ink:** `#0C0A09` / `#57534E`
- **Accent:** `#F59E0B` (amber button fill with `#0C0A09` ink; `#B45309` on light concrete surfaces for WCAG AA text contrast)
- **Hairline Border:** `rgba(12, 10, 9, 0.14)`
- **Corner Radius:** `0px`
- **Surface Texture:** `32px × 32px` subtle concrete architectural grid.

---

## 3. Expressive Font Pairing (Zero Inter / Roboto / Arial)
- **Display Font:**
  - `Space Grotesk` (`swiss-precision`, `obsidian-racing`)
  - `Syne` (`luxury-detailing`)
  - `Barlow Condensed` (`industrial-garage` & technical indices)
- **Body Font:** `Manrope` (16px minimum body copy, crisp Spanish diacritic rendering)
- **Technical / Data Mono:** `JetBrains Mono` (section indices `01`–`05`, opening hours `08:00 – 16:00`, phone telemetry, coordinates, Google rating `4,6 ★`)

---

## 4. Hero Composition Choice
- **Default Variant (`heroVariant: 'editorial'`):** **Swiss Grid Showcase** — Asymmetric 12-column architectural grid with `1px` structural dividers, masked line-by-line Castilian Spanish `<h1>` (`"Mecánica de precisión en el barrio de Delicias."`), compact Google trust telemetry (`4,6 ★ · 131 reseñas en Google`), dual CTAs (`Pedir cita por WhatsApp` + `<a href="tel:+34678187888">678 18 78 88</a>`), and high-angle service bay photography with subtle `useScroll`/`useTransform` parallax depth.
- **Modular Alternatives:** `split` (50/50 full-height editorial split) and `poster` (full-bleed workshop visual with bottom architectural overlay), switchable via `clientConfig.heroVariant`.

---

## 5. Motion Choreography & Anti-AI-Slop Rules
- Root wrapped in `<MotionConfig reducedMotion="user">`.
- Outer shell uses `overflow-x-clip` (never `overflow-x-hidden`) so `position: sticky` works reliably in both `Navbar` and `StickyProcess`.
- **GPU-only properties:** `transform` (`x`, `y`, `scale`) and `opacity`.
- **Timing:** `[0.22, 1, 0.36, 1]` for masked line reveals and `viewport={{ once: true, amount: 0.2 }}` scroll entrances; spring `{ type: "spring", stiffness: 380, damping: 30 }` for `layoutId` WhatsApp Appointment Builder tabs and `whileTap={{ scale: 0.97 }}` button feedback; `linear` strictly reserved for the seamless horizontal marquee.
- **Anti-AI-Slop:** Unified single-color sentence-case headlines (zero random accent-colored words), monospace section indices instead of ALL-CAPS pill spam, zero glowing blobs, zero circular icon bubbles.
