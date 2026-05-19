# Amit Kumar Yadav — Portfolio

Personal portfolio site. Vite + React + Tailwind + Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the build
```

## Deploy to GitHub Pages

1. Create a repo on GitHub (e.g. `Amit22-yadav/portfolio`).
2. Push this directory.
3. Run `npm run deploy` (uses `gh-pages` to push `dist/` to a `gh-pages` branch).
4. In repo Settings → Pages, set source to the `gh-pages` branch.

## Structure

```
src/
  App.jsx              — top-level layout
  main.jsx             — React entry
  index.css            — Tailwind + globals
  components/
    Navbar.jsx
    Hero.jsx
    Marquee.jsx
    About.jsx
    Skills.jsx
    Experience.jsx     — tabbed timeline
    Projects.jsx
    Contact.jsx
    LoadingScreen.jsx
    StatusBar.jsx
  utils/
    motion.jsx         — Framer Motion presets
```

## Editing content

All content lives inline in the component files. Update:
- `Hero.jsx` — name, tagline, intro paragraph.
- `About.jsx` — bio + stats grid.
- `Skills.jsx` — `groups` array.
- `Experience.jsx` — `jobs` array.
- `Projects.jsx` — `projects` array.
- `Contact.jsx` — email, phone, socials.
