import Link from "next/link";
import { COLORS } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates, figureEnByJa, findEraEn } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { getSortedDramasEn, formatPeriodEn } from "@/lib/en/dramas";
import { getDramaTimeline } from "@/lib/dramaTimeline";
import { DramaTimeline } from "@/components/DramaTimeline";
import { FeaturePage, Section, NoteCard, cardStyle, serif } from "@/components/en/EnFeature";
import { Stars } from "@/components/en/Stars";

const { groups, total } = getDramaTimeline();

const title = "Chinese Historical Drama Timeline: Dramas in Order of Era";
const description =
  `A timeline of ${total} Chinese historical dramas in order of the period they portray, from the Spring and Autumn era to the end of the Qing — whose story each tells, and whether the lead was real — plus fact-versus-fiction guides with accuracy ratings.`;

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/dramas", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/dramas", image: { title: "Chinese Drama Timeline", subtitle: "History vs. drama", seal: "劇" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

const FEATURE_LABELS = {
  "/chunqiu-zhanguo-battles": "Battles of the era →",
  "/chuhan-battles": "Battles of the Chu–Han war →",
  "/sanguo-battles": "Battles of the Three Kingdoms →",
  "/suitang-battles": "Sui and Tang battles →",
  "/tang-fall": "The fall of the Tang →",
  "/women-rulers": "Women who ruled China →",
  "/suikoden": "Water Margin →",
  "/ming-fall": "The fall of the Ming →",
  "/qing-fall": "The fall of the Qing →",
};

function timelineGroups(dramas) {
  return groups.map(({ era, works }) => {
    const eraEn = findEraEn(era.id);
    return {
      id: era.id,
      name: eraEn.name,
      period: eraEn.period,
      href: `/en/eras/${era.id}`,
      works: works.map((w) => {
        const d = w.drama && dramas.find((x) => x.slug === w.drama.slug);
        const lead = d?.characters[0];
        const person = w.person ? figureEnByJa(...w.person.split("/")) : null;
        return {
          key: d?.slug || w.en,
          when: d ? formatPeriodEn(d.period) : w.whenEn,
          title: d ? d.title : w.en,
          meta: d ? `${d.alt} · ${d.year}` : `${w.year}`,
          who: d ? `Hero: ${lead.role} — ${lead.type === "fictional" ? "fictional" : `modeled on ${lead.real}`}` : w.whoEn,
          lead: w.lead,
          detail: d ? { href: `/en/dramas/${d.slug}`, label: "Fact vs. fiction →" } : null,
          links: [
            person?.href && { href: person.href, label: `${person.name} →` },
            w.href && { href: `/en${w.href}`, label: FEATURE_LABELS[w.href] },
          ].filter(Boolean),
        };
      }),
    };
  });
}

export default function EnglishDramasPage() {
  const dramas = getSortedDramasEn();
  const eraIds = [...new Set(dramas.map((d) => d.eraIds[0]))];
  return (
    <FeaturePage
      title="Chinese Historical Drama Timeline"
      jaPath="/dramas"
      intro="Chinese historical dramas, arranged in order of the period they portray. For each one we look at whether the hero and other characters were real, where the drama departs from history, and what really happened next — with links to the events and eras of the timeline."
      related={[
        { href: "/en/harem-ranks", label: "Ranks of the imperial harem" },
        { href: "/en/women-rulers", label: "Women who ruled China" },
        { href: "/en/kusuriya", label: "The Apothecary Diaries and history" },
      ]}
    >
      <Section title={`Timeline of ${total} dramas`} id="timeline">
        <p style={{ fontSize: 13, lineHeight: 1.8, color: COLORS.inkSoft, marginBottom: 12 }}>
          Periods are rough indications of when each story is set. “Real or modeled” means the lead is, or is based on, a real person; “Fictional lead” means the lead is invented. Red dots mark dramas with a fact-versus-fiction guide. Years are those of first release in China.
        </p>
        <DramaTimeline groups={timelineGroups(dramas)} t={{ badges: { real: "Real or modeled", fic: "Fictional lead" }, jump: "Jump to an era" }} />
      </Section>

      <NoteCard title="About the accuracy rating">
        Each drama is rated from ★1 to ★5 on four points: whether the main characters were real, whether the main events happened, whether the chronology is right, and how the characters are portrayed. The ratings are this site’s own rough guide.
      </NoteCard>
      <div style={{ marginTop: 24 }}>
        {eraIds.map((eraId) => {
          const era = findEraEn(eraId);
          return (
            <section key={eraId} style={{ marginBottom: 28 }}>
              <h2 style={{ ...serif, fontSize: 18, fontWeight: 900, color: COLORS.ink, marginBottom: 10 }}>
                <Link href={`/en/eras/${eraId}`} style={{ color: COLORS.ink }}>{era?.name}</Link>
              </h2>
              <div className="flex flex-col gap-3">
                {dramas.filter((d) => d.eraIds[0] === eraId).map((d) => {
                  const lead = d.characters[0];
                  return (
                    <Link key={d.slug} href={`/en/dramas/${d.slug}`} className="block p-4" style={{ ...cardStyle, borderLeft: `3px solid ${COLORS.vermilion}` }}>
                      <div style={{ ...serif, fontSize: 17, fontWeight: 700, color: COLORS.ink }}>{d.title}</div>
                      <div style={{ fontSize: 12.5, color: COLORS.inkSoft, marginTop: 2 }}>{d.alt} · {d.year} · {d.episodes} episodes</div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1" style={{ fontSize: 12.5, marginTop: 6 }}>
                        <span style={{ color: COLORS.gold }}>Set in {formatPeriodEn(d.period)}</span>
                        <span>Accuracy <Stars score={d.score} /></span>
                      </div>
                      <div style={{ fontSize: 13, color: COLORS.inkSoft, marginTop: 6 }}>
                        Hero: {lead.role} — {lead.type === "fictional" ? "fictional" : `modeled on ${lead.real}`}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </FeaturePage>
  );
}
