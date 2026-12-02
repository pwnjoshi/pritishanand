import React from "react";
import { useCountUp } from "./useCountUp.js";

function Spot({ p, index }) {
  const pts = useCountUp(p.points, 1000 + index * 250);
  return (
    <li className={p.rank === 1 ? "spot gold" : "spot"}>
      <span className="badge" aria-label={`Rank ${p.rank}`}>#{p.rank}</span>
      <span className="who">{p.name}</span>
      <span className="reel" aria-label={`${p.points} points`}>
        <b aria-hidden="true">{pts}</b>
        <small aria-hidden="true">pts</small>
      </span>
    </li>
  );
}

export default function Podium({ players }) {
  const top = players.slice(0, 3);
  if (!top.length) return null;
  return (
    <section className="podium" aria-labelledby="podium-title">
      <h2 id="podium-title">Top of the Strip</h2>
      <ol>
        {top.map((p, i) => <Spot key={p.name} p={p} index={i} />)}
      </ol>
      {players.length > 3 && players[3].rank === players[2].rank && (
        <p className="tie-note">More players share this rank. See the full board below.</p>
      )}
    </section>
  );
}
