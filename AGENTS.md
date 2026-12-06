# Astro 7 static site

Zero-JS by design: no UI framework integration, no client islands. Interactivity is CSS
(`:has()`, scroll-driven animations, cross-document view transitions, `prefers-color-scheme`).
The only scripts are the copy button (`src/components/CopyButton.astro`) and the contact form.
Ask before adding anything that ships JavaScript.

- Fetch current Astro docs before using an API you haven't verified for v7.
- Locale comes from `Astro.currentLocale`; translate with `getT()` from `src/i18n.ts`.
- Build output uses `build.format: "file"` + `trailingSlash: "never"` so URLs stay `/about`.
- `bun run build` runs `astro check` (TypeScript 6: astro check does not support TS 7 yet).
