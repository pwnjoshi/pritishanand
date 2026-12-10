import React from "react";
import { LUCKY_DRAW_POSTS } from "../config.js";
import { nextUp, flashRow, goToSearch } from "../data/me.js";

// "Your spot" card near the top: your rank, points and what to do next, without scrolling.
export default function MySpot({ players, me, setMe }) {
  const p = me && players.find(x => x.name === me);

  if (!p) {
    return (
      <button type="button" className="myspot empty-spot" onClick={goToSearch}>
        <span className="ms-icon" aria-hidden="true">🔍</span>
        <span>
          <b>Where are you on the board?</b>
          <small>Find your name once. This phone will remember it.</small>
        </span>
      </button>
    );
  }

  const up = nextUp(players, p);
  const left = Math.max(0, LUCKY_DRAW_POSTS - p.posts);

  return (
    <section className="myspot" aria-label="Your spot">
      <div className="ms-top">
        <span className="ms-rank">#{p.rank}</span>
        <span className="ms-name">
          <small>Your spot</small>
          <b>{p.name}</b>
        </span>
        <span className="ms-pts"><b>{p.points}</b><small>pts</small></span>
      </div>

      <ul className="ms-goals">
        <li>
          {up
            ? <>Next: <b>+{up.gap} pts</b> to reach #{up.rank}</>
            : <>You’re at the top. Keep commenting to hold it.</>}
        </li>
        <li>
          <span className="pips" aria-hidden="true">
            {Array.from({ length: LUCKY_DRAW_POSTS }, (_, k) => <i key={k} className={k < p.posts ? "on" : ""} />)}
          </span>
          {left
            ? <>{left} {left === 1 ? "quest short" : "quests short"} of lucky draw eligibility</>
            : <b>You qualified for the lucky draw</b>}
        </li>
      </ul>

      <div className="ms-actions">
        <button type="button" onClick={() => flashRow(p.name)}>See me on the board</button>
        <button type="button" className="ghost" onClick={() => setMe("")}>Not you?</button>
      </div>
    </section>
  );
}
