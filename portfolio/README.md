# ⚡ Cyberpunk Portfolio — Frontend Developer

A fully immersive, dark-cyberpunk personal portfolio website built with pure HTML5, CSS3, SASS, and JavaScript. Awwwards-level aesthetics, zero frameworks.

---

## 📁 Folder Structure

```
portfolio/
├── index.html          ← Main HTML (semantic, SEO-ready)
├── style.css           ← Compiled, production-ready CSS
├── style.scss          ← SCSS source with architecture notes
├── script.js           ← All JS: GSAP, particles, cursor, forms
└── README.md           ← This file
```

### Recommended Extended Structure
```
portfolio/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── scss/
│   │   ├── main.scss
│   │   ├── abstracts/   _variables, _mixins, _animations
│   │   ├── base/        _reset, _typography, _root
│   │   ├── components/  _buttons, _cards, _forms, _cursor
│   │   ├── layout/      _navbar, _hero, _about, _skills...
│   │   └── utilities/   _helpers, _responsive
│   ├── js/
│   │   └── script.js
│   └── images/
│       └── (your photo, og-image, favicon)
└── README.md
```

---

## 🚀 Quick Start

1. **Open directly** — Just open `index.html` in a browser. No build step required for the compiled CSS.

2. **With SASS watch** (for SCSS editing):
   ```bash
   # Install Sass globally
   npm install -g sass

   # Watch and compile
   sass style.scss style.css --watch --style=compressed
   ```

3. **With a local server** (recommended):
   ```bash
   npx serve .
   # or
   python3 -m http.server 8080
   ```

---

## ✏️ Personalization Checklist

### Essential
- [ ] Replace `Your Name` / `YN` with your real name throughout `index.html`
- [ ] Update email: `hello@yourname.com`
- [ ] Update phone: `+123 456 7890`
- [ ] Update location if needed (currently: Islamabad, Pakistan)
- [ ] Add your real profile photo (replace `.avatar__placeholder`)
- [ ] Update social links (GitHub, LinkedIn, Twitter)
- [ ] Update stat numbers (Years, Projects, Clients)
- [ ] Update testimonial names and content
- [ ] Update footer copyright year if needed

### Optional Enhancements
- [ ] Add `<link rel="icon" href="assets/images/favicon.ico" />` 
- [ ] Add `<meta property="og:image" content="..." />` for social sharing
- [ ] Add Google Analytics or Plausible snippet
- [ ] Connect contact form to Formspree, EmailJS, or backend
- [ ] Connect login to Firebase Auth or your backend

---

## 🎨 Design System

### Color Palette
| Token | Value | Usage |
|-------|-------|-------|
| `--clr-bg` | `#060810` | Primary background |
| `--clr-neon-blue` | `#00d4ff` | Primary accent, borders |
| `--clr-neon-purple` | `#a855f7` | Secondary accent |
| `--clr-neon-cyan` | `#06ffa5` | Status indicators |
| `--clr-neon-pink` | `#ff2d78` | Tertiary accent |
| `--clr-text` | `#e2e8f4` | Body text |

### Typography
| Font | Usage |
|------|-------|
| **Orbitron** | Headings, logo, display |
| **Space Mono** | Labels, nav, code, mono |
| **Inter** | Body text, paragraphs |

---

## ⚙️ Features

| Feature | Status |
|---------|--------|
| Loading screen with progress bar | ✅ |
| Custom cyberpunk cursor | ✅ |
| Mouse-follow glow effect | ✅ |
| Scroll progress indicator | ✅ |
| Sticky + scroll-reactive navbar | ✅ |
| Mobile hamburger menu | ✅ |
| Hero canvas particle system | ✅ |
| Typed text effect | ✅ |
| Parallax orbs + grid | ✅ |
| GSAP scroll animations | ✅ |
| Animated skill bars | ✅ |
| Animated number counters | ✅ |
| Neon hover glow cards | ✅ |
| Login / Logout UI | ✅ |
| Contact form with feedback | ✅ |
| Smooth scroll | ✅ |
| Active nav on scroll | ✅ |
| Floating tech tags | ✅ |
| Glassmorphism surfaces | ✅ |
| Scanline texture overlay | ✅ |
| Fully responsive | ✅ |
| Semantic HTML5 | ✅ |
| SEO meta tags | ✅ |
| Accessible (ARIA, focus) | ✅ |

---

## 🔧 External CDN Dependencies

```html
<!-- Google Fonts -->
https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Space+Mono...

<!-- GSAP (animations) -->
https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js
https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js
```

---

## 🚢 Deployment

### Netlify (Recommended)
```bash
# Drag & drop the portfolio/ folder to netlify.com/drop
# Or push to GitHub and connect via Netlify dashboard
```

### GitHub Pages
```bash
# Push to a repo, enable Pages in Settings → Pages → main branch
```

### Vercel
```bash
npx vercel
```

---

## 🎯 SEO Optimization Tips

1. Add a **sitemap.xml** (`<url><loc>https://yourname.com</loc></url>`)
2. Add **robots.txt** (`User-agent: * / Allow: /`)
3. Compress images (use WebP format)
4. Add `loading="lazy"` to any images below the fold
5. Add structured data (`application/ld+json`) for Person schema
6. Ensure all `<img>` tags have meaningful `alt` attributes
7. Host on HTTPS (Netlify/Vercel handle this automatically)

---

## 📈 Performance Tips

1. Inline critical CSS in `<head>` for first paint
2. Add `font-display: swap` (already in Google Fonts URL)
3. Use `preload` for hero fonts
4. Reduce particle count on mobile (already done: 60 vs 140)
5. Use `will-change: transform` on animated elements sparingly
6. Add `loading="lazy"` to below-fold images
7. Run through [PageSpeed Insights](https://pagespeed.web.dev/) after launch

---

## 📝 License

Free to use and modify for personal use. For commercial redistribution, credit is appreciated.

Built with ♥ + pure code.
