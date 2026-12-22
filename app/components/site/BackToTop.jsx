"use client";

import { useEffect, useState } from "react";

// Phones only: a small "back to top" button that appears once you've scrolled a while.
export default function BackToTop({ bg = "#111111", ink = "#FFFFFF" }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={`lg:hidden fixed bottom-5 right-5 z-40 px-3.5 py-2.5 text-small border border-dashed transition-opacity duration-200 ${
        show ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      style={{ background: bg, color: ink, borderColor: ink }}
    >
      ↑ Top
    </button>
  );
}
