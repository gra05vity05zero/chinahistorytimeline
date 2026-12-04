import { COLORS } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates, figureEnByJa, findEraEn } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { getSortedDramasEn, formatPeriodEn } from "@/lib/en/dramas";
import { getDramaTimeline } from "@/lib/dramaTimeline";
import { DramaTimeline } from "@/components/DramaTimeline";
import { FeaturePage, Section, NoteCard } from "@/components/en/EnFeature";

const { groups, total } = getDramaTimeline();

const title = "Chinese Historical Drama Timeline: Dramas in Order of Era";
const description =
  `A timeline of ${total} Chinese historical dramas in order of the period they portray, from the Spring and Autumn era to the end of the Qing — whose story each tells, and whether the lead was real — with a historical-accuracy rating for every drama and fact-versus-fiction guides.`;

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

// Cards carry only the first sentence of a guide's summary
function firstSentence(text) {
  const m = text.match(/^.*?[.!?](?=\s|$)/);
  return m ? m[0] : text;
}

const TIMELINE_TEXT = {
  badges: { real: "Real or modeled", fic: "Fictional lead" },
  jump: "Jump to an era",
  guideBadge: "Fact-vs-fiction guide",
  score: "Accuracy",
  starsAria: "Historical accuracy {n} out of 5",
  estimated: "(rough guide)",
  filterScore: "Filter by accuracy",
  filterLead: "Filter by lead or guide",
  all: "All",
  scoreAtLeast: "★{n}+",
  guideOnly: "With a guide",
  showing: "Showing {n} dramas",
  none: "No dramas match.",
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
          meta: d ? `${d.alt} · ${d.year} · ${d.episodes} episodes` : `${w.year}`,
          who: d ? `Hero: ${lead.role} — ${lead.type === "fictional" ? "fictional" : `modeled on ${lead.real}`}` : w.whoEn,
          lead: w.lead,
          score: w.score,
          estimated: !d,
          summary: d ? firstSentence(d.summary) : null,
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
      <NoteCard title="About the accuracy rating">
        Each drama is rated from ★1 to ★5 on four points: whether the main characters were real, whether the main events happened, whether the chronology is right, and how the characters are portrayed. ★5 stays close to history; ★1 is fiction in a historical setting. The ratings are this site’s own rough guide; those marked “rough guide” have no fact-vs-fiction page yet and are rated from their subject and main characters.
      </NoteCard>
      <Section title={`Timeline of ${total} dramas`} id="timeline">
        <p style={{ fontSize: 13, lineHeight: 1.8, color: COLORS.inkSoft, marginBottom: 12 }}>
          Periods are rough indications of when each story is set. “Real or modeled” means the lead is, or is based on, a real person; “Fictional lead” means the lead is invented. Dramas framed in red have a fact-versus-fiction guide. Years are those of first release in China.
        </p>
        <DramaTimeline groups={timelineGroups(dramas)} t={TIMELINE_TEXT} />
      </Section>
    </FeaturePage>
  );
}
