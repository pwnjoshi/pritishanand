import React, { useEffect, useState } from "react";
import { CLOSES_AT, RESULTS_DAY } from "../config.js";
import { burstFrom, engageWarp, toast } from "../fx/fx.js";

function useCountdown(deadline) {
  const end = new Date(deadline).getTime();
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const left = Math.max(0, end - now);
  return {
    done: left === 0,
    d: Math.floor(left / 86400000),
    h: Math.floor(left / 3600000) % 24,
    m: Math.floor(left / 60000) % 60,
    s: Math.floor(left / 1000) % 60
  };
}

const pad = n => String(n).padStart(2, "0");

export default function Hero({ playerCount }) {
  const t = useCountdown(CLOSES_AT);
  const hyperdrive = e => {
    engageWarp(3600);
    burstFrom(e.currentTarget, 70);
    toast("Hyperdrive engaged. Next stop: Las Vegas.");
  };
  return (
    <header className="hero">
      <div className="marquee">
        <span className="orbit" aria-hidden="true"><i>🛰️</i></span>
        <p className="kicker">AWS with Pritish presents</p>
        <h1>
          <span className="reinvent">re:Invent</span>
          <span className="quest">Quest</span>
        </h1>
        <p className="tagline">Pritish is in Las Vegas. You’re on the board.</p>
      </div>

      {t.done ? (
        <p className="closed">Points are closed. Results on {RESULTS_DAY}.</p>
      ) : (
        <div className="countdown" role="timer" aria-label={`Points close in ${t.d} days ${t.h} hours ${t.m} minutes`}>
          <p>Points close in</p>
          <div className="digits" aria-hidden="true">
            <span><b>{pad(t.d)}</b>days</span>
            <span><b>{pad(t.h)}</b>hrs</span>
            <span><b>{pad(t.m)}</b>min</span>
            <span><b>{pad(t.s)}</b>sec</span>
          </div>
        </div>
      )}

      <p className="count"><b>{playerCount}</b> players on the board</p>
      <button type="button" className="warp-btn" onClick={hyperdrive}>
        <span aria-hidden="true">🚀</span> Engage hyperdrive
      </button>
    </header>
  );
}
