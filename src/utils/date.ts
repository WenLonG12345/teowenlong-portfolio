// front matter dates are calendar days ("2025-03-27"); format in UTC so no timezone shifts them
const short = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
	year: "numeric",
	timeZone: "UTC",
});
const long = new Intl.DateTimeFormat("en-US", {
	month: "long",
	day: "numeric",
	year: "numeric",
	timeZone: "UTC",
});

/** "Mar 27, 2025" */
export const shortDate = (date: Date) => short.format(date);
/** "March 27, 2025" */
export const longDate = (date: Date) => long.format(date);
