import { COLORS, findEventBySlug } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates, figureEnByJa } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { NORTHERN_PEOPLES } from "@/lib/northernPeoples";
import { NORTHERN_PEOPLES_EN } from "@/lib/en/northernPeoples";
import { FeaturePage, Section, DataTable, ItemCard, NoteCard, Paras, bodyText, cardStyle } from "@/components/en/EnFeature";

const title = "Nomadic and Northern Peoples in Chinese History: Xiongnu to Manchus";
const description = `${NORTHERN_PEOPLES.length} northern peoples of Chinese history in order: the Xiongnu, Xianbei and the rest of the Five Barbarians, the Rouran, Turks and Uyghurs, and the Khitans (Liao), Tanguts (Western Xia), Jurchens (Jin), Mongols (Yuan) and Manchus (Qing).`;

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/northern-peoples", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/northern-peoples", image: { title: "Northern Peoples in Chinese History", seal: "胡" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

const PAGE_LABELS = {
  "/eras/sixteenkingdoms": "The Sixteen Kingdoms and Eastern Jin",
  "/eras/nanbei": "The Northern and Southern Dynasties",
  "/eras/northernsong": "The Northern Song",
};

// Missing text, events or people stop the build rather than leaving a gap or a dead link
const ITEMS = NORTHERN_PEOPLES.map((r) => {
  const text = NORTHERN_PEOPLES_EN[r.id];
  if (!text) throw new Error(`en/northern-peoples: no English text for ${r.id}`);
  if (r.event && !findEventBySlug(r.event)) throw new Error(`en/northern-peoples: no event ${r.event}`);
  if (r.page && !PAGE_LABELS[r.page.href]) throw new Error(`en/northern-peoples: no label for ${r.page.href}`);
  const people = r.people.map((id) => {
    const [eraId, name] = id.split("/");
    const p = figureEnByJa(eraId, name);
    if (!p?.href) throw new Error(`en/northern-peoples: no English page for ${id}`);
    return { href: p.href, label: p.name };
  });
  const main = r.event ? { href: `/en/events/${r.event}`, label: "Read the event" } : { href: `/en${r.page.href}`, label: PAGE_LABELS[r.page.href] };
  return { id: r.id, goko: r.goko, links: [main, ...people], ...text };
});

// Successive masters of the Mongolian steppe
const STEPPE = ["kyodo", "senpi", "juzen", "tokketsu", "uighur", "kittan", "mongol"].map((id) => {
  const item = ITEMS.find((r) => r.id === id);
  if (!item) throw new Error(`en/northern-peoples: no people ${id}`);
  return item;
});

const CONQUEST = [
  ["Liao", "916–1125", "Khitans", "The northern edge of China proper, including the Sixteen Prefectures"],
  ["Jin", "1115–1234", "Jurchens", "The north, down to the Huai River"],
  ["Yuan", "1271–1368", "Mongols", "All of China"],
  ["Qing", "1636–1912", "Manchus", "All of China (entered Beijing in 1644)"],
];

const CONFUSING = [
  ["Khitans and Liao", "The Khitans are the people; Liao is the name of their dynasty. The state was called Khitan at some times and Liao at others."],
  ["Jurchens and Manchus", "Essentially the same people at different times. They were Jurchens when they founded the Jin in the 12th century; Hong Taiji renamed them Manchus in the 17th, shortly before the state became the Qing."],
  ["Four states called Jin in English", "The Jin of Sima Yan (晋, 266–420) was a Chinese dynasty. The Later Jin of 936 (後晋) was one of the Five Dynasties, founded by a Shatuo. The Jin of 1115 (金) was Jurchen, and the Later Jin of 1616 (後金) became the Qing."],
  ["Turks and Uyghurs", "Both were Turkic. Emperor Taizong of Tang defeated the Eastern Turks; the Uyghurs helped the Tang against An Lushan’s rebels."],
  ["Mongols (Tatars) and Oirats", "The Ming called the Mongols of the eastern steppe Tatars and distinguished them from the Oirats in the west. It was the Oirats who captured the emperor at Tumu."],
  ["Western Xia and the Tibetan Empire", "The Western Xia was founded by Tanguts in the northwest in the 11th century. The Tibetan Empire (Tubo) ruled the Tibetan Plateau from the 7th to the 9th century and was a rival of the Tang."],
];

const QUESTIONS = [
  ["Who were the Five Barbarians?", "The Xiongnu, Xianbei, Jie, Di and Qiang. From the early 4th century they founded one state after another in northern China, in the age known as the Sixteen Kingdoms. “Barbarians” is the traditional translation of the Chinese word hu, not a fair description of these peoples."],
  ["In what order did nomadic peoples rule the Mongolian steppe?", "Broadly: Xiongnu, Xianbei, Rouran, Turks, Uyghurs, Khitans and Mongols. The Kyrgyz, who defeated the Uyghurs in 840, come between the Uyghurs and the Khitans."],
  ["What is a conquest dynasty?", "A term for four dynasties founded by northern peoples that ruled part or all of China: the Liao (Khitans), Jin (Jurchens), Yuan (Mongols) and Qing (Manchus). They are said to have governed the Chinese while keeping institutions and customs of their own."],
  ["Was the Northern Wei a conquest dynasty?", "It is not usually counted as one. The Xianbei who founded it are seen as having settled inside China and gained power there gradually, unlike the founders of the Liao, Jin, Yuan and Qing."],
  ["Which northern peoples ruled all of China?", "The Mongols, as the Yuan dynasty, and the Manchus, as the Qing."],
  ["Which peoples was the Great Wall built to keep out?", "In Qin and Han times, mainly the Xiongnu. The Ming, who built most of the wall that survives today, were guarding against the Mongols and Oirats, among others."],
];

const link = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };

