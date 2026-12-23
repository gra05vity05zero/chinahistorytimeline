import Link from "next/link";
import { ERAS, ERA_ALIASES, COLORS, SITE_NAME, getEraFigures, buildOpenGraph, buildTwitter, displayPeriod } from "@/lib/data";
import { SealMark, MiscLinksSection } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";
import Breadcrumbs from "@/components/Breadcrumbs";
import { personSlug, stripRuby } from "@/lib/constants";
import { bilingualAlternates } from "@/lib/en";

// 解説文の最初の一文だけを取り出して簡素な説明にする
function shortDescription(text) {
  if (!text) return "";
  const idx = text.indexOf("。");
  return idx >= 0 ? text.slice(0, idx + 1) : text;
}

// ページ上部の「よく読まれる人物」（データにいない人物は飛ばす）。
// 配列は別名で、データ側の名前で表示する（則天武后はデータ上「武則天」）
const POPULAR_NAMES = ["始皇帝", "項羽", "劉邦", "曹操", "劉備", "諸葛亮", ["則天武后", "武則天"], "楊貴妃", "チンギス・ハン", "朱元璋", "西太后", "溥儀"];

const ROWS = ERAS.map((era) => ({ era, people: getEraFigures(era).filter((p) => p.bio) }));
const TOTAL = ROWS.reduce((n, r) => n + r.people.length, 0);
const personHref = (p) => `/people/${p.eraId}/${encodeURIComponent(personSlug(p.name))}`;

const title = `中国史の人物事典｜時代別に全${TOTAL}人を紹介`;
const fullTitle = `${title} | ${SITE_NAME}`;
const description = `中国史に登場する人物を、新石器文化から現代まで時代別に紹介する人物事典。始皇帝・曹操・諸葛亮・則天武后・西太后など全${TOTAL}人の生涯と、関わった出来事をまとめています。`;

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/people", "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: "/people" }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

const serif = { fontFamily: "var(--font-serif), serif" };

export default function PeopleIndexPage() {
  const all = ROWS.flatMap((r) => r.people);
  const popular = POPULAR_NAMES.map((names) => all.find((p) => [names].flat().includes(personSlug(p.name)))).filter(Boolean);

  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <div className="max-w-2xl mx-auto px-6 py-10">
        <Breadcrumbs
          items={[
            { name: "ホーム", href: "/" },
            { name: "人物事典", href: "/people" },
          ]}
        />
        <h1 style={{ ...serif, fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>中国史の人物事典</h1>
        <p style={{ fontSize: 13.5, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 20 }}>
          新石器文化から現代まで、中国史に登場する{TOTAL}人を時代ごとにまとめています。名前を選ぶと、生涯・生涯年表と、その人物が関わった出来事を読めます。
        </p>

        {/* 時代ジャンプ（スマホでは横スクロール） */}
        <nav aria-label="時代を選ぶ" className="mb-6">
          <div style={{ ...serif, fontSize: 12, color: COLORS.goldText, marginBottom: 6 }}>時代から探す</div>
          <ul className="flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible" style={{ WebkitOverflowScrolling: "touch" }}>
            {ROWS.map(({ era }) => (
              <li key={era.id} className="shrink-0">
                <a
                  href={`#era-${era.id}`}
                  className="inline-flex items-center px-3 py-1.5 whitespace-nowrap hover:opacity-80"
                  style={{ fontSize: 12.5, color: COLORS.ink, backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" }}
                >
                  {stripRuby(era.name)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {popular.length > 0 && (
          <div className="mb-8 px-4 py-3" style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", borderLeft: `3px solid ${COLORS.vermilion}` }}>
            <div style={{ ...serif, fontSize: 13, fontWeight: 700, color: COLORS.vermilion, marginBottom: 6 }}>よく読まれる人物</div>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5" style={{ fontSize: 13.5 }}>
              {popular.map((p) => (
                <li key={p.id}>
                  <Link href={personHref(p)} style={{ ...serif, color: COLORS.ink, fontWeight: 600, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                    {personSlug(p.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-col gap-6">
          {ROWS.map(({ era, people }) => (
            <section key={era.id} aria-labelledby={`era-${era.id}`} style={{ scrollMarginTop: 16 }}>
              <div className="flex items-center gap-3 px-4 py-3" style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" }}>
                <SealMark char={era.seal} />
                <div className="flex-1 min-w-0">
                  <h2 id={`era-${era.id}`} style={{ ...serif, fontSize: 15, fontWeight: 700, color: COLORS.ink, scrollMarginTop: 16 }}>
                    <RubyText text={era.name} />
                    {ERA_ALIASES[era.id] && (
                      <span style={{ fontSize: 12, color: COLORS.inkSoft, fontWeight: 400, marginLeft: 6 }}>
                        （<RubyText text={ERA_ALIASES[era.id]} />）
                      </span>
                    )}
                  </h2>
                  <div style={{ ...serif, fontSize: 12, color: COLORS.goldText }}>
                    <RubyText text={displayPeriod(era.period)} />
                  </div>
                </div>
                <div style={{ fontSize: 12, color: COLORS.inkSoft, whiteSpace: "nowrap" }}>{people.length}人</div>
              </div>
              {people.length > 0 && (
                <ul style={{ borderLeft: "1px solid #DCD3B8", borderRight: "1px solid #DCD3B8", backgroundColor: "#fff" }}>
                  {people.map((person) => (
                    <li key={person.id} style={{ borderTop: "1px solid #EFE7D0" }}>
                      <Link href={personHref(person)} className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3 px-4 py-2">
                        <span className="shrink-0 sm:w-36" style={{ ...serif, fontSize: 13.5, fontWeight: 700, color: COLORS.ink }}>
                          <RubyText text={person.name} />
                        </span>
                        <span style={{ fontSize: 12, lineHeight: 1.8, color: COLORS.inkSoft }}>
                          <RubyText text={shortDescription(person.description)} />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <Link
                href={`/people/${era.id}`}
                className="flex justify-end px-4 py-2"
                style={{ fontSize: 12.5, color: COLORS.vermilion, border: "1px solid #DCD3B8", borderTop: people.length > 0 ? "1px solid #EFE7D0" : "none", backgroundColor: "#fff" }}
              >
                <span>
                  <RubyText text={era.name} />の人物をくわしく見る →
                </span>
              </Link>
            </section>
          ))}
        </div>

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
