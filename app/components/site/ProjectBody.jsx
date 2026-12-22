import ReactMarkdown from "react-markdown";

// Renders the older project data (projects_*.js) in the new panel style.

const media = "w-full border border-solid border-current block";

export function slugify(s = "") {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// The sections a project has, for the chapter list in the right column.
export function sectionsOf(p) {
  const out = [];
  if (p.longDescription) out.push(["overview", "Overview"]);
  if (p.goal) out.push(["goal", "Goal"]);
  (p.features || []).forEach((f) => f.heading && out.push([slugify(f.heading), f.heading]));
  if (p.challenges) out.push(["challenges", "Challenges"]);
  if (p.learned) out.push(["learned", "What I learned"]);
  if (p.limitations) out.push(["limitations", "Current limitations"]);
  if (p.notes) out.push(["notes", "Personal notes"]);
  return out;
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="flex flex-col gap-6 border-t border-dashed border-current pt-6 scroll-mt-28">
      <h2 className="m-0 font-bold text-heading">{title}</h2>
      <div className="md flex flex-col gap-4">{children}</div>
    </section>
  );
}

function Paras({ list }) {
  return list.map((t, i) => <ReactMarkdown key={i}>{t}</ReactMarkdown>);
}

function Video({ src }) {
  return <video src={src} autoPlay muted loop playsInline className={media} />;
}

// links: [href, label] pairs (the thesis, a live site, code), shown as buttons under the main picture.
export default function ProjectBody({ project: p, links = [] }) {
  return (
    <>
      <section className="flex flex-col gap-8">
        <h1 className="m-0 font-bold text-display">{p.title}</h1>
        {p.description && (
          <div className="md font-bold text-title">
            <ReactMarkdown>{p.description}</ReactMarkdown>
          </div>
        )}
        {p.img ? (
          <img src={p.img} alt={p.title} className={media} />
        ) : p.video ? (
          <Video src={p.video} />
        ) : null}
        {links.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {links.map(([href, text]) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="no-underline border border-current px-3.5 py-2 text-small hover:bg-hl"
              >
                {text} ↗
              </a>
            ))}
          </div>
        )}
      </section>

      {p.longDescription && (
        <Section id="overview" title="Overview">
          <ReactMarkdown>{p.longDescription}</ReactMarkdown>
        </Section>
      )}
      {p.goal && (
        <Section id="goal" title="Goal">
          <ReactMarkdown>{p.goal}</ReactMarkdown>
        </Section>
      )}

      {(p.features || []).map((f, i) => {
        const visuals = (
          <>
            {f.img && <img src={f.img} alt={f.heading || ""} loading="lazy" className={media} />}
            {f.videos?.length > 0 && (
              <div className={`grid gap-5 ${f.videos.length === 2 ? "sm:grid-cols-2" : ""}`}>
                {f.videos.map((v) => (
                  <Video key={v} src={v} />
                ))}
              </div>
            )}
          </>
        );
        if (!f.heading) {
          return (
            <div key={i} className="flex flex-col gap-5">
              {visuals}
            </div>
          );
        }
        return (
          <Section key={i} id={slugify(f.heading)} title={f.heading}>
            {visuals}
            {f.items && (
              <ul className="list-none m-0 p-0 flex flex-col gap-4">
                {f.items.map((item, j) => (
                  <li key={j}>
                    <ReactMarkdown>{item}</ReactMarkdown>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        );
      })}

      {p.challenges && (
        <Section id="challenges" title="Challenges">
          <Paras list={p.challenges} />
        </Section>
      )}
      {p.learned && (
        <Section id="learned" title="What I learned">
          <Paras list={p.learned} />
        </Section>
      )}
      {p.limitations && (
        <Section id="limitations" title="Current limitations">
          <Paras list={p.limitations} />
        </Section>
      )}
      {p.notes && (
        <Section id="notes" title="Personal notes">
          <Paras list={p.notes} />
        </Section>
      )}
    </>
  );
}
