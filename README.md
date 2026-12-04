# Personal Blog Clean

A static Astro + TypeScript rebuild of Xiaohong's public portfolio. It preserves the approved original frontend while removing the generated Hexo/Matery runtime and unrelated features.

## Routes

- `/` — home meadow, scenes, and project houses
- `/about/` — profile and work story
- `/works/` — compatibility redirect to the homepage project section
- `/fengliyouyue/` — product case study

## Commands

```bash
npm install
npm run dev
npm run check
npm run build
```

The build is static and creates `dist/`. There is no backend, authentication, search, dark mode, admin panel, or persistence.

## 作品区新增规范

- 在 `src/data/projects.ts` 的 `projects` 列表末尾追加作品。首页将「认识小红」算作第 1 间小屋，其余作品沿列表顺序左右交错排布。
- 配图和小屋季节配色按展示位置自动轮换。第 1–4 张依次是春日花坡、夏日荷塘、秋日芒草坡和冬日雪坡。第 5–8 张依次是春日浅溪、夏日蕨丛、秋日银杏落叶和冬日薄冰溪。从第 9 张起回到第 1 张。
- 配图保存在 `public/images/village-seasons/`，顺序由 `src/pages/index.astro` 中的 `villageScenes` 定义。日常新增作品时只需补作品资料，配图、季节颜色和草径会自动衔接。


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
