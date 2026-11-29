"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import Navbar from "./Navbar";

/**
 * Locked sticky site header.
 * • Always stays pinned at the top while scrolling
 * • Turns glassy after a few pixels of scroll
 * • Resets scroll position between routes
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* On route change: jump to the top of the new page */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50">
      <Navbar scrolled={scrolled} />
    </header>
  );
}
