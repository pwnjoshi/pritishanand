import React, { useEffect, useRef, useState } from "react";
import { burstFrom, engageWarp, toast, reduceMotion } from "../fx/fx.js";

const LINES = [
  "Abducted! The aliens left you a chip stack.",
  "Signal received from orbit: keep commenting.",
  "The mothership approves of your leaderboard energy.",
  "Close encounter logged. Points still come from comments though.",
  "They came for the swag. They stayed for the community."
];

// A UFO cruises past every so often. Tap it for a tractor beam, a chip explosion and a warp jump.
export default function Ufo() {
  const [run, setRun] = useState(0);
  const [hit, setHit] = useState(false);
  const ref = useRef(null);
  const count = useRef(0);

  useEffect(() => {
    if (reduceMotion()) return;
    const first = setTimeout(() => setRun(r => r + 1), 4000);
    const id = setInterval(() => { setHit(false); setRun(r => r + 1); }, 22000);
    return () => { clearTimeout(first); clearInterval(id); };
  }, []);

  if (!run) return null;

  function abduct() {
    if (hit) return;
    setHit(true);
    burstFrom(ref.current, 140);
    engageWarp(2600);
    toast(LINES[count.current++ % LINES.length]);
    if (navigator.vibrate) navigator.vibrate([30, 40, 60]);
  }

  return (
    <div className="ufo-sky">
    <div key={run} className={hit ? "ufo-lane hit" : "ufo-lane"} style={{ "--y": `${12 + ((run * 37) % 55)}vh` }}>
      <button ref={ref} type="button" className="ufo" onClick={abduct} aria-label="A UFO flies past. Tap it.">
        <svg viewBox="0 0 120 70" aria-hidden="true">
          <defs>
            <radialGradient id="dome" cx="50%" cy="35%" r="60%">
              <stop offset="0" stopColor="#E9FFFF" /><stop offset="1" stopColor="#2BE4FF" stopOpacity=".35" />
            </radialGradient>
            <linearGradient id="hull" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#D9D2F2" /><stop offset="1" stopColor="#5B4A86" />
            </linearGradient>
          </defs>
          <ellipse cx="60" cy="26" rx="22" ry="18" fill="url(#dome)" />
          <text x="60" y="31" textAnchor="middle" fontSize="16">👽</text>
          <ellipse cx="60" cy="40" rx="56" ry="14" fill="url(#hull)" />
          <ellipse cx="60" cy="36" rx="40" ry="5" fill="#fff" opacity=".35" />
          {[18, 38, 60, 82, 102].map((x, i) => (
            <circle key={x} cx={x} cy={44} r="3.6" className={`bulb b${i % 3}`} />
          ))}
        </svg>
        <span className="beam" aria-hidden="true" />
      </button>
    </div>
    </div>
  );
}
