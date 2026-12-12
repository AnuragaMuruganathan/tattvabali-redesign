"use client";

import { useEffect } from "react";

/**
 * Pointer-driven motion for the whole site, attached once by delegation so it survives client navigation.
 *
 *  - Tilt: photo tiles, room cards, package columns and teacher portraits lean away from the pointer on a
 *    soft perspective, with a light glare that follows it.
 *  - Depth: large photo panels drift their image against the pointer, like looking through a window.
 *
 * Only the CSS individual transform properties (rotate, scale, translate) are written, so GSAP and Motion,
 * which own `transform` on the same elements, are never overwritten. Everything is smoothed in a single
 * rAF loop that stops as soon as nothing is moving. Off for touch, coarse pointers and reduced motion.
 */
const TILT = ".ph, .card, .pk__col, .tc__photo";
const DEPTH = ".tw, .rx__stage, .split__media, .voices__img, .sw__media, .close__media";

type State = {
  el: HTMLElement;
  kind: "tilt" | "depth";
  x: number; y: number; a: number; // current: pointer offset (-1..1) and hover amount (0..1)
  tx: number; ty: number; ta: number; // targets
  max: number;
  glare?: HTMLSpanElement;
};

export function Interactions() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || calm.matches) return;

    const states = new Map<HTMLElement, State>();
    let tiltHost: HTMLElement | null = null;
    let depthHost: HTMLElement | null = null;
    let raf = 0;

    const imgsOf = (el: HTMLElement) => el.querySelectorAll<HTMLImageElement>(el.classList.contains("tw") ? ".tw__media img" : "img");

    const apply = (s: State) => {
      const { el, x, y, a } = s;
      if (s.kind === "tilt") {
        const rx = -y * s.max * a;
        const ry = x * s.max * a;
        const deg = Math.hypot(rx, ry);
        el.style.rotate = deg < 0.01 ? "" : `${rx.toFixed(3)} ${ry.toFixed(3)} 0 ${deg.toFixed(2)}deg`;
        el.style.scale = a < 0.001 ? "" : (1 - 0.018 * a).toFixed(4);
        if (s.glare) {
          s.glare.style.opacity = (a * 0.55).toFixed(3);
          s.glare.style.setProperty("--gx", `${((x + 1) * 50).toFixed(1)}%`);
          s.glare.style.setProperty("--gy", `${((y + 1) * 50).toFixed(1)}%`);
        }
      } else {
        const t = a < 0.001 ? "" : `${(-x * s.max * a).toFixed(2)}px ${(-y * s.max * a).toFixed(2)}px`;
        const sc = a < 0.001 ? "" : (1 + 0.06 * a).toFixed(4);
        imgsOf(el).forEach((img) => {
          img.style.translate = t;
          img.style.scale = sc;
        });
      }
    };

    const tick = () => {
      raf = 0;
      let busy = false;
      for (const s of states.values()) {
        const k = s.kind === "tilt" ? 0.14 : 0.08;
        s.x += (s.tx - s.x) * k;
        s.y += (s.ty - s.y) * k;
        s.a += (s.ta - s.a) * k;
        const settled = Math.abs(s.tx - s.x) < 0.002 && Math.abs(s.ty - s.y) < 0.002 && Math.abs(s.ta - s.a) < 0.002;
        if (settled) Object.assign(s, { x: s.tx, y: s.ty, a: s.ta });
        else busy = true;
        apply(s);
        if (settled && s.ta === 0) {
          s.el.classList.remove("is-tilting");
          states.delete(s.el);
        }
      }
      if (busy) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const stateFor = (el: HTMLElement, kind: State["kind"]) => {
      let s = states.get(el);
      if (!s) {
        const r = el.getBoundingClientRect();
        // longer elements lean less: a 380px tile leans ~4.5deg, an 800px-tall card ~2deg
        const max = kind === "tilt" ? Math.min(4.5, Math.max(1.8, (4.5 * 380) / Math.max(r.width, r.height))) : el.classList.contains("tw") ? 18 : 14;
        s = { el, kind, x: 0, y: 0, a: 0, tx: 0, ty: 0, ta: 0, max };
        if (kind === "tilt") {
          let g = el.querySelector<HTMLSpanElement>(":scope > .tilt-glare");
          if (!g) {
            g = document.createElement("span");
            g.className = "tilt-glare";
            g.setAttribute("aria-hidden", "true");
            el.appendChild(g);
          }
          s.glare = g;
          el.classList.add("is-tilting");
        }
        states.set(el, s);
      }
      return s;
    };

    const release = (el: HTMLElement | null) => {
      const s = el && states.get(el);
      if (s) Object.assign(s, { tx: 0, ty: 0, ta: 0 });
    };

    const aim = (el: HTMLElement, kind: State["kind"], e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const s = stateFor(el, kind);
      s.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      s.ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      s.ta = 1;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const t = e.target as Element | null;
      let tilt = (t?.closest?.(TILT) as HTMLElement | null) ?? null;
      // a tile that fills most of the screen would lurch, so it only gets depth from its panel
      if (tilt && tilt.getBoundingClientRect().width > window.innerWidth * 0.55) tilt = null;
      const depth = (t?.closest?.(DEPTH) as HTMLElement | null) ?? null;

      if (tilt !== tiltHost) release(tiltHost);
      if (depth !== depthHost) release(depthHost);
      tiltHost = tilt;
      depthHost = depth;
      if (tilt) aim(tilt, "tilt", e);
      if (depth) aim(depth, "depth", e);
      kick();
    };
    const onLeave = () => {
      release(tiltHost);
      release(depthHost);
      tiltHost = depthHost = null;
      kick();
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
