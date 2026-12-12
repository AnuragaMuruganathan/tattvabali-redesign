"use client";

import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import { HeroSlides } from "./HeroSlides";
import { Words } from "./PageShell";
import { locations } from "@/data/site";

type Side = "ubud" | "uluwatu" | null;

const worlds = {
  ubud: {
    line: "Riverside jungle, rice fields and temples",
    slides: [
      { name: "ubud-yoga-retreat-wellness", alt: "Group meditation in the riverside yoga shala at Tattva Ubud" },
      { name: "tattva-ubud-pool", alt: "Pool among the gardens at Tattva Ubud" },
      { name: "waterblessing", alt: "Guests in a Balinese water blessing ceremony" },
      { name: "yoga-shala-tattva-ubud", alt: "Open-air yoga deck in the Ubud jungle" },
    ],
  },
  uluwatu: {
    line: "Surf, yoga and wellness by the cliffs",
    slides: [
      { name: "tattva-bali-yoga-surf", alt: "Beach yoga at sunrise in Uluwatu" },
      { name: "tattva-uluwatu-bali-yoga-surf", alt: "Surfer carrying a board along the shore" },
      { name: "swimming-pool-tattva-uluwatu-bali", alt: "Pool at Tattva Uluwatu" },
      { name: "bali-yoga-retreat-uluwatu", alt: "Beach meditation in Uluwatu" },
    ],
  },
} as const;

/**
 * Home hero: two worlds, one gate. Ubud (left) and Uluwatu (right) open outward from a seam; on the seam
 * stands an arched gate (after the split gates of Balinese temples) that holds the title and the booking
 * action. Hovering or focusing a side widens it and the gate glides with the seam.
 * The seam position is one registered CSS custom property (--split), so the move is paint-only (clip-path
 * and transform), never layout.
 */
export function TwoWorlds() {
  const [side, setSide] = useState<Side>(null);
  const on = (s: Side) => ({ onMouseEnter: () => setSide(s), onFocus: () => setSide(s) });
  const frame = useRef(0);

  // The seam follows the mouse: the side under the pointer widens the further it moves toward that edge,
  // so the pointer never crosses the seam. Keyboard focus keeps the fixed 58/42 split from data-side.
  const steer = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || window.innerWidth < 1024 || window.innerHeight < 600) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const x = (e.clientX - el.getBoundingClientRect().left) / el.clientWidth;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--split", `${(50 + (0.5 - x) * 16).toFixed(2)}%`);
      el.dataset.steer = "";
    });
  };
  const unsteer = (e: PointerEvent<HTMLDivElement>) => {
    cancelAnimationFrame(frame.current);
    e.currentTarget.style.removeProperty("--split");
    delete e.currentTarget.dataset.steer;
  };

  return (
    <div
      className="tw"
      data-side={side ?? "none"}
      onMouseLeave={() => setSide(null)}
      onBlur={() => setSide(null)}
      onPointerMove={steer}
      onPointerLeave={unsteer}
    >
      {(["ubud", "uluwatu"] as const).map((k) => (
        <Link key={k} href={`/${k}`} className={`tw__half tw__half--${k}`} {...on(k)} aria-label={`Explore ${locations[k].name}`}>
          <div className="tw__media">
            <HeroSlides
              slides={[...worlds[k].slides]}
              interval={k === "ubud" ? 6000 : 6800}
              box={{ w: "64vw", h: "100vh", m: "100vw", mh: "125vw" }}
              disc={false}
            />
          </div>
          <div className="tw__info">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/img/${locations[k].logo}.webp`} alt="" width={56} height={56} />
            <span className="tw__name">{locations[k].name}</span>
            <span className="tw__line">{worlds[k].line}</span>
            <span className={`tw__go tw__go--${k}`}>
              Explore
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </div>
        </Link>
      ))}

      <div className="tw__center">
        <div className="tw__gate">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="tw__seal" src="/img/tattva-bali-logo.webp" alt="" width={320} height={320} />
          <Words as="h1" text="Wellness retreat in Bali" className="h1 tw__title" />
          <span className="tw__orn" aria-hidden="true" />
          <p className="tw__lead" data-reveal>
            One philosophy, two sacred spaces. Choose your path, or explore both.
          </p>
          <div className="tw__actions" data-reveal>
            <Link href="/booking" className="btn btn--gold">
              Book your stay
            </Link>
            <Link href="#retreats" className="link tw__more">
              View retreats
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
