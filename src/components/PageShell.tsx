"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Wraps a page's <main>. Scroll effects are declared with data attributes and always stay inside
 * their own section (each .frame clips its overflow). No pinning, transforms + opacity + clip-path only.
 *  data-reveal      fade/rise once on entry
 *  data-stagger     the same for each direct child, in sequence
 *  data-words       heading words rise from their own line box (see <Words>)
 *  data-disc        circular reveal, the logo's gold disc opening into the photo
 *  data-drift       photo settles from a slight zoom while its section scrolls through
 *  data-rise        cards tilt up from flat (3D rotateX) into place, staggered per parent
 *  data-fan         hero cards fan in on load from a 3D arc and settle flat
 */
export function PageShell({ children, page }: { children: React.ReactNode; page: string }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(ref);
        // Hero content plays on load (it is on screen already). Everything else plays the moment it
        // touches the viewport, so nothing visible is ever left waiting for a scroll that cannot happen
        // (for example content near the bottom of the page when the scroll is already at its end).
        const once = (el: Element) => (el.closest(".frame--hero") ? undefined : { trigger: el, start: "top bottom", once: true });

        q("[data-reveal]").forEach((el) => {
          gsap.from(el, { y: 26, autoAlpha: 0, duration: 0.7, ease: "power3.out", scrollTrigger: once(el) });
        });
        q("[data-stagger]").forEach((el) => {
          gsap.from(el.children, {
            y: 22, autoAlpha: 0, duration: 0.6, ease: "power3.out", stagger: 0.07, scrollTrigger: once(el),
          });
        });
        q("[data-words]").forEach((el) => {
          gsap.from(el.querySelectorAll(".w > span"), {
            yPercent: 110, duration: 0.9, ease: "expo.out", stagger: 0.05, scrollTrigger: once(el),
          });
        });
        q("[data-disc]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "circle(12% at 50% 50%)" },
            { clipPath: "circle(75% at 50% 50%)", duration: 1.3, ease: "power3.inOut", scrollTrigger: once(el) },
          );
        });
        // Cards rise and tilt up into place; siblings share one trigger so they stagger as a row.
        const rows = new Map<Element, Element[]>();
        q("[data-rise]").forEach((el) => {
          const p = el.parentElement!;
          rows.set(p, [...(rows.get(p) ?? []), el]);
        });
        rows.forEach((els, parent) => {
          gsap.from(els, {
            y: 70, rotateX: -26, autoAlpha: 0, transformOrigin: "50% 100%", transformPerspective: 1100,
            duration: 0.8, ease: "expo.out", stagger: 0.09,
            scrollTrigger: once(parent),
          });
        });
        // Hero card fan: each card starts turned on an arc around the centre and swings flat.
        q("[data-fan]").forEach((el) => {
          const cards = Array.from(el.children);
          const c = (cards.length - 1) / 2;
          gsap.from(cards, {
            rotateY: (i) => (c - i) * 34, xPercent: (i) => (c - i) * 12, z: -180, scale: 0.92, autoAlpha: 0,
            transformPerspective: 1400, transformOrigin: "50% 50%",
            duration: 1.25, ease: "expo.out", stagger: 0.08, delay: 0.15,
          });
        });
        q("[data-drift]").forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 1.12 },
            { scale: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 } },
          );
        });
      });

      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh);
      window.addEventListener("load", refresh);
      return () => {
        window.removeEventListener("load", refresh);
        mm.revert();
      };
    },
    { scope: ref },
  );

  return (
    <main id="main" ref={ref} data-page={page}>
      {children}
    </main>
  );
}

/** Heading whose words rise from their own line box. Renders plain text for crawlers and screen readers. */
export function Words({ text, as: Tag = "h2", className }: { text: string; as?: "h1" | "h2" | "h3"; className?: string }) {
  return (
    <Tag className={className} data-words>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          {i > 0 ? " " : null}
          <span className="w">
            <span>{w}</span>
          </span>
        </span>
      ))}
    </Tag>
  );
}
