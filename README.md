# Dymas Alfin — Portfolio

Portfolio website for Dymas Alfin, built with React 19, Vite 8 and plain CSS.
No UI framework, router dependency or backend — the site is fully static and
deploys to Vercel as-is.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # preview the production build
npm run lint
```

## Structure

```
public/
  favicon.svg
  portrait.png          ← add your portrait here
  projects/<slug>/...   ← add project exports here
src/
  data/site.js          profile, nav, services, experience, skills, socials
  data/projects.js      all six projects + case-study content
  components/           Header, Hero, SelectedWork, About, Services,
                        Experience, Contact, Footer, Media, Reveal
  pages/Home.jsx        homepage composition
  pages/CaseStudy.jsx   data-driven case-study template
  lib/router.js         tiny hash router (Vercel-safe, no dependency)
  styles/app.css        design system + responsive rules
  index.css             tokens, reset, typography
```

## Adding the real visuals

No code changes are needed. Drop files into `public/` using the paths in
[`ASSETS.md`](./ASSETS.md); the `<Media>` component picks them up and swaps out
the composed placeholder automatically.

## Editing content

- **Profile, social links, email, services, experience, skills** → `src/data/site.js`
- **Projects and case studies** → `src/data/projects.js`

Every project object drives the homepage card, the filter category, the case
study hero, sections, gallery and next-project link.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, **Add New → Project** and import the repository.
3. Framework preset: **Vite**. Build command `npm run build`, output `dist`.
4. Deploy. Every push to the production branch redeploys automatically.

`vercel.json` adds long-lived caching for hashed bundles and project images.
