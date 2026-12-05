# AKA Podcast – Atithi Kab Aaoge 🎙️

**Every Conversation Holds a Story** (Har Baat Mein Ek Kahani)

The official website for the [A.k.A (Atithi Kab Aaoge) Podcast](https://www.youtube.com/@A.k.AAtithiKabAaogePodcast): raw and real conversations with creators, entrepreneurs, artists and changemakers.

Built with **React + Vite** in a premium dark theme based on the logo colours (black, gold and cream).

## Pages
- Home, Episodes, Episode detail pages, Guests, Shorts
- Blog with articles, About, Be a Guest, Partner With Us
- FAQ, Contact, Privacy Policy, 404

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
```

## Build for production
```bash
npm run build    # output in dist/
```
The build also creates an `index.html` for every route (`scripts/postbuild.mjs`) so each page loads with a proper status. The site is deployed automatically to **GitHub Pages** on every push to `main` (see `.github/workflows/deploy.yml`):
https://mukeshsingh1234.github.io/aka-podcast/

## Editing content
All content lives in [`src/data.js`](src/data.js):
- `EPISODES`: add a new episode at the top of the list (its page is created automatically)
- `SHORTS`, `POSTS` (blog), `FAQS`
- `CONTACT`: add your email, WhatsApp, Instagram or a Formspree URL so the forms deliver messages
