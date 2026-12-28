import { COLORS, findEventBySlug } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates, figureEnByJa } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { REBELLIONS } from "@/lib/rebellions";
import { REBELLIONS_EN, REBELLION_TYPES_EN } from "@/lib/en/rebellions";
import { FeaturePage, Section, DataTable, ItemCard, NoteCard, Paras, bodyText } from "@/components/en/EnFeature";

const title = "Rebellions in Chinese History: List of Major Uprisings by Dynasty";
const description = `${REBELLIONS.length} major rebellions in Chinese history in date order, from Chen Sheng and Wu Guang to the Yellow Turbans, An Lushan, the Red Turbans, the Taiping and the Boxers: who led them, under which dynasty, why they broke out and what happened.`;

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/rebellions", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/rebellions", image: { title: "Rebellions in Chinese History", seal: "乱" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

const PAGE_LABELS = {
  "/eras/nanbei": "The Northern and Southern Dynasties",
  "/sui-fall": "Why the Sui fell",
  "/tang-fall": "Why the Tang fell",
  "/suikoden": "Water Margin",
  "/qing-fall": "Why the Qing fell",
};

// Missing text, events or people stop the build rather than leaving a gap or a dead link
const ITEMS = REBELLIONS.map((r) => {
  const text = REBELLIONS_EN[r.id];
  if (!text) throw new Error(`en/rebellions: no English text for ${r.id}`);
  if (r.event && !findEventBySlug(r.event)) throw new Error(`en/rebellions: no event ${r.event}`);
  if (r.page && !PAGE_LABELS[r.page.href]) throw new Error(`en/rebellions: no label for ${r.page.href}`);
  const people = r.people.map((id) => {
    const [eraId, name] = id.split("/");
    const p = figureEnByJa(eraId, name);
    if (!p?.href) throw new Error(`en/rebellions: no English page for ${id}`);
    return { href: p.href, label: p.name };
  });
  const main = r.event ? { href: `/en/events/${r.event}`, label: "Read the event" } : { href: `/en${r.page.href}`, label: PAGE_LABELS[r.page.href] };
  return { id: r.id, type: REBELLION_TYPES_EN[r.type], links: [main, ...people], ...text };
});

const CONFUSING = [
  ["Yellow Turbans (184) and Red Turbans (1351)", "The Yellow Turbans, led by Zhang Jue, rose against the Eastern Han. The Red Turbans, led by the White Lotus sect, rose against the Mongol Yuan nearly twelve centuries later."],
  ["Red Turban Rebellion (1351) and White Lotus Rebellion (1796)", "White Lotus believers were at the heart of both, but the first was against the Yuan and the second against the Qing."],
  ["An Lushan (755) and Huang Chao (875)", "An Lushan was a frontier general whose revolt began the Tang’s decline. Huang Chao was a salt smuggler whose revolt left it beyond repair."],
  ["Way of Great Peace (184) and Taiping Heavenly Kingdom (1851)", "Both use the Chinese word taiping, “great peace,” but they are unrelated. The first was the Yellow Turbans’ sect; the second was influenced by Christianity."],
  ["Taiping (1851) and Boxers (1900)", "The Taiping wanted to overthrow the Qing. The Boxers said they supported it and turned on foreigners instead."],
];

const QUESTIONS = [
  ["What was the first major peasant uprising in China?", "The Chen Sheng and Wu Guang Uprising of 209 BC, against the Qin. It failed within about half a year but opened the way to the dynasty’s fall."],
  ["Which rebellions helped bring down a dynasty?", "Among others, Chen Sheng and Wu Guang (Qin), the Lülin and Red Eyebrows (Xin), the Yellow Turbans (Eastern Han), Huang Chao (Tang), the Red Turbans (Yuan) and Li Zicheng (Ming). Some toppled the dynasty directly; others fatally weakened it."],
  ["Which rebellions took place under the Qing?", "The best known are the Revolt of the Three Feudatories (1673), the White Lotus Rebellion (1796), the Taiping Rebellion (1851) and the Boxer Rebellion (1900)."],
];

export default function EnglishRebellionsPage() {
  return (
    <FeaturePage
      title="Rebellions in Chinese History"
      jaPath="/rebellions"
      intro={`Again and again, great rebellions broke out as a Chinese dynasty neared its end. This page lists ${ITEMS.length} major rebellions and civil wars in date order: who led them, when, under which dynasty, and what came of them.`}
      related={[
        { href: "/en/timeline", label: "Timeline of Chinese history" },
        { href: "/en/tyrants", label: "Tyrants and incompetent rulers" },
        { href: "/en/glossary", label: "Glossary" },
      ]}
    >
      <Section title="Major rebellions at a glance" id="list">
        <p style={{ ...bodyText, fontSize: 13, marginBottom: 8 }}>Select a name to jump to its causes and outcome.</p>
        <DataTable
          minWidth={0}
          head={["Rebellion", "Dynasty, years", "Led by"]}
          rows={ITEMS.map((r) => [
            <a key={r.id} href={`#${r.id}`} style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>{r.name}</a>,
            <><span style={{ display: "block", color: COLORS.ink }}>{r.dynasty}</span>{r.years}</>,
            r.leader,
          ])}
        />
      </Section>

      <Section title="Who rebelled?" id="types">
        <ul style={bodyText}>
          {Object.entries(REBELLION_TYPES_EN).map(([key, t]) => (
            <li key={key}><strong style={{ color: COLORS.ink }}>{t.label}</strong>: {t.desc}</li>
          ))}
        </ul>
      </Section>

      <Section title="Easily confused rebellions" id="confusing">
        <div className="flex flex-col gap-3">
          {CONFUSING.map(([heading, text]) => <NoteCard key={heading} title={heading}>{text}</NoteCard>)}
        </div>
      </Section>

      <Section title="Causes and outcomes" id="details">
        <div className="flex flex-col gap-3">
          {ITEMS.map((r) => (
            <div key={r.id} id={r.id} style={{ scrollMarginTop: 16 }}>
              <ItemCard title={r.name} subtitle={`${r.years} · ${r.dynasty}`} meta={r.type.label} links={r.links}>
                {[["Led by", r.leader], ["Cause", r.cause], ["Outcome", r.result], ["Key point", r.point]].map(([label, text]) => (
                  <p key={label} style={{ marginTop: 4 }}><strong style={{ color: COLORS.ink }}>{label}:</strong> {text}</p>
                ))}
              </ItemCard>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Why did rebellions come at the end of a dynasty?" id="why">
        <Paras
          items={[
            "Late-dynasty rebellions tend to follow a pattern. Building works, wars and court extravagance drove up taxes and forced labor; then floods and famine struck, and people who could no longer survive rose up. The last years of the Qin, Xin, Sui, Yuan and Ming all fit this picture.",
            "Yet the people who started a rebellion seldom founded the next dynasty. Chen Sheng, Huang Chao and Li Zicheng were all defeated, and others who gained strength in the chaos shaped the age that followed. Zhu Yuanzhang, who joined the Red Turbans and became the first Ming emperor, is a rare exception.",
          ]}
        />
      </Section>

      <Section title="Common questions" id="faq">
        <div className="flex flex-col gap-3">
          {QUESTIONS.map(([q, a]) => <NoteCard key={q} title={q}>{a}</NoteCard>)}
        </div>
      </Section>
    </FeaturePage>
  );
}
