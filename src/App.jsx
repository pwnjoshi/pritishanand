import React from "react";
import Hero from "./components/Hero.jsx";
import Photos from "./components/Photos.jsx";
import Podium from "./components/Podium.jsx";
import Board from "./components/Board.jsx";
import Chips from "./components/Chips.jsx";
import Cosmos from "./components/Cosmos.jsx";
import Ufo from "./components/Ufo.jsx";
import { useLeaderboard } from "./data/useLeaderboard.js";
import { SNAPSHOT } from "./data/snapshot.js";
import { FORM_URL, RESULTS_DAY } from "./config.js";

export default function App() {
  const { players, source, checkedAt } = useLeaderboard();
  const time = checkedAt
    ? checkedAt.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" })
    : null;

  return (
    <>
    <Cosmos />
    <Ufo />
    <main>
      <Hero playerCount={players.length} />
      <Photos />
      <Podium players={players} />
      <Board players={players} />
      <Chips />

      <a className="cta" href={FORM_URL} target="_blank" rel="noopener noreferrer">
        Get your free boarding pass
      </a>

      <footer>
        <p>
          {source === "live"
            ? `Live scores, last checked ${time} IST.`
            : `Saved scores from ${SNAPSHOT.label}.`}{" "}
          The Quest Masters check every comment, so points can take a few hours to show up.
        </p>
        <p>Final results on {RESULTS_DAY}. Swag ships within India only.</p>
      </footer>
    </main>
    </>
  );
}
