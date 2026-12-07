# INSECTRAL — Photography & Video Portfolio

A cinematic, editorial-style portfolio site built with **React + Vite**, **Tailwind CSS**, and **GSAP + ScrollTrigger**.

---

## Quick Start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

---

## Project Structure

```
INSECTRAL-website/
├── public/
│   ├── Images/   → symlink to ../Images  (your photos)
│   └── Videos/   → symlink to ../Videos  (your footage)
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── CustomCursor.jsx   — square cursor that tracks section color
│   │   ├── Footer.jsx
│   │   ├── GalleryGrid.jsx    — masonry grid, search, filter, lightbox
│   │   ├── Navbar.jsx         — sticky, hide-on-scroll, mobile drawer
│   │   ├── ProductCard.jsx    — shop card with color-block accent
│   │   └── VideoScrubber.jsx  — GSAP ScrollTrigger video scrub
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Gallery.jsx
│   │   ├── Shop.jsx
│   │   └── About.jsx
│   ├── App.jsx    — router + page-wipe transition
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Replacing Placeholder Media

### Videos

The site currently references videos from your `Videos/` folder via the `public/Videos` symlink.
Files are accessed at paths like `/Videos/B25_0914~2.mp4`.

| Usage | Current file | How to change |
|---|---|---|
| Hero background loop | `B25_2538.MP4` / `B25_2539.MP4` | Edit `src/pages/Home.jsx` — look for `<source src="/Videos/...">` |
| Video scrubber | `B25_0914~2.mp4` | Edit `<VideoScrubber src="..." />` in `Home.jsx` |

**Tips for video scrubber smoothness:**
- Re-encode with FFmpeg using a short keyframe interval (e.g. every frame):
  ```bash
  ffmpeg -i input.mp4 -g 1 -keyint_min 1 -vf scale=1920:-2 -crf 23 scrubber.mp4
  ```
- Keep the scrubber clip short (10–30 seconds) for snappier response.
- Use H.264 (not H.265/HEVC) for broadest browser seek support.

### Images

Your `Images/` folder is served at `/Images/`. References in `Home.jsx` (teaser gallery)
and `Shop.jsx` (product cards) use `/Images/B25_xxxx.jpg` directly.

**Gallery page** (`src/components/GalleryGrid.jsx`):
The gallery uses Unsplash placeholder URLs. To replace with your own photos, edit the
`GALLERY_IMAGES` array — swap `src` and `thumb` values with your own paths, e.g.:

```js
{
  id: 1,
  src: '/Images/MY_PHOTO.jpg',   // full-res for lightbox
  thumb: '/Images/MY_PHOTO.jpg', // thumb (can be same if you want)
  category: 'Portrait',
  title: 'My Shot',
  tags: ['portrait', 'studio'],
},
```

### Hero Portrait (About page)

Replace `/Images/B25_2827.jpg` in `src/pages/About.jsx` with your preferred portrait.

---

## Connecting Printful

1. Go to [printful.com](https://www.printful.com) and create an account.
2. Add your products and enable the **Printful Storefront** or connect to a platform (Shopify, Etsy, WooCommerce, etc.).
3. Copy the direct product URL for each item.
4. In `src/pages/Shop.jsx`, update each product's `printfulUrl` field:
   ```js
   printfulUrl: 'https://www.printful.com/your-specific-product-page',
   ```
5. Optionally replace the product images with Printful's mockup generator images.

---

## Activating the Instagram Feed (About page)

The Instagram section has a clearly labelled placeholder in `src/pages/About.jsx`.
Three free options are documented with step-by-step instructions in the HTML comments there.

**Quickest option — SnapWidget:**
1. Sign up at [snapwidget.com](https://snapwidget.com) (free plan available)
2. Connect Instagram, choose Grid layout
3. Copy the generated `<script>` tag → paste into `<head>` of `index.html`
4. Copy the `<div class="snapwidget-widget">` → paste in place of the placeholder `<div>` in `About.jsx`

---

## Contact Form

The contact form uses `action="mailto:"` — no backend required. It opens the user's
default mail client. For a production site, consider:

- **[Formspree](https://formspree.io)** — free tier, replace `action` with your Formspree endpoint
- **[Netlify Forms](https://www.netlify.com/products/forms/)** — works if hosted on Netlify, just add `netlify` attribute
- **[EmailJS](https://www.emailjs.com)** — client-side email sending

Update the `action` and `method` on the `<form>` element in `src/pages/About.jsx`.

---

## Design System

| Token | Value |
|---|---|
| Background | `#080808` |
| Cobalt | `#0047FF` |
| Acid Green | `#BAFF29` |
| Crimson | `#C1121F` |
| Magenta | `#E5007D` |
| Display font | Bebas Neue (Google Fonts) |
| Body / UI font | IBM Plex Mono (Google Fonts) |

Color blocks rotate per page section. Text inverts to dark (`#080808`) only on Acid Green (`#BAFF29`) sections.

---

## Production Deployment

```bash
npm run build
```

The `dist/` folder is a static site — deploy to:
- **Vercel** — `vercel --prod`
- **Netlify** — drag `dist/` into the Netlify dashboard
- **GitHub Pages** — use `gh-pages` package

> **Note:** The `public/Images` and `public/Videos` symlinks are followed by Vite during build,
> so your media files will be copied into `dist/Images/` and `dist/Videos/` automatically.
> For large video files, consider hosting them on a CDN (e.g. Cloudflare Stream, Vimeo, S3)
> and updating the `<source src>` and `VideoScrubber src` references accordingly.

---

## Customising Typography

Fonts load from Google Fonts in `index.html`. To change fonts:
1. Update the Google Fonts URL in `index.html`
2. Update `fontFamily` in `tailwind.config.js`
3. Update the CSS `font-family` declaration in `src/index.css`

---

_Built with React + Vite + Tailwind CSS + GSAP._
