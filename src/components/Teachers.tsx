"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Img } from "./Img";
import { onTabKeys } from "./tabKeys";
import { teachers } from "@/data/site";

/** Teacher switcher: names on one side, the selected portrait and short bio on the other. */
export function Teachers() {
  const [i, setI] = useState(0);
  const t = teachers[i];
  return (
    <div className="tc">
      <div className="tc__list">
      <h2 className="h2" data-reveal>Meet the teachers</h2>
      <ul role="tablist" aria-label="Yoga teachers" aria-orientation="vertical" onKeyDown={onTabKeys}>
        {teachers.map((x, k) => (
          <li key={x.name} role="presentation">
            <button
              type="button"
              role="tab"
              aria-selected={k === i}
              tabIndex={k === i ? 0 : -1}
              aria-controls="teacher-panel"
              className="tc__name"
              onClick={() => setI(k)}
              onMouseEnter={() => setI(k)}
            >
              <span>{x.name}</span>
              <small>{x.where}</small>
            </button>
          </li>
        ))}
      </ul>
      </div>
      <div className="tc__card" id="teacher-panel" role="tabpanel" aria-label={t.name}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={t.name}
            className="tc__inner"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <motion.div
              className="tc__photo"
              initial={{ clipPath: "circle(0% at 50% 50%)" }}
              animate={{ clipPath: "circle(71% at 50% 50%)" }}
              transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
            >
              <Img name={t.image} alt={`${t.name}, yoga teacher at Tattva Bali`} sizes="(min-width: 1024px) 360px, 300px" />
            </motion.div>
            <div className="tc__text">
              <h3 className="h3">{t.name}</h3>
              <p className="muted">{t.where}</p>
              <p className="lead">{t.bio}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
