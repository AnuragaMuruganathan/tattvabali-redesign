"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on route change and on Escape; lock page scroll only while it is open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="hdr">
      <Link href="/" className="hdr__logo" aria-label="Tattva Bali home">
        <Image src="/img/tattva-bali-logo.webp" alt="Tattva Bali Retreat & Wellness" width={320} height={320} priority />
      </Link>

      <nav className="hdr__nav" aria-label="Main">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="hdr__link" aria-current={isActive(n.href) ? "page" : undefined}>
            {n.label}
          </Link>
        ))}
      </nav>

      <Link href="/booking" className="btn btn--gold hdr__cta">
        Make a reservation
      </Link>

      <button
        type="button"
        className="hdr__burger"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="mnav"
            data-lenis-prevent
            aria-label="Mobile"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
          >
            {[...nav, { href: "/booking", label: "Make a reservation" }].map((n, i) => (
              <motion.div
                key={n.href}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.04, duration: 0.3 }}
              >
                <Link href={n.href} className="mnav__link" aria-current={isActive(n.href) ? "page" : undefined} onClick={() => setOpen(false)}>
                  {n.label}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
