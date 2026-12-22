"use client";

import { CATEGORIES } from "../../data/index";

export default function FilterBar({ value, onChange, count }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-dashed border-ink">
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {CATEGORIES.map(([id, label]) => {
          const on = value === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(id)}
              className={`font-mono text-small px-3.5 py-2 min-h-9 border border-ink rounded-none cursor-pointer ${
                on ? "bg-ink text-white" : "bg-white text-ink hover:bg-hl"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
      <div className="flex items-center gap-2.5 text-small">
        {value === "all" && (
          <>
            <span className="inline-block w-2.5 h-2.5 bg-hl border border-ink" aria-hidden="true" />
            <span className="mr-4">= selected work</span>
          </>
        )}
        <span>{count} entries</span>
      </div>
    </div>
  );
}
