import { renderOg } from "@/utils/og";
import { siteCard } from "@/utils/og-cards";

// Site-wide social card, rendered once at build (was the /api/og route).
export const GET = () => renderOg(siteCard());
