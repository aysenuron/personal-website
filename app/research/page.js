import Link from "next/link";
import SiteColumn, { SiteColumnEnd } from "../components/site/SiteColumn";
import { entries } from "../data/index";

export const metadata = {
  title: "Research – Ayşenur Onaran",
};

// Research is a table in the same style as "All projects".
// It only lists what isn't already a project, except the thesis (and ongoing research),
// which belong in both places.
const bySlug = (slug) => entries.find((e) => e.slug === slug) || {};
const opc = bySlug("mapping-onepulse-connect");
const thesis = bySlug("master-thesis");

const rows = [
  {
    key: "opc",
    year: opc.year,
    title: opc.title,
    line: opc.line,
    type: "Ongoing research",
    ctx: opc.ctx,
    status: opc.status,
  },
  {
    key: "vilnius",
    year: "2023",
    title: "There Used to Be a Movie Theater Here",
    line: "Talk on the Buca cinemas project.",
    type: "Conference talk",
    ctx: "Baltic Sea Region Film History Conference, Vilnius",
    status: "Presented",
    url: "https://menoavilys.org/en/conference/",
  },
  {
    key: "thesis",
    year: thesis.year,
    title: thesis.title,
    line: thesis.line,
    type: "Master's thesis",
    ctx: thesis.ctx,
    status: thesis.status,
    href: thesis.href,
  },
  {
    key: "commoning",
    year: "2020",
    title: "Commoning the City",
    line: "Edited volume on urban commons, published by Routledge.",
    type: "Editorial and research support (informal)",
    ctx: "Routledge",
    status: "Published",
    url: "https://www.routledge.com/Commoning-the-City-Empirical-Perspectives-on-Urban-Ecology-Economics-and-Ethics/Ozkan-BaykalBuyuksarac/p/book/9781032173245",
  },
];

const COLS = "grid-cols-[52px_minmax(0,2.4fr)_minmax(0,1.2fr)_minmax(0,1.6fr)_92px]";

function Row({ r }) {
  const cls = `grid ${COLS} gap-4 items-start py-3 text-small border-b border-dashed border-ink no-underline`;
  const cells = (
    <>
      <span>{r.year}</span>
      <span className="flex flex-col gap-0.5 min-w-0">
        <span className="font-mono font-bold">
          {r.title}
          {r.url && " ↗"}
        </span>
        {r.line && <span className="text-muted">{r.line}</span>}
      </span>
      <span>{r.type}</span>
      <span>{r.ctx}</span>
      <span>{r.status}</span>
    </>
  );
  // Internal pages open in place; outside links (conference, publisher) open in a new tab.
  if (r.href) {
    return (
      <Link href={r.href} className={cls}>
        {cells}
      </Link>
    );
  }
  return r.url ? (
    <a href={r.url} target="_blank" rel="noreferrer" className={cls}>
      {cells}
    </a>
  ) : (
    <div className={cls}>{cells}</div>
  );
}

export default function Research() {
  return (
    <div className="site flex flex-col lg:flex-row lg:items-start gap-12 px-6 sm:px-9 pt-9 pb-14 min-h-screen">
      <SiteColumn active="Research" />
      <main className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-center justify-between min-h-9 pb-[22px] border-b border-dashed border-ink">
          <h1 className="m-0 font-bold text-title">Research</h1>
          <span className="text-small">{rows.length} entries</span>
        </div>
        <div className="overflow-x-auto">
          <div className="min-w-[760px]">
            <div className={`grid ${COLS} gap-4 py-2.5 label border-b border-dashed border-ink`}>
              <span>Year</span>
              <span>Title</span>
              <span>Type</span>
              <span>Context</span>
              <span>Status</span>
            </div>
            {rows.map((r) => (
              <Row key={r.key} r={r} />
            ))}
          </div>
        </div>
      </main>
      <SiteColumnEnd />
    </div>
  );
}
