# Vishal Nai — Portfolio

A one-page portfolio site for [Vishal Nai](https://github.com/Vishal-Nai) — AI Consultant, Cursor Ambassador, and Full-Stack Developer.

## Tech stack

- [Vite](https://vite.dev) + [React 19](https://react.dev) + TypeScript (strict)
- [Tailwind CSS v4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com)
- [Motion](https://motion.dev) (Framer Motion) with `LazyMotion` for a smaller bundle
- Zero backend — fully static, deployable anywhere

## Highlights

- Scroll-reveal animations, rotating hero roles, animated stat counters, and a skills marquee — all respecting `prefers-reduced-motion`
- Dark/light theme with no flash on load (theme applied before first paint)
- SEO-ready: Open Graph, Twitter cards, and JSON-LD `Person` schema
- Single source of truth for all content in [`src/lib/data.ts`](src/lib/data.ts) — update your projects, skills, and links in one file

## Development

```bash
npm install
npm run dev      # start dev server
npm run build    # type-check + production build
npm run lint     # oxlint
npm run preview  # preview the production build
```

## Deployment

Every push to `main` deploys automatically to GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). One-time setup: in the repo settings, set **Settings → Pages → Source** to **GitHub Actions**.

The workflow sets `VITE_BASE_PATH` automatically: `/<repo-name>/` for project pages, or `/` when the repo is a user site (`<username>.github.io`). When deploying to Vercel, Netlify, or a custom domain, leave `VITE_BASE_PATH` unset.

## Customizing content

All text, links, projects, skills, and stats live in `src/lib/data.ts`. Colors and animations are defined in `src/index.css` (`--color-brand-from`, `--color-brand-to`).
