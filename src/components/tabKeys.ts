import type { KeyboardEvent } from "react";

/**
 * Arrow-key navigation for a role="tablist" (WAI-ARIA tabs pattern).
 * Put it on the tablist's onKeyDown; tabs use a roving tabIndex (0 on the selected tab, -1 on the rest).
 */
export function onTabKeys(e: KeyboardEvent<HTMLElement>) {
  const next = e.key === "ArrowRight" || e.key === "ArrowDown";
  const prev = e.key === "ArrowLeft" || e.key === "ArrowUp";
  if (!next && !prev && e.key !== "Home" && e.key !== "End") return;
  const tabs = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]'));
  const i = tabs.indexOf(document.activeElement as HTMLElement);
  if (i < 0) return;
  e.preventDefault();
  const n = tabs.length;
  const j = e.key === "Home" ? 0 : e.key === "End" ? n - 1 : next ? (i + 1) % n : (i - 1 + n) % n;
  tabs[j].focus();
  tabs[j].click();
}
