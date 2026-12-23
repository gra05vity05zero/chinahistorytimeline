import Link from "next/link";
import { ERAS, COLORS } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates, englishPersonPath } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { FeaturePage, Section, Paras, ItemCard, DataTable, cardStyle, serif } from "@/components/en/EnFeature";

const title = "Romance of the Three Kingdoms vs. History: What Really Happened?";
const description =
  "How the novel Romance of the Three Kingdoms differs from Chen Shou’s official Records of the Three Kingdoms: who wrote each and why, seventeen famous scenes — the Peach Garden Oath, Diaochan, borrowing arrows, the east wind, the Empty Fort — judged fiction or fact, and how Cao Cao, Liu Bei, Zhuge Liang and Zhou Yu really compare.";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/sanguo-yanyi", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/sanguo-yanyi", image: { title: "Romance vs. History", seal: "演" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

const personPath = (jaSlug) => englishPersonPath("sanguo", jaSlug) || englishPersonPath("easternhan", jaSlug);

const COMPARE = [
  ["Genre", "Official history, one of the “Twenty-Four Histories”", "Historical novel in 120 chapters"],
  ["Author", "Chen Shou (233–297), a native of Shu who later served the Jin", "Attributed to Luo Guanzhong (late Yuan–early Ming); usually read in Mao Zonggang’s Qing edition"],
  ["Written", "Late 3rd century (Western Jin)", "14th century; earliest surviving edition 1522"],
  ["Legitimate dynasty", "Wei (the Jin inherited the throne from Wei)", "Shu Han (ruled by Liu Bei, of the Han imperial clan)"],
  ["Heroes", "Wei emperors get the “annals”; Liu Bei and Sun Quan only biographies", "Liu Bei, Guan Yu, Zhang Fei and Zhuge Liang"],
  ["Style", "Terse biographies; many anecdotes added later in Pei Songzhi’s commentary", "Storytellers’ tales woven together with the historical record"],
];

const VERDICT = {
  fiction: { label: "Fiction", color: COLORS.vermilion },
  embellished: { label: "Embellished", color: COLORS.goldText },
  history: { label: "Mostly true", color: "#4F7A5A" },
};

const SCENES = [
  ["The Peach Garden Oath", "Liu Bei, Guan Yu and Zhang Fei swear brotherhood in a peach orchard.", "The history says only that Liu Bei shared a bed with the two and loved them like brothers. There is no oath.", "fiction"],
  ["Zhang Fei flogs the inspector", "Zhang Fei ties up a corrupt inspector and beats him.", "It was Liu Bei himself who tied him up and gave him two hundred strokes. The novel passed the violence to Zhang Fei to keep Liu Bei gentle.", "embellished"],
  ["Guan Yu kills Hua Xiong", "Guan Yu slays Dong Zhuo’s champion before his cup of wine can cool.", "Hua Xiong was killed by Sun Jian’s army. Guan Yu was not there.", "fiction"],
  ["Diaochan and the chain stratagem", "The beauty Diaochan sets Lü Bu against Dong Zhuo, and Lü Bu kills him.", "Diaochan is fictional. The history mentions only that Lü Bu had an affair with one of Dong Zhuo’s maids and feared discovery.", "fiction"],
  ["Guan Yu’s ride through five passes", "Leaving Cao Cao, Guan Yu fights through five passes and kills six generals.", "He did serve Cao Cao, kill Yan Liang and then leave for Liu Bei — and Cao Cao let him go. The passes are invented.", "embellished"],
  ["Three visits to the thatched cottage", "Liu Bei finally meets Zhuge Liang on his third visit and hears the plan to divide the realm in three.", "Zhuge Liang wrote in his own memorial that the late emperor “visited me three times in my thatched cottage.” Another account says Zhuge Liang went to Liu Bei first.", "history"],
  ["Zhao Yun and Zhang Fei at Changban", "Zhao Yun carries the infant Liu Shan through Cao Cao’s army alone; Zhang Fei drives the enemy back with a roar from a bridge.", "Zhao Yun did protect the baby and Lady Gan, and Zhang Fei did hold the rear with about twenty horsemen, shouting a challenge across the river. The heroics are embellished.", "embellished"],
  ["Borrowing arrows with straw boats", "Zhuge Liang sails straw-lined boats toward Cao Cao’s fleet in the fog and collects 100,000 arrows.", "Invented. It grew from a story of Sun Quan in 213, whose boat, listing under Cao Cao’s arrows, turned round to take arrows on the other side and level itself.", "fiction"],
  ["Huang Gai’s self-inflicted wounds", "Huang Gai has Zhou Yu flog him so that his false surrender to Cao Cao looks genuine.", "The false surrender and the fire ships are historical; the flogging is not.", "embellished"],
  ["Zhuge Liang summons the east wind", "Zhuge Liang prays at an altar for the southeast wind the fire attack needs.", "Invented. At Red Cliffs the commander was Zhou Yu; Zhuge Liang was the envoy who arranged the alliance.", "fiction"],
  ["Guan Yu spares Cao Cao at Huarong", "Guan Yu ambushes the fleeing Cao Cao but lets him go out of gratitude.", "Cao Cao did flee through the mud of the Huarong road, but there was no ambush.", "fiction"],
  ["Zhou Yu dies of jealousy", "Outwitted three times, Zhou Yu dies lamenting, “Having made Yu, why did Heaven make Liang?”", "Invented. Zhou Yu fell ill and died while preparing an invasion of Yi province — a generous man whose company, a veteran said, was like drinking fine wine.", "fiction"],
  ["The single-sword meeting", "Guan Yu attends a Wu banquet armed only with a sword and overawes Lu Su.", "Reversed: in the history Lu Su met Guan Yu and out-argued him over Liu Bei’s refusal to return Jing province.", "fiction"],
  ["Seven captures of Meng Huo", "Zhuge Liang captures and releases the southern chief Meng Huo seven times to win his heart.", "Not in the main text but in a source quoted in Pei Songzhi’s commentary. The southern campaign is real; seven captures is probably exaggeration.", "embellished"],
  ["Executing Ma Su in tears", "Zhuge Liang weeps as he executes Ma Su for disobeying orders at Jieting.", "Essentially true: Zhuge Liang had Ma Su put to death and demoted himself three grades. One account says Ma Su died in prison.", "history"],
  ["The Empty Fort", "Facing Sima Yi’s army, Zhuge Liang opens the gates and plays the zither until Sima Yi withdraws, fearing a trap.", "A similar story appears in Pei Songzhi’s commentary, but Pei himself rejected it: Sima Yi was in Jing province at the time.", "fiction"],
  ["“A dead Zhuge scares off a living Zhongda”", "After Zhuge Liang’s death at Wuzhang Plains, Sima Yi flees when the Shu army turns to fight.", "From a source in Pei Songzhi’s commentary, where it is a saying of the time; Sima Yi replied that he could predict the living but not the dead. The wooden statue in the novel is invented.", "embellished"],
];

const PEOPLE = [
  ["曹操", "Cao Cao", "A treacherous villain who bullies the Han emperor.", "A reformer who revived farming with military colonies, recruited talent regardless of birth and wrote fine poetry. Chen Shou called him “an extraordinary man, a hero beyond his age.”"],
  ["劉備", "Liu Bei", "A paragon of benevolence devoted to the people and his sworn brothers.", "He did win loyalty by his decency, but he was also a hardened soldier who moved from warlord to warlord waiting for his chance."],
  ["諸葛亮", "Zhuge Liang", "A near-magical strategist who commands the wind and foresees the future.", "Chen Shou praised his fair, orderly government — but added that improvised military strategy was not his strength."],
  ["周瑜", "Zhou Yu", "Talented but petty, destroyed by jealousy of Zhuge Liang.", "The commander who won at Red Cliffs, and so musical that people said, “If a note is wrong, Zhou Yu will turn his head.”"],
  ["魯粛", "Lu Su", "A good-natured go-between, flustered by Zhuge Liang and Zhou Yu.", "A strategist who early urged Sun Quan to split the realm with Cao Cao, and who led the alliance with Liu Bei."],
  ["関羽", "Guan Yu", "A godlike paragon of loyalty with his Green Dragon Crescent Blade.", "Brave and loyal, but proud — which soured relations with Wu and led to his death. The crescent blade is a later Song-dynasty weapon; the history never says what he fought with."],
];

const FAQ = [
  { q: "How much of the Romance is true?", a: "The Qing scholar Zhang Xuecheng called it “seven parts fact, three parts fiction.” The people, battles and outcomes broadly follow history; the invention lies in the details of famous scenes, the dialogue and the characters. Because that fiction is concentrated in the best-known scenes, the novel feels further from history than it is." },
  { q: "Why is Liu Bei the hero of the novel?", a: "Chen Shou served the Jin, heirs of Wei, so he treated Wei as legitimate. In the Southern Song, which had lost the north to the Jurchens, people identified with Liu Bei, the Han prince who lost the central plains, and Zhu Xi and others made Shu the legitimate dynasty. Su Shi of the Northern Song wrote of children at storytellers’ shows weeping when Liu Bei lost and cheering when Cao Cao lost. The novel grew out of that tradition." },
  { q: "Where can I read the official history?", a: "There is no complete English translation of the Records of the Three Kingdoms, but many individual biographies have been translated, and Rafe de Crespigny’s studies of the period are standard. Most of the colorful anecdotes behind the novel are in Pei Songzhi’s commentary rather than Chen Shou’s main text." },
];

export default function EnglishSanguoYanyiPage() {
  const chibi = ERAS.find((e) => e.id === "sanguo")?.events.some((ev) => ev.slug === "sanguo--0") ? "/en/events/sanguo--0" : null;
  return (
    <FeaturePage
      title="Romance of the Three Kingdoms vs. History"
      jaPath="/sanguo-yanyi"
      intro="“The Three Kingdoms” means two different books. One is the Records of the Three Kingdoms, the official history written by Chen Shou in the third century; the other is Romance of the Three Kingdoms, the novel attributed to Luo Guanzhong a thousand years later. Most films, comics and games follow the novel, so many people take the Peach Garden Oath or Zhuge Liang summoning the wind for history. This page compares the two and judges the famous scenes one by one."
      related={[
        { href: "/en/sanguo-comparison", label: "Wei, Wu and Shu compared" },
        { href: "/en/sanguo-battles", label: "Three Kingdoms battle map" },
        { href: "/en/four-great-novels", label: "The Four Great Classical Novels" },
      ]}
    >
      <div style={{ ...cardStyle, padding: "12px 14px", marginBottom: 24 }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", color: COLORS.goldText, marginBottom: 6 }}>IN SHORT</div>
        <div style={{ ...serif, fontSize: 15.5, fontWeight: 700, color: COLORS.ink, lineHeight: 1.8 }}>
          The history treats Wei as legitimate; the novel makes Liu Bei of Shu its hero.
        </div>
        <div style={{ fontSize: 13, color: COLORS.inkSoft, marginTop: 4 }}>“Seven parts fact, three parts fiction”: the outline is historical, the famous scenes and characters often are not.</div>
      </div>

      <Section title="The history and the novel compared">
        <DataTable head={["", "Records of the Three Kingdoms", "Romance of the Three Kingdoms"]} rows={COMPARE} />
      </Section>

      <Section title={`Fact or fiction? ${SCENES.length} famous scenes`}>
        <Paras items={["In story order: what the novel says, and what the history says."]} />
        <div className="flex flex-col gap-3 mt-3">
          {SCENES.map(([scene, novel, history, verdict]) => (
            <div key={scene} style={{ ...cardStyle, padding: "12px 14px" }}>
              <div style={{ ...serif, fontSize: 15.5, fontWeight: 700, color: COLORS.ink, marginBottom: 6 }}>
                <span style={{ display: "inline-block", fontSize: 12, fontWeight: 700, color: "#fff", backgroundColor: VERDICT[verdict].color, padding: "1px 8px", marginRight: 8, verticalAlign: "middle" }}>{VERDICT[verdict].label}</span>
                {scene}
              </div>
              <p style={{ fontSize: 13.5, lineHeight: 1.8, color: COLORS.inkSoft, marginBottom: 4 }}><b style={{ color: COLORS.goldText, fontSize: 12 }}>Novel </b>{novel}</p>
              <p style={{ fontSize: 13.5, lineHeight: 1.8, color: COLORS.inkSoft }}><b style={{ color: COLORS.goldText, fontSize: 12 }}>History </b>{history}</p>
            </div>
          ))}
        </div>
        {chibi && (
          <p className="mt-3" style={{ fontSize: 13 }}>
            <Link href={chibi} style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>The Battle of Red Cliffs on the timeline →</Link>
          </p>
        )}
      </Section>

      <Section title="How the characters differ">
        <Paras items={["The novel casts Liu Bei’s side as good and Cao Cao’s as evil, and the men of Wu, Shu’s rival, often become foils."]} />
        <div className="flex flex-col gap-3 mt-3">
          {PEOPLE.map(([ja, name, novel, history]) => {
            const href = personPath(ja);
            return (
              <ItemCard key={name} title={name} links={href ? [{ href, label: name }] : []}>
                <b>Novel:</b> {novel} <b>History:</b> {history}
              </ItemCard>
            );
          })}
        </div>
      </Section>

      <Section title="Pei Songzhi’s commentary: the bridge between history and novel">
        <Paras
          items={[
            "Chen Shou kept only what he judged reliable, so his text is terse. In 429 Pei Songzhi of the Liu Song dynasty added a commentary drawing on some two hundred other works, nearly as long as the original.",
            "Many of the novel’s best stories — the seven captures of Meng Huo, “a dead Zhuge scares off a living Zhongda,” Cao Cao as “a capable minister in peace, a treacherous hero in chaos” — come from this commentary. Pei also noted his own doubts, as with the story behind the Empty Fort. The novel combined these anecdotes with tales that had grown on the storytellers’ stage in the Song and Yuan.",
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
