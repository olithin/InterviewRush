import {
  Baloo_2,
  Comic_Neue,
  Fredoka,
  Inter,
  JetBrains_Mono,
  Nunito,
  Quicksand,
  Space_Grotesk,
  Varela_Round
} from "next/font/google";

/** Per-font subsets (next/font only allows subsets each family actually publishes). */

export const fontInter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap"
});

export const fontSpaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap"
});

export const fontJetBrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap"
});

export const fontVarelaRound = Varela_Round({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-varela-round",
  display: "swap"
});

export const fontQuicksand = Quicksand({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap"
});

// Keep Nunito minimal: broad subsets + italic made next/font crash Netlify builds
// (TypeError: Cannot read properties of null reading '1' while resolving Google metadata).
export const fontNunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-nunito",
  display: "swap",
  fallback: ["system-ui", "sans-serif"]
});

export const fontFredoka = Fredoka({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap"
});

export const fontComicNeue = Comic_Neue({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-comic-neue",
  display: "swap"
});

export const fontBaloo2 = Baloo_2({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-baloo-2",
  display: "swap"
});

/**
 * Loads Appearance-menu families via next/font (embedded at build).
 * Apply the returned classNames on `<html>` so :root/--app-font + html[data-font] see --font-* vars.
 */
export const qaQuestFontVariableClasses = [
  fontInter.variable,
  fontSpaceGrotesk.variable,
  fontJetBrainsMono.variable,
  fontVarelaRound.variable,
  fontQuicksand.variable,
  fontNunito.variable,
  fontFredoka.variable,
  fontComicNeue.variable,
  fontBaloo2.variable
].join(" ");
