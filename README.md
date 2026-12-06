## Portfolio website (Astro 7)

Static site, no framework JavaScript shipped. English at `/`, Chinese at `/zh`.

```bash
bun install
bun run dev      # http://localhost:4321
bun run build    # astro check + static build into dist/
bun run preview
```

- Pages: `src/pages/[...locale]/` (one file renders both locales)
- Copy: `messages/en.json`, `messages/zh.json`; data: `src/constants/index.ts`
- Blog posts: `content/blog/*.md`; Medium posts are fetched at build time when `MEDIUM_USERNAME` is set
- Images referenced from constants live in `src/assets/images/` and are resized to WebP at build
- Social cards: `src/utils/og-cards.tsx`, rendered to `/og.png` and `/og/blog/<slug>.png` at build
