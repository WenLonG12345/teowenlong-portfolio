import type { IMediumArticleRes } from "@/constants/types";
import { shortDate } from "./date";

const CONTINUE = " Continue reading on Medium »";

const shortenDescription = (html = "") => {
	let text = html
		.replace(/<h3>.*<\/h3>|<figcaption>.*<\/figcaption>|<[^>]*>/gm, "")
		.substring(0, 150);
	if (text.length <= 150 - CONTINUE.length) text += CONTINUE;
	return `${text}...`;
};

const fetchArticles = async (username: string) => {
	if (!username) return [];
	try {
		const res = await fetch(
			`https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@${username}`,
		);
		const { items } = (await res.json()) as IMediumArticleRes;
		return (items ?? []).map((a) => ({
			title: a.title,
			thumbnail: a.description?.match(/<img[^>]+src="([^">]+)"/)?.[1],
			url: a.guid,
			date: shortDate(new Date(a.pubDate)),
			description: shortenDescription(a.description),
			categories: a.categories ?? [],
		}));
	} catch (err) {
		console.error(err);
		return [];
	}
};

// ponytail: fetched once per build (en + zh share it); freshness = last deploy.
// Add a daily Vercel deploy hook if posts need to show up sooner.
let cached: ReturnType<typeof fetchArticles> | undefined;
export const getMediumArticles = () => {
	cached ??= fetchArticles(import.meta.env.MEDIUM_USERNAME ?? "");
	return cached;
};
