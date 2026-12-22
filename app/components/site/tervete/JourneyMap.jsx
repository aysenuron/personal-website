"use client";

import { useEffect, useRef, useState } from "react";

// A journey map drawn in HTML: stages across, rows down, and an emotion curve.
// `maps` is a list of personas; with more than one, tabs switch between them.
// `stages` is shared unless a map brings its own. `lastRow` is "pain" or "channels".

const INK = "#21473A";
const COL = 118; // min column width in px; the map scrolls sideways on small screens
const HEAD = 84;

const y = (v) => 50 - v * 20; // −2…+2 → 90…10 (% of the curve box)

function curvePath(pts) {
  // Catmull-Rom through the points, as cubic Béziers.
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

function RowLabel({ children }) {
  return (
    <div className="sticky left-0 z-[1] bg-[#FEFFE8] pr-3 py-3 label border-t border-dashed border-[#21473A]">
      {children}
    </div>
  );
}

function Cell({ children, className = "" }) {
  return <div className={`px-2.5 py-3 border-t border-dashed border-[#21473A] ${className}`}>{children}</div>;
}

export default function JourneyMap({ maps, stages: shared, lastRow = "pain", caption }) {
  const [k, setK] = useState(maps[0].key);
  const m = maps.find((x) => x.key === k) || maps[0];
  const stages = m.stages || shared;
  const n = stages.length;
  const pts = m.steps.map((s, i) => [i * 100 + 50, y(s.feel)]);
  const path = curvePath(pts);
  const area = `${path} L ${pts[n - 1][0]} 50 L ${pts[0][0]} 50 Z`;
  const scroller = useRef(null);
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const check = () => setWide(el.scrollWidth > el.clientWidth + 2);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [n]);
  const low = m.steps.reduce((a, s, i) => (s.feel < m.steps[a].feel ? i : a), 0);

  return (
    <figure className="m-0 flex flex-col gap-5">
      {maps.length > 1 && (
        <div role="tablist" aria-label="Personas" className="flex flex-wrap gap-2.5">
          {maps.map((x) => {
            const on = x.key === m.key;
            return (
              <button
                key={x.key}
                role="tab"
                aria-selected={on}
                onClick={() => setK(x.key)}
                className="flex items-center gap-2 px-3.5 py-2 border-[1.5px] border-[#21473A] text-body cursor-pointer transition-colors"
                style={{ background: on ? INK : "transparent", color: on ? "#FEFFE8" : INK }}
              >
                <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: x.color }} aria-hidden="true" />
                {x.name}
              </button>
            );
          })}
        </div>
      )}
      <p className="m-0 text-body">
        <b>{m.name}</b> · {m.who}
      </p>

      {wide && <span className="text-small -mb-3 self-end">scroll sideways for the whole day →</span>}
      <div
        ref={scroller}
        className="overflow-x-auto pb-2 border-y-[1.5px] border-[#21473A]"
        tabIndex={0}
        aria-label={`Journey map: ${m.name}`}
      >
        <div
          className="grid text-small"
          style={{ gridTemplateColumns: `${HEAD}px repeat(${n}, minmax(${COL}px, 1fr))`, minWidth: HEAD + n * COL }}
        >
          {/* Stages */}
          <div className="sticky left-0 z-[1] bg-[#FEFFE8] py-3 label">Stage</div>
          {stages.map((s, i) => (
            <div key={s} className="px-2.5 py-3 flex items-start gap-2">
              <span
                className="shrink-0 w-[22px] h-[22px] rounded-full grid place-items-center text-small leading-none text-white"
                style={{ background: m.color }}
              >
                {i + 1}
              </span>
              <span className="font-bold text-body pt-0.5">{s}</span>
            </div>
          ))}

          <RowLabel>Doing</RowLabel>
          {m.steps.map((s, i) => (
            <Cell key={i}>{s.doing}</Cell>
          ))}

          <RowLabel>Thinking</RowLabel>
          {m.steps.map((s, i) => (
            <Cell key={i}>
              “{s.thinking}”
            </Cell>
          ))}

          <RowLabel>Feeling</RowLabel>
          <div className="relative h-[170px] border-t border-dashed border-[#21473A]" style={{ gridColumn: `span ${n}` }}>
            <svg viewBox={`0 0 ${n * 100} 100`} preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
              <line x1="0" x2={n * 100} y1="50" y2="50" stroke={INK} strokeDasharray="4 5" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.5" />
              <defs>
                <clipPath id={`up-${m.key}`}>
                  <rect x="0" y="0" width={n * 100} height="50" />
                </clipPath>
                <clipPath id={`down-${m.key}`}>
                  <rect x="0" y="50" width={n * 100} height="50" />
                </clipPath>
              </defs>
              <path d={area} fill="#C5E17A" opacity="0.7" clipPath={`url(#up-${m.key})`} />
              <path d={area} fill="#E2672F" opacity="0.18" clipPath={`url(#down-${m.key})`} />
              <path d={path} fill="none" stroke={m.color} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="absolute left-1.5 top-1 label opacity-70">happy</span>
            <span className="absolute left-1.5 bottom-1 label opacity-70">frustrated</span>
            {m.steps.map((s, i) => (
              <div
                key={i}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                style={{ left: `${((i + 0.5) / n) * 100}%`, top: `${y(s.feel)}%` }}
              >
                <span
                  className="block w-3.5 h-3.5 rounded-full border-2"
                  style={{ background: i === low && s.feel < 0 ? "#E2672F" : "#FEFFE8", borderColor: m.color }}
                />
                <span
                  className={`absolute whitespace-nowrap text-small px-1 bg-[#FEFFE8] ${s.feel >= 0 ? "top-4" : "bottom-4"}`}
                >
                  {s.word}
                </span>
              </div>
            ))}
          </div>

          {lastRow === "pain" ? (
            <>
              <RowLabel>Pain point</RowLabel>
              {m.steps.map((s, i) => (
                <Cell key={i}>
                  {s.pain ? (
                    <span className="block px-2 py-1.5 border-[1.5px] border-dashed border-[#E2672F] text-[#A9441A]">{s.pain}</span>
                  ) : (
                    <span className="opacity-40">–</span>
                  )}
                </Cell>
              ))}
            </>
          ) : (
            <>
              <RowLabel>Touchpoint</RowLabel>
              {m.steps.map((s, i) => (
                <Cell key={i} className="flex flex-wrap content-start gap-1.5">
                  {s.channels.map((c) => (
                    <span key={c} className="px-1.5 py-0.5 bg-[#C5E17A] text-small">
                      {c}
                    </span>
                  ))}
                </Cell>
              ))}
            </>
          )}
        </div>
      </div>
      {caption && <figcaption className="text-body">{caption}</figcaption>}
    </figure>
  );
}
