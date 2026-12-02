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

// Leaderboard tab columns: Rank, Name, Points, Posts commented, Lucky draw
export function toPlayers(rows) {
  return rows.slice(1)
    .map(r => ({
      rank: parseInt(r[0], 10),
      name: (r[1] || "").trim(),
      points: parseInt(r[2], 10) || 0,
      posts: parseInt(r[3], 10) || 0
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
