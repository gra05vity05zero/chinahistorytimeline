import { COLORS, findEventBySlug } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates, figureEnByJa } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { HEGEMONS, HEGEMON_LISTS, SEVEN_STATES } from "@/lib/hegemonsAndStates";
import { HEGEMONS_EN, HEGEMON_LISTS_EN, SEVEN_STATES_EN } from "@/lib/en/hegemonsAndStates";
import { ZHANGUO_MAP_EN } from "@/lib/en/borderMaps";
import { ZhanguoBorderMap } from "@/components/ZhanguoBorderMap";
import { FeaturePage, Section, DataTable, ItemCard, NoteCard, Paras, bodyText, cardStyle } from "@/components/en/EnFeature";

const title = "Five Hegemons and Seven Warring States: Who They Were, Map and Order of Fall";
const description =
  "The Five Hegemons were five rulers who led the lords of the Spring and Autumn period; the Seven Warring States were Qin, Chu, Qi, Yan, Han, Wei and Zhao. Compare the differing lists of hegemons, see the seven states on a map, and learn the order in which Qin conquered them.";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/five-hegemons-seven-states", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/five-hegemons-seven-states", image: { title: "The Five Hegemons and the Seven Warring States", seal: "雄" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

const PAGE_LABELS = {
  "/chunqiu-zhanguo-battles#cq-battle-3": "The Battle of Bi",
  "/chunqiu-zhanguo-battles": "Battle map",
  "/eras/zhanguo": "The Warring States period",
};

// Missing text, events or people stop the build rather than leaving a gap or a dead link
const withText = (texts) => (r) => {
  const text = texts[r.id];
  if (!text) throw new Error(`en/five-hegemons: no English text for ${r.id}`);
  const links = [];
  if (r.event) {
    if (!findEventBySlug(r.event)) throw new Error(`en/five-hegemons: no event ${r.event}`);
    links.push({ href: `/en/events/${r.event}`, label: "Read the event" });
  }
  if (r.page) {
    if (!PAGE_LABELS[r.page.href]) throw new Error(`en/five-hegemons: no label for ${r.page.href}`);
    links.push({ href: `/en${r.page.href}`, label: PAGE_LABELS[r.page.href] });
  }
  r.people.forEach((id) => {
    const [eraId, name] = id.split("/");
    const p = figureEnByJa(eraId, name);
    if (!p?.href) throw new Error(`en/five-hegemons: no English page for ${id}`);
    links.push({ href: p.href, label: p.name });
  });
  return { id: r.id, lists: r.lists, order: r.order, links, ...text };
};

const RULERS = HEGEMONS.map(withText(HEGEMONS_EN));
const STATES = SEVEN_STATES.map(withText(SEVEN_STATES_EN));
const LISTS = Object.keys(HEGEMON_LISTS).map((key) => {
  if (!HEGEMON_LISTS_EN[key]) throw new Error(`en/five-hegemons: no English label for ${key}`);
  return [key, HEGEMON_LISTS_EN[key]];
});
const FALL_ORDER = STATES.filter((s) => s.order).sort((a, b) => a.order - b.order);

const QUESTIONS = [
  ["Who were the Five Hegemons?", "Five rulers who led the lords of the Spring and Autumn period. Duke Huan of Qi and Duke Wen of Jin are always included. The other three vary: the Xunzi names King Zhuang of Chu, King Helü of Wu and King Goujian of Yue, while other lists include Duke Mu of Qin and Duke Xiang of Song."],
  ["What were the Seven Warring States?", "Qin, Chu, Qi, Yan, Han, Wei and Zhao, the seven great states that fought for supremacy from 403 to 221 BC."],
  ["In what order did Qin conquer the other six states?", "Han (230 BC), Zhao (228 BC), Wei (225 BC), Chu (223 BC), Yan (222 BC) and Qi (221 BC)."],
  ["What is a hegemon in Chinese history?", "In Chinese, ba (霸): a lord who led the other lords in place of the weakened Zhou king. He called them to meetings, settled their disputes and organized defense against outside peoples, while still acknowledging the king."],
  ["Which was the strongest of the Seven Warring States?", "It changed over time. Wei led at first thanks to its early reforms, then Qi and Qin rose. After the Battle of Changping in 260 BC, no single state could match Qin."],
  ["Is the state of Han the same as the Han dynasty?", "No. The state of Han (韓) was the smallest of the seven and fell in 230 BC. The Han dynasty (漢) was founded by Liu Bang after the fall of the Qin. The two names are written with different characters."],
];

const link = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };
const heading = (r) => <>{r.name} <span lang="ja" style={{ fontSize: 13, fontWeight: 400, color: COLORS.inkSoft }}>{r.zh}</span></>;

function Cards({ items, subtitle }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((r) => (
        <div key={r.id} id={r.id} style={{ scrollMarginTop: 16 }}>
          <ItemCard title={heading(r)} subtitle={subtitle(r)} links={r.links}>
            <p>{r.text}</p>
            {[["Key point", r.point], ["Saying", r.saying]].filter(([, t]) => t).map(([label, t]) => (
              <p key={label} style={{ marginTop: 4 }}><strong style={{ color: COLORS.ink }}>{label}:</strong> {t}</p>
            ))}
          </ItemCard>
        </div>
      ))}
    </div>
  );
}

