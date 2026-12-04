import { useCallback, useState } from "react";

// Remembers which player is "you" on this phone. Stored only in this browser.
const KEY = "rq-me";

function read() {
  try { return localStorage.getItem(KEY) || ""; } catch { return ""; }
}

export function useMe() {
  const [me, setMeState] = useState(read);
  const setMe = useCallback(name => {
    setMeState(name);
    try { name ? localStorage.setItem(KEY, name) : localStorage.removeItem(KEY); } catch { /* private mode */ }
  }, []);
  return [me, setMe];
}

// The next score above a player: "+5 to reach #11".
export function nextUp(players, p) {
  const above = players.filter(o => o.points > p.points);
  if (!above.length) return null;
  const target = above[above.length - 1];
  return { gap: target.points - p.points, rank: target.rank };
}

export const rowId = name => "p-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

// Scroll to a player's row and make it flash.
export function flashRow(name) {
  const el = document.getElementById(rowId(name));
  if (!el) return;
  const target = () => {
    const b = el.getBoundingClientRect();
    return b.top + scrollY - (innerHeight - b.height) / 2 + 30;
  };
  scrollTo({ top: target(), behavior: "smooth" });
  // If smooth scrolling got cut short (layout shifted, list re-rendered), finish the job
  setTimeout(() => { if (Math.abs(target() - scrollY) > 40) scrollTo({ top: target() }); }, 700);
  el.classList.remove("flash");
  void el.offsetWidth;
  el.classList.add("flash");
}

export function goToSearch() {
  const input = document.getElementById("find-input");
  if (!input) return;
  // Land with the "Find your name" label just above the box
  const top = input.getBoundingClientRect().top + scrollY - 70;
  scrollTo({ top, behavior: "smooth" });
  setTimeout(() => {
    input.focus({ preventScroll: true });
    // If smooth scrolling got cut short, finish the job
    if (Math.abs(input.getBoundingClientRect().top - 70) > 40) scrollTo({ top: input.getBoundingClientRect().top + scrollY - 70 });
  }, 600);
}
