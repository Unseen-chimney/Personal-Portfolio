# Personal Portfolio

My portfolio site, built with React and Tailwind CSS, with an admin area for managing projects, services and contacts through a JWT secured API.

**Live site:** https://personal-portfolio-rn82.onrender.com
**Backend repo:** https://github.com/Unseen-chimney/Portfolio-Backend

## Features
- Public pages: Home, About (with a downloadable resume PDF), Projects, Services and Contact, plus a 404 page.
- Sign up and sign in against the backend. The JWT and username are kept in `sessionStorage`, and the navbar switches between Sign In and Sign Out.
- Create, list, edit and delete screens for projects, services and contacts (`/projects/list`, `/services/list`, `/contacts/list`), with write requests sent with the user's token.
- A `ListProject` view optimized with `useCallback` and `memo`.

## Tech stack
React 19, Vite 7, React Router 7, Tailwind CSS 4, react-icons, jwt-decode. Hosted on Render.

## Setup
```bash
cd praise
npm install
echo "VITE_APP_APIURL=http://localhost:3000" > .env   # URL of the backend API
npm run dev                                           # http://localhost:5173
```
`npm run build` creates a production build. A recorded Cypress flow lives in `praise/cypress/tests/ui/`. Cypress isn't a project dependency yet, so run it with `npx cypress open`.

## What I built
Everything in this repo, built solo: page design and layout, routing, the auth helper, the CRUD screens and API client modules (`src/datasource`), and the Render deployment. The API is my [Portfolio-Backend](https://github.com/Unseen-chimney/Portfolio-Backend) repo.
