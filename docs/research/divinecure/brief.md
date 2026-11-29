# divinecurepharmaceuticals.com — page brief

Source: https://www.divinecurepharmaceuticals.com/ (IndiaMART seller template `d0073`), captured 2026-11-29.
Local route: `/` → `src/app/page.tsx`, components in `src/components/sites/divinecure/`, assets in `public/sites/divinecure/`.

## Scope (trimmed at user request)
- Kept: header + mega menus + sticky nav, 8 category tiles, featured banner (2 + 5 products), about/facts, **3 of 8** product sections (Pharmaceutical Tablets, Capsules, Injection), ratings & reviews, contact + enquiry form, footer.
- Dropped: Pharmaceutical Tablet, Anti Cancer Medicines, Steroids, Erectile Dysfunction Medicine, Pharma Tablets product grids.

## Tokens (computed styles)
- Font: Inter 400–800. Container 1270px (7.5px padding) at ≥1280; 960 / 720 / 540 below.
- Orange `#c2450f` (buttons, ₹, hovers → white bg + orange text), dark `#2f333a` (nav, contact bg), grey text `#4f4f4f`.
- Section backgrounds: banner `#eaeaea`, products `#f4f4f4`, review stats `#f4f4f4`, footer `#f8f9f8`.
- Product card: 237px, 1px `#d9d2d2`, radius 8, image 238 square (contain), title 18/700 2-line clamp, specs 14px, Get Quote 42px pinned 15px from bottom.

## Behaviors
- Nav becomes `position: fixed` (white bg, dark text, 0 4px 4px rgba(0,0,0,.25)) after scrolling past the 100px header and shows a Call / Send Email CTA.
- Hover: Products & Services → 4-column mega menu; About Us → Testimonial.
- Source "Get Quote"/"Send Email" open IndiaMART's enquiry popup; clone scrolls to the contact form and prefills the requirement.
- Source serves a different (blue) mobile template to phone user-agents; the clone follows the desktop template's own narrow-width rules.

Asset URL → local file map: `asset-map.json`. Screenshots: `docs/design-references/divinecure/` (`sd-*` desktop, `sm-*` narrow desktop template, `mu-*` mobile-UA template).
