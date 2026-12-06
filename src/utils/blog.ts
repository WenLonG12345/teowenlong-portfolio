import { getCollection } from "astro:content";

/** Local posts, newest first. */
export const getPosts = async () =>
	(await getCollection("blog")).sort(
		(a, b) => b.data.date.getTime() - a.data.date.getTime(),
	);
