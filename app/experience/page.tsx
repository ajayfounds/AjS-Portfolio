import { rcPage } from "@/lib/rcFonts";
import Experience from "@/components/Experience";

export const metadata = { title: "Experience — Ajay Srivastava" };

export default function ExperiencePage() {
  return (
    <div className={rcPage}>
      <Experience />
    </div>
  );
}
