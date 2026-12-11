import Link from "next/link";
import { SITE_NAME_EN, bilingualAlternates, findEraEn } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { ERAS, SITE_URL, COLORS } from "@/lib/data";
import { SECONDARY_SOURCES_EN, authorship } from "@/lib/site";
import { ERA_SOURCE_NOTES, SOURCE_WORKS_EN, sourceToEn, workOf } from "@/lib/eraSources";
import { InfoPage, InfoSection, infoLink } from "@/components/InfoPage";

const eraNameEn = (id) => findEraEn(id)?.name ?? id;

const title = "Main References";
const fullTitle = `${title} | ${SITE_NAME_EN}`;
const description = `The main historical sources (the official dynastic histories and other primary sources) used by ${SITE_NAME_EN}.`;
const PATH = "/en/sources";

export const metadata = {
  title: { absolute: fullTitle },
  description,
  alternates: bilingualAlternates("/sources", "en"),
  openGraph: buildOpenGraphEn({ title: fullTitle, description, path: PATH }),
  twitter: buildTwitterEn({ title: fullTitle, description }),
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${PATH}`,
    url: `${SITE_URL}${PATH}`,
    name: fullTitle,
    description,
    inLanguage: "en",
    ...authorship(null, "en"),
  },
];

// "*Shiji* (Records of the Grand Historian)" → <i>Shiji</i> (Records of the Grand Historian)
function WorkTitle({ text }) {
  const parts = text.split(/\*([^*]+)\*/g);
  return <>{parts.map((p, i) => (i % 2 === 1 ? <i key={i}>{p}</i> : p))}</>;
}

function primaryWorksInEraOrder() {
  const works = new Map();
  ERAS.forEach((era) =>
    era.sources.primary.forEach((src) => {
      const work = workOf(src);
      if (!works.has(work)) works.set(work, { work, entries: [] });
      works.get(work).entries.push({ era, src });
    })
  );
  return [...works.values()];
}

export default function EnglishSourcesPage() {
  const works = primaryWorksInEraOrder();
  const noteEras = ERAS.filter((e) => e.sources.primary.length === 0);
  return (
    <InfoPage title={title} path={PATH} lang="en" jsonLd={jsonLd}>
      <p style={{ fontSize: 14, lineHeight: 1.9, color: COLORS.inkSoft }}>
        These are the main sources behind our articles. See our{" "}
        <Link href="/en/editorial-policy" style={infoLink}>
          editorial policy
        </Link>{" "}
        for how we use them.
      </p>

      <InfoSection title="Historical sources (primary sources)">
        <p>Mainly the official dynastic histories, listed in the order of the periods they cover.</p>
        <ol className="flex flex-col" style={{ border: "1px solid #DCD3B8", backgroundColor: "#FBF8F0" }}>
          {works.map((w, i) => (
            <li key={w.work} className="px-4 py-2.5" style={{ borderTop: i === 0 ? "none" : "1px solid #E6DDC4" }}>
              <div style={{ fontFamily: "var(--font-serif), serif", fontSize: 15, fontWeight: 700, color: COLORS.ink }}>
                <WorkTitle text={SOURCE_WORKS_EN[w.work] ?? w.work} />
              </div>
              <div style={{ fontSize: 12.5, color: COLORS.inkSoft, lineHeight: 1.8 }}>
                {w.entries.map(({ era, src }, j) => {
                  const part = sourceToEn(src).replace(SOURCE_WORKS_EN[w.work] ?? w.work, "").replace(/^, /, "");
                  return (
                    <span key={era.id}>
                      {j > 0 && " · "}
                      <Link href={`/en/eras/${era.id}`} style={infoLink}>
                        {eraNameEn(era.id)}
                      </Link>
                      {part && ` (${part})`}
                    </span>
                  );
                })}
              </div>
            </li>
          ))}
        </ol>
        {noteEras.map((era) => (
          <p key={era.id} style={{ fontSize: 13 }}>
            <Link href={`/en/eras/${era.id}`} style={infoLink}>
              {eraNameEn(era.id)}
            </Link>
            : {ERA_SOURCE_NOTES[era.id].en}
          </p>
        ))}
      </InfoSection>

      <InfoSection title="General histories and studies">
        {SECONDARY_SOURCES_EN.length > 0 ? (
          <ul className="flex flex-col gap-1.5" style={{ listStyle: "disc", paddingLeft: "1.4em" }}>
            {SECONDARY_SOURCES_EN.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        ) : (
          <p>No general histories or studies are currently listed.</p>
        )}
      </InfoSection>
    </InfoPage>
  );
}
