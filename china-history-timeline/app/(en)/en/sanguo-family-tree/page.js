import { COLORS, stripRuby } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates, figureEnByJa } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { FAMILIES, KINGDOM_COLOR, MARRIAGES } from "@/lib/sanguoFamilyTree";
import { FAMILIES_EN, MARRIAGES_EN, MOTHERS_EN, PEOPLE_EN, TITLES_EN } from "@/lib/en/sanguoFamilyTree";
import { portraitCredits, portraitFor } from "@/lib/sanguoPortraits";
import { FamilyTree } from "@/components/FamilyTree";
import { FeaturePage, Section, DataTable, ItemCard, NoteCard, Paras, bodyText, cardStyle } from "@/components/en/EnFeature";

const title = "Three Kingdoms Family Tree: Cao Cao, Liu Bei, Sun Quan, Sima Yi, Zhuge Liang";
const description =
  "Family trees of the Three Kingdoms: the Cao of Wei, the Liu of Shu, the Sun of Wu, the Sima of Jin and the family of Zhuge Liang. See how the emperors were related, who their mothers were, who was adopted, and which marriages linked the rival houses.";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/sanguo-family-tree", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/sanguo-family-tree", image: { title: "Three Kingdoms Family Tree", seal: "族" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

// Missing text or people stop the build rather than leaving Japanese text or a dead link
function pick(texts, key, what) {
  if (!texts[key]) throw new Error(`en/sanguo-family-tree: no English ${what} for ${key}`);
  return texts[key];
}
function personLink(id) {
  const [eraId, name] = id.split("/");
  const p = figureEnByJa(eraId, name);
  if (!p?.href) throw new Error(`en/sanguo-family-tree: no English page for ${id}`);
  return { href: p.href, label: p.name };
}
const yearsEn = (y) => y.replace(/〜(\d+)ごろ/, "–c. $1").replace("〜", "–").replace(/？/g, "?");

function toEnglish(node) {
  const ja = stripRuby(node.name);
  const unnamed = ja === "娘";
  const text = pick(PEOPLE_EN, unnamed ? `娘/${stripRuby(node.note)}` : ja, "text");
  // Sun Quan's note points to the next chart, so it belongs only where the Japanese node has a note too
  if (node.note && !text.note) throw new Error(`en/sanguo-family-tree: no English note for ${ja}`);
  return {
    ...node,
    name: text.name,
    portrait: portraitFor(ja),
    zh: unnamed ? undefined : text.zh || ja,
    years: node.years && yearsEn(node.years),
    title: node.title && pick(TITLES_EN, node.title, "title"),
    mother: node.mother && pick(MOTHERS_EN, stripRuby(node.mother), "mother"),
    note: node.note && text.note,
    href: node.person && personLink(node.person).href,
    children: node.children?.map(toEnglish),
  };
}

const TREES = FAMILIES.map((f) => ({ id: f.id, kingdom: f.kingdom, tree: toEnglish(f.tree), ...pick(FAMILIES_EN, f.id, "family") }));
if (MARRIAGES.length !== MARRIAGES_EN.length) throw new Error("en/sanguo-family-tree: MARRIAGES and MARRIAGES_EN differ in length");
const WEDDINGS = MARRIAGES.map((m, i) => ({ houses: MARRIAGES_EN[i][0], text: MARRIAGES_EN[i][1], links: m.people.map(personLink) }));

const CREDITS = portraitCredits("en").map((c) => ({ ...c, people: c.people.map((p) => ({ href: p.href, name: pick(PEOPLE_EN, p.ja, "text").name })) }));

const QUESTIONS = [
  ["Were Cao Cao and Xiahou Dun related?", "Possibly. Cao Cao’s father, Cao Song, was adopted by the eunuch Cao Teng, and one early source says he was born a Xiahou. If so, the two men were cousins. The Records of the Three Kingdoms also puts the Xiahou and Cao generals in the same chapter."],
  ["Was Liu Bei really descended from the Han emperors?", "The Records of the Three Kingdoms says he descended from Liu Sheng, Prince of Zhongshan, a son of Emperor Jing. But the line between Liu Sheng and Liu Bei’s grandfather Liu Xiong is not recorded, so the claim cannot be checked."],
  ["How were Sun Ce and Sun Quan related?", "They were full brothers, sons of Sun Jian and Lady Wu. When Sun Ce died in 200, in his mid-twenties, his younger brother Sun Quan took over, still in his teens."],
  ["Was Sun Shangxiang a real person?", "Sun Quan’s sister who married Liu Bei was real, and the histories call her Lady Sun. The name Sun Shangxiang comes from later drama and storytelling; her actual given name is not recorded."],
  ["How were Zhuge Liang, Zhuge Jin and Zhuge Dan related?", "Zhuge Jin was Zhuge Liang’s elder brother and served Wu. Zhuge Dan, who served Wei, was a younger kinsman of the same clan, not a brother."],
  ["Did Zhuge Liang have descendants?", "Yes. His son Zhuge Zhan and grandson Zhuge Shang died fighting for Shu in 263, but another grandson, Zhuge Jing, survived and served the Jin."],
  ["Were Liu Bei, Guan Yu and Zhang Fei brothers?", "Not by blood. The Peach Garden Oath, in which they swear brotherhood, is from the novel Romance of the Three Kingdoms. The histories say only that they were as close as brothers."],
];

const link = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };
const KEY = [["wei", "blue", "Wei"], ["shu", "green", "Shu"], ["wu", "red", "Wu"], ["jin", "purple", "Jin"]];

