import React, { useEffect, useRef } from "react";
import { useCountUp } from "./useCountUp.js";
import { burstFrom } from "../fx/fx.js";

// Card leans toward the pointer like a hologram.
function tilt(e) {
  if (e.pointerType !== "mouse") return; // on phones a finger drag is a scroll, not a tilt
  const el = e.currentTarget, b = el.getBoundingClientRect();
  const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
  el.style.setProperty("--rx", `${(-y * 14).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(x * 18).toFixed(2)}deg`);
  el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
}
function untilt(e) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

function Spot({ p, index }) {
  const pts = useCountUp(p.points, 1000 + index * 250);
  const ref = useRef(null);
  // Jackpot burst when the leader's score finishes rolling in
  useEffect(() => {
    if (index !== 0) return;
    const id = setTimeout(() => ref.current && burstFrom(ref.current, 60), 1100 + index * 250);
    return () => clearTimeout(id);
  }, [p.rank, index]);
  return (
    <li ref={ref} className={p.rank === 1 ? "spot gold" : "spot"}
      onPointerMove={tilt} onPointerLeave={untilt}
      onClick={e => burstFrom(e.currentTarget, 40)}>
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
    <section className="podium winners" aria-labelledby="podium-title">
      <h2 id="podium-title"><span aria-hidden="true">🏆 </span>Congratulations, winners!</h2>
      <h3>Top three</h3>
      <ol>
        {top.map((p, i) => <Spot key={p.name} p={p} index={i} />)}
      </ol>
      {players.length > 3 && players[3].rank === players[2].rank && (
        <p className="tie-note">More players share this rank. See the full board below.</p>
      )}
      <h3>Lucky draw winners</h3>
      <ul className="draw-winners">
        <li><span aria-hidden="true">🎟️</span> Amrita Adhikari</li>
        <li><span aria-hidden="true">🎟️</span> Shreya Bansal</li>
      </ul>
      <p className="winner-follow-up">We’ll coordinate swag and share event details with the winners by email or LinkedIn.</p>
      <button type="button" className="warp-btn" onClick={e => burstFrom(e.currentTarget, 140)}>
        <span aria-hidden="true">🎉</span> Celebrate!
      </button>
    </section>
  );
}
