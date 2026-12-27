import Image from "next/image";
import { site } from "@/lib/data";

// Who this is, for the widths where the sidebar tucks away behind the Menu tab.
export default function IntroRow() {
  return (
    <div className="irow">
      <Image className="irow__face" src="/face-mark.webp" alt="Ajay Srivastava, drawn as a cartoon face" width={84} height={84} unoptimized />
      <p className="irow__role">
        {site.role}
        <br />
        {site.affiliationShort}
      </p>
      <p className="irow__bio">{site.statement}</p>
    </div>
  );
}
