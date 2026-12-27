import type { Metadata } from "next";
import { Inter, Ruwudu, Instrument_Serif } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import localFont from "next/font/local";
import { site } from "@/lib/data";
import Shell from "@/components/Shell";
import "./globals.css";

// Clash Grotesk (Indian Type Foundry, via Fontshare) — carries the small
// uppercase labels/eyebrows/tags across the portfolio.
const clash = localFont({
  src: [
    { path: "./fonts/ClashGrotesk-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ClashGrotesk-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ClashGrotesk-Semibold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/ClashGrotesk-Bold.woff2", weight: "700", style: "normal" }
  ],
  variable: "--font-clash-face",
  display: "swap"
});

// Inter as one variable font (all weights 100–900). Asking Google for fixed
// weights sometimes returns extensionless /l/font?kit= files, which crash
// next/font's loader at build time; the variable font always comes as woff2.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

// Ruwudu — used for the intro wordmark + Explore/Skip Intro buttons
// (matches the Figma reference: 24px regular, 140% line-height, 0% tracking, #F4F8FF)
const ruwudu = Ruwudu({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-ruwudu",
  display: "swap"
});

// Instrument Serif — the one editorial italic accent
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap"
});

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.statement,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.statement,
    type: "website"
  }
};

const RELOAD_ONCE = `(function(){
  function again(){try{var k="reload-at",n=Date.now();if(!navigator.onLine||n-(+sessionStorage.getItem(k)||0)<60000)return;sessionStorage.setItem(k,n);location.reload()}catch(e){}}
  addEventListener("error",function(e){var t=e.target;if(t&&t.tagName==="SCRIPT"&&/\\/_next\\/static\\//.test(t.src))again()},true);
  addEventListener("unhandledrejection",function(e){if(e.reason&&e.reason.name==="ChunkLoadError")again()});
})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${clash.variable} ${ruwudu.variable} ${GeistSans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* a tab left open across an update asks for code files that are gone, and the page goes blank: reload it, once */}
        <script dangerouslySetInnerHTML={{ __html: RELOAD_ONCE }} />
        {/* hide media until fully loaded; MediaReady reveals it */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.setAttribute('data-mr','')" }} />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
