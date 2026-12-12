"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Img } from "./Img";
import { onTabKeys } from "./tabKeys";
import { gallery } from "@/data/site";

const altOf = (n: string) => n.replace(/-/g, " ").replace(/\b(bali|tattva)\b/g, (m) => m[0].toUpperCase() + m.slice(1));

/** Gallery: category tabs, one large photo and a scrollable thumbnail strip. Fits one screen. No counters. */
export function GalleryStage() {
  const [cat, setCat] = useState(0);
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const strip = useRef<HTMLDivElement>(null);
  const list = gallery[cat].images;
  const name = list[i];

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setI((v) => (v + d + list.length) % list.length);
    },
    [list.length],
  );

  useEffect(() => {
    strip.current?.querySelector<HTMLElement>(`[data-i="${i}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [i, cat]);

  return (
    <div className="gs">
      <div
        className="gs__stage"
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="Photo viewer, use left and right arrow keys"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={name}
            className="gs__img"
            custom={dir}
            // coverflow: the next photo swings in on a 3D arc, the old one swings out the other way
            initial={{ opacity: 0, x: dir * 140, rotateY: dir * -38, scale: 0.88, transformPerspective: 1600 }}
            animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1, transformPerspective: 1600 }}
            exit={{ opacity: 0, x: dir * -140, rotateY: dir * 38, scale: 0.88, transformPerspective: 1600 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
          >
            <Img name={name} alt={altOf(name)} w="70vw" className="contain" />
          </motion.div>
        </AnimatePresence>
        <button type="button" className="gs__arrow gs__arrow--l" aria-label="Previous photo" onClick={() => go(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button type="button" className="gs__arrow gs__arrow--r" aria-label="Next photo" onClick={() => go(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>

      <div className="gs__side">
        <h1 className="h2" data-reveal>Photo gallery</h1>
        <div className="gs__cats" role="tablist" aria-label="Gallery category" onKeyDown={onTabKeys}>
          {gallery.map((g, k) => (
            <button
              key={g.label}
              type="button"
              role="tab"
              aria-selected={cat === k}
              aria-controls="gs-strip"
              tabIndex={cat === k ? 0 : -1}
              className="tabs__btn"
              onClick={() => {
                setCat(k);
                setI(0);
                setDir(1);
              }}
            >
              {cat === k && <motion.span layoutId="gs-pill" className="tabs__pill" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
              <span>{g.label}</span>
            </button>
          ))}
        </div>
        <div className="gs__strip" ref={strip} data-lenis-prevent id="gs-strip" role="tabpanel" aria-label={gallery[cat].label}>
          {list.map((n, k) => (
            <button
              key={n}
              type="button"
              data-i={k}
              className="gs__thumb"
              aria-label={`Show ${altOf(n)}`}
              aria-current={k === i || undefined}
              onClick={() => {
                setDir(k > i ? 1 : -1);
                setI(k);
              }}
            >
              <Img name={n} alt="" sizes="160px" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
