# אני וקנין · קוסמטיקה פרא רפואית

Mobile-first, RTL Hebrew website for Ani Vaknin's paramedical cosmetics clinic in Hadera.
Editorial luxury aesthetic — wine, blush, cream, antique gold.

## Stack
- Pure HTML / CSS / JS (no build step)
- Frank Ruhl Libre + Heebo + Cormorant Garamond (Google Fonts)
- Mobile-first, fully responsive
- Accessible (skip link, focus states, ARIA, prefers-reduced-motion)
- SEO-ready (meta, Open Graph, Schema.org `BeautySalon`)
- Floating WhatsApp button + social links
- Scroll progress, reveal animations, 3D card stack, parallax blobs

## Run locally
Just open `index.html` in a browser, or:

```bash
npx serve .
# or
python -m http.server 8000
```

## Deploy
Static files — drop on Netlify, Vercel, GitHub Pages, or any host.

To enable GitHub Pages: repo settings → Pages → source: `main` / root.

## Customize before going live

Edit `index.html`:

| Field | Where |
|---|---|
| Phone (currently `+972-50-000-0000`) | search/replace `972500000000` and `050-000-0000` |
| Email (`hello@anivaknin.co.il`) | search/replace |
| Address (`חדרה`) | inside Schema.org block + `#contact` |
| Social URLs | `#contact .contact__socials` |
| Canonical/OG URL | `<link rel="canonical">` + `og:url` |
| Hero copy & services | inline content |

Replace placeholder gradient cards (`.ph--*` classes in `styles.css`) with real photos by setting `background-image` in those classes, or by swapping the `<div class="ph">` elements for `<img>` tags.

## License
© Ani Vaknin. All rights reserved.
