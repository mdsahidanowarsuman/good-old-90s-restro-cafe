# Design Specification — Good Old 90s Restro Cafe
*(Blueprint derived from live DOM, computed CSS, and multi-page visual inspection of `https://mrspringmrsfresh.com/`)*

## 1. Layout & Section Architecture
- **Max Content Width**: `1200px` centered container with `24px`–`48px` horizontal gutters (full-bleed hero, full-bleed dark forest green Instagram/gallery band, full-bleed footer).
- **Spacing Scale**: `8px` base unit (`8, 16, 24, 32, 48, 64, 96, 120px`); generous `88px–112px` vertical rhythm between cream editorial bands.
- **Header & Navigation Behavior**:
  - Desktop (`>= 992px`): `position: fixed; top: 0; width: 100%; height: 84px; z-index: 1000`. Starts **transparent** over full-bleed photographic hero with subtle top dark scrim, smoothly transitioning (`0.35s cubic-bezier(0.22, 1, 0.36, 1)`) to solid `#294124` (deep forest green) with soft drop shadow once scrolled past `60px`.
  - Three-zone horizontal structure: Left hand-drawn logo lockup, center-right single-line uppercase nav links (`HOME`, `STORY`, `MENU`, `GALLERY`, `CONTACT`) with `#FAA61C` bottom underline on active/hover, right postage-stamp scalloped `#FAA61C` CTA button (`BOOK A TABLE`).
  - Mobile (`< 992px`): Always solid `#294124` bar (`68px` height) with compact hand-drawn emblem on left and cream hamburger button on right opening a slide-down `#294124` full-width drawer.
- **Homepage Section Order**:
  1. **Full-Bleed Hero (`min-height: 86vh`)**: Atmospheric warm cafe photo, dark vignette scrim, sticker-outlined stacked display title (`Nostalgic Flavours / from the 90s`), dual CTAs (`EXPLORE OUR MENU` in `#294124` + `BOOK A TABLE` in `#FAA61C`).
  2. **Story Intro Split (Cream `#F0E9DA`)**: Asymmetric 55/45 split — left editorial kicker, mixed `Proza Libre` + golden script headline, warm cafe story copy, and `#FAA61C` `LEARN MORE` button; right monochrome `#294124` hand-drawn 90s Kolkata/Barasat vintage line-art illustration over subtle parchment map watermark.
  3. **Postage-Stamp Collage Split (Cream `#F0E9DA`)**: Left two overlapping tilted scalloped postage-stamp photo frames (`-6deg` & `+5deg`) paired with a hand-drawn barista/chef mascot doodle; right right-aligned stacked mixed-script headline (`Retro / flavours / Made / fresh Daily`), description, and dual CTAs.
  4. **Interactive Dish Showcase — "See *what's* cooking!" (Cream `#F0E9DA`)**: Left header with golden doodle sparks, central organic plated-food composition with hand-drawn ink waiter/cafe sketch, and 5 interactive callout pointers with dotted hairline connectors and custom hand-drawn forest-green icons (`Fish & Chips`, `Gourmet Burgers`, `Creamy Pastas`, `Pan-Fried Momos`, `Cold Coffee & Shakes`).
  5. **Gathering Banner & Seam Overlap (Cream `#F0E9DA` -> Forest Green `#294124`)**: Centered bold headline (`Gather 'round, it's 90s time!`), forest green CTA button, faint heritage cafe skyline silhouette, walking hand-drawn character doodle on left, and an overlapping circular wooden food platter straddling the horizontal seam into the dark green band.
  6. **Gallery & Instagram Band (Forest Green `#294124`)**: Bold cream heading (`Dine. Chill. Share. Remember.`), 4-column square photo grid with decorative line-art musical notes/leaves on card 4 and interactive lightbox modal, bottom bar with cream `FOLLOW US` button on left and `@goodold90srestrocafe` + golden `Follow us on Instagram!` on right.
  7. **Hours, Map & Contact Band (Cream `#F0E9DA`)**: Centered headline (`Good Times. Always here, Always 90s`), interactive opening hours + embedded Barasat Google Map (`22.71476, 88.4829604`) strip, followed by the 2-column Contact split (`We'd Love to Hear from You.` + `VISIT US IN BARASAT` button + hand-drawn scooter/cassette doodle on left; hairline-bordered 2-up Name/Email + Message form with `#FAA61C` Submit button on right).
  8. **Footer**: Deep forest green (`#294124`) top bar with hand-drawn logo left, horizontal uppercase nav links + Instagram icon right, hairline divider, and thin golden amber (`#FAA61C`) bottom copyright bar + fixed bottom-right `#FAA61C` Back-to-Top button.
- **Secondary Pages (`/pages/`)**:
  - `story.html`: Full-bleed banner hero with sticker-outlined `STORY`, centered narrative, 90s nostalgia pillars, live-music & decor showcase.
  - `menu.html`: Full-bleed banner hero with sticker-outlined `OUR FOOD`, intro + menu filter tabs, category dividers (`——— Category Name ———`) with 3-up horizontal carousels and `#294124` square arrow controls.
  - `gallery.html`: Full-bleed banner hero with sticker-outlined `GALLERY`, interactive filterable photo grid (`All`, `Ambience & Decor`, `Signature Dishes`, `Drinks & Live Music`) + keyboard-accessible lightbox.
  - `contact.html`: Full-bleed banner hero with sticker-outlined `CONTACT`, `Visit our Cafe` split layout with Barasat address/phone/quick links left and hairline-ruled Mon–Sun opening hours table right, embedded Google Map, and reservation/inquiry form.

