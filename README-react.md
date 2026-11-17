# React + Vite migration

This branch migrates the portfolio to React 19 and Vite 7 while retaining the original CSS, SCSS sources, assets, and GSAP scroll effects.

## Run locally

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Structure

- `src/components/Header.jsx`: menu interaction, focus and keyboard handling, navigation
- `src/components/Sections.jsx`: Home, About, Works, Contact content
- `src/hooks/usePortfolioAnimations.js`: GSAP + ScrollTrigger lifecycle, responsive effects and cleanup
- `src/App.jsx`: scroll-dependent UI and custom cursor
- `css/`, `images/`: original source styles and media assets retained

The original `main.js`, SCSS and other legacy files are left unchanged for comparison, but the Vite entry no longer loads jQuery, ScrollMagic or TweenMax. Work images are imported so Vite can bundle their paths. The old `node_modules/` directory is ignored going forward but remains present in Git history and in this branch until explicitly removed.

## Notes

- Check all breakpoints, fixed/pinned GSAP sections, menu keyboard focus, and external work links in a browser after installing dependencies.
- The original HTML referenced `#work` and `#contact` without those IDs. This migration adds the missing anchors.
- Runtime/browser visual comparison and `npm run build` must be run locally or in CI; they have not been executed within the GitHub connector.
