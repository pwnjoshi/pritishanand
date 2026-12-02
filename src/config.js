// ---------- Everything you may need to edit lives in this file ----------

// Published CSV link of the Leaderboard tab (File > Share > Publish to web > Leaderboard > CSV).
// Set it in Vercel as the environment variable VITE_CSV_URL, or paste it between the quotes.
export const CSV_URL = import.meta.env?.VITE_CSV_URL || "";

// Points stop counting at this moment (IST).
export const CLOSES_AT = "2026-12-04T23:59:00+05:30";
export const RESULTS_DAY = "Saturday, 5 December";

export const LUCKY_DRAW_POSTS = 5;
export const REFRESH_MINUTES = 3;
export const FORM_URL = "https://forms.gle/3Unsj6Ynqsudvsf76";

// Pritish's own re:Invent photos. Put the files in public/photos/ and list them here.
// Example: { src: "/photos/day0-sign.jpg", caption: "Day 0 at the Vegas sign" }
export const PHOTOS = [];
