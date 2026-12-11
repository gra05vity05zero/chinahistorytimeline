import Link from "next/link";
import { ERAS, SITE_NAME, SITE_URL, buildOpenGraph, buildTwitter } from "@/lib/data";
import { bilingualAlternates } from "@/lib/en";
import { SECONDARY_SOURCES, authorship } from "@/lib/site";
import { ERA_SOURCE_NOTES, workOf } from "@/lib/eraSources";
import { InfoPage, InfoSection, infoLink } from "@/components/InfoPage";
import { RubyText } from "@/components/Ruby";
import { COLORS } from "@/lib/constants";

const title = "主な参考文献";
const fullTitle = `${title} | ${SITE_NAME}`;
const description = "「中国五千年史」で参照している主な史料（正史などの一次史料）の一覧です。";
const PATH = "/sources";

export const metadata = {
  title: { absolute: fullTitle },
  description,
  alternates: bilingualAlternates(PATH, "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: PATH }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

// 史料を最初に出てくる時代の順に並べ、それぞれ使っている時代をまとめる
function primaryWorksInEraOrder() {
  const works = new Map();
  ERAS.forEach((era) =>
    era.sources.primary.forEach((src) => {
      const work = workOf(src);
      if (!works.has(work)) works.set(work, { work, label: src.startsWith("『") ? `『${work}』` : work, entries: [] });
      works.get(work).entries.push({ era, src });
    })
  );
  return [...works.values()];
}

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${PATH}`,
    url: `${SITE_URL}${PATH}`,
    name: fullTitle,
    description,
    inLanguage: "ja",
    ...authorship(null),
  },
];

export default function SourcesPage() {
  const works = primaryWorksInEraOrder();
  const noteEras = ERAS.filter((e) => e.sources.primary.length === 0);
  return (
    <InfoPage title={title} path={PATH} jsonLd={jsonLd}>
      <p style={{ fontSize: 14, lineHeight: 1.9, color: COLORS.inkSoft }}>
        このサイトの記事のもとにしている主な史料です。各時代・人物・記事のページの最後にある「参考文献」には、そのページに関わるものを載せています。史料の扱い方は
        <Link href="/editorial-policy" style={infoLink}>
          編集方針
        </Link>
        をご覧ください。
      </p>

      <InfoSection title="史料（一次史料）">
        <p>正史を中心とした史料を、扱う時代の順に並べています。</p>
        <ol className="flex flex-col" style={{ border: "1px solid #DCD3B8", backgroundColor: "#FBF8F0" }}>
          {works.map((w, i) => (
            <li key={w.work} className="px-4 py-2.5" style={{ borderTop: i === 0 ? "none" : "1px solid #E6DDC4" }}>
              <div style={{ fontFamily: "var(--font-serif), serif", fontSize: 15, fontWeight: 700, color: COLORS.ink }}>{w.label}</div>
              <div style={{ fontSize: 12.5, color: COLORS.inkSoft, lineHeight: 1.8 }}>
                {w.entries.map(({ era, src }, j) => (
                  <span key={era.id}>
                    {j > 0 && "・"}
                    <Link href={`/eras/${era.id}`} style={infoLink}>
                      <RubyText text={era.name} />
                    </Link>
                    {src !== w.label && `（${src.replace(w.label, "")}）`}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
        {noteEras.map((era) => (
          <p key={era.id} style={{ fontSize: 13 }}>
            <Link href={`/eras/${era.id}`} style={infoLink}>
              <RubyText text={era.name} />
            </Link>
            ：{ERA_SOURCE_NOTES[era.id].ja}
          </p>
        ))}
      </InfoSection>

      <InfoSection title="概説書・研究書">
        {SECONDARY_SOURCES.length > 0 ? (
          <ul className="flex flex-col gap-1.5" style={{ listStyle: "disc", paddingLeft: "1.4em" }}>
            {SECONDARY_SOURCES.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        ) : (
          <p>現在、この一覧に掲載している概説書・研究書はありません。</p>
        )}
      </InfoSection>
    </InfoPage>
  );
}
