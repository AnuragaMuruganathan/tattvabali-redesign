"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Img } from "./Img";
import { onTabKeys } from "./tabKeys";
import type { Retreat } from "@/data/site";

type Tab = { key: string; label: string; items: Retreat[] };

/** Retreat index: a tabbed list on one side drives the large photo on the other. */
export function RetreatIndex({ tabs, title }: { tabs: Tab[]; title: string }) {
  const [tab, setTab] = useState(tabs[0].key);
  const items = tabs.find((t) => t.key === tab)!.items;
  const [active, setActive] = useState(items[0].slug);
  const current = items.find((r) => r.slug === active) ?? items[0];

  return (
    <div className="rx">
      <div className="rx__stage">
        <AnimatePresence initial={false}>
          <motion.div
            key={current.slug}
            className="rx__img"
            initial={{ clipPath: "circle(0% at 70% 50%)" }}
            animate={{ clipPath: "circle(120% at 70% 50%)" }}
            exit={{ opacity: 0, transition: { duration: 0.5, delay: 0.35 } }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
          >
            <Img name={current.image} alt={current.title} w="56vw" h="100vh" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="rx__panel">
        <h2 className="h2" data-reveal>{title}</h2>
        {tabs.length > 1 && (
          <div className="tabs" role="tablist" aria-label="Location" onKeyDown={onTabKeys}>
            {tabs.map((t) => (
              <button
                key={t.key}
                role="tab"
                type="button"
                aria-selected={tab === t.key}
                aria-controls="rx-list"
                tabIndex={tab === t.key ? 0 : -1}
                className="tabs__btn"
                onClick={() => {
                  setTab(t.key);
                  setActive(t.items[0].slug);
                }}
              >
                {tab === t.key && <motion.span layoutId="rx-tab" className="tabs__pill" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        )}
        <div id="rx-list" role="tabpanel" aria-label={tabs.find((t) => t.key === tab)!.label}>
        <ul className="rx__list">
          {items.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/retreats/${r.slug}`}
                className="rx__item"
                data-active={r.slug === current.slug || undefined}
                onMouseEnter={() => setActive(r.slug)}
                onFocus={() => setActive(r.slug)}
              >
                <span className="rx__name">{r.title}</span>
                <span className="rx__short">{r.short}</span>
                <span className="rx__from">From {r.from}</span>
                <svg className="rx__arrow" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </div>
  );
}
