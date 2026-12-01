# Personal Blog Clean

A static Astro + TypeScript rebuild of Xiaohong's public portfolio. It preserves the approved original frontend while removing the generated Hexo/Matery runtime and unrelated features.

## Routes

- `/` — home meadow, four section links, project houses, journal and life notes
- `/about/` — short personal letter
- `/works/` — compatibility redirect to the homepage project section
- `/fengliyouyue/` — product case study

## Commands

```bash
npm install
npm run dev
npm run check
npm run build
```

The build is static and creates `dist/`. Meadow 2.0 adds seasonal colors, sheep interaction and random navigation with no backend; edit the notes in `src/pages/index.astro`. The public assets `meadow-v2.css` and `meadow-v2.js` are copied by Astro. There is no backend, authentication, search, dark mode, admin panel, or persistence.

## GitHub Pages deployment

The site is configured for `https://zhangrenhong-studio.github.io/personal-blog/`. The Astro source and the generated static site are both kept on `main`: source files remain editable at the repository root, while the contents of `dist/` are copied to the repository root for GitHub Pages publishing.

## Structure

- `src/components/` — reusable `Header`, `Footer`, `ProjectHouse`, and `Scene`
- `src/data/profile.ts` — profile copy
- `src/data/projects.ts` — project labels, descriptions, destinations, and color tones
- `src/layouts/BaseLayout.astro` — shared document shell
- `src/pages/` — exactly the four public routes
- `src/styles/` — tokens, reset/base, shared components, and page composition
- `public/images/` — only images used by these routes, copied unmodified

Visual source of truth: the original static site in `/tmp/personal-blog-audit` and approved screenshots in `/opt/data/personal-blog-old-baseline`. The rejected `/opt/data/personal-blog-rebuild` is not a design reference.