export default function EnglishSanguoFamilyTreePage() {
  return (
    <FeaturePage
      title="Three Kingdoms Family Tree"
      jaPath="/sanguo-family-tree"
      intro="Six charts show the great families of the Three Kingdoms: the Cao of Wei, the Liu of Shu, the Sun of Wu, the Sima of Jin, and the Zhuge. They follow the official histories, the Records of the Three Kingdoms and the Book of Jin, not the novel."
      related={[
        { href: "/en/sanguo-comparison", label: "Wei, Shu and Wu compared" },
        { href: "/en/sanguo-yanyi", label: "Romance vs. history" },
        { href: "/en/sanguo-fall", label: "Why the Three Kingdoms fell" },
      ]}
    >
      <Section title="How to read the charts" id="how-to">
        <ul style={{ ...cardStyle, ...bodyText, padding: "12px 16px 12px 32px", listStyle: "disc" }}>
          <li>Filled boxes are emperors: {KEY.map(([k, color, name], i) => <span key={k}>{i > 0 && ", "}<span style={{ color: KINGDOM_COLOR[k], fontWeight: 700 }}>{color} for {name}</span></span>)}.</li>
          <li>Dashed boxes are adopted sons.</li>
          <li>The faces were imagined by later artists. People with no usable picture appear by name only (<a href="#portraits" style={link}>picture sources</a>).</li>
          <li>Numbers are years of birth and death (AD). Unknown years are shown as “?” or left out.</li>
          <li>Large families show only the main people, not always in order of age.</li>
          <li>On a phone, swipe a chart sideways to see all of it.</li>
        </ul>
        <p style={{ ...bodyText, marginTop: 10 }}>
          Jump to: {TREES.map((f) => <span key={f.id}><a href={`#${f.id}`} style={link}>{f.name}</a>{" · "}</span>)}<a href="#marriages" style={link}>Marriages</a>
        </p>
      </Section>

      {TREES.map((f) => (
        <Section key={f.id} title={f.name} id={f.id}>
          <p style={{ ...bodyText, marginBottom: 10 }}>{f.lead}</p>
          <FamilyTree tree={f.tree} color={KINGDOM_COLOR[f.kingdom]} motherLabel="Mother: " adoptedLabel="Adopted" label={f.name} boxWidth={f.boxWidth} />
          <ul style={{ ...bodyText, marginTop: 12, paddingLeft: 20, listStyle: "disc" }}>
            {f.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </Section>
      ))}

      <Section title="How the emperors were related" id="emperors">
        <DataTable
          minWidth={0}
          head={["State", "Order of emperors", "Number"]}
          rows={[
            ["Wei", "Cao Pi → Cao Rui (son) → Cao Fang (adopted son) → Cao Mao (grandson of Cao Pi) → Cao Huan (grandson of Cao Cao)", "5"],
            ["Shu", "Liu Bei → Liu Shan (son)", "2"],
            ["Wu", "Sun Quan → Sun Liang (youngest son) → Sun Xiu (Sun Liang’s elder brother) → Sun Hao (grandson of Sun Quan)", "4"],
            ["Jin", "Sima Yan (grandson of Sima Yi) → Sima Zhong (son)", "First 2 only"],
          ]}
        />
        <div style={{ marginTop: 12 }}>
          <Paras items={["Of the three kingdoms, only Shu passed the throne straight from father to son. In Wei, Cao Rui’s own sons died young, and after him the Sima deposed and enthroned emperors as they chose. In Wu, too, powerful ministers replaced the emperor after Sun Quan’s death."]} />
        </div>
      </Section>

      <Section title="Marriages that linked the families" id="marriages">
        <p style={{ ...bodyText, marginBottom: 10 }}>Even rival states were tied together by marriage.</p>
        <div className="flex flex-col gap-3">
          {WEDDINGS.map((m) => <ItemCard key={m.houses} title={m.houses} links={m.links}><p>{m.text}</p></ItemCard>)}
        </div>
      </Section>

      <Section title="Common questions" id="faq">
        <div className="flex flex-col gap-3">
          {QUESTIONS.map(([q, a]) => <NoteCard key={q} title={q}>{a}</NoteCard>)}
        </div>
      </Section>

      <Section title="Where the faces come from" id="portraits">
        <p style={{ ...bodyText, marginBottom: 10 }}>No portraits made from life survive from the Three Kingdoms. The faces here are cropped from pictures made from the Tang dynasty onward, all in the public domain on Wikimedia Commons.</p>
        <ul style={{ ...cardStyle, ...bodyText, fontSize: 12.5, padding: "12px 16px 12px 32px", listStyle: "disc" }}>
          {CREDITS.map((c) => (
            <li key={c.source}>
              {c.source}: {c.people.map((p, i) => <span key={p.href}>{i > 0 && ", "}<a href={p.href} target="_blank" rel="noopener noreferrer" style={link}>{p.name}</a></span>)}
            </li>
          ))}
        </ul>
      </Section>
    </FeaturePage>
  );
}
