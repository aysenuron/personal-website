"use client";

import { useState } from "react";

// The left column of a project page. On large screens it can be folded into a thin rail,
// so the project panel gets more room. It starts folded on every visit; "Project details" opens it.
// On small screens it always shows in full, above the project.

export default function CollapsibleAside({ children }) {
  const [collapsed, setCollapsed] = useState(true);
  const toggle = (value) => setCollapsed(value);

  return (
    // The wrapper doesn't scroll, so the hide button can sit in the gap beside the column, level with the top of the project panel.
    <div
      className={`relative flex flex-col w-full lg:shrink-0 lg:min-h-0 transition-[width] duration-200 ${
        collapsed ? "lg:w-[36px]" : "lg:w-[260px]"
      }`}
    >
      {!collapsed && (
        <button
          type="button"
          onClick={() => toggle(true)}
          aria-label="Hide this column"
          className="hidden lg:flex flex-col items-center gap-3 absolute top-0 left-[calc(100%+12px)] bg-transparent border-0 p-1 cursor-pointer text-muted hover:text-ink hover:bg-hl"
        >
          <span aria-hidden="true">←</span>
          <span className="[writing-mode:vertical-rl] label whitespace-nowrap">Hide this column</span>
        </button>
      )}

      {/* Folded: a thin rail with one button */}
      {collapsed && (
        <button
          type="button"
          onClick={() => toggle(false)}
          aria-label="Show project details"
          className="hidden lg:flex flex-col items-center gap-3 -mx-1 bg-transparent border-0 p-1 cursor-pointer text-ink hover:bg-hl"
        >
          <span aria-hidden="true">→</span>
          <span className="[writing-mode:vertical-rl] label">Project details</span>
        </button>
      )}

      {/* pt-3/-mt-3: room above the signature, whose tall letters would otherwise be clipped by the scroll area. */}
      <aside className={`flex flex-col lg:overflow-y-auto lg:pt-3 lg:-mt-3 lg:pb-10 text-body ${collapsed ? "lg:hidden" : ""}`}>
        {children}
      </aside>
    </div>
  );
}
