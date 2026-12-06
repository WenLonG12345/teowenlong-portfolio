/** @jsxImportSource react */
import en from "../../messages/en.json";
import { shortDate } from "./date";
import { OgAvatar, OgCard, og } from "./og";

// English on both locales: the fonts carry no CJK glyphs.

export const siteCard = () => (
	<OgCard shots>
		<OgAvatar size={150} />
		<div
			style={{
				display: "flex",
				marginTop: 30,
				fontFamily: "Display",
				fontSize: 88,
				fontWeight: 700,
				lineHeight: 1,
				letterSpacing: -3,
			}}
		>
			Teo Wen Long
		</div>
		<div
			style={{
				display: "flex",
				marginTop: 16,
				fontSize: 32,
				fontWeight: 600,
				color: og.amberStrong,
			}}
		>
			{`${en.rail.role} · Malaysia`}
		</div>
		<div
			style={{
				display: "flex",
				marginTop: 22,
				fontSize: 25,
				color: og.muted,
			}}
		>
			AI products · Booking systems · Business web apps
		</div>
	</OgCard>
);

type PostMeta = { title: string; date: Date; tags: string[] };

// One card per post, so a shared article previews its own title instead of the site card.
export const postCard = (post: PostMeta) => {
	const { title } = post;
	// three lines at most: step down for long titles
	const titleSize = title.length > 70 ? 56 : title.length > 45 ? 64 : 74;
	return (
		<OgCard>
			<div style={{ display: "flex", alignItems: "center", gap: 16 }}>
				<OgAvatar size={64} />
				<div
					style={{
						display: "flex",
						fontSize: 26,
						fontWeight: 600,
						color: og.amberStrong,
					}}
				>
					{`Teo Wen Long · ${shortDate(post.date)}`}
				</div>
			</div>
			<div
				style={{
					display: "flex",
					marginTop: 30,
					fontFamily: "Display",
					fontSize: titleSize,
					fontWeight: 700,
					lineHeight: 1.08,
					letterSpacing: -2,
				}}
			>
				{title}
			</div>
			<div
				style={{
					display: "flex",
					marginTop: 26,
					fontSize: 25,
					color: og.muted,
				}}
			>
				{post.tags.slice(0, 3).join(" · ")}
			</div>
		</OgCard>
	);
};
