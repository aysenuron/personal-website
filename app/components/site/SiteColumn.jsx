import Link from "next/link";
import ClockWeather from "./ClockWeather";

const NAV = [
  ["Projects", "/"],
  ["Research", "/research"],
  ["Play", "/play"],
  ["About", "/about"],
];

// The handwritten signature, shared by every page so it always sits on one line.
export function Signature() {
  return (
    <Link
      href="/"
      className="sig no-hl font-hand font-semibold text-[22px] leading-[1.1] no-underline self-start whitespace-nowrap mb-6"
    >
      Hello, this is ayşenur
    </Link>
  );
}

// Footer line under the left column: full name and the privacy policy.
export function SiteFooter({ className = "" }) {
  return (
    <p className={`m-0 pt-4 text-small text-muted ${className}`}>
      © {new Date().getFullYear()} Ayşenur Onaran ·{" "}
      <a href="/privacy_policy.pdf" target="_blank" rel="noreferrer">
        Privacy policy
      </a>
    </p>
  );
}

const block = "border-t border-dashed border-ink py-4";

// The clock and the footer line. On large screens they close the left column;
// on phones they move to the end of the page (SiteColumnEnd, placed after <main>).
function ColumnEnd() {
  return (
    <>
      <div className={`${block} border-b`}>
        <ClockWeather />
      </div>
      <SiteFooter />
    </>
  );
}

export function SiteColumnEnd() {
  return (
    <div className="lg:hidden flex flex-col text-body">
      <ColumnEnd />
    </div>
  );
}

// The left column on the home, archive, about, research and toys pages.
// One text size throughout (14px); dashed lines with equal space above and below.
export default function SiteColumn({ active }) {
  return (
    <aside className="flex flex-col w-full lg:w-[300px] lg:shrink-0 text-body">
      <Signature />

      <p className="m-0 pb-4">
        I&apos;m a designer and researcher, currently thinking a lot about care, and how to
        design it into everyday tools.
      </p>

      <nav aria-label="Main" className={`flex flex-col gap-0.5 ${block}`}>
        {NAV.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            aria-current={active === label ? "page" : undefined}
            className={`no-underline self-start px-0.5 -mx-0.5 ${active === label ? "bg-hl" : ""}`}
          >
            → {label}
          </Link>
        ))}
      </nav>

      <div className={`flex flex-col gap-0.5 ${block}`}>
        <span>I am active on:</span>
        <a
          href="https://www.linkedin.com/in/onaranaysenur/"
          target="_blank"
          rel="noreferrer"
          className="self-start"
        >
          ↗ LinkedIn
        </a>
        <a
          href="https://github.com/aysenuron"
          target="_blank"
          rel="noreferrer"
          className="self-start"
        >
          ↗ GitHub
        </a>
      </div>

      <div className="hidden lg:flex flex-col">
        <ColumnEnd />
      </div>
    </aside>
  );
}
