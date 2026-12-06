import en from "../messages/en.json";
import zh from "../messages/zh.json";

export const LOCALES = ["en", "zh"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

const MESSAGES: Record<Locale, unknown> = { en, zh };

/** Astro.currentLocale (or a route param) → a known locale. */
export const toLocale = (value?: string): Locale =>
	value === "zh" ? "zh" : DEFAULT_LOCALE;

/** getStaticPaths for pages under [...locale]: en at the root, zh under /zh. */
export const localeParams = () =>
	LOCALES.map((l) => ({
		params: { locale: l === DEFAULT_LOCALE ? undefined : l },
	}));

/** en lives at /path, zh at /zh/path */
export const localePath = (locale: Locale, path: string) =>
	locale === DEFAULT_LOCALE ? path : `/${locale}${path === "/" ? "" : path}`;

/** "/zh/blog/x" → "/blog/x"; "/zh" → "/" */
export const stripLocale = (pathname: string) => {
	// build.format "file" renders home as /index(.html)
	const path =
		pathname.replace(/(\/index)?(\.html)?\/?$/, "").replace(/\/$/, "") || "/";
	return path === "/zh" ? "/" : path.replace(/^\/zh\//, "/");
};

/** Message lookup by dotted key with `{name}` interpolation, e.g. t("home.all_projects", { count: 20 }). */
export const getT =
	(locale: Locale) =>
	(key: string, vars?: Record<string, string | number>): string => {
		const value = key
			.split(".")
			.reduce<unknown>(
				(node, k) => (node as Record<string, unknown> | undefined)?.[k],
				MESSAGES[locale],
			);
		if (typeof value !== "string") return key;
		return vars
			? value.replace(/\{(\w+)\}/g, (m, k) => String(vars[k] ?? m))
			: value;
	};
