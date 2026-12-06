/** @jsxImportSource react */
import { shortDate } from "./date";
import { OG_SLOT, OgByline, OgCard, og } from "./og";

// English on both locales: the fonts carry no CJK glyphs.
export const siteCard = () => (
	<OgCard
		main={
			<div style={OG_SLOT}>
				<div style={{ display: "flex", flexDirection: "column" }}>
					<div
						style={{
							display: "flex",
							fontFamily: "Display",
							fontSize: 92,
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
							marginTop: 18,
							fontFamily: "Display",
							fontSize: 40,
							fontWeight: 600,
							color: og.amberStrong,
						}}
					>
						Software Engineer
					</div>
					<div
						style={{
							display: "flex",
							marginTop: 26,
							maxWidth: 600,
							fontSize: 28,
							lineHeight: 1.4,
							color: og.muted,
						}}
					>
						I help businesses through digital transformation, building the web,
						mobile and AI products they run on.
					</div>
				</div>
				<OgByline right="Malaysia" />
			</div>
		}
		amber={
			<div style={OG_SLOT}>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: 14,
						fontSize: 26,
						fontWeight: 600,
					}}
				>
					<div
						style={{
							width: 14,
							height: 14,
							borderRadius: 14,
							background: og.amberInk,
						}}
					/>
					Open to new roles
				</div>
				<div
					style={{
						display: "flex",
						fontSize: 21,
						fontWeight: 600,
						lineHeight: 1.4,
					}}
				>
					React · Next.js · Go · AI
				</div>
			</div>
		}
	/>
);

type PostMeta = { title: string; date: Date; tags: string[] };

// One card per post, so a shared article previews its own title instead of the site card.
export const postCard = (post: PostMeta) => {
	const { title } = post;
	// three lines at most inside the tile: step down for long titles
	const titleSize = title.length > 70 ? 50 : title.length > 45 ? 58 : 68;
	return (
		<OgCard
			main={
				<div style={OG_SLOT}>
					<div style={{ display: "flex", flexDirection: "column" }}>
						<div
							style={{
								display: "flex",
								fontSize: 24,
								fontWeight: 600,
								color: og.amberStrong,
							}}
						>
							Writing
							{` · ${shortDate(post.date)}`}
						</div>
						<div
							style={{
								display: "flex",
								marginTop: 22,
								fontFamily: "Display",
								fontSize: titleSize,
								fontWeight: 700,
								lineHeight: 1.08,
								letterSpacing: -1.5,
							}}
						>
							{title}
						</div>
					</div>
					<OgByline right="Teo Wen Long" />
				</div>
			}
			amber={
				<div style={OG_SLOT}>
					<div style={{ display: "flex", fontSize: 24, fontWeight: 600 }}>
						Read on the blog
					</div>
					<div
						style={{
							display: "flex",
							flexWrap: "wrap",
							gap: 8,
							fontSize: 19,
							fontWeight: 600,
						}}
					>
						{post.tags.slice(0, 3).map((tag) => (
							<div
								key={tag}
								style={{
									display: "flex",
									padding: "5px 13px",
									borderRadius: 999,
									border: `2px solid ${og.amberInk}`,
								}}
							>
								{tag}
							</div>
						))}
					</div>
				</div>
			}
		/>
	);
};
