"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { COLORS } from "@/lib/constants";
import SiteNav from "@/components/SiteNav";

export function EnSiteTitle({ headingAs: Heading = "div" }) {
  return (
    <>
      <div style={{ fontFamily: "var(--font-serif), serif", fontSize: 12, letterSpacing: "0.3em", color: COLORS.vermilion }}>
        5,000 YEARS OF CHINA
      </div>
      <Heading style={{ fontFamily: "var(--font-serif), serif", fontSize: 32, fontWeight: 900, color: COLORS.ink, marginTop: 6, lineHeight: 1.2 }}>
        <Link href="/en" title="Home" style={{ color: "inherit", textDecoration: "none" }}>
          Chinese History Timeline
        </Link>
      </Heading>
      <p style={{ fontSize: 13, color: COLORS.inkSoft, marginTop: 8 }}>
        From Neolithic villages to the modern state — dynasties, people and events of Chinese history in one timeline.
      </p>
    </>
  );
}

function CompactHeader() {
  return (
    <header className="px-5 py-1 flex flex-wrap items-center justify-between gap-x-3" style={{ backgroundColor: COLORS.paper, borderBottom: `1px solid ${COLORS.mist}` }}>
      <Link
        href="/en"
        title="Home"
        style={{ fontFamily: "var(--font-serif), serif", fontSize: 15, fontWeight: 900, color: COLORS.ink, textDecoration: "none" }}
      >
        Chinese History Timeline
      </Link>
      <SiteNav lang="en" />
    </header>
  );
}

// Shown on every English page except the top page (the timeline renders its own title block).
// A slim bar (site name linking home, links to the timeline, eras, people and search, language switch; two lines on phones) so each page's H1 and opening answer stay near the top.
export default function EnSiteHeader() {
  const pathname = usePathname();
  if (pathname === "/en") return null;
  return <CompactHeader />;
}
