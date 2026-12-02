// ---------- Everything you may need to edit lives in this file ----------

// Published CSV link of the Leaderboard tab (File > Share > Publish to web > Leaderboard > CSV).
// Set it in Vercel as the environment variable VITE_CSV_URL, or paste it between the quotes.
export const CSV_URL = import.meta.env?.VITE_CSV_URL || "";

// Points stop counting at this moment (IST).
export const CLOSES_AT = "2026-12-04T23:59:00+05:30";
export const RESULTS_DAY = "Saturday, 5 December";

// Scoring rules shown in the "House rules" section. Keep these in sync with the Google Sheet settings.
export const LUCKY_DRAW_POSTS = 5;   // different quests with a comment
export const STREAK_BONUS = 5;       // points per streak
export const STREAK_EVERY = 3;       // quests in a row
export const STREAK_FROM_QUEST = 3;  // quests before this one don't count toward a streak
export const COMMENT_WINDOW_HOURS = 24;

// Comment points by how soon after the post it lands
export const COMMENT_TIERS = [
  { points: 15, when: "1st hour" },
  { points: 13, when: "2nd hour" },
  { points: 12, when: "3rd hour" },
  { points: 10, when: "Up to 24 hours" }
];

// Bonus points
export const BONUSES = [
  { points: 20, label: "Repost the quest with a line of your own", tone: "gold" },
  { points: 20, label: "Pritish uses your question in Vegas", tone: "violet" },
  { points: 5, label: "Daily winner: best comment of the day", tone: "cyan" }
];
export const REFRESH_MINUTES = 3;
export const FORM_URL = "https://forms.gle/3Unsj6Ynqsudvsf76";

// Pritish's own re:Invent photos. Put the files in public/photos/ and list them here.
// Example: { src: "/photos/day0-sign.jpg", caption: "Day 0 at the Vegas sign" }
export const PHOTOS = [];
