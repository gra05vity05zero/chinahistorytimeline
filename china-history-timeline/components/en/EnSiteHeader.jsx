"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { COLORS } from "@/lib/constants";
import LanguageSwitch from "@/components/en/LanguageSwitch";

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
    <header className="px-5 py-2.5 flex items-center justify-between" style={{ backgroundColor: COLORS.paper, borderBottom: `1px solid ${COLORS.mist}` }}>
      <Link
        href="/en"
        title="Home"
        style={{ fontFamily: "var(--font-serif), serif", fontSize: 15, fontWeight: 900, color: COLORS.ink, textDecoration: "none" }}
      >
        Chinese History Timeline
      </Link>
      <nav aria-label="Site menu" className="flex items-center gap-4" style={{ fontSize: 13 }}>
        <Link href="/en/timeline" style={{ color: COLORS.vermilion, fontFamily: "var(--font-serif), serif", fontWeight: 700 }}>
          Timeline
        </Link>
        <LanguageSwitch lang="en" style={{ fontSize: 13 }} />
      </nav>
    </header>
  );
}

// Shown on every English page except the top page (the timeline renders its own title block).
// A one-line bar (site name linking home, a link to the timeline, language switch) so each page's H1 and opening answer stay near the top.
export default function EnSiteHeader() {
  const pathname = usePathname();
  if (pathname === "/en") return null;
  return <CompactHeader />;
}
