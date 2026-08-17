# Srinika M — Portfolio

A personal portfolio site built with React, Vite, and Tailwind CSS, generated
from your resume. Every fact on the site (education, internship, projects,
skills) comes from `src/data/portfolio.js` — no invented content.

## 1. Install dependencies

You'll need [Node.js](https://nodejs.org) 18+ installed. Then, from this
folder:

```bash
npm install
```

## 2. Run it locally

```bash
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`) — open it in
your browser. The page hot-reloads as you edit files.

## 3. Add your resume PDF

Your uploaded resume has already been placed at `public/resume.pdf`, so the
"Download Resume" buttons work out of the box. To replace it with an updated
version later, just drop a new file at `public/resume.pdf` with the same
name.

## 4. Edit your personal details

Everything editable lives in **one file**: `src/data/portfolio.js`.

- `profile` — name, headline, location, phone, email, GitHub, LinkedIn
- `about` — your About Me paragraph
- `education` — degree/school entries, scores, years
- `internship` — role, organization, bullet points
- `projects` — project titles, bullet points, tags, and links
  - Each project has `github` and `demo` fields currently set to
    `"[Add GitHub Link]"` and `"[Add Live Demo]"` — replace these strings
    with real URLs once you have them; the card links will update
    automatically.
- `skills` — technical and soft skills
- `languages` — spoken languages

No other file needs to change for content updates — components simply read
from this file.

## 5. Deploy on Vercel

**Option A — Vercel CLI**

```bash
npm i -g vercel
vercel
```

Follow the prompts (framework preset: Vite). Vercel will give you a live
URL.

**Option B — GitHub + Vercel dashboard**

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects the Vite framework preset — leave the defaults
   (Build command: `npm run build`, Output directory: `dist`).
4. Click **Deploy**.

Every future push to your main branch redeploys automatically.

## Project structure

```
src/
 ├── components/
 │   ├── Navbar.jsx
 │   ├── Hero.jsx
 │   ├── About.jsx
 │   ├── Education.jsx
 │   ├── Skills.jsx
 │   ├── Internship.jsx
 │   ├── Projects.jsx
 │   ├── Contact.jsx
 │   └── Footer.jsx
 ├── data/
 │   └── portfolio.js   ← all your resume content lives here
 ├── hooks/
 │   └── useReveal.js   ← scroll-reveal animation hook
 ├── App.jsx
 ├── main.jsx
 └── index.css
public/
 ├── resume.pdf          ← downloadable resume
 └── favicon.svg
```

## Notes

- The contact form is **frontend-only** — submitting it shows a
  confirmation message but doesn't send an email yet. To make it live,
  wire the `handleSubmit` function in `src/components/Contact.jsx` to a
  service like [Formspree](https://formspree.io) or
  [EmailJS](https://www.emailjs.com), or your own backend endpoint.
- Two project links (`github`/`demo`) are placeholders since the resume
  doesn't list repository or live-demo URLs — replace them in
  `portfolio.js` when you have real links.
- Design respects `prefers-reduced-motion` and keeps visible focus outlines
  for keyboard navigation.
