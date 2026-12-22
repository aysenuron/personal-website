import Link from "next/link";
import { notFound } from "next/navigation";

import apps from "@/app/projects_apps";
import websites from "@/app/projects_websites";
import cc from "@/app/projects_cc";
import research from "@/app/projects_research";
import master from "@/app/projects_master";
import service from "@/app/projects_service";

import { Signature, SiteFooter } from "@/app/components/site/SiteColumn";
import BackToTop from "@/app/components/site/BackToTop";
import TerveteCase from "@/app/components/site/TerveteCase";
import ProjectBody, { sectionsOf } from "@/app/components/site/ProjectBody";
import ChapterNav from "@/app/components/site/ChapterNav";
import CollapsibleAside from "@/app/components/site/CollapsibleAside";
import { entries, pagedEntries } from "@/app/data/index";

const allProjects = [...apps, ...websites, ...cc, ...research, ...master, ...service];

// Only selected work has a detail page; any other project URL is a 404.
export const dynamicParams = false;

const hasPage = (p) => pagedEntries.some((e) => e.slug === p.slug);

export async function generateStaticParams() {
  return allProjects.filter(hasPage).map((p) => ({ type: p.type, slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = allProjects.find((x) => x.slug === slug);
  if (!p) return { title: "Project not found" };
  return { title: `${p.title} – Ayşenur Onaran`, description: p.description };
}

function Facts({ project }) {
  const rows =
    project.facts ||
    [
      ["Role", project.role],
      ["Time", project.time],
      ["Tools", project.toolNames?.length ? project.toolNames.join(", ") : null],
      ["Notes", project.extraInfo],
    ].filter(([, v]) => v);
  return (
    <dl className="m-0 flex flex-col gap-3.5">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className="text-muted">{k}</dt>
          <dd className="m-0">
            {String(v).startsWith("[") ? <span className="bg-hl px-1">{v}</span> : v}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default async function ProjectPage({ params }) {
  const { type, slug } = await params;
  const project = allProjects.find((p) => p.slug === slug && p.type === type);
  if (!project || !hasPage(project)) notFound();

  const entry = entries.find((e) => e.slug === slug);
  const i = pagedEntries.findIndex((e) => e.slug === slug);
  const next = pagedEntries[(i + 1) % pagedEntries.length];
  const isTervete = project.custom === "tervete";
  const theme = project.theme || { bg: "#FFFFFF", ink: "#111111" };
  const chapters = project.chapters || sectionsOf(project);
  const year = entry?.year || project.time;

  const links = [
    [project.webLink, "Visit the site"],
    [project.githubLink, "Code on GitHub"],
    [project.researchLink, project.type === "master-thesis" ? "Read the whole thesis" : "Read more"],
    ...(project.links || []),
  ].filter(([href]) => href);

  const block = "border-t border-dashed border-ink py-4";

  return (
    <div className="site flex flex-col lg:flex-row lg:items-stretch gap-14 lg:gap-12 px-6 sm:px-10 pt-10 pb-10 lg:pb-0 min-h-screen lg:h-screen lg:overflow-hidden">
      {/* Left: signature and the project's details */}
      <CollapsibleAside>
        <Signature />
        <div className={`flex flex-col gap-1.5 ${block}`}>
          <span className="label flex items-center gap-1.5">
            {entry?.selected && (
              <span className="inline-block w-[9px] h-[9px] bg-hl border border-ink" aria-hidden="true" />
            )}
            {entry?.selected ? "Selected · " : ""}
            {year}
          </span>
          <span className="font-bold text-title">{project.title}</span>
        </div>
        <div className={block}>
          <Facts project={project} />
        </div>
        <div className={`flex flex-col gap-1 ${block} border-b`}>
          <Link href="/" className="self-start">
            ← all projects
          </Link>
          {next && next.slug !== slug && (
            <Link href={next.href} className="self-start">
              next: {next.title} →
            </Link>
          )}
        </div>
        <SiteFooter className="hidden lg:block" />
      </CollapsibleAside>

      {/* Middle: the project itself. On large screens only this column scrolls. */}
      <main
        data-scroll-panel
        className="flex-1 min-w-0 -mx-6 sm:-mx-10 lg:mx-0 border-y lg:border border-dashed border-ink lg:border-b-0 lg:overflow-y-auto scroll-smooth"
        style={{ background: theme.bg, color: theme.ink }}
      >
        <div className="lg:sticky lg:top-0 z-10 flex flex-wrap justify-between items-center gap-4 px-6 py-[26px] border-b border-dashed border-ink bg-white text-ink text-small">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2">
            <Link href="/">Projects</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-muted">
              {project.title}
            </span>
          </nav>
          {isTervete && (
            <a href="#solution" className="jump no-hl no-underline font-hand text-[16px] leading-[1.2]">
              <span className="txt">Jump to solution</span> <span className="arr">↓</span>
            </a>
          )}
        </div>
        <div className="px-5 sm:px-8 xl:px-10 pt-10 pb-16 flex flex-col gap-24 xl:gap-[136px] text-body">
          {isTervete ? <TerveteCase /> : <ProjectBody project={project} links={links} />}
        </div>
      </main>

      {/* Phones: the footer moves below the project, and a back-to-top button appears */}
      <SiteFooter className="lg:hidden -mt-10" />
      <BackToTop bg={theme.ink} ink={theme.bg} />

      {/* Right: the project's chapters */}
      {chapters.length > 0 && (
        <aside className="hidden lg:flex lg:w-[200px] lg:shrink-0 lg:overflow-y-auto lg:pb-10 flex-col text-body">
          <span className="label pb-4">On this page</span>
          <ChapterNav chapters={chapters} links={project.navLinks} />
        </aside>
      )}
    </div>
  );
}
