import { rcPage } from "@/lib/rcFonts";
import Playground from "@/components/Playground";

export const metadata = { title: "Playground, my creative room — Ajay Srivastava" };

export default function PlaygroundPage() {
  return (
    <div className={rcPage}>
      <Playground />
    </div>
  );
}
