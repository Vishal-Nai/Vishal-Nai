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

Pushes to `main` that touch `portfolio/` deploy automatically to GitHub Pages via [`.github/workflows/deploy-portfolio.yml`](../.github/workflows/deploy-portfolio.yml). One-time setup: in the repo settings, set **Settings → Pages → Source** to **GitHub Actions**.

The site builds with `VITE_BASE_PATH` set to the repo sub-path. When deploying to a root domain (Vercel, Netlify, a custom domain, or a `<username>.github.io` repo), leave `VITE_BASE_PATH` unset.

### Moving to a standalone repo

To give the portfolio its own repository:

```bash
# 1. Create a new empty repo on GitHub (e.g. "portfolio"), then:
git clone https://github.com/Vishal-Nai/Vishal-Nai temp-split
cd temp-split
git checkout cursor/portfolio-site-7720
git subtree split --prefix=portfolio -b portfolio-only
git push https://github.com/Vishal-Nai/portfolio portfolio-only:main
```

Then move the workflow file into the new repo at `.github/workflows/` and drop the `working-directory`/`path` prefixes.

## Customizing content

All text, links, projects, skills, and stats live in `src/lib/data.ts`. Colors and animations are defined in `src/index.css` (`--color-brand-from`, `--color-brand-to`).
