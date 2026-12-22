import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import CookieBanner from "./components/CookieBanner";
import { fontVars } from "./fonts";
// Body: Courier Prime (regular only). Headings: Inter Tight semibold.
import "@fontsource/courier-prime/400.css";
import "@fontsource/courier-prime/700.css";
import "@fontsource/inter-tight/600.css";
import "@fontsource/caveat/500.css";
import "@fontsource/londrina-solid/400.css";
import "@fontsource/londrina-solid/900.css";
import "./globals.css";

export const metadata = {
  title: "Ayşenur Onaran",
  description:
    "Designer and researcher, currently thinking a lot about care, and how to design it into everyday tools.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fontVars}>
      <body>
        {children}
        <CookieBanner />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
