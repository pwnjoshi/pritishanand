import React from "react";
import { burstFrom, engageWarp, toast } from "../fx/fx.js";

export default function Hero({ playerCount }) {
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

      <div className="status">
        <p className="open-note"><span className="live-dot" aria-hidden="true" /> Points open</p>
        <p className="count"><b>{playerCount}</b> players</p>
        <button type="button" className="warp-btn" onClick={hyperdrive} aria-label="Engage hyperdrive">
          <span aria-hidden="true">🚀</span> Warp
        </button>
      </div>
    </header>
  );
}
