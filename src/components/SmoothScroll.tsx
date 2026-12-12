"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

/**
 * Lenis smooth scroll, driven by GSAP's ticker so ScrollTrigger reveals stay in step.
 * Off for reduced-motion visitors. Anchor links glide to their section; the header is in normal flow,
 * so no offset is needed. Paused while the mobile menu is open.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({
      autoRaf: false,
      lerp: 0.11,
      anchors: { duration: 1.1 },
      stopInertiaOnNavigate: true,
      allowNestedScroll: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis?.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Pause while the mobile menu is open (Header toggles html.menu-open).
    const html = document.documentElement;
    const mo = new MutationObserver(() => (html.classList.contains("menu-open") ? lenis?.stop() : lenis?.start()));
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });

    return () => {
      mo.disconnect();
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // A new page always starts at its top.
  useEffect(() => {
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
