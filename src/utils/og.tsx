/* Hallmark · component: social-card · genre: modern-minimal · theme: custom amber (site light tokens)
 * concept: cream paper, one amber disc holding the avatar (bleeds off the right edge), ink band at the foot
 * so the card keeps a hard edge in white feeds (LinkedIn, WhatsApp). Few elements, big type: it is seen at ~500px.
 * type: Bricolage Grotesque 700 (display) + Manrope (body), same pairing as the site
 * contrast: ink on paper 15.1 · muted on paper 6.6 · amber-strong on paper 4.9 · paper on ink 15.1
 */
/** @jsxImportSource react */
// Build-time only: satori turns this JSX into SVG, resvg into PNG. React never reaches the browser.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import type { ReactNode } from "react";
import satori from "satori";
import { METADATA } from "@/constants";

export const OG_SIZE = { width: 1200, height: 630 };

// Locked tokens: the site's light theme (global.css :root) as hex; satori is stricter than browsers.
const c = {
	paper: "#f4efe6",
	ink: "#1c1a17",
	muted: "#5e5550",
	rule: "#e3ddd4",
	amber: "#ee8c2b",
	amberStrong: "#a4581e",
	onInk: "#a59d97",
};

// Static per-weight TTFs: satori renders a variable font at one weight only.
const face = (file: string, name: string, weight: 400 | 600 | 700) => ({
	name,
	data: readFileSync(join(process.cwd(), `src/assets/fonts/${file}.ttf`)),
	weight,
	style: "normal" as const,
});
export const OG_FONTS = [
	face("Bricolage-600", "Display", 600),
	face("Bricolage-700", "Display", 700),
	face("Manrope-400", "Body", 400),
	face("Manrope-600", "Body", 600),
];

// ponytail: pre-resized 440px copy of profile_picture.png; re-run sips on it if the photo changes.
const avatar = readFileSync(join(process.cwd(), "src/assets/og-avatar.jpg"));
const AVATAR_SRC = `data:image/jpeg;base64,${avatar.toString("base64")}`;

const BAND = 92;
const PAD = 72;

// disc: amber circle anchored off the right edge; avatar centred in its visible part
const DISC = {
	large: { size: 560, right: -160, top: -60, avatar: 280 },
	small: { size: 400, right: -120, top: -130, avatar: 168 },
};

/**
 * Frame shared by every OG image. `children` fill the paper area left of the disc,
 * `band` the ink strip at the foot (left: domain, right: whatever the card passes).
 */
export const OgCard = ({
	children,
	band,
	disc = "large",
	width,
}: {
	children: ReactNode;
	band: ReactNode;
	disc?: keyof typeof DISC;
	/** text column width; the disc owns the rest */
	width: number;
}) => {
	const d = DISC[disc];
	// visible centre of the disc, minus half the avatar
	const visibleLeft = OG_SIZE.width - (d.size + d.right);
	const cx = (visibleLeft + OG_SIZE.width) / 2;
	const cy = Math.max(d.top, 0) + (d.size + Math.min(d.top, 0)) / 2;
	const ring = 10;
	return (
		<div
			style={{
				position: "relative",
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				background: c.paper,
				fontFamily: "Body",
				color: c.ink,
			}}
		>
			<div
				style={{
					position: "absolute",
					right: d.right,
					top: d.top,
					width: d.size,
					height: d.size,
					borderRadius: d.size,
					background: c.amber,
				}}
			/>
			<div
				style={{
					position: "absolute",
					left: cx - d.avatar / 2 - ring,
					top: cy - d.avatar / 2 - ring,
					display: "flex",
					padding: ring,
					borderRadius: d.avatar + ring * 2,
					background: c.paper,
				}}
			>
				<img
					src={AVATAR_SRC}
					width={d.avatar}
					height={d.avatar}
					style={{ borderRadius: d.avatar, objectFit: "cover" }}
					alt=""
				/>
			</div>

			<div
				style={{
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					flex: 1,
					width: width + PAD,
					paddingLeft: PAD,
				}}
			>
				{children}
			</div>

			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					height: BAND,
					padding: `0 ${PAD}px`,
					background: c.ink,
					color: c.paper,
					fontSize: 24,
					fontWeight: 600,
				}}
			>
				<div style={{ display: "flex" }}>{new URL(METADATA.url).host}</div>
				{band}
			</div>
		</div>
	);
};

export const og = c;

/** Renders an OG card to PNG bytes for a static endpoint. */
export async function renderOg(node: ReactNode) {
	const svg = await satori(node, { ...OG_SIZE, fonts: OG_FONTS });
	const png = new Resvg(svg).render().asPng();
	return new Response(new Uint8Array(png), {
		headers: { "Content-Type": "image/png" },
	});
}
