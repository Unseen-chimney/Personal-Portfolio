# Personal Portfolio

A dark, responsive single page portfolio built with React and Tailwind CSS that presents my experience, featured projects and skills.

**Live site:** https://personal-portfolio-rn82.onrender.com
**Related API repo:** https://github.com/Unseen-chimney/Portfolio-Backend

## Features
- One page with Hero, About, Experience, Featured projects, Skills and Contact sections, plus a downloadable resume PDF.
- All wording lives in `praise/src/data/content.js`, so the components only handle layout.
- Project cards with webp screenshots (`praise/public/projects/`), one line descriptions, tech tags, and GitHub and demo links.
- Accessible: a skip link, visible keyboard focus, alt text on every image, labelled icon links, and animations turned off for users who prefer reduced motion.
- Fast: self hosted fonts, lazy loaded images, and no backend calls.

## Tech stack
React 19, Vite 7, Tailwind CSS 4, react-icons, Fontsource (Inter, JetBrains Mono). Hosted on Render.

## Setup
```bash
cd praise
npm install
npm run dev        # http://localhost:5173
```
For a production build, run `npm run build`, then `npm run preview` to serve it at http://localhost:4173.

## What I built
Everything in this repo, built solo: the design, the section components, the content and the Render deployment. My separate Express and MongoDB REST API, with JWT authentication and admin roles, lives in the [Portfolio-Backend](https://github.com/Unseen-chimney/Portfolio-Backend) repo.
