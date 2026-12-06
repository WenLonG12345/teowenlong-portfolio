/* Hallmark · component: social-card · genre: modern-minimal · theme: custom amber (site light tokens)
 * concept: centred identity (avatar, name, role) on cream paper; the site card frames it with real project
 * screenshots tilted in from both edges, so the card shows shipped work before anyone reads a word.
 * type: Bricolage Grotesque 700 (display) + Manrope (body), same pairing as the site
 * contrast: ink on paper 15.1 · muted on paper 6.6 · amber-strong on paper 4.9
 * note: satori sizes boxes content-box; every padded box here sets boxSizing border-box.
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
	card: "#ffffff",
	amber: "#ee8c2b",
	amberStrong: "#a4581e",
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

// ponytail: pre-resized copies in src/assets/og (avatar 440px, shots 640px wide);
// re-run sips on them if the photo or a screenshot changes.
const asset = (name: string) =>
	`data:image/jpeg;base64,${readFileSync(join(process.cwd(), `src/assets/og/${name}.jpg`)).toString("base64")}`;
const AVATAR_SRC = asset("avatar");

// shot frames tilted in from the edges; ~240px of each shows, the centre stays clear
const SHOTS = [
	{ name: "regal", left: -210, top: 36, rotate: -7 },
	{ name: "hercules", left: -170, top: 350, rotate: 5 },
	{ name: "ilmuchat", right: -200, top: 50, rotate: 6 },
	{ name: "maggrading", right: -180, top: 360, rotate: -5 },
].map((s) => ({ ...s, src: asset(s.name) }));

export const OgAvatar = ({ size }: { size: number }) => (
	<div
		style={{
			display: "flex",
			padding: Math.round(size / 20),
			borderRadius: size,
			background: c.amber,
		}}
	>
		<img
			src={AVATAR_SRC}
			width={size}
			height={size}
			style={{ borderRadius: size, objectFit: "cover" }}
			alt=""
		/>
	</div>
);

/** Centred frame shared by every OG image; `shots` adds the project screenshots at the edges. */
export const OgCard = ({
	children,
	shots = false,
}: {
	children: ReactNode;
	shots?: boolean;
}) => (
	<div
		style={{
			position: "relative",
			width: "100%",
			height: "100%",
			display: "flex",
			flexDirection: "column",
			alignItems: "center",
			justifyContent: "center",
			background: c.paper,
			fontFamily: "Body",
			color: c.ink,
		}}
	>
		{shots &&
			SHOTS.map(({ name, src, rotate, ...pos }) => (
				<div
					key={name}
					style={{
						position: "absolute",
						...pos,
						display: "flex",
						boxSizing: "border-box",
						padding: 8,
						background: c.card,
						border: `2px solid ${c.rule}`,
						borderRadius: 18,
						boxShadow: "0 18px 40px rgba(28,26,23,0.16)",
						transform: `rotate(${rotate}deg)`,
					}}
				>
					<img
						src={src}
						width={400}
						height={210}
						style={{ borderRadius: 12, objectFit: "cover" }}
						alt=""
					/>
				</div>
			))}
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				maxWidth: shots ? 660 : 940,
				textAlign: "center",
			}}
		>
			{children}
		</div>
		<div
			style={{
				position: "absolute",
				bottom: 34,
				display: "flex",
				fontSize: 22,
				fontWeight: 600,
				color: c.muted,
			}}
		>
			{new URL(METADATA.url).host}
		</div>
	</div>
);

export const og = c;

/** Renders an OG card to PNG bytes for a static endpoint. */
export async function renderOg(node: ReactNode) {
	const svg = await satori(node, { ...OG_SIZE, fonts: OG_FONTS });
	const png = new Resvg(svg).render().asPng();
	return new Response(new Uint8Array(png), {
		headers: { "Content-Type": "image/png" },
	});
}
