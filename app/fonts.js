import localFont from "next/font/local";

// Courier Prime, Caveat and Londrina Solid are self-hosted through @fontsource
// (imported in layout.js), so the build never has to reach Google Fonts.
// Aysenur Hand is Ayşenur's own handwriting font.
export const hand = localFont({
  src: [
    { path: "./fonts/AysenurHand-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/AysenurHand-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--ff-hand",
  display: "swap",
});

export const fontVars = hand.variable;
