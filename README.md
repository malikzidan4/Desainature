# PT. Desainature Ciptakreasi Indonesia — Company Profile Website

A luxury editorial website for PT. Desainature Ciptakreasi Indonesia.

---

## 📁 File Structure

```
desainature/
│
├── index.html                  ← Main entry point (open this in browser)
│
├── css/
│   ├── style.css               ← Design system, variables, global styles, typography
│   ├── navbar.css              ← Navbar component styles
│   └── sections.css            ← All section styles (hero, about, services, projects, culture, contact, footer)
│
├── js/
│   └── main.js                 ← All JavaScript (navbar scroll, mobile menu, reveal animations, counters, WhatsApp form)
│
└── components/
    └── navbar.html             ← Standalone navbar HTML snippet (for reference / reuse)
```

---

## 🎨 Design Decisions

- **Aesthetic**: Luxury Editorial — refined, architectural, intentional
- **Palette**: Warm cream (#faf7f2), ink (#1a1714), gold (#b8965a) — echoing the brand's sand/contour cover art
- **Typography**: Cormorant Garamond (display serif) + Jost (clean humanist sans) — avoids all generic AI fonts
- **Visuals**: All visuals are SVG-based inline illustrations inspired by the brand's organic contour wave motif — no placeholder image services required. Replace SVGs with actual project photos for production.

---

## 🚀 How to Use

1. **Open `index.html`** in any modern browser — no server required.
2. All CSS and JS paths are relative, so the folder structure must be kept intact.
3. To add real project photos, replace the inline `<svg>` elements inside `.project-hover-img`, `.about-img-main`, and `.about-img-accent` with `<img>` tags pointing to your image files.

---

## 📱 WhatsApp Form

The contact form collects:
- Full Name
- WhatsApp Number
- Service of Interest
- Message

On submit, it composes a pre-filled WhatsApp message to **+62 815 9763 368** and opens it in a new tab via `wa.me`.

---

## 🖼️ Adding Real Photos

Replace SVG placeholders with:
```html
<img src="images/project-raffles.jpg" alt="Raffles Hotel Jakarta" />
```

Recommended image sizes:
- Hero background: 1920×1080px or larger
- Project hover images: 440×300px (2:1 ratio)
- About main image: 600×800px (portrait)
- About accent image: 400×300px

---

## 🌐 Production Checklist

- [ ] Replace SVG placeholders with real photography
- [ ] Add `images/` folder with optimised JPEGs/WebPs
- [ ] Confirm WhatsApp number (+62 815 9763 368)
- [ ] Add actual favicon.ico or .png
- [ ] Test on mobile devices
- [ ] Deploy to hosting (Netlify, cPanel, etc.)
