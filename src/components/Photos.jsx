import React from "react";
import { PHOTOS } from "../config.js";

// Hidden until photos are added in config.js
export default function Photos() {
  if (!PHOTOS.length) return null;
  return (
    <section className="photos" aria-label="Photos from Vegas">
      <h2>Live from Vegas</h2>
      <div className="strip">
        {PHOTOS.map((p, i) => (
          <figure key={p.src} className={i % 2 ? "tilt-r" : "tilt-l"}>
            <img src={p.src} alt={p.caption} loading="lazy" />
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
