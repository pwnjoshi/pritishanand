import React from "react";
import Hero from "./components/Hero.jsx";
import Photos from "./components/Photos.jsx";
import Podium from "./components/Podium.jsx";
import Board from "./components/Board.jsx";
import Rules from "./components/Rules.jsx";
import Cosmos from "./components/Cosmos.jsx";
import Ufo from "./components/Ufo.jsx";
import MySpot from "./components/MySpot.jsx";
import Dock from "./components/Dock.jsx";
import { useMe } from "./data/me.js";
import { useLeaderboard } from "./data/useLeaderboard.js";
import { SNAPSHOT } from "./data/snapshot.js";
import { FORM_URL } from "./config.js";

export default function App() {
  const { players, source, checkedAt } = useLeaderboard();
  const [me, setMe] = useMe();
  const time = checkedAt
    ? checkedAt.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" })
    : null;

  return (
    <>
    <Cosmos />
    <Ufo />
    <main>
      <Hero playerCount={players.length} />
      <MySpot players={players} me={me} setMe={setMe} />
      <Photos />
      <Podium players={players} />
      <Board players={players} me={me} setMe={setMe} />

      <a className="cta" href={FORM_URL} target="_blank" rel="noopener noreferrer">
        Get your free boarding pass
      </a>

      <Rules />

      <footer>
        <p>
          {source === "live"
            ? `Live scores, last checked ${time} IST.`
            : `Saved scores from ${SNAPSHOT.label}.`}{" "}
        </p>
        <p>Final results will be announced soon. Swag ships within India only.</p>
      </footer>
    </main>
    <Dock me={me && players.some(p => p.name === me) ? me : ""} />
    </>
  );
}
