import type { APIRoute, InferGetStaticPropsType } from "astro";
import { getPosts } from "@/utils/blog";
import { renderOg } from "@/utils/og";
import { postCard } from "@/utils/og-cards";

export async function getStaticPaths() {
	return (await getPosts()).map((post) => ({
		params: { slug: post.id },
		props: { post: post.data },
	}));
}

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = ({ props }) =>
	renderOg(postCard(props.post));
