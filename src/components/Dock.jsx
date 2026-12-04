import React from "react";
import { FORM_URL } from "../config.js";
import { flashRow, goToSearch } from "../data/me.js";
import { toast } from "../fx/fx.js";

// Thumb-reach action bar pinned to the bottom of the phone screen.
export default function Dock({ me }) {
  async function share() {
    const data = {
      title: "re:Invent Quest Leaderboard",
      text: "Pritish is in Las Vegas and the re:Invent Quest board is live. Comment, score points, win swag.",
      url: location.origin + "/"
    };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(data.url);
      toast("Link copied. Paste it anywhere.");
    } catch (err) {
      if (err && err.name !== "AbortError") toast("Couldn’t share. Copy the link from the address bar.");
    }
  }

  return (
    <nav className="dock" aria-label="Quick actions">
      <button type="button" onClick={() => (me ? flashRow(me) : goToSearch())}>
        <span aria-hidden="true">{me ? "📍" : "🔍"}</span>
        {me ? "Me" : "Find me"}
      </button>
      <a className="dock-main" href={FORM_URL} target="_blank" rel="noopener noreferrer">
        <span aria-hidden="true">🎫</span> Boarding pass
      </a>
      <button type="button" onClick={share}>
        <span aria-hidden="true">📤</span>
        Share
      </button>
    </nav>
  );
}