## 2. Typography
- **Display & Headings**: `Proza Libre` (Google Fonts — exact match to reference!) — weights `600, 700, 800`, tight editorial line-height `1.05`–`1.15`.
  - Hero Display: `clamp(2.85rem, 6.2vw, 5.25rem)` (84px on desktop), thick `#F0E9DA` sticker outline (`paint-order: stroke fill` + multi-angle cream text-shadow).
  - Section H2: `clamp(2.1rem, 4.2vw, 3.75rem)` (`60px` on desktop, `line-height: 1.08`).
  - Category / Card H3–H5: `20px`–`28px`, bold `700`.
- **Brush Script Accent Word**: `Yellowtail` (free Google Font closest match to the warm sweeping brush script for *"from"*, *"Nostalgic"*, *"what's"*, *"our"* in `#FAA61C`).
- **Body & UI Controls**: `Plus Jakarta Sans` (free Google Font closest geometric sans match to Metropolis Bold/Regular) — `15px–16px` body (`line-height: 1.65`), `13px–14px` bold uppercase (`letter-spacing: 0.08em`) for nav links, form labels, and buttons.

## 3. Color Palette (Exact Measured Values)
- **Primary Canvas (Warm Parchment Cream)**: `#F0E9DA` (`rgb(240, 233, 218)`)
- **Primary Brand & Dark Surface (Deep Forest Green)**: `#294124` (`rgb(41, 65, 36)`)
- **Forest Green Hover / Deep Ink**: `#1E311A`
- **Primary Accent (Warm Golden Amber)**: `#FAA61C` (`rgb(250, 166, 28)`)
- **Golden Amber Hover**: `#E5920E`
- **Secondary Warm Sand Border / Subtle Fill**: `#DFD6C2`
- **Body Copy on Cream**: `#384534` (WCAG AAA contrast on `#F0E9DA`)
- **Body Copy on Forest Green**: `#F0E9DA`
- **Muted Line-Art Tint**: `rgba(41, 65, 36, 0.16)` (watermark map & skyline silhouettes)

## 4. Imagery & Illustration Treatment
- **Full-Bleed Heroes**: Warm dark gradient overlay (`linear-gradient(180deg, rgba(16,24,14,0.58) 0%, rgba(16,24,14,0.34) 45%, rgba(16,24,14,0.62) 100%)`) ensuring crisp legibility for nav and hero display text.
- **Postage-Stamp Photo Frames**: Pure CSS serrated/scalloped radial-gradient edge border in `#FAF6EE` with gentle rotation (`-5deg` / `+4deg`) and soft realistic paper drop shadow.
- **Platter Cutout & Menu Carousels**: Clean circular/rounded plated photography with soft drop-shadow depth and smooth `scale(1.04)` hover zoom.
- **Hand-Drawn Ink Art**: Crisp monochrome `#294124` custom SVG line-art illustrations (hand-drawn logo, 90s Barasat vintage mural sketch, barista mascot, 5 dish icons, retro scooter/guitar doodles).

## 5. Animations & Interactions
- **Page-Load Sequence**: Staggered hero title sticker pop-in (`0.65s cubic-bezier(0.22, 1, 0.36, 1)`), followed by hero CTA buttons (`0.18s` delay).
- **Scroll Reveals**: `IntersectionObserver` revealing editorial blocks, tilted postage stamps, and gallery tiles (`translateY(28px)` + `opacity: 0` -> settled in `0.65s cubic-bezier(0.22, 1, 0.36, 1)`), respecting `prefers-reduced-motion`.
- **Subtle Scroll Parallax**: Gentle vertical parallax (`transform: translateY(...)`) on the hero background and floating postage-stamp frames.
- **Interactive Controls**:
  - Transparent-to-solid header scroll transition + Back-to-Top button visibility toggle (`scrollY > 360`).
  - Interactive "See *what's* cooking!" dish hotspots updating a live tasting note card & highlighting active dish callouts.
  - Horizontal 3-up menu carousels with Prev/Next arrows, keyboard support, touch swipe, and Veg/All/Signature filtering.
  - Gallery category filtering + full lightbox viewer (Prev/Next/Escape/backdrop click).
  - Live Barasat Open/Closed badge computed from local IST cafe hours + validated Table Booking & Contact forms.

## 6. Responsive Breakpoints
- **Desktop**: `>= 1024px` — full 3-zone transparent-to-solid header, 2-column asymmetric editorial splits, 5-pointer radial dish diagram, 4-column gallery grid, 3-card menu carousels.
- **Tablet (`768px – 1023px`)**: Solid forest green compact header with mobile drawer, balanced 2-column splits, 2-column gallery grid, 2-card menu carousels.
- **Mobile (`<= 767px`)**: Solid `68px` `#294124` header with compact emblem & hamburger drawer, stacked hero buttons, single-column editorial sections, vertical dish anatomy list, 2x2 square gallery grid, single-card swipeable menu carousels, stacked form inputs.
