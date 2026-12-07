# AKA Podcast – website (React + Vite)

## Chalane ke commands

```bash
npm install        # pehli baar (dependencies)
npm run dev        # local preview → http://localhost:5173/aka-podcast/
npm run build      # production build → dist/ folder
npm run preview    # built site ka preview
```

## Content kaise badlein

Saara content `src/data.js` mein hai: episodes, shorts, blog posts, FAQ, contact details.
Naya episode jodne ke liye `EPISODES` list mein sabse upar ek naya object add karein.

## Folder structure

- `src/pages/`: saare pages (Home, Episodes, Blog, About, Contact…)
- `src/components/anim.jsx`: animations (Reveal, Split text, Counter, Marquee, Hero canvas…)
- `src/components/ui.jsx`: cards, sections, FAQ, CTA
- `src/components/layout.jsx`: header, footer, loader, cursor, scroll progress
- `src/styles.css`: poora design
- `public/logo.jpg`: logo

## GitHub Pages par deploy

`npm run build` ke baad `dist/` folder ka content `aka-podcast` repo mein publish karein
(ya `gh-pages` branch par). `dist/404.html` apne aap banta hai, isliye `/aka-podcast/episodes/...`
jaise direct links bhi kaam karte hain.

Repo ka naam badle to `vite.config.js` mein `base` bhi badlein.
