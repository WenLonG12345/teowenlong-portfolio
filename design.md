# Design — Teo Wen Long portfolio

Locked design system. Hallmark runs read this file first and pages defer to it.
Amend it on purpose; it is the rule. Token values live in `src/styles/global.css`
(the single source of truth): this file names the decisions, not the numbers.

## System
- Genre · modern-minimal
- Macrostructure · Feature Stack: pinned tile rail left, bento content right (stacks below `lg`)
- Theme · custom (vibe: "warm workshop, amber signal, engineer's notebook")
- Axes · light paper (dark theme follows `prefers-color-scheme`, no toggle) / grotesk-sans / warm amber

## Colour
- Paper is warm cream (light) or warm near-black (dark); cards sit one step off it.
- `--primary` is amber for **fills** only (dots, pills, badges, CTA tiles). Text in amber uses
  `--primary-strong` (AA on paper). Focus rings use `--ring`, the deeper amber (3:1 on paper).
- Amber is the signal, not the surface: at most one solid amber tile per screen.

## Type
- Display: Bricolage Grotesque 600/700, roman, tight tracking. Body: Manrope 400–600.
- Mono: JetBrains Mono for years, counts and the two tile labels in the top section. No more.

## Components
- Tile: `tile` + `tileLift` in `src/components/tile.ts` (rounded-2xl, hairline border).
- Not everything is a tile: Experience on home is a hairline timeline, on purpose.
- Arrows: Lucide `ArrowUpRight` leaves the site, `ArrowRight` stays in it (`arrowOut` / `arrowNext`).
- Project origin: `OriginBadge.astro` (amber "twlworks" vs muted "Work") over a dark scrim.

## Motion
- Easing `cubic-bezier(0.16, 1, 0.3, 1)`; transform and opacity only.
- CSS only, no JS. Sections cascade in on scroll (`.cascade`, scroll-driven animations);
  link tiles lift on hover; the nav pill glides between pages (cross-document view transition).
- No cursor-following or ambient glows. Reduced motion honoured with `prefers-reduced-motion`.

## Responsive
- Below `lg`: rail stacks above content, status folds into the profile tile, nav is a fixed
  bottom tab bar. Verified at 320 / 375 / 414 / 768.

## Social
- OG cards (`src/utils/og.tsx`, `src/utils/og-cards.tsx`): centred identity (amber-ringed avatar, name, role) on
  light paper. The site card frames it with four project screenshots tilted in from the edges; post cards carry the
  title instead. Role comes from `messages/en.json`. Cards are seen at ~500px wide: big type only.
