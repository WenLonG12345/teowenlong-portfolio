import { CAREER_LIST, METADATA, PROJECT_LIST, SITE_CONFIG } from "@/constants";
import { getPosts } from "@/utils/blog";
import { abs } from "@/utils/seo";
import en from "../../messages/en.json";

// llmstxt.org: a plain-markdown summary for AI assistants, built from the same data as the pages
export async function GET() {
	const posts = await getPosts();
	const section = (title: string, lines: string[]) =>
		`## ${title}\n\n${lines.join("\n")}`;
	const projects = Object.entries(PROJECT_LIST).map(([key, list]) =>
		section(
			`Projects: ${en.project[key.split(".")[1] as keyof typeof en.project]}`,
			list.map(
				(p) =>
					`- ${p.link ? `[${p.name}](${p.link})` : p.name}: ${p.summary.trim()} (${p.tech.join(", ")})`,
			),
		),
	);

	const body = [
		`# ${METADATA.name}`,
		`> ${en.home.meta_description}`,
		`${en.rail.status}. Freelance work ships through twlworks (https://www.twlworks.com). Contact: ${SITE_CONFIG.contact.email}`,
		section("Pages", [
			`- [About](${abs("/about")}): full experience, stack and education`,
			`- [Projects](${abs("/projects")}): all work, freelance and open-source projects`,
			`- [Writing](${abs("/blog")}): technical posts`,
			`- [Contact](${abs("/contact")}): hiring and project inquiries`,
		]),
		section(
			"Experience",
			CAREER_LIST.map(
				(c) =>
					`- ${c.role}, [${c.title}](${c.url}), ${c.period}${c.highlight ? `: ${c.metric ? `${c.metric} ` : ""}${c.highlight}` : ""}`,
			),
		),
		...projects,
		section(
			"Posts",
			posts.map(
				(p) =>
					`- [${p.data.title}](${abs(`/blog/${p.id}`)}): ${p.data.description}`,
			),
		),
		section(
			"Profiles",
			SITE_CONFIG.footer.accounts
				.filter((a) => a.url.startsWith("https://"))
				.map((a) => `- [${a.name}](${a.url})`),
		),
	].join("\n\n");

	return new Response(`${body}\n`, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
}