export default function EnglishFiveHegemonsSevenStatesPage() {
  return (
    <FeaturePage
      title="The Five Hegemons and the Seven Warring States"
      jaPath="/five-hegemons-seven-states"
      intro="The Five Hegemons were five rulers who led the lords of China in the Spring and Autumn period. The Seven Warring States were the seven countries that fought for the whole realm in the age that followed. The first counts people; the second counts states."
      related={[
        { href: "/en/chunqiu-zhanguo-battles", label: "Battle map of the period" },
        { href: "/en/hundred-schools", label: "Hundred Schools of Thought" },
        { href: "/en/kingdom", label: "The history behind Kingdom" },
      ]}
    >
      <Section title="What is the difference?" id="difference">
        <DataTable
          minWidth={0}
          head={["", "Five Hegemons", "Seven Warring States"]}
          rows={[
            ["What is counted", "Five rulers", "Seven states"],
            ["Period", "Spring and Autumn (770–403 BC)", "Warring States (403–221 BC)"],
            ["The Zhou king", "Honored; the hegemon led the lords in his place", "Ignored; the rulers called themselves kings too"],
            ["Goal", "Leadership of the lords", "More land and, in the end, the whole realm"],
            ["At the same time?", "No, one after another over some 200 years", "Yes, all seven side by side"],
          ]}
        />
      </Section>

      <Section title="Who were the Five Hegemons? It depends on the book" id="hegemons">
        <p style={{ ...bodyText, marginBottom: 10 }}>Duke Huan of Qi and Duke Wen of Jin are always included, but the other three differ from book to book. Three well-known lists give eight names between them.</p>
        <DataTable
          minWidth={0}
          head={["Ruler", ...LISTS.map(([, l]) => l.label)]}
          rows={RULERS.map((r) => [
            <a key={r.id} href={`#${r.id}`} style={link}>{r.name}</a>,
            ...LISTS.map(([key]) => (r.lists.includes(key) ? <span key={key} style={{ color: COLORS.vermilion, fontWeight: 700 }}>Yes</span> : "–")),
          ])}
        />
        <p style={{ ...bodyText, fontSize: 12.5, marginTop: 10 }}>
          Sources: {LISTS.map(([, l]) => `${l.label} (${l.note})`).join("; ")}. Other combinations exist as well.
        </p>
      </Section>

      <Section title="What each hegemon did" id="hegemon-details">
        <Cards items={RULERS} subtitle={(r) => `Reigned ${r.reign}`} />
      </Section>

      <Section title="The Seven Warring States at a glance" id="states">
        <DataTable
          minWidth={0}
          head={["State", "Location today", "Capital", "Fell"]}
          rows={STATES.map((r) => [
            <a key={r.id} href={`#${r.id}`} style={link}>{r.name}</a>,
            <><span style={{ display: "block", color: COLORS.ink }}>{r.place}</span>{r.now}</>,
            r.capital,
            r.fell,
          ])}
        />
      </Section>

      <Section title="How to remember the seven states" id="remember">
        <ul style={{ ...cardStyle, ...bodyText, padding: "12px 16px", marginBottom: 12 }}>
          <li><strong style={{ color: COLORS.ink }}>Four on the outside:</strong> Qin (west), Chu (south), Qi (east) and Yan (north)</li>
          <li><strong style={{ color: COLORS.ink }}>Three on the inside:</strong> Han, Wei and Zhao, which had once been a single state, Jin</li>
        </ul>
        <Paras items={["Jin was a great power of the Spring and Autumn period until three of its ministerial families, the Han, Wei and Zhao, divided it among themselves. In 403 BC the Zhou king recognized them as lords. This Partition of Jin is commonly taken as the start of the Warring States period."]} />
      </Section>

      <Section title="Map of the Seven Warring States" id="map">
        <ZhanguoBorderMap t={ZHANGUO_MAP_EN} />
      </Section>

      <Section title="The order in which Qin conquered the six states" id="fall-order">
        <ol className="flex flex-wrap items-center gap-y-1" style={{ ...cardStyle, padding: "12px 14px", fontSize: 14, lineHeight: 1.9, marginBottom: 12 }}>
          {FALL_ORDER.map((r, i) => (
            <li key={r.id} style={{ color: COLORS.inkSoft }}>
              <a href={`#${r.id}`} style={{ ...link, fontWeight: 700 }}>{r.name}</a> ({r.fell})
              {i < FALL_ORDER.length - 1 && <span aria-hidden="true" style={{ color: COLORS.goldText, margin: "0 8px" }}>→</span>}
            </li>
          ))}
        </ol>
        <Paras items={["King Zheng of Qin, the future First Emperor, began with his small neighbor Han and destroyed all six in about ten years. Qi, the farthest away, had kept out of the fighting and was left until last, when it surrendered almost without a battle."]} />
      </Section>

      <Section title="The seven states one by one" id="state-details">
        <Cards items={STATES} subtitle={(r) => `${r.place} · Capital: ${r.capital} · ${r.order ? `Fell in ${r.fell}` : r.fell}`} />
      </Section>

      <Section title="Common questions" id="faq">
        <div className="flex flex-col gap-3">
          {QUESTIONS.map(([q, a]) => <NoteCard key={q} title={q}>{a}</NoteCard>)}
        </div>
      </Section>
    </FeaturePage>
  );
}
