// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
	// keep in step with METADATA.url in src/constants
	site: "https://teowenlong.vercel.app",
	// /about, not /about/: matches the URLs already indexed from the Next.js site
	trailingSlash: "never",
	build: { format: "file" },
	i18n: {
		locales: ["en", "zh"],
		defaultLocale: "en",
		// en lives at /path, zh at /zh/path (was next-intl localePrefix "as-needed")
		routing: { prefixDefaultLocale: false },
	},
	image: {
		// Play Store icons in PROJECT_LIST are remote
		domains: ["play-lh.googleusercontent.com"],
		responsiveStyles: true,
	},
	fonts: [
		{
			provider: fontProviders.google(),
			name: "Bricolage Grotesque",
			cssVariable: "--font-bricolage",
			weights: [600, 700],
		},
		{
			provider: fontProviders.google(),
			name: "Manrope",
			cssVariable: "--font-manrope",
			weights: [400, 500, 600, 700],
		},
		{
			provider: fontProviders.google(),
			name: "JetBrains Mono",
			cssVariable: "--font-jetbrains",
			weights: [400],
		},
	],
	markdown: {
		shikiConfig: {
			themes: { light: "github-light", dark: "github-dark" },
		},
	},
	vite: {
		plugins: [tailwindcss()],
		// JSX only exists in the build-time OG renderer (src/utils/og*.tsx); React never ships
		oxc: { jsx: { runtime: "automatic", importSource: "react" } },
	},
});
