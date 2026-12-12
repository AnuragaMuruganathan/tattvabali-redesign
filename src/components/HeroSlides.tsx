"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Img } from "./Img";

export type Slide = { name: string; alt: string; position?: string };

/**
 * Crossfading photo slideshow. No controls, no counters, no dots (by request).
 * Opens once from a small circle (the logo's gold disc) into the full frame.
 */
type Box = { w?: string; h?: string; m?: string; mh?: string };

export function HeroSlides({ slides, interval = 5600, box = { w: "100vw", h: "100vh", mh: "90vh" }, disc = true }: { slides: Slide[]; interval?: number; box?: Box; disc?: boolean }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || slides.length < 2) return;
    let t: ReturnType<typeof setInterval>;
    const start = () => (t = setInterval(() => setI((v) => (v + 1) % slides.length), interval));
    const onVis = () => (document.hidden ? clearInterval(t) : start());
    start();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      clearInterval(t);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduce, slides.length, interval]);

  const s = slides[i];
  return (
    <motion.div
      className="slides"
      initial={disc && !reduce ? { clipPath: "circle(14% at 50% 50%)" } : false}
      animate={{ clipPath: "circle(100% at 50% 50%)" }}
      transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={s.name}
          className="slides__item"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <motion.div
            className="slides__kb"
            initial={{ scale: reduce ? 1 : 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: (interval + 1200) / 1000, ease: "linear" }}
          >
            <Img name={s.name} alt={s.alt} {...box} priority={i === 0} position={s.position} />
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
