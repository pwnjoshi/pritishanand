import { useEffect, useState } from "react";
import { CSV_URL, REFRESH_MINUTES } from "../config.js";
import { SNAPSHOT } from "./snapshot.js";

// Small CSV parser that handles quoted values containing commas.
export function parseCSV(text) {
  const out = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); out.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell !== "" || row.length) { row.push(cell); out.push(row); }
  return out;
}

// Leaderboard tab columns: Rank, Name, Points, Posts commented, Streak bonus, Lucky draw.
// Columns are found by their header name, so adding or reordering columns in the sheet won't break the site.
export function toPlayers(rows) {
  const head = (rows[0] || []).map(h => h.trim().toLowerCase());
  const col = (name, fallback) => {
    const i = head.findIndex(h => h.startsWith(name));
    return i >= 0 ? i : fallback;
  };
  const c = {
    rank: col("rank", 0), name: col("name", 1), points: col("points", 2),
    posts: col("posts", 3), streak: col("streak", -1)
  };
  return rows.slice(1)
    .map(r => ({
      rank: parseInt(r[c.rank], 10),
      name: (r[c.name] || "").trim(),
      points: parseInt(r[c.points], 10) || 0,
      posts: parseInt(r[c.posts], 10) || 0,
      streak: c.streak >= 0 ? parseInt(r[c.streak], 10) || 0 : 0
    }))
    .filter(p => p.name && !Number.isNaN(p.rank));
}

export function useLeaderboard() {
  const [state, setState] = useState({ players: SNAPSHOT.players, source: "snapshot", checkedAt: null });

  useEffect(() => {
    if (!CSV_URL) return;
    let alive = true;
    async function load() {
      try {
        const sep = CSV_URL.includes("?") ? "&" : "?";
        const res = await fetch(`${CSV_URL}${sep}t=${Date.now()}`, { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const players = toPlayers(parseCSV(await res.text()));
        if (alive) setState({ players, source: "live", checkedAt: new Date() });
      } catch (err) {
        console.error("Leaderboard load failed, showing saved scores:", err);
      }
    }
    load();
    const id = setInterval(load, REFRESH_MINUTES * 60 * 1000);
    return () => { alive = false; clearInterval(id); };
  }, []);

  return state;
}
