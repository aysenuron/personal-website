"use client";

import { useState } from "react";
import Link from "next/link";
import FilterBar from "./FilterBar";
import ArchiveList from "./ArchiveList";
import { projectEntries as entries } from "../../data/index";

const selected = entries.filter((e) => e.selected);

function Picture({ e }) {
  if (e.thumb) {
    return (
      <img
        src={e.thumb}
        alt=""
        loading="lazy"
        className="shrink-0 w-full aspect-[4/3] sm:aspect-auto sm:w-[200px] sm:h-[200px] object-cover border border-ink block"
        style={{ objectPosition: e.pos || "center" }}
      />
    );
  }
  return (
    <div className="shrink-0 w-full aspect-[4/3] sm:aspect-auto sm:w-[200px] sm:h-[200px] box-border border border-ink p-3 flex flex-col justify-between">
      <span className="label">{e.status}</span>
      <span className="font-hand text-[16px] leading-[1.1]">{e.scribble}</span>
    </div>
  );
}

function Entry({ e }) {
  const more = e.more === undefined ? "Read more" : e.more;
  return (
    <article className="ent flex flex-col sm:flex-row gap-4 sm:gap-5 py-6 border-b border-dashed border-ink">
      {e.href ? (
        <Link href={e.href} className="no-hl shrink-0" aria-label={e.title}>
          <Picture e={e} />
        </Link>
      ) : (
        <Picture e={e} />
      )}
      {/* Flat, like a typewritten index: date, bold title, a blank line, the text. Type and context live in the All projects table. */}
      <div className="flex flex-col min-w-0 text-body leading-[1.4]">
        <span className="text-small">{e.date}</span>
        {e.href ? (
          <Link href={e.href} className="mt-1 font-mono font-bold text-[16px] leading-[1.3] no-underline self-start">
            {e.title}
          </Link>
        ) : (
          <span className="mt-1 font-mono font-bold text-[16px] leading-[1.3]">{e.title}</span>
        )}
        <p className="mt-3 mb-0">{e.desc}</p>
        {e.href && more && (
          <Link href={e.href} className="mt-3 self-start">
            {more}
          </Link>
        )}
      </div>
    </article>
  );
}

// Home: "Selected" shows selected work as a picture grid (default);
// "All" shows everything as the archive list.
export default function ProjectGrid() {
  const [view, setView] = useState("selected");
  const count = view === "selected" ? selected.length : entries.length;
  return (
    <div className="flex flex-col">
      <FilterBar value={view} onChange={setView} count={count} />
      {view === "selected" ? (
        <div className="grid gap-x-10 grid-cols-1 xl:grid-cols-2">
          {selected.map((e) => (
            <Entry key={e.slug} e={e} />
          ))}
        </div>
      ) : (
        <ArchiveList />
      )}
    </div>
  );
}
