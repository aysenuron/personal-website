// The Odiseja case study, in the zine's colours.
// Diagrams (journey maps, flows, charts) are drawn in code. Icons and character stickers
// come from our pitch deck. Photos are from the field trip and the workshop.

import { Fragment } from "react";
import JourneyMap from "./tervete/JourneyMap";
import {
  APP_URL,
  ZINE_URL,
  STAGES_TODAY,
  TODAY,
  FUTURE,
  CHAPTERS,
  APP_DECISIONS,
  ROADMAP,
  CHARACTERS,
  EVIDENCE,
  PERSONAS,
  INVESTORS,
  VOTES,
  THEMES,
} from "@/app/data/tervete";

const IMG = "/projects/tervete";
const ICON = `${IMG}/icons`;
const line = "border-[#21473A]";
const frame = `w-full object-cover border-[1.5px] border-solid ${line} block`;
const label = "label";
const h2 = "m-0 font-bold text-heading";
const box = `border-[1.5px] border-dashed ${line}`;

// The stickers shown in the solution: six of the twelve.
const STICKER_PICK = [0, 2, 4, 9, 10, 11];

function Fig({ src, alt, ratio = "aspect-[4/3]", children }) {
  return (
    <figure className="m-0 flex flex-col gap-2.5">
      <img src={src} alt={alt} loading="lazy" className={`${frame} ${ratio}`} />
      {children && <figcaption className="text-body">{children}</figcaption>}
    </figure>
  );
}

// A concept image of the service in use.
function Concept({ src, alt, ratio = "aspect-[16/9]", children }) {
  return (
    <figure className="m-0 flex flex-col gap-2.5">
      <img src={src} alt={alt} loading="lazy" className={`${frame} ${ratio}`} />
      {children && <figcaption className="text-body">{children}</figcaption>}
    </figure>
  );
}

function Icon({ name, alt = "", className = "h-[72px]" }) {
  return (
    <img
      src={`${ICON}/${name}.png`}
      alt={alt}
      loading="lazy"
      className={`${className} w-auto block object-contain`}
    />
  );
}

// A part of a chapter with a small heading.
function Block({ id, title, children }) {
  return (
    <div id={id} className="flex flex-col gap-6 scroll-mt-28">
      <h3 className={h2}>{title}</h3>
      {children}
    </div>
  );
}

function Chapter({ id, n, title, children, gap = "gap-8", className = "" }) {
  // The label always sits the same distance above the content; `gap` spaces the parts inside.
  return (
    <section
      id={id}
      className={`flex flex-col gap-8 scroll-mt-28 ${className}`}
    >
      <span className={label}>
        {n} · {title}
      </span>
      <div className={`flex flex-col ${gap}`}>{children}</div>
    </section>
  );
}

const COLS = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4" };

function Stats({ items }) {
  return (
    <div
      className={`grid grid-cols-2 ${
        COLS[items.length]
      } border-y-[1.5px] border-dashed ${line}`}
    >
      {items.map(([num, text], i) => (
        <div
          key={`${num}-${text}`}
          className={`py-5 pr-3 sm:pl-3 sm:first:pl-0 ${
            i < items.length - 1
              ? `sm:border-r-[1.5px] border-dashed ${line}`
              : ""
          }`}
        >
          <div className="font-bold text-heading">{num}</div>
          <div className="text-body mt-1.5">{text}</div>
        </div>
      ))}
    </div>
  );
}

function Pill({ children, className = "" }) {
  const size = className.includes("text-[1") ? "" : "text-small";
  return (
    <span className={`inline-block px-2 py-0.5 ${size} label ${className}`}>
      {children}
    </span>
  );
}

// Hand-drawn, dotted arrows for "How it works", like the trails on the park map.
const TRAIL = "#E2672F";

