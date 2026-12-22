"use client";

import Link from "next/link";
import { projectEntries as entries } from "../../data/index";

const COLS =
  "grid-cols-[18px_52px_minmax(0,2.4fr)_minmax(0,1fr)_minmax(0,1.6fr)_minmax(0,1.1fr)_92px]";

// Placeholders like "[ONE LINE]" are hidden until the real text is written.
const real = (v) => (typeof v === "string" && /^\[.*\]$/.test(v.trim()) ? null : v);

// Only selected work has its own page, so only those rows are links.
// (Unselected entries can keep their href in the data, ready for when they are selected again.)
function Row({ e }) {
  const link = e.selected && e.href;
  const cells = (
    <>
      <span className="pt-[2px]">
        {e.selected && (
          <span className="block w-2.5 h-2.5 bg-hl border border-ink" aria-label="Selected" />
        )}
      </span>
      <span>{e.year}</span>
      <span className="flex flex-col gap-0.5 min-w-0">
        <span className="font-mono font-bold">{e.title}</span>
        {real(e.line) && <span className="text-muted">{e.line}</span>}
      </span>
      <span>{e.type}</span>
      <span className="flex flex-col gap-0.5">
        {e.skills?.length > 0 && <span>{e.skills.join(", ")}</span>}
        {e.tools?.length > 0 && <span className="text-muted">{e.tools.join(", ")}</span>}
      </span>
      <span>{real(e.ctx)}</span>
      <span>{e.status}</span>
      {link && e.thumb && (
        <img
          src={e.thumb}
          alt=""
          className="hidden group-hover:block absolute right-40 -top-16 w-[280px] h-[190px] object-cover border border-ink z-10 pointer-events-none"
          // Always centred: "pos" is tuned for the square crop on the Selected grid, not this wide preview.
          style={{ objectPosition: "center" }}
        />
      )}
    </>
  );
  // Flat: every cell is the small size; the project title is only set apart by bold.
  const cls = `group relative grid ${COLS} gap-4 items-start py-3 text-small border-b border-dashed border-ink no-underline`;
  return link ? (
    <Link href={e.href} className={cls}>
      {cells}
    </Link>
  ) : (
    <div className={cls}>{cells}</div>
  );
}

export default function ArchiveList() {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[1000px]">
        <div
          className={`grid ${COLS} gap-4 py-2.5 label border-b border-dashed border-ink`}
        >
          <span />
          <span>Year</span>
          <span>Project</span>
          <span>Type</span>
          <span>Skills · tools</span>
          <span>Context</span>
          <span>Status</span>
        </div>
        {entries.map((e) => (
          <Row key={e.slug} e={e} />
        ))}
      </div>
    </div>
  );
}
