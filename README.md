# Glannvion · Your Health · Our Mission

A modern, animated hospital / home-care website for **Glannvion**, Coimbatore.
Built with Vite + React, Tailwind CSS, Framer Motion, GSAP and a touch of CSS 3D.

---

## ✨ Features

- **Hero with full-bleed video background** and an interactive 3D cube centerpiece
  (mouse-controlled rotation with auto-spin fallback, orbiting service icons,
  spinning dashed rings, glow halo)
- **Light + dark mode** — class-based, persisted to `localStorage`,
  no-flash inline boot script
- **English + தமிழ் (Tamil)** — first-visit language modal, full translation tree
  for every section, Noto Sans Tamil font auto-applied via `html[lang="ta"]`
- **Routed pages** — Home / About / Services / Doctors / Blog / Contact
- **3D Tilt cards** on every service / why-us / value card (mouse-tracked rotateX/rotateY
  with spring smoothing)
- **"How It Works" 3-step flow** with an animated connector line that draws in on scroll
- **Animated stats, counters, marquee, ECG pulse line, glass cards**
- **Mobile-first responsive layout**, sticky navbar, floating WhatsApp + Call buttons

---

## 🛠 Tech stack

| | |
|---|---|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS v3, class-based dark mode |
| Animations | Framer Motion + GSAP + CSS 3D |
| Routing | React Router DOM v7 |
| Icons | react-icons (Font Awesome) |
| Fonts | Poppins, Inter, Noto Sans Tamil (via Google Fonts) |

---

## 🚀 Getting started

```bash
# install
npm install

# dev (Vite hot-reload at http://localhost:5173/)
npm run dev

# production build
npm run build

# preview the build
npm run preview
```

---

## 📁 Project structure

```
src/
├─ pages/             # Home, About, Services, Doctors, Blog, Contact, NotFound
├─ components/        # Navbar, Footer, Layout, Cube3D, Tilt3DCard, LanguageModal, ...
├─ context/           # ThemeContext (dark mode), LanguageContext (EN / TA)
├─ data/
│  ├─ site.js         # brand info, nav, services list, hero media, doctor data
│  └─ translations.js # full EN + TA translation tree
├─ App.jsx            # route table + AnimatePresence transitions
├─ main.jsx           # providers + BrowserRouter
└─ index.css          # Tailwind layer + semantic surface classes + cube CSS
```

---

## 🌐 Contact

- **Phone**: +91 9159922165
- **Location**: Race Course Road, Coimbatore — 641018, Tamil Nadu
- **24×7** trusted home & hospital care
