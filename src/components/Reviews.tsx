"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { reviews } from "@/data/site";

/** Rotating Google reviews. No buttons or counters: rotation pauses on hover and keyboard focus. */
export function Reviews() {
  const [i, setI] = useState(0);
  const paused = useRef(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => !paused.current && setI((v) => (v + 1) % reviews.length), 6500);
    return () => clearInterval(t);
  }, [reduce]);

  const r = reviews[i];
  return (
    <div
      className="rv"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <div className="rv__stars" aria-label="Rated 5 out of 5 on Google">
        {Array.from({ length: 5 }, (_, k) => (
          <svg key={k} viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 1.5l2.6 5.5 6 .7-4.4 4.1 1.2 6L10 14.9 4.6 17.8l1.2-6L1.4 7.7l6-.7z" />
          </svg>
        ))}
      </div>
      <div className="rv__stage" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <blockquote>{r.text}</blockquote>
            <figcaption>{r.name}, Google review</figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <ul className="sr-only">
        {reviews.map((x) => (
          <li key={x.name}>
            {x.text}, {x.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