function Squiggle() {
  // A straight dotted arrow between steps on the same row.
  return (
    <svg
      className="hidden sm:block absolute top-[30px] left-[calc(100%-2px)] w-[52px] h-[20px] overflow-visible"
      viewBox="0 0 52 20"
      aria-hidden="true"
    >
      <line
        x1="3"
        y1="10"
        x2="46"
        y2="10"
        stroke={TRAIL}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 5"
      />
      <path
        d="M41 5 L48 10 L41 15"
        fill="none"
        stroke={TRAIL}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RowTrail() {
  return (
    <li aria-hidden="true" className="hidden sm:block col-span-3 -my-4">
      <svg
        viewBox="0 0 750 56"
        className="w-full h-auto block overflow-visible"
      >
        <path
          d="M625 2 C 640 40, 420 22, 375 30 S 140 20, 128 50"
          fill="none"
          stroke={TRAIL}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="1 6"
        />
        <path
          d="M118 40 L127 52 L138 43"
          fill="none"
          stroke={TRAIL}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </li>
  );
}

function LoopArrow() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-[64px] w-[64px] overflow-visible"
      aria-hidden="true"
    >
      <path
        d="M50 22 C 44 8, 22 6, 13 20 C 4 34, 14 54, 32 55 C 46 56, 56 46, 55 34"
        fill="none"
        stroke={TRAIL}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 5"
      />
      <path
        d="M41 21 L51 23 L53 12"
        fill="none"
        stroke={TRAIL}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Workshop chart colours: best vs worst board. Checked for colour-blind separation.
const BOARD = { best: "#6A51A2", worst: "#E2672F" };

export default function TerveteCase() {
  const voteTotal = VOTES.reduce((a, r) => a + r[3], 0);
  const voteMax = Math.max(...VOTES.map((r) => r[3]));
  const mapVotes = VOTES.filter(([m]) => /map/i.test(m)).reduce(
    (a, r) => a + r[3],
    0
  );
  const themeMax = Math.max(...THEMES.map((r) => Math.max(r[1], r[2])));
  const budgetTotal = INVESTORS.reduce((a, [, v]) => a + v, 0);

  return (
    <>
      {/* 01 Summary */}
      <section id="summary" className="flex flex-col gap-8 scroll-mt-28">
        <h1 className="m-0 font-londrina font-black text-[72px] sm:text-[104px] leading-[0.9] tracking-[0.01em]">
          ODISEJA
        </h1>
        <div className="flex flex-col gap-4 text-body">
          <span className={label}>01 · Summary</span>
          <p className="m-0">
            The Tērvete Nature Park is inspired by a classic Latvian story by
            Anna Brigadere. Its protagonist, Sprīdītis, sets off to seek his
            fortune, encountering giants, dwarfs and a witch along the way. Each
            area of the park represents a chapter of his journey.
          </p>
          <p className="m-0">
            Our research revealed two key challenges: while Latvian children
            grow up learning the story, 46% of trail visitors come from abroad,
            encountering its characters without knowing the tale. Many also
            struggle with wayfinding across the park.
          </p>
          <p className="m-0">
            To address both, we transformed the story into an interactive
            sticker book, paired with dispensers placed at corresponding
            locations throughout the forest. At each stop, visitors discover a
            chapter, collect its matching sticker and add it to their book,
            gradually learning the tale while documenting their journey.
          </p>
          <p className="m-0">
            Odiseja also features a web app with an interactive GPS map,
            providing stories and directions at each stop, alongside
            customizable routes based on available time. A matching paper map
            offers the same guidance for visitors who prefer to explore without
            their phones.
          </p>
        </div>
        <div className="max-w-[720px]">
          <Concept
            src={`${IMG}/summary-family.jpg`}
            alt="A family walking a forest trail, the two older kids holding sticker books"
            ratio="aspect-[16/9]"
          />
        </div>
        <div className="text-body">
          <a
            href={ZINE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-block no-underline px-4 py-2 hover:underline"
            style={{ background: "#21473A", color: "#FEFFDA" }}
          >
            Read the zine (PDF) ↗
          </a>
        </div>
      </section>

      {/* 02 */}
      <Chapter id="brief" n="02" title="The brief">
        <h2 className={h2}>
          LVM asked how Tērvete could become the leading nature park in the
          Baltics.
        </h2>
        <p className="m-0">
          LVM, Latvia&apos;s state forest company was our client. Although the
          park already attracts many visitors, we wanted to understand who might
          be missing out on the experience, whose needs weren't being met, and
          why.
        </p>
        <Stats
          items={[
            ["1,200 ha", "of forest, 200 ha paid"],
            ["166,715", "visitors in 2025"],
            ["46%", "of trail visitors from abroad"],
            ["27%", "of visitors are families"],
          ]}
        />
      </Chapter>

      {/* 03 */}
      <Chapter id="field" n="03" title="Field trip">
        <h2 className={h2}>
          We went as first-time visitors who don&apos;t read Latvian. Two of us
          got lost.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <Fig
            src={`${IMG}/field-statue-2.jpg`}
            alt="A giant wooden statue of a bearded man striding through the forest"
            ratio="aspect-[3/4]"
          >
            A giant wooden statue. Who is it?
          </Fig>
          <Fig
            src={`${IMG}/field-signpost.jpg`}
            alt="Wooden signpost with Latvian place names only"
            ratio="aspect-[3/4]"
          >
            Place names, in Latvian, no distances.
          </Fig>
          <Fig
            src={`${IMG}/field-signs-2.jpg`}
            alt="Painted wooden signs with a witch, a forest spirit and a riddle, text in Latvian"
            ratio="aspect-[3/4]"
          >
            Signs we couldn&apos;t read.
          </Fig>
        </div>
      </Chapter>

      {/* 04 */}
      <Chapter id="workshop" n="04" title="Co-creation workshop">
        <h2 className={h2}>Understanding experiences in parks</h2>
        <Fig
          src={`${IMG}/workshop-journeys.jpg`}
          alt="Participants discussing sticky notes on a whiteboard titled Best park experience"
          ratio="aspect-[4/3]"
        >
          Participants mapping their best park experience: discovery, arrival
          and exploration.
        </Fig>
        <p className="m-0">
          We spent two hours with six participants. They played bingo, described
          a perfect day out, mapped their best and worst park visits, voted on
          the moments that mattered most, split a budget in a game we called
          Tērvete Investors, and sketched ideas in Crazy 6s.
        </p>
        <div className="grid grid-cols-2 gap-5">
          <Fig
            src={`${IMG}/workshop-crazy-6s.jpg`}
            alt="Two participants sketching ideas"
            ratio="aspect-[3/4]"
          >
            Crazy 6s: six ideas in six minutes.
          </Fig>
          <Fig
            src={`${IMG}/workshop-investors.jpg`}
            alt="Team members in costume for the Tērvete Investors game"
            ratio="aspect-[3/4]"
          >
            Asked participants to invest in three categories: Marketing,
            Navigation, and Storytelling.
          </Fig>
        </div>

        <div className="flex flex-col gap-10">
          <Stats
            items={[
              ["6", "participants"],
              ["30", "notes on the best-visit board"],
              [String(voteTotal), "votes recorded"],
              ["36", "ideas sketched"],
            ]}
          />

          {/* 1. Votes */}
          <figure className="m-0 flex flex-col gap-3">
            <figcaption className="flex flex-col gap-1">
              <span className="label">1 · Which moments matter most</span>
              <span className="text-body">
                Votes per moment, from the best and worst park-visit boards.
              </span>
            </figcaption>
            <div className="flex gap-4 text-small">
              {[
                ["best", "Best visit"],
                ["worst", "Worst visit"],
              ].map(([k, t]) => (
                <span key={k} className="flex items-center gap-1.5">
                  <span
                    className="w-3 h-3 rounded-[2px]"
                    style={{ background: BOARD[k] }}
                  />
                  {t}
                </span>
              ))}
            </div>
            <ul className="list-none m-0 p-0 flex flex-col gap-1.5">
              {VOTES.map(([m, stage, board, v]) => (
                <li
                  key={m}
                  className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] sm:grid-cols-[230px_minmax(0,1fr)] items-center gap-3 text-small"
                  title={`${m} (${board} visit, ${stage}): ${v} vote${
                    v > 1 ? "s" : ""
                  }`}
                >
                  <span className="leading-[1.25]">
                    {m} <span className="opacity-70">· {stage}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span
                      className="h-3.5 rounded-r-[4px]"
                      style={{
                        width: `${(v / voteMax) * 85}%`,
                        background: BOARD[board],
                      }}
                    />
                    <span>{v}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className={`m-0 mt-2 px-4 py-3 bg-[#21473A]/5 ${box} text-body`}>
              {mapVotes} of {voteTotal} votes (
              {Math.round((mapVotes / voteTotal) * 100)}%) went to how easy the
              map is to read. The most-voted worst moment, &ldquo;locals
              don&apos;t recommend it&rdquo;, happens before anyone arrives.
            </p>
          </figure>

          {/* 2. Themes */}
          <figure className="m-0 flex flex-col gap-3">
            <figcaption className="flex flex-col gap-1">
              <span className="label">2 · What a good visit is made of</span>
              <span className="text-body">
                The 30 best-visit notes grouped by theme: how often a theme came
                up, and how many votes it got.
              </span>
            </figcaption>
            <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-small items-center">
              <span />
              <span className="label opacity-70">Notes</span>
              <span className="label opacity-70">Votes</span>
              {THEMES.map(([t, n, v]) => (
                <Fragment key={t}>
                  <span className="leading-[1.25]">{t}</span>
                  <span
                    className="flex items-center gap-2"
                    title={`${t}: ${n} notes`}
                  >
                    <span
                      className="h-3.5 rounded-r-[4px] bg-[#21473A]"
                      style={{ width: `${(n / themeMax) * 80}%` }}
                    />
                    {n}
                  </span>
                  <span
                    className="flex items-center gap-2"
                    title={`${t}: ${v} votes`}
                  >
                    <span
                      className="h-3.5 rounded-r-[4px] bg-[#6A51A2]"
                      style={{ width: `${(v / themeMax) * 80}%` }}
                    />
                    {v}
                  </span>
                </Fragment>
              ))}
            </div>
            <p className={`m-0 mt-2 px-4 py-3 bg-[#21473A]/5 ${box} text-body`}>
              Facilities make up a third of the notes but got 0.3 votes per
              note. Wayfinding notes got 1 vote each, more than any other theme.
              One reading: people expect toilets and water, and the map is what
              they single out.
            </p>
          </figure>

          {/* 3. Budget */}
          <figure className="m-0 flex flex-col gap-3">
            <figcaption className="flex flex-col gap-1">
              <span className="label">3 · How they split a budget</span>
              <span className="text-body">
                Tērvete Investors: €{budgetTotal.toLocaleString("en")} of play
                money across three areas.
              </span>
            </figcaption>
            <ul className="list-none m-0 p-0 flex flex-col gap-1.5">
              {INVESTORS.map(([k, v]) => (
                <li
                  key={k}
                  className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] sm:grid-cols-[230px_minmax(0,1fr)] items-center gap-3 text-small"
                  title={`${k}: €${v}`}
                >
                  <span>{k}</span>
                  <span className="flex items-center gap-2">
                    <span
                      className="h-3.5 rounded-r-[4px] bg-[#21473A]"
                      style={{ width: `${(v / 795) * 75}%` }}
                    />
                    <span className="whitespace-nowrap">
                      €{v} · {((v / budgetTotal) * 100).toFixed(1)}%
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className={`m-0 mt-2 px-4 py-3 bg-[#21473A]/5 ${box} text-body`}>
              The gap between the highest and lowest area is €55, 2.4% of the
              budget. Participants weren&apos;t willing to give up any of the
              three. Storytelling got the least money, yet in Crazy 6s the
              story-based ideas got the best peer ratings.
            </p>
          </figure>

          <p className="m-0 text-small">
            <b>Limits.</b> Six participants, so this is a small,
            non-representative sample. Votes were counted from photos, only the
            top three notes of the worst-visit board were recorded, and the
            themes are our own grouping. We treated the results as hypotheses to
            test further, through online reviews, interviews and the prototype
            test.
          </p>
        </div>
      </Chapter>

      {/* 05 */}
      <Chapter id="personas" n="05" title="Personas">
        <h2 className={h2}>Created three personas, all first-time visitors.</h2>
        <p className="m-0">
          We built the personas from the field trip, the workshop, and
          interviews.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PERSONAS.map((p) => (
            <div
              key={p.name}
              className="bg-[#21473A]/5 border-[1.5px] border-[#21473A] flex flex-col"
            >
              <div
                className="px-4 py-3 flex flex-col gap-0.5"
                style={{ background: p.color, color: "#fff" }}
              >
                <span className="font-bold text-title">
                  {p.name}, {p.age}
                </span>
              </div>
              <div className="px-4 py-4 flex flex-col gap-4 text-body">
                <span>{p.who}</span>
                <div className="flex flex-col gap-1.5">
                  <span className="label font-bold">Wants</span>
                  {p.wants.map((w) => (
                    <span key={w}>+ {w}</span>
                  ))}
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="label font-bold">Pain points</span>
                  {p.pains.map((w) => (
                    <span key={w}>− {w}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Chapter>

      {/* 06 */}
      <Chapter id="today" n="06" title="User journey (as is)">
        <h2 className={h2}>Mapped three user journey maps.</h2>
        <p className="m-0">
          We mapped each persona&apos;s visit stage by stage. You can switch
          between them.
        </p>
        <JourneyMap maps={TODAY} stages={STAGES_TODAY} lastRow="pain" />
        <div className="flex flex-col gap-4">
          <span className="font-bold text-title">
            Three problems kept coming up
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              [
                "story-missed",
                "International visitors",
                "They see the characters, but miss the story.",
                "#D9C8F0",
              ],
              [
                "lost",
                "All visitors",
                "Finding their way is hard. Signs show no time or distance.",
                "#C5E17A",
              ],
              [
                "locals",
                "Locals",
                "A familiar place, with few reasons to come back.",
                "#F2A27A",
              ],
            ].map(([ic, who, t, bg]) => (
              <div
                key={who}
                className="px-4 py-4 flex flex-col gap-2 border-[1.5px] border-[#21473A]"
                style={{ background: bg }}
              >
                <Icon name={ic} className="h-[56px]" />
                <span className="label">{who}</span>
                <span className="font-bold leading-[1.3]">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </Chapter>

      {/* 07 */}
      <Chapter id="question" n="07" title="Our question">
        <p className="m-0 font-bold text-heading leading-[1.35] px-6 py-8 sm:px-10 sm:py-10 bg-[#21473A] text-[#FEFFDA]">
          How might we help{" "}
          <span className="bg-[#E2672F] text-white px-1.5 box-decoration-clone">
            first-time international visitors
          </span>{" "}
          connect with{" "}
          <span className="bg-[#6A51A2] text-white px-1.5 box-decoration-clone">
            Tērvete National Park&apos;s story
          </span>{" "}
          as they{" "}
          <span className="bg-[#1C7F89] text-white px-1.5 box-decoration-clone">
            move through the park
          </span>
          , so they leave with{" "}
          <span className="bg-[#FEFFDA] text-[#21473A] px-1.5 box-decoration-clone">
            a memory worth sharing and a reason to return
          </span>
          ?
        </p>
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-4 text-center text-small sm:text-body">
          <div className="flex flex-col items-center gap-2">
            <Icon name="storytelling" className="h-[60px] sm:h-[100px] max-w-full" />
            <span>Storytelling</span>
          </div>
          <span className="font-bold text-title" aria-hidden="true">
            +
          </span>
          <div className="flex flex-col items-center gap-2">
            <Icon name="navigation" className="h-[60px] sm:h-[100px] max-w-full" />
            <span>Navigation</span>
          </div>
          <span
            className="font-bold text-title text-[#E2672F]"
            aria-hidden="true"
          >
            →
          </span>
          <div className="flex flex-col items-center gap-2">
            <Icon name="journey" className="h-[60px] sm:h-[100px] max-w-full" />
            <span>One journey</span>
          </div>
        </div>
        <p className="m-0">
          We aimed to come up with a solution that will address the two biggest
          problems: not being able to connect with the story and having trouble
          navigating the park.
        </p>
      </Chapter>

      {/* 08 */}
      <Chapter id="solution" n="08" title="Solution" gap="gap-20">
        {/* Overview */}
        <p className="m-0 text-title font-normal max-w-[640px] -mb-8">
          Odiseja - inspired by Homer's epic poem - transforms Sprīdītis&apos;
          story into a walk through the park.
        </p>
        <Block title="How it works">
          <ol className="list-none m-0 p-0 grid grid-cols-2 sm:grid-cols-3 gap-x-12 gap-y-8">
            {[
              [["sticker-book"], "Get the sticker book at the entrance."],
              [
                ["phone", "paper-map"],
                "Select which location/chapter you will go.",
              ],
              [["storytelling"], "Read that place's chapter."],
              [["sticker-post"], "Take its sticker from the post."],
              [["stickers"], "Paste it in the book."],
              [
                null,
                "Repeat at the next place. At the end, visitors learn the story and the book is a souvenir they can keep.",
              ],
            ].flatMap(([icons, t], i) => {
              const step = (
                <li
                  key={t}
                  className="relative flex flex-col items-center text-center gap-2"
                >
                  <div className="flex items-end justify-center gap-1.5 h-[76px]">
                    {icons ? (
                      icons.map((ic) => (
                        <Icon
                          key={ic}
                          name={ic}
                          className="h-[72px] max-w-none"
                        />
                      ))
                    ) : (
                      <LoopArrow />
                    )}
                  </div>
                  <span className="text-body font-semibold leading-none">
                    {icons ? i + 1 : "again"}
                  </span>
                  <span className="text-body leading-[1.4] max-w-[220px]">
                    {t}
                  </span>
                  {/* Curvy arrow to the next step on the same row (3 per row on larger screens) */}
                  {i < 5 && i !== 2 && <Squiggle />}
                </li>
              );
              // Between the rows: one long trail from step 3 back to step 4
              return i === 2 ? [step, <RowTrail key="row-trail" />] : [step];
            })}
          </ol>
        </Block>

        <Block title="Artifacts">
          <ul className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              [
                "sticker-book",
                "Sticker book",
                "Pocket size, tells the story by location and chapter",
                "#sticker-book",
              ],
              [
                "stickers",
                "Stickers",
                "One sticker for each character in the story at its relevant location in the park",
                "#stickers",
              ],
              [
                "sticker-post",
                "Sticker post",
                "Stickers can be collected via dispensers at different zones",
                "#sticker-posts",
              ],
              [
                "phone",
                "Web app",
                "Includes an interactive map of the park",
                "#web-app",
              ],
              ["paper-map", "Paper map", "Foldable, two-sided", "#paper-map"],
            ].map(([ic, t, d, href]) => (
              <li key={t}>
                <a
                  href={href}
                  {...(href.endsWith(".pdf")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className={`no-underline h-full ${box} bg-[#21473A]/5 px-4 py-3 flex items-center gap-4`}
                >
                  <Icon
                    name={ic}
                    className="h-[52px] w-[56px] max-w-none shrink-0"
                  />
                  <span className="flex flex-col">
                    <span className="font-bold">{t}</span>
                    <span className="text-small leading-[1.4]">{d}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Block>

        {/* Sticker book */}
        <Block id="sticker-book" title="The sticker book">
          <Concept
            src={`${IMG}/concept-book.jpg`}
            alt="A child holding the sticker book open at chapters 10 and 11"
            ratio="aspect-[16/9]"
          />
          <p className="m-0">
            A pocket-sized book with twelve chapters, short enough to read on
            the trail. Each page gives its place&apos;s number on the park map,
            leaves an empty shape for the chapter&apos;s sticker.
          </p>
        </Block>

        {/* Stickers */}
        <Block id="stickers" title="The stickers">
          <p className="m-0">
            One character from the story for each chapter. Each sticker fits the
            empty shape waiting for it in the book, and you can only get it at
            its place in the park.
          </p>
          <div className="flex flex-col gap-3">
            <ul className="list-none m-0 p-0 grid grid-cols-3 sm:grid-cols-6 gap-3">
              {STICKER_PICK.map((i) => (
                <li
                  key={i}
                  className="flex flex-col items-center gap-1.5 text-center"
                >
                  <div className="h-[72px] flex items-end">
                    <img
                      src={`${IMG}/stickers/${CHARACTERS[i][0]}.webp`}
                      alt={`Sticker: ${CHARACTERS[i][1]}`}
                      loading="lazy"
                      className="max-h-[72px] max-w-[84px] object-contain block"
                    />
                  </div>
                  <span className="text-small">{CHARACTERS[i][1]}</span>
                  <span className="flex items-center gap-1 text-small opacity-70">
                    <span className="w-5 h-5 rounded-full bg-[#21473A] text-[#FEFFDA] grid place-items-center text-small leading-none">
                      {CHAPTERS[i][2]}
                    </span>
                    {CHAPTERS[i][1]}
                  </span>
                </li>
              ))}
            </ul>
            <span className="text-small">
              Six of the twelve, each with the number and place where you find
              it.
            </span>
          </div>
        </Block>

        {/* Sticker posts */}
        <Block id="sticker-posts" title="The sticker posts">
          <p className="m-0">
            We designed two versions of the post and let the park choose. Each
            has trade-offs.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              [
                "A · Mechanical",
                "concept-post-crank",
                "Turn the crank, a sticker comes out.",
                [
                  "No power, works anywhere",
                  "Could be 3D printed",
                  "Lower cost",
                ],
                ["One visitor can empty it", "Staff must check stock"],
              ],
              [
                "B · Electronic",
                "concept-post-scan",
                "Scan the book's barcode, a sticker comes out.",
                ["Only for book owners", "Alerts staff when low"],
                [
                  "Needs power at every stop",
                  "Hard in the deep forest",
                  "Higher cost",
                ],
              ],
            ].map(([t, img, d, pros, cons]) => (
              <div key={t} className="flex flex-col gap-3">
                <Concept
                  src={`${IMG}/${img}.jpg`}
                  alt={`Sticker post, ${t}`}
                  ratio="aspect-[4/3]"
                />
                <span className="font-bold text-title">{t}</span>
                <span className="text-body">{d}</span>
                <ul className="list-none m-0 p-0 flex flex-col gap-1.5 text-body">
                  {pros.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span
                        className="w-5 h-5 rounded-full bg-[#3C8C55] text-white grid place-items-center text-small leading-none shrink-0"
                        aria-label="Plus"
                      >
                        +
                      </span>
                      {x}
                    </li>
                  ))}
                  {cons.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span
                        className="w-5 h-5 rounded-full bg-[#E2672F] text-white grid place-items-center text-small leading-none shrink-0"
                        aria-label="Minus"
                      >
                        −
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div
            className={`flex flex-col gap-4 p-6 sm:p-8 bg-[#21473A]/5 ${box}`}
          >
            <Pill className={`self-start border ${line}`}>
              Modelled, not printed yet
            </Pill>
            <p className="m-0 text-body">
              We modelled version A. Every part is generated from one Python
              script, so sizes can change, and it fits a 150 mm printer bed.
            </p>
            <div className="grid grid-cols-2 gap-5 mx-auto mt-2 max-w-[640px]">
              <img
                src={`${IMG}/dispenser-open.jpg`}
                alt="3D render of the crank sticker post, open"
                loading="lazy"
                className="w-full aspect-[1.26/1] object-contain block mix-blend-multiply"
              />
              <img
                src={`${IMG}/dispenser-section.jpg`}
                alt="Cross-section of the crank sticker post"
                loading="lazy"
                className="w-full aspect-[1.35/1] object-contain block mix-blend-multiply"
              />
            </div>
          </div>
        </Block>

        {/* App */}
        <Block id="web-app" title="The web app">
          <p className="m-0">
            We vibe-coded the web app with Claude. It&apos;s an interactive map
            of the park: users tap a place to read its part of the story and get
            directions there, or pick a ready-made route by how much time they
            have.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-[296px_minmax(0,1fr)] gap-8 items-center">
            <div className="flex flex-col items-center gap-3">
              {/* The app is drawn at a real phone size (390 × 844) and scaled down, so it fits without scrolling. */}
              <div className="w-[296px] h-[621px] rounded-[36px] border-[8px] border-[#21473A] bg-[#21473A] overflow-hidden shadow-[8px_8px_0_#C5E17A]">
                <div className="w-[280px] h-[605px] overflow-hidden rounded-[28px] bg-white">
                  <iframe
                    src={APP_URL}
                    title="The ODISEJA web app, live"
                    loading="lazy"
                    className="border-0 block origin-top-left"
                    style={{
                      width: 390,
                      height: 844,
                      transform: "scale(0.7179)",
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <span className="font-bold text-title">👈🏻 Live. Tap around.</span>
              <dl className={`m-0 flex flex-col border-t-[1.5px] ${line}`}>
                {[
                  [
                    "Map",
                    "Explore all the locations in the park, get directions, arrival estimates, etc.",
                  ],
                  [
                    "Story",
                    "Read all chapters in the story, and which ones you've visited.",
                  ],
                  [
                    "Routes",
                    "Ready-made routes - customizable, or plan your own by time and group.",
                  ],
                  [
                    "More",
                    "Prices, hours, getting here, staying over. Your visit so far.",
                  ],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className={`grid grid-cols-[72px_minmax(0,1fr)] gap-3 py-3 border-b border-dashed ${line}`}
                  >
                    <dt className="font-bold">{k}</dt>
                    <dd className="m-0 text-body">{v}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={APP_URL}
                target="_blank"
                rel="noreferrer"
                className="self-start no-underline px-4 py-2 hover:underline"
                style={{ background: "#21473A", color: "#FEFFDA" }}
              >
                Open it in a new tab ↗
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-3 mt-10">
            <span className="font-bold text-title">How we made decisions</span>
            <ol
              className={`list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 gap-x-6 border-t-[1.5px] ${line}`}
            >
              {APP_DECISIONS.map((d) => (
                <li
                  key={d.title}
                  className={`py-3 border-b border-dashed ${line} flex flex-col gap-1`}
                >
                  <span className="font-bold leading-[1.3]">{d.title}</span>
                  <span className="text-small leading-[1.5]">
                    {d.why} <span className="opacity-60">({d.from})</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Block>

        {/* Paper map */}
        <Block id="paper-map" title="The paper map">
          <Concept
            src={`${IMG}/concept-trail-map.jpg`}
            alt="A family reading the paper trail map in the forest"
            ratio="aspect-[16/9]"
          />
          <p className="m-0">
            Two sides: one for finding your way, with facilities and walking
            times, and one for the story. It&apos;s for people who&apos;d rather
            not use their phone.
          </p>
        </Block>

        {/* After the visit */}
        <Block title="After the visit">
          <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6 items-center">
            <p className="m-0">
              The book goes home with you. The stickers you collected show where
              you&apos;ve been, and the empty shapes show what&apos;s left,
              which is a reason to come back. New editions would give locals
              something new to find.
            </p>
            <Concept
              src={`${IMG}/concept-home.jpg`}
              alt="A boy reading the sticker book at home on the sofa"
              ratio="aspect-[8/9]"
            />
          </div>
        </Block>
      </Chapter>

      {/* 09 */}
      <Chapter id="journey-solution" n="09" title="User journey (solution)">
        <h2 className={h2}>Olaf&apos;s day, with Odiseja.</h2>
        <p className="m-0">
          Back to Olaf, with the same three kids and two hours. In his as-is
          journey, the lowest point was −2, deep in the forest. In this version
          it doesn&apos;t drop below happy, and the day ends with a plan to come
          back.
        </p>
        <JourneyMap
          maps={FUTURE}
          lastRow="channels"
          caption="Future-state journey map. It's our hypothesis, partly checked in the prototype test; GPS wayfinding and the photobooth are untested."
        />
      </Chapter>

      {/* 10 */}
      <Chapter id="test" n="10" title="Prototype test">
        <h2 className={h2}>We tested the whole service in one room.</h2>
        <p className="m-0">
          We set up a 12 × 5 m room with five colour zones, each with a sticker
          post and signs. Visitors walked a route with the web app, a paper
          sticker book and the two-sided map.
        </p>
        <Stats
          items={[
            ["12", "testers: 5 adults, 3 parents, 4 kids"],
            ["5", "sessions"],
            ["5", "colour zones"],
            ["1 Dec", "2026"],
          ]}
        />
        <div className="grid grid-cols-6 gap-3">
          {[
            [
              "test-dispenser",
              "Two kids at a sticker post, a parent behind them with the app",
              "col-span-6 sm:col-span-3 sm:row-span-2",
              "aspect-[3/4]",
            ],
            [
              "test-book",
              "A girl putting a sticker into her book",
              "col-span-6 sm:col-span-3",
              "aspect-[4/3]",
            ],
            [
              "test-adult",
              "An adult tester with the phone and the book at a sticker post",
              "col-span-6 sm:col-span-3",
              "aspect-[4/3]",
            ],
            [
              "test-parent",
              "A parent kneeling to read the book with her daughter",
              "col-span-3 sm:col-span-2",
              "aspect-[3/4]",
            ],
            [
              "test-app",
              "The web app on a tester's phone",
              "col-span-3 sm:col-span-2",
              "aspect-[3/4]",
            ],
            [
              "test-welcome",
              "The welcome banner with the QR code at the start of the test",
              "col-span-6 sm:col-span-2",
              "aspect-[3/4] object-[88%_50%]",
            ],
          ].map(([f, alt, span, ratio]) => (
            <img
              key={f}
              src={`${IMG}/${f}.jpg`}
              alt={alt}
              loading="lazy"
              className={`${frame} ${ratio} ${span} h-full`}
            />
          ))}
        </div>
        <span className="text-small -mt-4">
          Photos from the test, 1 December 2026.
        </span>
        <div className="flex flex-col gap-3">
          <span className="font-bold text-title">What we wanted to know</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              [
                "Story on the move",
                "Can a route tell Sprīdītis' story, stop by stop?",
              ],
              ["Digital plus paper", "Do the app and the book work together?"],
              [
                "A reason to return",
                "Do stickers and “% of park explored” make people want to come back?",
              ],
              ["Worth paying for", "Would visitors pay €2–5 for the book?"],
            ].map(([t, d]) => (
              <div key={t} className={`${box} px-4 py-3`}>
                <div className="font-bold">{t}</div>
                <div className="text-body">{d}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-bold text-title">
            The roles split by themselves
          </span>
          <div className="grid grid-cols-2 border-[1.5px] border-[#21473A]">
            <div className="p-5 flex flex-col gap-2 border-r-[1.5px] border-[#21473A] bg-[#21473A]/5">
              <Icon name="phone" className="h-[52px]" />
              <span className="font-bold">Parents carry the phone</span>
              <span className="text-body">
                Plan, find the way, check the time.
              </span>
            </div>
            <div className="p-5 flex flex-col gap-2 bg-[#C5E17A]">
              <Icon name="sticker-book" className="h-[52px]" />
              <span className="font-bold">Kids carry the book</span>
              <span className="text-body">
                Run ahead to the next sticker, no screen.
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <span className="font-bold text-title">What testers said</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-6">
            {EVIDENCE.map(([q, who, tone], i) => (
              <figure
                key={q}
                className={`m-0 flex flex-col gap-2 ${i % 2 ? "sm:mt-6" : ""}`}
              >
                <blockquote
                  className="m-0 px-4 py-3.5 border-[1.5px] border-[#21473A] text-body shadow-[4px_4px_0_#21473A]"
                  style={{
                    background: {
                      lime: "#C5E17A",
                      cream: "#FFFFF0",
                      lilac: "#D9C8F0",
                    }[tone],
                  }}
                >
                  {q.startsWith("\u201c") ? q : `\u201c${q}\u201d`}
                </blockquote>
                <figcaption className="label pl-1">{who}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-bold text-title">
            What we changed, and what we couldn&apos;t test
          </span>
          <ul
            className={`list-none m-0 p-0 flex flex-col border-t-[1.5px] ${line}`}
          >
            {[
              [
                "Changed",
                "The app now opens on the map. Planning first confused people who didn't know the park yet.",
              ],
              [
                "Changed",
                "Bigger text and fewer words in the book, after a 6-year-old struggled to read it.",
              ],
              [
                "Open",
                "Navigation in a real forest. Testers could always see the next station, so GPS wasn't tested.",
              ],
              [
                "Open",
                "Price. Families with three or more kids found a per-child book too much.",
              ],
            ].map(([k, t]) => (
              <li
                key={t}
                className={`py-3 border-b border-dashed ${line} flex gap-3 items-baseline`}
              >
                <Pill
                  className={`shrink-0 w-[72px] text-center ${
                    k === "Changed"
                      ? "bg-[#21473A] text-[#FEFFDA]"
                      : `border ${line}`
                  }`}
                >
                  {k}
                </Pill>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </Chapter>

      {/* 11 */}
      <Chapter id="next" n="11" title="What's next">
        <h2 className={h2}>A step-by-step rollout.</h2>
        <p className="m-0">
          We suggested starting small and only moving on when the step before it
          has worked.
        </p>
        <ol className={`list-none m-0 p-0 border-t-[1.5px] ${line}`}>
          {ROADMAP.map(([when, name, what, proof], i) => (
            <li
              key={when}
              className={`grid grid-cols-[80px_minmax(0,1fr)] gap-4 py-4 border-b border-dashed ${line}`}
            >
              <span
                className="font-londrina font-black text-[30px] leading-none"
                style={{
                  opacity:
                    0.45 + (0.55 * (ROADMAP.length - i)) / ROADMAP.length,
                }}
              >
                {when}
              </span>
              <span className="flex flex-col gap-0.5">
                <span>
                  <b>{name}</b> · {what}
                </span>
                {proof && <span className="text-body">{proof}</span>}
              </span>
            </li>
          ))}
        </ol>
        <Concept
          src={`${IMG}/seasonal-books.jpg`}
          alt="Ten sticker book covers for seasonal and character editions"
          ratio="aspect-[16/9]"
        >
          Seasonal and character editions would give visitors a new book to come
          back for.
        </Concept>
      </Chapter>

      {/* Credits */}
      <section
        className={`flex flex-col gap-8 border-t-[1.5px] border-dashed ${line} pt-10`}
      >
        <div className="flex flex-col gap-3">
          <span className={label}>What I did</span>
          <p className={`m-0 bg-[#21473A]/5 ${box} px-5 py-4`}>
            I took part in every stage of the project: the field trip, the
            workshop, the personas and journey maps, the concept, the prototype
            and its test, the web app and the final pitch.
          </p>
        </div>
        <div className="flex flex-col gap-3 text-body">
          <span className={label}>Made by</span>
          <span>
            Ayşenur Onaran, Isabela Novaes Silva, Khalid Elwaleed, Ozioma Sarah
            Eze and Pratika Chhajed, for LVM Nature Park Tērvete. SDSI, 2026.
          </span>
        </div>
        <div className="flex flex-wrap gap-3 text-body">
          <a
            href={ZINE_URL}
            target="_blank"
            rel="noreferrer"
            className={`no-underline px-4 py-2 ${box}`}
          >
            Read the zine (PDF) ↗
          </a>
          <a
            href={APP_URL}
            target="_blank"
            rel="noreferrer"
            className={`no-underline px-4 py-2 ${box}`}
          >
            Try the app ↗
          </a>
        </div>
      </section>
    </>
  );
}
