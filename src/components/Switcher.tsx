"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Img } from "./Img";
import { onTabKeys } from "./tabKeys";

export type SwitchItem = { label: string; title: string; text?: string; list: string[]; images: string[] };

/** Tabs that swap a photo pair and a short list. Used for room amenities and room types. */
export function Switcher({ items, id, heading, flip = false, fill }: { items: SwitchItem[]; id: string; heading: string; flip?: boolean; fill?: { name: string; alt: string } }) {
  const [i, setI] = useState(0);
  const it = items[i];
  return (
    <div className={`sw${flip ? " sw--flip" : ""}`}>
      <div className="sw__media">
        <AnimatePresence initial={false}>
          <motion.div
            key={it.label}
            className="sw__pair"
            initial="in"
            animate="show"
            exit="out"
            transition={{ staggerChildren: 0.08 }}
          >
            {(["a", "b", "c"] as const).map((slot, k) => (
              <motion.div
                key={slot}
                className={`sw__${slot}`}
                variants={{
                  in: { opacity: 0, rotateY: flip ? 24 : -24, scale: 0.94, transformPerspective: 1300 },
                  show: { opacity: 1, rotateY: 0, scale: 1, transformPerspective: 1300, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
                  out: { opacity: 0, transition: { duration: 0.45 } },
                }}
              >
                {k === 0 ? (
                  <Img name={it.images[0]} alt={it.title} w="40vw" h="100vh" m="58vw" mh="75vw" />
                ) : (
                  <Img name={it.images[k] ?? it.images[0]} alt="" w="25vw" h="50vh" m="42vw" mh="37vw" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className={`sw__panel${fill ? " has-fill" : ""}`}>
        <h2 className="h2" data-reveal>{heading}</h2>
        <div className="tabs" role="tablist" aria-label={heading} onKeyDown={onTabKeys}>
          {items.map((x, k) => (
            <button
              key={x.label}
              type="button"
              role="tab"
              id={`${id}-tab-${k}`}
              aria-controls={`${id}-panel-${k}`}
              aria-selected={i === k}
              tabIndex={i === k ? 0 : -1}
              className="tabs__btn"
              onClick={() => setI(k)}
            >
              {i === k && <motion.span layoutId={`${id}-pill`} className="tabs__pill" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
              <span>{x.label}</span>
            </button>
          ))}
        </div>
        {/* every body sits in the same grid cell: the panel keeps the height of the tallest one */}
        <div className="sw__stack">
          {items.map((x, k) => (
            <motion.div
              key={x.label}
              id={`${id}-panel-${k}`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${k}`}
              aria-hidden={i !== k}
              inert={i !== k}
              className="sw__body"
              initial={false}
              animate={i === k ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="h3">{x.title}</h3>
              {x.text && <p className="lead">{x.text}</p>}
              <ul className="ticks">
                {x.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        {fill && (
          <div className="fill ph" data-disc>
            <Img name={fill.name} alt={fill.alt} w="45vw" h="60vh" />
          </div>
        )}
      </div>
    </div>
  );
}