export default function EnglishNorthernPeoplesPage() {
  return (
    <FeaturePage
      title="Northern Peoples in Chinese History"
      jaPath="/northern-peoples"
      intro={`China’s history cannot be told without the peoples of the steppe and forests to its north. This page lists ${ITEMS.length} of them in order of time, from the Xiongnu who threatened the Han to the Manchus who founded the Qing: when they were active, where they came from and which states they founded.`}
      related={[
        { href: "/en/great-wall", label: "The Great Wall" },
        { href: "/en/dynasty-territory-map", label: "Territory map" },
        { href: "/en/song-fall", label: "Why the Song fell" },
      ]}
    >
      <Section title="Northern peoples at a glance" id="list">
        <p style={{ ...bodyText, fontSize: 13, marginBottom: 8 }}>Select a name to jump to its history. An asterisk (*) marks the Five Barbarians of the Sixteen Kingdoms period.</p>
        <DataTable
          minWidth={0}
          head={["People", "Period", "States founded"]}
          rows={ITEMS.map((r) => [
            <><a key={r.id} href={`#${r.id}`} style={link}>{r.name}</a>{r.goko && " *"}</>,
            <><span style={{ display: "block", color: COLORS.ink }}>{r.eras}</span>{r.years}</>,
            r.states,
          ])}
        />
        <p style={{ ...bodyText, fontSize: 12.5, marginTop: 10 }}>
          The Quanrong, Yuezhi, Di, Qiang and Tanguts lived to the west or northwest, but are included because they are usually studied together with the northern peoples. Dates show roughly when each was prominent in Chinese history, and the origins of many are debated.
        </p>
      </Section>

      <Section title="Who ruled the Mongolian steppe, in order" id="order">
        <ol className="flex flex-wrap items-center gap-y-1" style={{ ...cardStyle, padding: "12px 14px", fontSize: 14, lineHeight: 1.9, marginBottom: 12 }}>
          {STEPPE.map((r, i) => (
            <li key={r.id}>
              <a href={`#${r.id}`} style={{ ...link, fontWeight: 700 }}>{r.name.replace(/ \(.*\)$/, "")}</a>
              {i < STEPPE.length - 1 && <span aria-hidden="true" style={{ color: COLORS.goldText, margin: "0 8px" }}>→</span>}
            </li>
          ))}
        </ol>
        <Paras
          items={[
            "When one people weakened, another took its place on the steppe. After the Kyrgyz defeated the Uyghurs in 840, no great power arose there for some time, until the Khitans expanded in the 10th century. The Jurchens and Manchus came not from the steppe but from the forests of the northeast.",
          ]}
        />
      </Section>

      <Section title="The conquest dynasties: Liao, Jin, Yuan and Qing" id="conquest">
        <p style={{ ...bodyText, marginBottom: 10 }}>Four dynasties founded by northern peoples are often grouped together as “conquest dynasties.”</p>
        <DataTable
          minWidth={0}
          head={["Dynasty", "People", "Territory in China"]}
          rows={CONQUEST.map(([state, years, people, area]) => [
            <>{state}<span style={{ display: "block", fontWeight: 400, fontSize: 12.5, color: COLORS.inkSoft }}>{years}</span></>,
            people,
            area,
          ])}
        />
      </Section>

      <Section title="Easily confused peoples and states" id="confusing">
        <div className="flex flex-col gap-3">
          {CONFUSING.map(([heading, text]) => <NoteCard key={heading} title={heading}>{text}</NoteCard>)}
        </div>
      </Section>

      <Section title="The history of each people" id="details">
        <div className="flex flex-col gap-3">
          {ITEMS.map((r) => (
            <div key={r.id} id={r.id} style={{ scrollMarginTop: 16 }}>
              <ItemCard title={<>{r.name} <span lang="ja" style={{ fontSize: 13, fontWeight: 400, color: COLORS.inkSoft }}>{r.zh}</span></>} subtitle={`${r.years} · ${r.eras}`} meta={r.goko ? "One of the Five Barbarians" : null} links={r.links}>
                {[["Homeland", r.home], ["Origin", r.origin], ["States founded", r.states], ["History", r.history], ["Key point", r.point]].map(([label, text]) => (
                  <p key={label} style={{ marginTop: 4 }}><strong style={{ color: COLORS.ink }}>{label}:</strong> {text}</p>
                ))}
              </ItemCard>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Common questions" id="faq">
        <div className="flex flex-col gap-3">
          {QUESTIONS.map(([q, a]) => <NoteCard key={q} title={q}>{a}</NoteCard>)}
        </div>
      </Section>
    </FeaturePage>
  );
}
