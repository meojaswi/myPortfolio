# Kumar Ojaswi: portfolio

Source for [my portfolio site](https://my-portfolio-black-xi-ae6um3pvp6.vercel.app). Built with React, TypeScript, Vite and Tailwind CSS, and deployed on Vercel.

## Run it

Requires Node.js 22.13 or newer.

```sh
npm install
npm run dev      # dev server
npm run lint     # ESLint
npm run build    # type-check, build and prerender into dist/
npm run preview  # serve the production build
```

## Edit it

All text, links and project data are in `src/data/content.ts`; components only render it. Replace `public/resume.pdf` to update the resume.

When you add or remove a project, update `public/sitemap.xml` too. If the domain changes, update `site.url` in `content.ts`, `public/sitemap.xml` and `public/robots.txt`.

## How it's built

`npm run build` also runs `scripts/prerender.mjs`, which writes static HTML for the homepage and each `/projects/:slug` page with its own title and preview tags. React then hydrates those pages in the browser.
