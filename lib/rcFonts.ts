import { Inter, Libre_Baskerville } from "next/font/google";

// rachelchen.tech/projects type: Libre Baskerville heads, a plain grotesk for
// reading. That site reads in TWK Lausanne, a paid Weltkern face; Inter stands
// in until a licence is bought. Pass `rcTheme` to CaseStudyLayout's className.
const rcSerif = Libre_Baskerville({ subsets: ["latin", "latin-ext"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--font-rc-display", display: "swap" });
const rcSans = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-rc-text", display: "swap" });

export const rcTheme = `cs--rc ${rcSerif.variable} ${rcSans.variable}`;
