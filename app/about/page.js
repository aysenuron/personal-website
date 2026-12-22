import Link from "next/link";
import SiteColumn, { SiteColumnEnd } from "../components/site/SiteColumn";

export const metadata = {
  title: "About – Ayşenur Onaran",
};

const timeline = [
  ["2026–present", "MA Service Design Strategies and Innovations (Erasmus Mundus, full scholarship), Art Academy of Latvia, Estonian Academy of Arts, University of Lapland."],
  ["2022–present", "Digital Designer and Web Developer, Elevate Health Technologies, Houston, TX (remote)."],
  ["2022–present", "Freelance UX/UI design and web development."],
  ["2023", "Talk, “There Used to Be a Movie Theater Here”, Baltic Sea Region Film History Conference, Vilnius."],
  ["2023", "Researcher and designer, Neighborhood Kulturpark, Good Design Biennial İzmir."],
  ["2021", "Researcher and designer, There Used to Be a Movie Theater Here, Goethe-Institut funded."],
  ["2020", <>Editorial and research support (informal), <i>Commoning the City</i>, Routledge.</>],
  ["2019–2022", "Master of Architecture, Middle East Technical University, Ankara."],
  ["2014–2019", "Bachelor of Architecture, İzmir University of Economics."],
];

export default function About() {
  return (
    <div className="site flex flex-col lg:flex-row lg:items-start gap-12 px-6 sm:px-9 pt-9 pb-14 min-h-screen">
      <SiteColumn active="About" />
      <main className="flex-1 min-w-0 flex flex-col gap-14">
        <h1 className="sr-only">About</h1>
        {/* Name and email run across the top; below, the photo and the text sit side by side and start on the same line. */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,420px)_minmax(0,1fr)] gap-x-8 gap-y-4 items-start">
          <p className="m-0 font-bold border-b border-dashed border-ink pb-3 md:col-span-2 md:row-start-1">
            Ayşenur Onaran ·{" "}
            <a href="mailto:onaranays@gmail.com">
              onaranays@gmail.com
            </a>
          </p>
          <img
            src="/about/profile.jpg"
            alt="Ayşenur Onaran"
            className="w-full max-w-[420px] aspect-[3/4] object-cover border border-ink block md:col-start-1 md:row-start-2"
          />
          <div className="min-w-0 max-w-[64ch] flex flex-col gap-[18px] md:col-start-2 md:row-start-2">
            <p className="m-0">Hej! I&apos;m Ayşenur, from Turkey, living in Kuldīga, Latvia.</p>
            <p className="m-0">
              I&apos;m a student in the Erasmus Mundus master&apos;s in Service Design Strategies and
              Innovations, run by the Art Academy of Latvia with the Estonian Academy of Arts and the
              University of Lapland. Alongside it, I work as a digital designer and web developer for
              Elevate Health Technologies, a healthcare technology company in Houston, where I&apos;ve
              made the website, the brand and a lot of product material since 2022.
            </p>
            <p className="m-0">
              I trained as an architect. My master&apos;s thesis at METU followed Yukarıköy, a village
              the state rebuilt after the 2017 earthquakes, and how people changed their new houses to
              fit their lives. I&apos;m still interested in that question, now in healthcare: what
              happens when people live inside systems designed for them.
            </p>
            <p className="m-0  border-t border-dashed border-ink pt-[18px]">Before SDSI:</p>
            <p className="m-0">
              I worked on two research-led public projects.{" "}
              <Link href="/projects/research/there-used-to-be-a-movie-theater-here">
                There Used to Be a Movie Theater Here
              </Link>{" "}
              marked the lost cinemas of Buca with stickers, an exhibition and a map, funded by the
              Goethe-Institut.{" "}
              <Link href="/projects/research/neighborhood-kulturpark">Neighborhood Kulturpark</Link> was an
              installation for the Good Design Biennial İzmir. I also taught myself to code, and I make
              small tools and sketches for fun. Those live in <Link href="/play">Play</Link>.
            </p>
          </div>
        </div>

        <section className="flex flex-col gap-3">
          <h2 className="m-0 mb-1.5 text-body font-normal border-b border-dashed border-ink pb-2.5">
            Experience &amp; Education
          </h2>
          {timeline.map(([when, what], i) => (
            <p key={i} className="m-0 pb-3 border-b border-dashed border-ink">
              <b>{when}</b> {what}
            </p>
          ))}
          <a href="/aysenurOnaran-CV.pdf" target="_blank" className="mt-4 self-start">
            View my full CV ↗
          </a>
        </section>
      </main>
      <SiteColumnEnd />
    </div>
  );
}
