import React, { useEffect, useState } from "react";
import { LUCKY_DRAW_POSTS } from "../config.js";
import { nextUp, rowId, flashRow } from "../data/me.js";
import { burst } from "../fx/fx.js";

function Row({ p, players, lastRank, isMe, picking, onPick }) {
  const up = p.rank > 3 ? nextUp(players, p) : null;
  const cls = ["row", p.rank <= 3 && "hot", isMe && "me"].filter(Boolean).join(" ");
  return (
    <li id={rowId(p.name)} className={cls}>
      <span className="r">{p.rank}</span>
      <span className="n">
        <span className="nm">
          {p.name}
          {isMe && <b className="you">You</b>}
        </span>
        <span className="pips" aria-label={`${Math.min(p.posts, LUCKY_DRAW_POSTS)} of ${LUCKY_DRAW_POSTS} quests for the lucky draw`}>
          {Array.from({ length: LUCKY_DRAW_POSTS }, (_, k) => (
            <i key={k} className={k < p.posts ? "on" : ""} />
          ))}
          {p.posts >= LUCKY_DRAW_POSTS && <em>Qualified for the lucky draw</em>}
          {p.streak > 0 && <em className="streak" title="Streak bonus included in points">🔥 +{p.streak} streak</em>}
        </span>
        {up && (
          <span className="climb">
            {p.rank >= lastRank * 0.75 && <b className="warm">Warming up</b>}
            +{up.gap} pts to reach #{up.rank}
          </span>
        )}
      </span>
      <span className="p">{p.points}</span>
      {picking && !isMe && (
        <button type="button" className="pick" onClick={e => onPick(p, e)}>That’s me</button>
      )}
    </li>
  );
}

export default function Board({ players, me, setMe }) {
  const [q, setQ] = useState("");
  const [showNew, setShowNew] = useState(false);
  const query = q.trim().toLowerCase();
  const scored = players.filter(p => p.points > 0);
  const fresh = players.filter(p => p.points <= 0);
  const lastRank = scored.length ? scored[scored.length - 1].rank : 0;
  const found = query ? players.filter(p => p.name.toLowerCase().includes(query)) : null;

  // If "you" are still on 0 points, open that group so "See me" can find your name
  const meIsFresh = !!me && fresh.some(p => p.name === me);
  useEffect(() => { if (meIsFresh) setShowNew(true); }, [meIsFresh]);

  function pick(p, e) {
    setMe(p.name);
    setQ("");
    const b = e.currentTarget.getBoundingClientRect();
    burst(b.left + b.width / 2, b.top, 60);
    if (navigator.vibrate) navigator.vibrate(30);
    setTimeout(() => flashRow(p.name), 120);
  }

  const rowProps = { players, lastRank, onPick: pick };

  return (
    <section className="board" aria-labelledby="board-title">
      <h2 id="board-title">The full board</h2>
      <label className="find" htmlFor="find-input">
        <span>{me ? "Search the board" : "Find your name, then tap “That’s me”"}</span>
      </label>
      <input
        id="find-input"
        className="find-input"
        type="search"
        inputMode="search"
        enterKeyHint="search"
        value={q}
        onChange={e => setQ(e.target.value)}
        placeholder="The name you used on the form"
        autoComplete="off"
        autoCapitalize="words"
      />

      {!players.length && <p className="empty">No points yet. Comment on a quest post to get on the board.</p>}

      {found ? (
        <>
          {!found.length && (
            <p className="empty">No player named “{q.trim()}” yet. Try part of your first name, or check the spelling.</p>
          )}
          <ul className="rows">
            {found.map(p => <Row key={p.name} p={p} isMe={p.name === me} picking {...rowProps} />)}
          </ul>
        </>
      ) : (
        <>
          <ul className="rows">
            {scored.map(p => <Row key={p.name} p={p} isMe={p.name === me} {...rowProps} />)}
          </ul>

          {fresh.length > 0 && (
            <div className="fresh">
              <button type="button" className="fresh-head" aria-expanded={showNew} onClick={() => setShowNew(v => !v)}>
                <span>
                  <b>{fresh.length} players</b> are on board and waiting for their first points
                </span>
                <span className="chev" aria-hidden="true">{showNew ? "−" : "+"}</span>
              </button>
              {showNew && (
                <>
                  <ul className="fresh-names">
                    {fresh.map(p => (
                      <li key={p.name} id={rowId(p.name)} className={p.name === me ? "me" : ""}>
                        {p.name}{p.name === me && <b className="you">You</b>}
                      </li>
                    ))}
                  </ul>
                  <p className="fresh-tip">One comment in the first hour is worth 15 points.</p>
                </>
              )}
            </div>
          )}
        </>
      )}

      <p className="legend">
        The lights under each name show quests commented. Players who commented on at least {LUCKY_DRAW_POSTS} quests qualified for the lucky draw.
        One comment can jump you several places, so everyone is still in the race.
      </p>
    </section>
  );
}
