import React from "react";

const CHIPS = [
  { value: "+10", label: "Comment in your own words", tone: "pink" },
  { value: "+5", label: "Extra for commenting in the first hour", tone: "cyan" },
  { value: "+20", label: "Repost with a line of your own", tone: "gold" },
  { value: "+20", label: "Your question gets used in Vegas", tone: "violet" }
];

export default function Chips() {
  return (
    <section className="table" aria-labelledby="chips-title">
      <h2 id="chips-title">Stack your chips</h2>
      <ul className="chips">
        {CHIPS.map(c => (
          <li key={c.label}>
            <span className={`chip ${c.tone}`} aria-hidden="true">{c.value}</span>
            <span className="label"><b className="sr">{c.value} points: </b>{c.label}</span>
          </li>
        ))}
      </ul>
      <p className="fine">A beginner question counts. Comments count for 24 hours after each post.</p>
    </section>
  );
}
