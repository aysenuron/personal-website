"use client";

import { useEffect, useRef, useState } from "react";

// "On this page": highlights the chapter you're reading as the project panel scrolls.
// Works whether the panel scrolls on its own (large screens) or the window does.

export default function ChapterNav({ chapters, links = [] }) {
  const [active, setActive] = useState(chapters[0]?.[0]);
  const frame = useRef(0);

  useEffect(() => {
    const panel = document.querySelector("[data-scroll-panel]");
    const ids = chapters.map(([id]) => id);

    const update = () => {
      frame.current = 0;
      const box = panel?.getBoundingClientRect();
      const top = Math.max(box?.top ?? 0, 0);
      const bottom = Math.min(box?.bottom ?? window.innerHeight, window.innerHeight);
      const line = top + (bottom - top) * 0.3; // a chapter counts once its start passes 30% of the view

      const atEnd =
        panel && panel.scrollHeight > panel.clientHeight + 1
          ? panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 4
          : window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      if (atEnd) return setActive(ids[ids.length - 1]);

      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame.current) frame.current = requestAnimationFrame(update);
    };

    update();
    panel?.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      panel?.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame.current);
    };
  }, [chapters]);

  return (
    <nav aria-label="Chapters" className="flex flex-col border-t border-dashed border-ink">
      {chapters.map(([id, name]) => {
        const on = id === active;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-current={on ? "location" : undefined}
            onClick={() => setActive(id)}
            className={`no-underline text-small py-2.5 pl-1.5 border-b border-dashed border-ink flex gap-1.5 transition-colors duration-200 ${
              on ? "bg-hl text-ink" : "text-muted"
            }`}
          >
            <span className={`inline-block w-3 shrink-0 transition-opacity ${on ? "opacity-100" : "opacity-0"}`} aria-hidden="true">
              →
            </span>
            <span>{name}</span>
          </a>
        );
      })}
      {links.map(([href, name]) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noreferrer"
          className="no-underline text-small py-2.5 pl-1.5 border-b border-dashed border-ink flex gap-1.5 text-ink"
        >
          <span className="inline-block w-3 shrink-0" aria-hidden="true" />
          <span className="underline decoration-1 underline-offset-[3px]">{name}</span>
        </a>
      ))}
    </nav>
  );
}
