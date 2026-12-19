import { rcPage } from "@/lib/rcFonts";
import About from "@/components/About";

export const metadata = { title: "About — Ajay Srivastava" };

export default function AboutPage() {
  return (
    <div className={rcPage}>
      <About />
    </div>
  );
}
