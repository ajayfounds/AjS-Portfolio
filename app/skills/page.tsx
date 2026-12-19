import { rcPage } from "@/lib/rcFonts";
import Skills from "@/components/Skills";

export const metadata = { title: "Skills — Ajay Srivastava" };

export default function SkillsPage() {
  return (
    <div className={rcPage}>
      <Skills />
    </div>
  );
}
