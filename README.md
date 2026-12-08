# Sephry Tech Corp — Company Website

The official website for **Sephry Tech Corp**, a Nigerian software company and a brand under ADITH (Advancing Digital Innovation Through Human).

## Version 2 — designed, with dark mode

The v2 design (approved by Samuel, December 2026) replaces the clean v1 look: a layered hero (soft radial light, a large faint flowing-S watermark, a fine dotted grid, subtle grain and concentric rings), ghost typography, numbered section kickers ("No. 01 — Products", …) with serif headlines that use an italic accent word, and sections that alternate porcelain, soft blue wash and deep navy. Product cards have real depth — layered soft shadows, subtle borders, a gentle lift on hover.

Fixes built into v2 from Samuel's review of the prototype:

- Carousel arrows sit at the **far left and far right ends** of the carousel, not grouped together; dots stay centred.
- Everything is aligned with no horizontal overflow on mobile or desktop.
- The carousel **autoplays on its own** (6 seconds a slide, pause on hover for mouse devices, pause button, swipe and keyboard support). Touch taps no longer leave autoplay stuck off.
- The founder photo loads from `assets/founder.jpg`.
- **Dark mode**: a toggle button in the header, saved in `localStorage`, and the system `prefers-color-scheme` is respected on a first visit. The white logo is used on dark backgrounds, the blue logo on light ones.

## Faithful rebuild (2026-12-08) — code matches the prototype design exactly

Samuel compared the live v2 code against the approved prototype and found it different, so the code was rebuilt section by section from his seven prototype screenshots (dark mode, mobile):

- **Hero**: full-width blue "Try Zerøbyte Business →" button and ghost "Our products" button, glass launch card with big **19 / Dec 2026**, and the "Where we build — Business ✦ Education ✦ AI ✦ Revenue" ticker strip.
- **Carousel slides**: counter ("01 / 06"), gold **Launching soon** pill, big serif name, short description, then the designed panel (green for Oga Landlord, violet for Gradeva) — body first, media second on mobile. Controls: prev far left, counter, dots centred, progress bar, round pause button and next far right. Autoplay every 5.6s; only the pause button (or reduced-motion) stops it. Theme toggle shows the sun in dark mode, the moon in light mode.
- **Services**: five rows with italic numbers and 52px icon tiles, plus the big navy **client-work card** — "The Caritas University clearance system", italic "Built by Sephry Tech, for a university community.", faint flowing-S watermark.
- **About**: glass brand cards with kickers ("You are here", "An ADITH brand") and footer lines; team cards with blue-gradient monogram circles (OS, OF, NM).
- **Contact**: "Or reach us here —" with **big glass cards** (blue-gradient icon square, small-caps label, value, arrow) — not pill buttons. The form sends to **codextech71@gmail.com** (Samuel's decision); the displayed address stays okpalachimaobi55@gmail.com.
- **Footer**: big SEPHRY wordmark, "Tech Corp" letterspaced, tagline, **Explore** and **Connect** columns, copyright line plus italic "Advancing Digital Innovation Through Human", faint S watermark.

## Spec-faithful rebuild (2026-12-08) — token by token

After Samuel said the previous code was "not close to good", the site was rebuilt from the source-verified prototype spec (390px mobile + 1440px desktop): Fraunces + Inter; tokens royal #1D4ED8 / navy #0B1F4B / porcelain #F7F8FA / wash #EAF0FB; SVG-noise grain and dotted grid on every section; outlined ghost words; italic serif "No. 0X — …" kickers with a 64px rule; 64px sticky header with 104px logo, TECH/CORP label and 46px buttons; numbered mobile menu (01–05) with a "Try Zerøbyte Business" button and X close; Zerøbyte slide in a browser-chrome frame; exact panel gradients per product; arch founder portrait (3/3.9, 210px top radius) with the "Okpala Samuel — Kremz" pill plate.

## What is in here

- `index.html` — the whole site: hero, products showcase (with a detailed "Inside Zerøbyte" feature list), services, about ADITH, the founders, about the founder, contact and footer. Title, description, canonical, Open Graph / Twitter tags and JSON-LD (Organization + WebSite) are all in place for search engines.
- `css/style.css` — all styling. Royal blue, deep navy, porcelain; serif display headlines (Fraunces) with a clean sans body (Inter); light and dark themes.
- `js/main.js` — dark-mode toggle, mobile navigation, the auto-playing product carousel (end arrows, centred dots, pause, swipe, keyboard) and the contact form.
- `assets/` — the Sephry logo and icon, the founder's photo, the full Zerøbyte Business Overview screenshot and the link-preview image.
- `robots.txt`, `sitemap.xml` — for Google Search Console.

## How to run it

No build step and no framework — plain static files.

**Option 1 — just open it:** double-click `index.html`, or open it in any browser.

**Option 2 — serve the folder** (recommended, so the fonts load the same way):

```bash
cd sephry-tech-corp-site
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser.

## Notes

- The Google Fonts (Fraunces and Inter) load from fonts.googleapis.com, so the page needs internet for the exact fonts. Without it, it falls back to Georgia / system sans and still looks fine.
- Only Zerøbyte Business has a real app screenshot (`assets/zerobyte-overview.png`, shown whole and uncropped). The other products are shown by name and status only — no fake screens.
- Gradeva has no picture yet; its slide is a designed panel until a real screenshot exists.
- The company is named Sephry Tech throughout — the old name appears nowhere on the site.
