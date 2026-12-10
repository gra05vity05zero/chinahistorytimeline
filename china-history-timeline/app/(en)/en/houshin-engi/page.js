import Link from "next/link";
import { ERAS, COLORS } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates, englishPersonPath } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { FeaturePage, Section, Paras, ItemCard, DataTable, Facts } from "@/components/en/EnFeature";

const title = "Investiture of the Gods (Fengshen Yanyi): Story, Characters and the History Behind It";
const description =
  "Investiture of the Gods (Fengshen Yanyi) is a Ming-dynasty novel set in the Zhou conquest of the Shang, in which immortals and demons — Jiang Ziya, Nezha, Yang Jian and more — fight for King Zhou and Daji or for King Wu. The plot, the main characters, how it differs from history, the Chinese gods it explains, and its adaptations.";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/houshin-engi", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/houshin-engi", image: { title: "Investiture of the Gods", seal: "封" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

const ev = (slug, label) => (ERAS.some((era) => era.events.some((e) => e.slug === slug)) ? { href: `/en/events/${slug}`, label } : null);
const person = (eraId, jaSlug, label) => {
  const href = englishPersonPath(eraId, jaSlug);
  return href ? { href, label } : null;
};

const FACTS = [
  { q: "Written", a: "Late Ming (late 16th century); earliest surviving edition from the Wanli era" },
  { q: "Author", a: "Uncertain — attributed to Xu Zhonglin or to the Daoist Lu Xixing" },
  { q: "Length", a: "100 chapters" },
  { q: "Setting", a: "The fall of the Shang and founding of the Zhou (11th century BC)" },
  { q: "Genre", a: "Gods-and-demons fiction, alongside Journey to the West" },
  { q: "Sources", a: "Yuan-dynasty storytellers’ tales such as King Wu’s Expedition against Zhou" },
];

const STORY = [
  ["Nüwa’s anger and Daji", "Visiting the temple of the goddess Nüwa, creator of humankind, King Zhou of Shang is smitten by her statue and writes a lewd poem on the wall. Furious, Nüwa sends a thousand-year-old fox spirit to destroy the Shang. The fox possesses Daji, a beauty on her way to the king, and enters his harem."],
  ["The tyrant’s reign", "Besotted with Daji, the king holds feasts with a lake of wine and a forest of meat and kills ministers who object by making them walk a red-hot bronze pillar. Ji Chang, Lord of the West (the future King Wen), is imprisoned; his eldest son Bo Yikao, who comes to rescue him, is killed and served to his unknowing father as meat."],
  ["Jiang Ziya comes down the mountain", "Among the immortals, Yuanshi Tianzun of Mount Kunlun knows that Heaven’s mandate is passing from Shang to Zhou. He sends his disciple Jiang Ziya into the world with the Register of the Gods, a list of those who will die in the war and become gods. Jiang fishes by the Wei River with a straight hook, waiting, until Ji Chang finds him and makes him Zhou’s strategist."],
  ["War among the immortals", "Shang is backed by its Grand Tutor Wen Zhong and the Jie sect of immortals under Tongtian Jiaozhu; Zhou by Yuanshi Tianzun’s Chan sect. Young heroes such as Nezha, Yang Jian and Leizhenzi fight with magic weapons, and the war grows into vast magical formations that engulf the whole world of the immortals."],
  ["The fall of Shang and the investiture", "After Ji Chang’s death his son King Wu leads the lords against Shang and wins at Muye. King Zhou burns himself in his Deer Terrace and Daji is executed. Finally Jiang Ziya stands on the Terrace of Investiture and names 365 of the fallen, friend and foe alike, as gods — the “investiture” of the title."],
];

const PEOPLE = [
  { name: "Jiang Ziya (Taigong Wang)", side: "Zhou", text: "The hero: a disciple of Yuanshi Tianzun with only modest magic, who leads by wisdom and character. A late bloomer who comes down the mountain at seventy-two.", link: person("westernzhou", "太公望", "The historical Jiang Ziya") },
  { name: "Nezha", side: "Zhou", text: "A boy disciple of Taiyi Zhenren armed with a golden ring, a red silk sash and wind-fire wheels. After killing a Dragon King’s son he takes his own life to spare his parents, and his master rebuilds his body from lotus." },
  { name: "Yang Jian", side: "Zhou", text: "A brilliant Daoist with a third eye and seventy-two transformations, identified with the popular god Erlang Shen — who fights Sun Wukong in Journey to the West." },
  { name: "Huang Feihu", side: "Shang → Zhou", text: "A Shang general who defects to Zhou after the king drives his wife to her death; invested as the god of Mount Tai." },
  { name: "Wen Zhong", side: "Shang", text: "The Shang Grand Tutor, whose third eye sees the truth. Loyal to the dynasty though he knows its king is a tyrant — a tragic hero, invested as head of the gods of thunder." },
  { name: "Shen Gongbao", side: "Shang", text: "Jiang Ziya’s fellow disciple, who out of envy keeps recruiting immortals to fight for Shang — the schemer behind much of the war." },
  { name: "Daji", side: "Shang", text: "King Zhou’s consort — in truth the fox spirit sent by Nüwa.", link: person("shang", "妲己", "The historical Daji") },
  { name: "King Zhou", side: "Shang", text: "The last Shang king, once able, ruined by his passion for Daji.", link: person("shang", "紂王", "The historical King Zhou") },
];

const COMPARE = [
  ["King Zhou", "A cruel tyrant enslaved by Daji", "The Records of the Grand Historian also call him a tyrant, but say he was once able. Oracle bones show a king devoted to ritual who campaigned far to the east; his crimes were probably exaggerated by the Zhou."],
  ["Daji", "A thousand-year-old fox spirit", "Named in the histories as a daughter of the Su clan, but little is known of her. The fox spirit comes from Song and Yuan storytelling."],
  ["Jiang Ziya", "A disciple of the immortals of Kunlun", "A real man, Lü Shang, strategist of the Zhou conquest and later first lord of Qi. The story of King Wen finding him fishing by the Wei is already in the Records of the Grand Historian; his origins are disputed."],
  ["Bo Yikao", "Killed and served to his father", "King Wen’s eldest son is historical; this story is later legend."],
  ["The Battle of Muye", "The climax of a war of immortals", "A real battle around 1046 BC. The inscription on the Zhou bronze vessel Li gui records victory over Shang on the morning of a jiazi day."],
  ["Nezha and Yang Jian", "Disciples fighting for Zhou", "Fictional. Nezha derives from a son of the Buddhist guardian Vaiśravaṇa; Yang Jian from the popular god Erlang Shen."],
];

const FAQ = [
  { q: "Is it one of the Four Great Classical Novels?", a: "No — those are Romance of the Three Kingdoms, Water Margin, Journey to the West and Dream of the Red Chamber. Investiture of the Gods is usually ranked below them as literature, but as gods-and-demons fiction it stands beside Journey to the West, and its influence on Chinese folk religion, opera, television and film is enormous." },
  { q: "Was Jiang Ziya a real person?", a: "Yes. Lü Shang, also known as Jiang Shang, served Kings Wen and Wu, played a major part in overthrowing the Shang and became the first ruler of the state of Qi. “Taigong Wang” means “the one the Grand Duke hoped for,” after the legend of his being found while fishing." },
  { q: "Why is Nezha so popular?", a: "His defiant, tragic story — taking his own life against his father and returning in a body of lotus — and his image as a boy hero against mighty foes have long been loved in opera and picture books. The Chinese animated film Ne Zha (2019) and its 2025 sequel broke China’s box-office records." },
];

export default function EnglishHoushinEngiPage() {
  const related = [ev("shang--4", "King Zhou’s tyranny"), ev("shang--5", "The Battle of Muye")].filter(Boolean);
  return (
    <FeaturePage
      title="Investiture of the Gods (Fengshen Yanyi)"
      jaPath="/houshin-engi"
      intro="Investiture of the Gods is a Ming-dynasty novel set in the eleventh century BC, when King Zhou of Shang, besotted with Daji, ruled as a tyrant until King Wu of Zhou overthrew him. Around that history it builds a war of immortals and their disciples — Jiang Ziya, Nezha, Yang Jian and many more — fighting for Shang or Zhou with magic and enchanted weapons. The “investiture” of the title is the naming of the fallen as gods, and the novel is also an origin story for many gods still worshipped in China. In Japan it is best known through Ryu Fujisaki’s manga Hoshin Engi."
      related={[
        { href: "/en/saiyuki", label: "Journey to the West" },
        { href: "/en/four-great-novels", label: "The Four Great Classical Novels" },
        { href: "/en/tyrants", label: "Tyrants of China" },
      ]}
    >
      <Facts heading="At a glance" items={FACTS} />

      <Section title="The story">
        <div className="flex flex-col gap-3">
          {STORY.map(([head, text], i) => (
            <ItemCard key={head} index={i + 1} title={head}>{text}</ItemCard>
          ))}
        </div>
      </Section>

      <Section title="Main characters">
        <Paras items={["The immortals on the Zhou side belong to Yuanshi Tianzun’s Chan sect, those on the Shang side to Tongtian Jiaozhu’s Jie sect; human generals and immortals fight side by side."]} />
        <div className="flex flex-col gap-3 mt-3">
          {PEOPLE.map((p) => (
            <ItemCard key={p.name} title={p.name} subtitle={p.side} links={p.link ? [p.link] : []}>{p.text}</ItemCard>
          ))}
        </div>
      </Section>

      <Section title="The novel and history">
        <Paras items={["The fall of Shang to Zhou, and King Zhou, Daji, Jiang Ziya and Kings Wen and Wu, are historical; the immortals’ war, and many of the stories about real people, are later invention."]} />
        <div className="mt-3">
          <DataTable head={["", "In the novel", "In history"]} rows={COMPARE} />
        </div>
        {related.length > 0 && (
          <div className="flex gap-x-4 gap-y-1 flex-wrap mt-3" style={{ fontSize: 13 }}>
            {related.map((l) => (
              <Link key={l.href} href={l.href} style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>{l.label} →</Link>
            ))}
          </div>
        )}
      </Section>

      <Section title="Gods born from the novel">
        <Paras
          items={[
            "Many of those Jiang Ziya invests at the end are linked to gods already worshipped in folk religion, and the novel gave scattered deities a single “past life” story and a common system. Zhao Gongming, who fought for Shang, became the god of wealth honored at every Chinese New Year; Huang Feihu the god of Mount Tai, judge of life and death; Wen Zhong the chief of the thunder gods. Jiang Ziya himself became no god, but charms reading “Jiang Taigong is here” were pasted up to ward off evil.",
          ]}
        />
      </Section>

      <Section title="In Japan">
        <Paras
          items={[
            "Little known in Japan for centuries, the story became famous through Tsutomu Anou’s free adaptation (1988–89) and Ryu Fujisaki’s manga Hoshin Engi in Weekly Shōnen Jump (1996–2000), based on Anou’s version and adapted as anime in 1999 and 2018. Both rework the original heavily — Fujisaki’s laid-back Taikōbō and his final villain Nüwa are his own — so their characters and plot differ greatly from the novel.",
          ]}
        />
      </Section>

      <Section title="Frequently asked questions">
        <div className="flex flex-col gap-3">
          {FAQ.map((f) => (
            <ItemCard key={f.q} title={f.q}>{f.a}</ItemCard>
          ))}
        </div>
      </Section>
    </FeaturePage>
  );
}
