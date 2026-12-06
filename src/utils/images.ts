import type { ImageMetadata } from "astro";

// Images live in src/assets so Astro can resize them and emit WebP at build time.
// Constants keep their old "/images/x.png" paths; this maps them to the asset.
const files = import.meta.glob<{ default: ImageMetadata }>(
	"/src/assets/images/**/*.{png,jpg,jpeg,webp}",
	{ eager: true },
);

/** "/images/x.png" → its asset; undefined for remote URLs. */
export const localImage = (path: string) =>
	files[`/src/assets${path}`]?.default;
