import SiteColumn, { SiteColumnEnd } from "./components/site/SiteColumn";
import ProjectGrid from "./components/site/ProjectGrid";

export default function Home() {
  return (
    <div className="site flex flex-col lg:flex-row lg:items-start gap-12 px-6 sm:px-9 pt-9 pb-14 min-h-screen">
      <SiteColumn active="Projects" />
      <main className="flex-1 min-w-0">
        <h1 className="sr-only">Projects</h1>
        <ProjectGrid />
      </main>
      <SiteColumnEnd />
    </div>
  );
}
