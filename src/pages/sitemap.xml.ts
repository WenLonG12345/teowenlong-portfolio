import { LOCALES, localePath } from "@/i18n";
import { getPosts } from "@/utils/blog";
import { abs } from "@/utils/seo";

const PAGES = ["/", "/about", "/projects", "/blog", "/contact"];

// No priority/changefreq (Google ignores both) and no build-time lastmod on static pages:
// a date that changes every deploy teaches crawlers to ignore it.
export async function GET() {
	const alternates = (path: string) =>
		LOCALES.map(
			(l) =>
				`<xhtml:link rel="alternate" hreflang="${l}" href="${abs(localePath(l, path))}"/>`,
		).join("");

	const pages = LOCALES.flatMap((locale) =>
		PAGES.map(
			(path) =>
				`<url><loc>${abs(localePath(locale, path))}</loc>${alternates(path)}</url>`,
		),
	);
	// posts are English-only; the /zh copies canonicalise to these, so they stay out
	const posts = (await getPosts()).map(
		(post) =>
			`<url><loc>${abs(`/blog/${post.id}`)}</loc><lastmod>${(post.data.updated ?? post.data.date).toISOString()}</lastmod></url>`,
	);

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...pages, ...posts].join("\n")}
</urlset>
`;
	return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
