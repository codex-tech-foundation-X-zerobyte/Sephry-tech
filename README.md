# Sephry Tech Corp — Company Website

The official website for **Sephry Tech Corp**, a Nigerian software company and a brand under ADITH (Advancing Digital Innovation Through Human).

## What is in here

- `index.html` — the whole site: hero, products showcase, services, about ADITH, the founders, about the founder, contact and footer.
- `css/style.css` — all styling. Standard premium look: light, elegant, royal blue, serif display headlines (Fraunces) with a clean sans body (Inter).
- `js/main.js` — mobile navigation, the auto-playing product carousel (arrows, dots, pause, swipe, keyboard) and the contact form.
- `assets/` — the Sephry logo and icon, the founder's photo and the full Zerøbyte Business Overview screenshot.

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
