import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { COLORS } from "@/lib/constants";
import { SealMark } from "@/components/Shared";
import { SITE_NAME_EN, getPeopleByEraEn, displayPeriodEn, bilingualAlternates } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";

const serif = { fontFamily: "var(--font-serif), serif" };

const ROWS = getPeopleByEraEn();
const TOTAL = ROWS.reduce((n, r) => n + r.people.length, 0);

// "Popular figures" at the top (same people as the Japanese page; anyone missing from the data is skipped)
const POPULAR_JA = ["始皇帝", "項羽", "劉邦", "曹操", "劉備", "諸葛亮", ["則天武后", "武則天"], "楊貴妃", "チンギス・ハン", "朱元璋", "西太后", "溥儀"];

const title = `Who’s Who in Chinese History: ${TOTAL} Figures by Era`;
const description = `A who’s who of Chinese history, from the Neolithic cultures to modern China, arranged by era. The lives of all ${TOTAL} figures — Qin Shi Huang, Cao Cao, Zhuge Liang, Wu Zetian, Empress Dowager Cixi and more — and the events they took part in.`;

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/people", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/people", image: { title: "Who’s Who in Chinese History", seal: "人" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

export default function EnglishPeoplePage() {
  const all = ROWS.flatMap((r) => r.people);
  const popular = POPULAR_JA.map((names) => all.find((p) => [names].flat().includes(p.jaSlug))).filter(Boolean);
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <div className="max-w-2xl mx-auto px-6 py-10">
        <Breadcrumbs
          lang="en"
          items={[
            { name: "Home", href: "/en" },
            { name: "People", href: "/en/people" },
          ]}
        />
        <h1 style={{ ...serif, fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14, lineHeight: 1.3 }}>
          Who’s Who in Chinese History
        </h1>
        <p style={{ fontSize: 14, lineHeight: 1.8, color: COLORS.inkSoft, marginBottom: 20 }}>
          {TOTAL} key figures from every era, with their life and achievements and the events they took part in.
        </p>

        {/* Jump to an era (scrolls sideways on phones) */}
        <nav aria-label="Jump to an era" className="mb-6">
          <div style={{ ...serif, fontSize: 12, color: COLORS.goldText, marginBottom: 6 }}>Browse by era</div>
          <ul className="flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible" style={{ WebkitOverflowScrolling: "touch" }}>
            {ROWS.map(({ era }) => (
              <li key={era.id} className="shrink-0">
                <a
                  href={`#era-${era.id}`}
                  className="inline-flex items-center px-3 py-1.5 whitespace-nowrap hover:opacity-80"
                  style={{ fontSize: 12.5, color: COLORS.ink, backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" }}
                >
                  {era.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {popular.length > 0 && (
          <div className="mb-8 px-4 py-3" style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", borderLeft: `3px solid ${COLORS.vermilion}` }}>
            <div style={{ ...serif, fontSize: 13, fontWeight: 700, color: COLORS.vermilion, marginBottom: 6 }}>Popular figures</div>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5" style={{ fontSize: 13.5 }}>
              {popular.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} style={{ ...serif, color: COLORS.ink, fontWeight: 600, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                    {p.name.replace(/\s*\(.*\)$/, "")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-col gap-6">
          {ROWS.map(({ era, people }) => (
            // id={era.id} is kept for older links such as /en/people#sanguo
            <section key={era.id} id={era.id} aria-labelledby={`era-${era.id}`} style={{ scrollMarginTop: 16 }}>
              <div className="flex items-center gap-3 px-4 py-3" style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" }}>
                <SealMark char={era.seal} />
                <div className="flex-1 min-w-0">
                  <h2 id={`era-${era.id}`} style={{ ...serif, fontSize: 15, fontWeight: 700, color: COLORS.ink, scrollMarginTop: 16 }}>
                    {era.name}
                  </h2>
                  <div style={{ fontSize: 12, color: COLORS.goldText, ...serif }}>{displayPeriodEn(era.period)}</div>
                </div>
                <div style={{ fontSize: 12, color: COLORS.inkSoft, whiteSpace: "nowrap" }}>
                  {people.length} {people.length === 1 ? "person" : "people"}
                </div>
              </div>
              {people.length > 0 && (
                <ul style={{ borderLeft: "1px solid #DCD3B8", borderRight: "1px solid #DCD3B8", backgroundColor: "#fff" }}>
                  {people.map((p) => (
                    <li key={p.slug} style={{ borderTop: "1px solid #EFE7D0" }}>
                      <Link href={p.href} className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3 px-4 py-2">
                        <span className="shrink-0 sm:w-44" style={{ ...serif, fontSize: 13.5, fontWeight: 700, color: COLORS.ink }}>
                          {p.name}
                        </span>
                        <span style={{ fontSize: 12.5, lineHeight: 1.7, color: COLORS.inkSoft }}>{p.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <Link
                href={`/en/eras/${era.id}`}
                className="flex justify-end px-4 py-2"
                style={{ fontSize: 12.5, color: COLORS.vermilion, border: "1px solid #DCD3B8", borderTop: people.length > 0 ? "1px solid #EFE7D0" : "none", backgroundColor: "#fff" }}
              >
                About the {era.name} era →
              </Link>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
