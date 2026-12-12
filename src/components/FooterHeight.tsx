"use client";

import { useEffect } from "react";

/** Writes the real footer and header heights into CSS variables so the last section + footer fill one screen exactly. */
export function FooterHeight() {
  useEffect(() => {
    const root = document.documentElement;
    const footer = document.getElementById("site-footer");
    const header = document.querySelector<HTMLElement>(".hdr");
    if (!footer || !header) return;
    const write = () => {
      root.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
      root.style.setProperty("--header-h", `${header.offsetHeight}px`);
    };
    write();
    const ro = new ResizeObserver(write);
    ro.observe(footer);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);
  return null;
}
