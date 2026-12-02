import { useEffect, useState } from "react";

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Rolls a number up from 0, like a slot machine settling. Instant if the user prefers less motion.
export function useCountUp(target, ms = 1100) {
  const [value, setValue] = useState(reduceMotion() ? target : 0);
  useEffect(() => {
    if (reduceMotion()) { setValue(target); return; }
    let frame, start;
    const step = now => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / ms);
      setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, ms]);
  return value;
}
