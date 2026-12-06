---
# DRAFT: the leading "_" in the filename keeps this out of the build (see src/content.config.ts).
# Fill every [NEED: ...], then rename to react-to-nextjs-migration-astro.md to publish.
title: "Migrating Malaysian News Sites from React to Next.js: +89% Pageviews"
date: "2026-12-06"
description: "How moving Astro's Gempak and Xuan news portals from React to Next.js lifted pageviews 89% and 53%, and grew Search Console clicks from 9.4k to 30k."
tags: ["Next.js", "React", "SEO", "Core Web Vitals", "Migration"]
---

Moving Astro's Gempak and Xuan news portals from React to Next.js raised Gempak's pageviews by 89% and daily active users by 50%, and Xuan's pageviews by 53% and DAU by 34%. Google Search Console impressions grew from 210k to 465k and clicks from 9.4k to 30k [NEED: which site(s) and over what date range].

## Results

| Site | Pageviews | Daily active users |
|------|-----------|--------------------|
| Gempak | +89% | +50% |
| Xuan | +53% | +34% |

| Search Console | Before | After |
|----------------|--------|-------|
| Impressions | 210k | 465k |
| Clicks | 9.4k | 30k |

[NEED: measurement window, e.g. "90 days before vs 90 days after launch", and whether anything else changed in that period (content volume, marketing push)]

## Why the React app held back search traffic

[NEED: what the old stack was: CRA or custom webpack, client-side rendering, how articles were fetched. What Google saw on first load: empty shell? missing meta tags per article?]

[NEED: one concrete symptom you saw before the move, e.g. articles indexed without titles, slow LCP on mobile, low Search Console coverage]

## What changed in the migration

### Rendering

[NEED: SSR, SSG or ISR for article pages, and why. How often news pages revalidate.]

### Metadata and structured data

[NEED: per-article titles, descriptions, canonical tags, NewsArticle schema, sitemaps / Google News sitemap]

### Core Web Vitals

[NEED: the specific fixes, e.g. image sizing, ad slot layout shift, font loading, and LCP/CLS before vs after if you have them]

### Caching and CDN

Pages were served through Cloudflare in front of AWS (CloudFront, ECS). [NEED: cache rules for articles vs home pages, how purges worked when an article was updated]

### Rollout

[NEED: big-bang switch or gradual by section? Redirects from old URLs? Anything that broke?]

## What I would do the same way again

[NEED: 2–3 lessons another team could apply]

## FAQ

### Does moving from React to Next.js improve SEO?

It can when the React app renders on the client, because crawlers and social previews then receive pages without their content or metadata. Rendering on the server sends complete HTML on the first request. In this migration that coincided with an 89% pageview increase on Gempak. [NEED: confirm wording matches what you measured]

### How long did the migration take?

[NEED: team size and timeline]
