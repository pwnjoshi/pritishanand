import React, { useState } from "react";
import { LUCKY_DRAW_POSTS } from "../config.js";

export default function Board({ players }) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const list = query ? players.filter(p => p.name.toLowerCase().includes(query)) : players;
  const lastRank = players.length ? players[players.length - 1].rank : 0;

  // For each score, the next score above it: "+5 to reach #11" reads as a goal, not a last place.
  const nextUp = p => {
    const above = players.filter(o => o.points > p.points);
    if (!above.length) return null;
    const target = above[above.length - 1];
    return { gap: target.points - p.points, rank: target.rank };
  };

  return (
    <section className="board" aria-labelledby="board-title">
      <h2 id="board-title">The full board</h2>
      <label className="find">
        <span>Find your name</span>
        <input
          type="search"
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="The name you used on the form"
          autoComplete="off"
        />
      </label>

      {!players.length && <p className="empty">No points yet. Comment on a challenge post to get on the board.</p>}
      {players.length > 0 && !list.length && (
        <p className="empty">No player named “{q.trim()}” yet. Check the spelling you used on the boarding pass form.</p>
      )}

      <ul className="rows">
        {list.map(p => (
          <li key={p.name} className={p.rank <= 3 ? "row hot" : "row"}>
            <span className="r">{p.rank}</span>
            <span className="n">
              {p.name}
              <span className="pips" aria-label={`${Math.min(p.posts, LUCKY_DRAW_POSTS)} of ${LUCKY_DRAW_POSTS} posts for the lucky draw`}>
                {Array.from({ length: LUCKY_DRAW_POSTS }, (_, k) => (
                  <i key={k} className={k < p.posts ? "on" : ""} />
                ))}
                {p.posts >= LUCKY_DRAW_POSTS && <em>In the lucky draw</em>}
              </span>
              {p.rank > 3 && nextUp(p) && (
                <span className="climb">
                  {p.rank > 3 && p.rank >= lastRank * 0.75 && <b className="warm">Warming up</b>}
                  +{nextUp(p).gap} pts to reach #{nextUp(p).rank}
                </span>
              )}
            </span>
            <span className="p">{p.points}</span>
          </li>
        ))}
      </ul>
      <p className="legend">The lights under each name show posts commented. Light up all {LUCKY_DRAW_POSTS} to enter the lucky draw. One comment can jump you several places, so everyone is still in the race.</p>
    </section>
  );
}
