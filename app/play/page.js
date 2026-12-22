import SiteColumn, { SiteColumnEnd } from "../components/site/SiteColumn";

export const metadata = {
  title: "Play – Ayşenur Onaran",
};

// p5.js sketches from the old creative-coding page. Later: photography, thermal
// photography, street scanning, crafts, probably as separate groups on this page.
const toys = [
  ["/creative-coding/cc/rotating-circles.mp4", "Rotating circles · p5.js"],
  ["/creative-coding/cc/rotating-squares.mp4", "Rotating squares · p5.js"],
  ["/creative-coding/cc/stardust.mp4", "Stardust · p5.js"],
  ["/creative-coding/cc/dancing-patterns-1.mp4", "Dancing patterns 1 · p5.js"],
  ["/creative-coding/cc/dancing-patterns-2.mp4", "Dancing patterns 2 · p5.js"],
  ["/creative-coding/cc/red-blue-circle.mp4", "Red, blue, circle · p5.js"],
  ["/creative-coding/cc/3-dots.mp4", "3 dots · p5.js"],
  ["/creative-coding/cc/time.mp4", "Time · p5.js"],
  ["/creative-coding/cc/bike.mp4", "Bike · p5.js"],
  ["/creative-coding/cc/pelican-1.mp4", "Pelican 1 · p5.js"],
  ["/creative-coding/cc/pelican-2.mp4", "Pelican 2 · p5.js"],
  ["/creative-coding/cc/pelican-3.mp4", "Pelican 3 · p5.js"],
];

export default function Play() {
  return (
    <div className="site flex flex-col lg:flex-row lg:items-start gap-12 px-6 sm:px-9 pt-9 pb-14 min-h-screen">
      <SiteColumn active="Play" />
      <main className="flex-1 min-w-0 flex flex-col gap-6">
        <div className="flex flex-wrap justify-between gap-4 border-b border-dashed border-ink pb-3">
          <h1 className="m-0 text-body font-bold">Play</h1>
          <span className="text-small">Sketches, scans and things I make for fun.</span>
        </div>
        <div className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(220px,1fr))]">
          {toys.map(([src, caption]) => (
            <figure key={src} className="ent m-0 flex flex-col gap-2">
              <video
                src={src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full aspect-square object-cover border border-ink block bg-[#eee]"
              />
              <figcaption className="text-small">{caption}</figcaption>
            </figure>
          ))}
        </div>
      </main>
      <SiteColumnEnd />
    </div>
  );
}
