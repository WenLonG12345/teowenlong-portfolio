/** @jsxImportSource react */
import en from "../../messages/en.json";
import { shortDate } from "./date";
import { OgCard, og } from "./og";

// English on both locales: the fonts carry no CJK glyphs.

const kicker = {
	display: "flex",
	fontSize: 26,
	fontWeight: 600,
	letterSpacing: 0.5,
	color: og.amberStrong,
} as const;

const Status = () => (
	<div style={{ display: "flex", alignItems: "center", gap: 14 }}>
		<div
			style={{ width: 14, height: 14, borderRadius: 14, background: og.amber }}
		/>
		{en.rail.status}
	</div>
);

export const siteCard = () => (
	<OgCard width={640} band={<Status />}>
		<div style={kicker}>{`${en.rail.role} · Malaysia`}</div>
		<div
			style={{
				display: "flex",
				marginTop: 14,
				fontFamily: "Display",
				fontSize: 100,
				fontWeight: 700,
				lineHeight: 1,
				letterSpacing: -4,
			}}
		>
			Teo Wen Long
		</div>
		<div
			style={{
				display: "flex",
				marginTop: 30,
				fontSize: 32,
				lineHeight: 1.35,
				color: og.muted,
			}}
		>
			AI products at YTL AI Labs. Booking, property and inventory systems for
			local businesses.
		</div>
	</OgCard>
);

type PostMeta = { title: string; date: Date; tags: string[] };

// One card per post, so a shared article previews its own title instead of the site card.
export const postCard = (post: PostMeta) => {
	const { title } = post;
	// three lines at most in the column: step down for long titles
	const titleSize = title.length > 70 ? 58 : title.length > 45 ? 66 : 76;
	return (
		<OgCard
			width={820}
			disc="small"
			band={
				<div style={{ display: "flex", color: og.onInk }}>
					{post.tags.slice(0, 3).join(" · ")}
				</div>
			}
		>
			<div style={kicker}>{`Teo Wen Long · ${shortDate(post.date)}`}</div>
			<div
				style={{
					display: "flex",
					marginTop: 20,
					fontFamily: "Display",
					fontSize: titleSize,
					fontWeight: 700,
					lineHeight: 1.06,
					letterSpacing: -2,
				}}
			>
				{title}
			</div>
		</OgCard>
	);
};
