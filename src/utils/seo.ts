import {
	CAREER_LIST,
	EDUCATION_LIST,
	METADATA,
	SITE_CONFIG,
} from "@/constants";
import { localImage } from "./images";

export const abs = (path: string) =>
	`${METADATA.url}${path === "/" ? "" : path}`;

export const OG_IMAGE = {
	url: "/og.png",
	width: 1200,
	height: 630,
	alt: "Teo Wen Long, Senior Software Engineer in Malaysia",
};

const [NOW] = CAREER_LIST;
const [UNI] = EDUCATION_LIST;

export const PERSON = {
	"@type": "Person",
	"@id": `${METADATA.url}/#person`,
	name: METADATA.name,
	url: METADATA.url,
	image: abs(localImage("/images/profile_picture.png")?.src ?? "/og.png"),
	jobTitle: "Senior Software Engineer",
	description:
		"Senior software engineer in Malaysia building AI products, and freelance web developer building booking, property and inventory systems for local businesses.",
	worksFor: { "@type": "Organization", name: NOW.title, url: NOW.url },
	alumniOf: { "@type": "CollegeOrUniversity", name: UNI.title, url: UNI.url },
	address: { "@type": "PostalAddress", addressCountry: "MY" },
	knowsAbout: [
		"React",
		"Next.js",
		"TypeScript",
		"Go",
		"AWS",
		"AI products",
		"Web development",
		"Frontend architecture",
	],
	sameAs: SITE_CONFIG.footer.accounts
		.map((a) => a.url)
		.filter((url) => url.startsWith("https://")),
};

/** JSON-LD for <script type="application/ld+json" set:html>; `<` escaped so content can't close the tag. */
export const jsonLd = (data: Record<string, unknown>) =>
	JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
		/</g,
		"\\u003c",
	);
