"use client";

import { MotionConfig } from "motion/react";

/** Motion follows the visitor's reduced-motion setting: transforms are skipped, fades stay. */
export function MotionPrefs({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
