export interface NavItemProps {
	href: string;
	label: string;
}

export type IMediumArticle = {
	title: string;
	url: string;
	thumbnail: string;
	description: string;
	date: string;
	categories: string[];
	guid: string;
	pubDate: string;
};

export type IMediumArticleRes = {
	status: string;
	items: IMediumArticle[];
};
