import Link from "next/link";
import { ERAS, stripRuby, COLORS } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates, figureEnByJa, englishPersonPath } from "@/lib/en";
import { SUIKODEN_CHARACTERS, suikodenCharacterPath } from "@/lib/suikodenCharacters";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import HistoryRegionMap from "@/components/HistoryRegionMap";
import { SUIKODEN_MAP_SPEC } from "@/lib/mapSpecs";
import { HeritageThumb } from "@/components/Shared";
import { FeaturePage, Section, Paras, FlowList, DataTable, NoteCard, NumberBadge, cardStyle, serif, bodyText, jaEventSlug } from "@/components/en/EnFeature";

const title = "Water Margin Explained: Mount Liang, the 108 Heroes and the Real Song Jiang";
const description =
  "A guide to Water Margin (Shuihu zhuan), one of the Four Great Classical Novels: the plot, the historical setting, the main characters and the 108 stars, a map of the real Mount Liang marsh, how the historical Song Jiang rebellion differs from the novel, the versions of the text, and its legacy in Japan.";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/suikoden", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/suikoden", image: { title: "Water Margin", subtitle: "Mount Liang and the 108 heroes", seal: "梁" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

const ev = (key) => {
  const s = jaEventSlug(ERAS, stripRuby, "northernsong", key);
  return s ? `/en/events/${s}` : null;
};
const HUIZONG = figureEnByJa("northernsong", "徽宗");

// Japanese name → detail page: Song Jiang and the court figures are historical person pages, the other heroes character pages
function heroHref(ja) {
  const c = SUIKODEN_CHARACTERS.find((x) => x.image === ja || x.ja.plain === ja);
  return c ? suikodenCharacterPath(c.slug, "en") : englishPersonPath("northernsong", ja);
}
const COURT_COLOR = "#46658F";
const JSS_CREDIT = "Illustrations from the 1883 Qing edition of The Fifth Book of Genius: Water Margin / Wikimedia Commons (public domain)";
const jss = (name) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(`${name}（第五才子書水滸傳）.jpg`)}`;

const STORY = [
  { no: 1, title: "The heroes gather", range: "Chapters 1–40 or so",
    body: "The story opens when Marshal Hong, a high court official, breaks a seal and releases 108 demon stars into the world. Gao Qiu, who rose in the world on nothing more than his skill at kickball, becomes head of the army, and through his tyranny Lin Chong, arms instructor of the imperial guard, is exiled on a false charge. Chao Gai and his band seize the “birthday gifts” — treasure being sent to a corrupt minister — and the clerk Song Jiang becomes a fugitive after killing a woman. One by one, men driven out of society for reasons of their own make their way to Mount Liang." },
  { no: 2, title: "Mount Liang flourishes", range: "Chapters 41–71 or so",
    body: "Once Song Jiang is welcomed at Mount Liang, every battle with government troops and local strongmen brings more heroes, and the marsh fortress grows into a great power. After the chief Chao Gai is killed in battle, Song Jiang succeeds him, and the eminent Lu Junyi joins them. In chapter 71 a stone tablet falls from heaven bearing the names and stars of all 108, and under the banner “Carry out the Way on Heaven’s behalf” their order of rank is fixed." },
  { no: 3, title: "Amnesty: returning to the court", range: "Chapters 72–90 or so",
    body: "Song Jiang had never given up his loyalty to the throne, and longed for “amnesty” (zhao’an) — pardon, and service as imperial troops. After overcoming the obstruction of Gao Qiu and the other treacherous ministers, Mount Liang finally accepts it, and the 108 fight the Liao in the north as an imperial army. The 120-chapter version adds campaigns against the rebels Tian Hu and Wang Qing." },
  { no: 4, title: "The campaign against Fang La and a tragic end", range: "Chapter 90 or so to the end",
    body: "The final battle is against Fang La, who has risen in revolt in Jiangnan. Fang La is defeated after fierce fighting, but the heroes die one after another in battle or of illness, and only 27 — about a quarter — return to the capital in triumph. Song Jiang himself is given poisoned wine by the treacherous ministers and dies, taking his sworn brother Li Kui with him. The story of Mount Liang ends with its loyal heroes unrewarded." },
];

const FLOW = [
  { year: "1069", title: "Wang Anshi’s New Policies", note: "A long feud between the reformers and conservatives divides the court.", href: ev("王安石") },
  { year: "1100", title: "Huizong takes the throne", note: "Under an emperor devoted to the arts, Cai Jing, Tong Guan and others hold power.", anchor: "background" },
  { year: "1115", title: "The Jin is founded", note: "The Jurchen Jin breaks away from the Liao; the Song plans to join the Jin in attacking the Liao from both sides.", href: ev("金の建国") },
  { year: "c. 1119", title: "Song Jiang’s rebellion", note: "Song Jiang and 36 comrades ravage Shandong and Huainan.", anchor: "history-vs-legend" },
  { year: "1120", title: "Fang La’s rebellion", note: "Fang La rises in Jiangnan, which suffers under the levies of the “flower and rock convoys”; he is crushed by Tong Guan’s army the next year.", anchor: "history-vs-legend" },
  { year: "1121", title: "Song Jiang surrenders", note: "According to the History of Song, Song Jiang surrendered after being defeated by Zhang Shuye, prefect of Haizhou.", anchor: "history-vs-legend" },
  { year: "1127", title: "The Jingkang Incident: the fall of the Northern Song", note: "Jin armies take the capital Kaifeng and carry Huizong and Qinzong off to the north.", href: ev("靖康の変") },
  { year: "Yuan era", title: "Old Incidents of the Xuanhe Era", note: "The story of Song Jiang and the 36 is set down in writing, and the heroes appear on the stage in Yuan drama.", anchor: "versions" },
  { year: "Ming era", title: "Water Margin takes shape", note: "The stories are gathered into a long novel attributed to Shi Nai’an and Luo Guanzhong.", anchor: "versions" },
];

const HEROES = [
  { name: "Song Jiang", ja: "宋江", role: "Rank 1 · Star of Heavenly Leader · “Protector of Righteousness”", note: "A minor clerk of Yuncheng County, beloved as “Timely Rain” for his unstinting generosity to people in need. After Chao Gai’s death he becomes chief of Mount Liang and brings about the amnesty." },
  { name: "Wu Yong", ja: "吳用", role: "Rank 3 · Star of Heavenly Intelligence · “Resourceful Star”", note: "A village schoolteacher who becomes Mount Liang’s strategist. He plans the seizure of the birthday gifts and directs many later campaigns." },
  { name: "Lin Chong", ja: "林冲", role: "Rank 6 · Star of Heavenly Valor · “Panther Head”", note: "Arms instructor to the 800,000-strong imperial guard. When Gao Qiu’s adopted son covets his wife, he is framed and exiled, and flees to Mount Liang." },
  { name: "Lu Zhishen", ja: "魯智深", role: "Rank 13 · Star of Heavenly Solitude · “Tattooed Monk”", note: "A former army officer who became a monk after killing a man to protect the weak — a mighty warrior-priest tattooed with flowers all over his body." },
  { name: "Wu Song", ja: "武松", role: "Rank 14 · Star of Heavenly Injury · “The Pilgrim”", note: "The hero who killed a tiger with his bare hands on Jingyang Ridge, also famous for avenging his brother, poisoned by Pan Jinlian and Ximen Qing." },
  { name: "Yang Zhi", ja: "楊志", role: "Rank 17 · Star of Heavenly Darkness · “Blue-Faced Beast”", note: "An officer with a blue birthmark on his face, said to descend from Yang Ye of the Yang family generals. He joins Mount Liang after failing to escort the birthday gifts." },
  { name: "Li Kui", ja: "李逵", role: "Rank 22 · Star of Heavenly Killer · “Black Whirlwind”", note: "A wild man who wields twin axes, yet follows Song Jiang with single-minded devotion as his elder brother — the novel’s best-loved character." },
  { name: "Yan Qing", ja: "燕青", role: "Rank 36 · Star of Heavenly Cleverness · “The Prodigy”", note: "Lu Junyi’s handsome young servant, a man of many talents — wrestling, archery, music — who also helps bring about the amnesty." },
];

const COURT = [
  { name: "Emperor Huizong", ja: "徽宗", role: "Eighth emperor of the Northern Song", note: "A genius of calligraphy and painting who neglected government and left affairs of state to treacherous ministers. The novel shows him as an emperor who understands the heroes’ loyalty but is deceived by his ministers.", img: HUIZONG },
  { name: "Gao Qiu", ja: "高俅", role: "Grand Marshal (the novel’s chief villain)", note: "Taken up by Huizong before his accession for his skill at kickball. In history too he rose to high military office, but the novel makes him the foremost of the treacherous ministers who hound the heroes." },
  { name: "Zhang Shuye", ja: "張叔夜", role: "Prefect of Haizhou", note: "According to the History of Song, he burned Song Jiang’s fleet when it raided Haizhou and forced him to surrender. Later he fought the Jin in the Jingkang Incident, was captured, and died on the way north." },
  { name: "Fang La", ja: "方臘", role: "Rebel leader in Jiangnan", note: "He rose at Muzhou in 1120 and for a time controlled much of Jiangnan, before being captured by Tong Guan’s government army the following year and executed." },
];

const TOP_TEN = [
  ["1", "Heavenly Leader (天魁星)", "Song Jiang", "Protector of Righteousness"],
  ["2", "Heavenly Might (天罡星)", "Lu Junyi", "Jade Unicorn"],
  ["3", "Heavenly Intelligence (天機星)", "Wu Yong", "Resourceful Star"],
  ["4", "Heavenly Leisure (天閑星)", "Gongsun Sheng", "Dragon in the Clouds"],
  ["5", "Heavenly Valiance (天勇星)", "Guan Sheng", "Big Halberd"],
  ["6", "Heavenly Valor (天雄星)", "Lin Chong", "Panther Head"],
  ["7", "Heavenly Ferocity (天猛星)", "Qin Ming", "Thunderbolt"],
  ["8", "Heavenly Prestige (天威星)", "Huyan Zhuo", "Double Clubs"],
  ["9", "Heavenly Heroism (天英星)", "Hua Rong", "Little Li Guang"],
  ["10", "Heavenly Nobility (天貴星)", "Chai Jin", "Little Whirlwind"],
];

const COMPARE = [
  ["Numbers", "Recorded as “Song Jiang and 36 others.”", "108 heroes and a great force of tens of thousands."],
  ["Base", "Roving bandits who fought across Shandong and Huainan; there is little record of Mount Liang as their base.", "A strong mountain stronghold at Mount Liang, defended by a navy."],
  ["Ending", "Defeated by Zhang Shuye at Haizhou in 1121 and surrendered; little is recorded after that.", "Accept amnesty, fight the Liao and Fang La as imperial troops, then are poisoned by treacherous ministers."],
  ["Campaign against Fang La", "Some records say the surrendered Song Jiang joined it, others contradict this; opinions differ.", "Described in detail as Mount Liang’s last great war, in which most of the heroes die."],
  ["Gao Qiu", "A senior military official favored by Huizong; not counted among the notorious “Six Traitors.”", "The foremost treacherous minister and the chief villain of the story."],
];

const VERSIONS = [
  { name: "100-chapter version", note: "A Ming edition. It runs through the amnesty, the war with the Liao and the campaign against Fang La, ending with Song Jiang’s death, and is thought to preserve an older form of the text." },
  { name: "120-chapter version", note: "The Complete Water Margin of Loyalty and Righteousness, published around 1614 at the end of the Ming: the 100-chapter version plus twenty chapters on the campaigns against Tian Hu and Wang Qing." },
  { name: "70-chapter version", note: "The version made by the late-Ming critic Jin Shengtan, who cut the story off at chapter 71, where the 108 are ranked, and ended it with Lu Junyi’s nightmare. It was the most widely read version in the Qing." },
];

const JAPAN = [
  { era: "Edo period", title: "Translations and yomihon", body: "A translation was published in the mid-18th century, and the novel came to be widely read by ordinary people. Kyokutei Bakin translated the Shinpen Suiko gaden, illustrated by Katsushika Hokusai, and the influence of Water Margin is strongly felt in his masterpiece, The Eight Dog Chronicles." },
  { era: "Edo period", title: "Kuniyoshi’s warrior prints", body: "Utagawa Kuniyoshi’s series “One of the 108 Heroes of the Popular Water Margin,” published from around 1827, caused a sensation with its dynamic images of heroes tattooed from head to toe, made Kuniyoshi the leading artist of warrior prints, and is said to have influenced the fashion for tattoos in Edo." },
  { era: "Modern times", title: "Novels, manga and television", body: "Through Yoshikawa Eiji’s Shin Suikoden (unfinished at his death), Shibata Renzaburō’s adaptation, Yokoyama Mitsuteru’s manga, Kitakata Kenzō’s 19-volume reimagining and its sequels Yōreiden and Gakuhiden, and the 1970s television series known in English as The Water Margin, the story has been retold again and again in Japan." },
];

const FAQ = [
  { q: "Is Water Margin a true story?", a: "It is a historical fact, recorded in the History of Song, that at the end of the Northern Song a man named Song Jiang led a revolt with 36 companions and surrendered to government forces. But most of the 108 heroes, their exploits based at Mount Liang, and their wars against the Liao and Fang La after the amnesty are fiction that grew through storytelling and drama." },
  { q: "Was Mount Liang a real place?", a: "Yes. At the foot of Mount Liang, in modern Liangshan County, Shandong, there was once a great marsh, swollen by floods of the Yellow River: that was Liangshanpo. When the Yellow River later changed course, it dried up; Dongping Lake nearby is one of its remnants." },
  { q: "Is there a connection between Yang Zhi and the Yang family generals?", a: "In the novel, Yang Zhi is said to descend from Yang Ye (Yang Linggong), founder of the line of the Yang family generals. That the heir of a great Northern Song military family should fall on hard times and join a band of outlaws is one of the story’s ironies." },
  { q: "Which version should I read — 70, 100 or 120 chapters?", a: "If you want the whole story to the end, read the 100- or 120-chapter version, which runs through the amnesty and the campaign against Fang La to Song Jiang’s death. The 70-chapter version ends at the climax when the 108 are gathered, so it reads briskly, but it does not tell what became of the heroes." },
];

// Map places, numbered roughly in the order they appear in the novel (Haizhou is the historical site)
const PLACES = [
  { no: 1, name: "Shi Family Village and Mount Shaohua (Huazhou)", label: "Mt Shaohua", lon: 110.05, lat: 34.5, labelPos: "below", note: "Home of Shi Jin, “Nine Dragons.” When the authorities learn he has befriended the bandits of nearby Mount Shaohua, he burns his manor and takes to the road: the first hero’s story in the novel." },
  { no: 2, name: "Weizhou", label: "Weizhou", lon: 106.67, lat: 35.55, labelPos: "right", note: "The town (modern Pingliang, Gansu) where the officer Lu Da, later Lu Zhishen, kills the butcher Zheng, “Lord of the West,” with three punches for tormenting a young singer." },
  { no: 3, name: "Mount Wutai", label: "Mt Wutai", lon: 113.58, lat: 39.03, labelPos: "right", note: "The Buddhist holy mountain where the fugitive Lu Da becomes the monk Lu Zhishen. His drunken rampages get him sent away to the capital, Kaifeng." },
  { no: 4, name: "Cangzhou", label: "Cangzhou", lon: 116.85, lat: 38.3, labelPos: "right", note: "Where Lin Chong is exiled on a false charge. After his enemies try to burn him alive in the fodder depot, he kills them and, on Chai Jin’s recommendation, heads for Mount Liang." },
  { no: 5, name: "Mount Liang marsh (Liangshanpo)", label: "Mount Liang", lon: 116.15, lat: 35.85, labelPos: "right", note: "The heroes’ base, near modern Liangshan County, Shandong. Yuncheng County, where Song Jiang served as a clerk, lies just to the south." },
  { no: 6, name: "Jingyang Ridge (Yanggu)", label: "Jingyang Ridge", lon: 115.78, lat: 36.12, labelPos: { dx: 8, dy: -14 }, note: "The pass where Wu Song killed a man-eating tiger with his bare hands." },
  { no: 7, name: "Mengzhou", label: "Mengzhou", lon: 112.8, lat: 34.9, labelPos: "above", note: "Where the exiled Wu Song thrashes Jiang the Door God to win back the Happy Grove tavern, then takes bloody revenge on the officials who frame him and flees." },
  { no: 8, name: "Qingzhou (Twin Dragon Mountain, Qingfeng Fort)", label: "Qingzhou", lon: 118.48, lat: 36.69, labelPos: "right", note: "The district of Twin Dragon Mountain, held by Lu Zhishen, Yang Zhi and Wu Song, and of Qingfeng Fort, guarded by Hua Rong. They all later join Mount Liang." },
  { no: 9, name: "Jiangzhou", label: "Jiangzhou", lon: 116.0, lat: 29.7, labelPos: "left", note: "The town (modern Jiujiang) where the exiled Song Jiang writes a seditious poem and is nearly executed, until the Mount Liang band storms the execution ground." },
  { no: 10, name: "Gaotang", label: "Gaotang", lon: 116.25, lat: 36.85, labelPos: "left", note: "Where Chai Jin is imprisoned. The prefect Gao Lian’s sorcery holds off the Mount Liang army until Gongsun Sheng is fetched back to defeat him." },
  { no: 11, name: "Daming", label: "Daming", lon: 115.15, lat: 36.28, labelPos: "left", note: "Lu Junyi’s hometown and the Song Northern Capital, which the Mount Liang army attacks to rescue him." },
  { no: 12, name: "Muzhou", label: "Muzhou", lon: 119.0, lat: 29.6, labelPos: "left", note: "Where Fang La rose in revolt (around modern Chun’an and Jiande, Zhejiang); after the fight for Hangzhou, it is the scene of the novel’s last great battle." },
  { no: 13, name: "Haizhou (historical)", label: "Haizhou", lon: 119.2, lat: 34.6, labelPos: "right", note: "Where the historical Song Jiang was defeated by Zhang Shuye and surrendered (modern Lianyungang)." },
];

const MAP_TEXT = {
  ariaLabel: "Map of places in Water Margin",
  scrollHint: "← Scroll the map sideways →",
  capital: { label: "Kaifeng (Song capital)", lon: 114.35, lat: 34.8, labelPos: "right" },
  mountains: [{ label: "Mt Tai", lon: 117.1, lat: 36.25, labelPos: "right" }],
  cities: [
    { label: "Yanjing (Liao)", lon: 116.4, lat: 39.9, labelPos: "right" },
    { label: "Taiyuan", lon: 112.55, lat: 37.87, labelPos: "right" },
    { label: "Chang’an", lon: 108.95, lat: 34.27, labelPos: "left" },
    { label: "Luoyang", lon: 112.45, lat: 34.62, labelPos: "below" },
    { label: "Yangzhou", lon: 119.43, lat: 32.4, labelPos: "right" },
    { label: "Jiangning", lon: 118.8, lat: 32.05, labelPos: "left" },
    { label: "Hangzhou", lon: 120.17, lat: 30.27, labelPos: "right" },
  ],
  regions: [
    { label: "LIAO", lon: 114.0, lat: 40.45, size: 18, spacing: 3 },
    { label: "WESTERN XIA", lon: 108.6, lat: 39.4, size: 18, spacing: 3 },
    { label: "NORTHERN SONG", lon: 110.8, lat: 33.3, size: 18, spacing: 3 },
  ],
  seas: [
    { label: "Bohai", lon: 120.2, lat: 38.6 },
    { label: "Yellow Sea", lon: 120.7, lat: 35.0 },
  ],
  riverLabels: [
    { label: "Yellow River", lon: 110.9, lat: 36.9, rotate: 90 },
    { label: "Yellow R. (Song)", lon: 115.88, lat: 37.78, rotate: -61, small: true },
    { label: "Yellow R. today", lon: 117.55, lat: 37.3, rotate: -34, small: true },
    { label: "Yangtze", lon: 110.9, lat: 31.2 },
    { label: "Huai", lon: 115.4, lat: 32.75 },
    { label: "Han", lon: 109.4, lat: 32.45 },
    { label: "Wei", lon: 107.6, lat: 34.6 },
    { label: "Bian Canal", lon: 116.75, lat: 34.05, rotate: 25, small: true },
  ],
  legend: {
    place: "Places in the story (numbers match the list)",
    capital: "Song capital",
    city: "Major city",
    marsh: "Approximate extent of the Mount Liang marsh",
    river: "River",
    dottedRiver: "Lower Yellow River today",
    canal: "Canal",
    border: "Song, Liao and Western Xia borders (approx.)",
  },
};

function SuikodenMapCard() {
  return (
    <div style={{ ...cardStyle, padding: 16, marginBottom: 16 }}>
      <p style={{ fontSize: 12, color: COLORS.inkSoft, marginBottom: 10 }}>
        North and central China at the end of the Northern Song (around 1120). The red numbers mark the places listed below; click one to jump to its description. At the time, the Yellow River flowed northeast past Daming and reached the sea near modern Tianjin.
      </p>
      <HistoryRegionMap spec={SUIKODEN_MAP_SPEC} places={PLACES} t={MAP_TEXT} />
    </div>
  );
}

function PersonCard({ name, role, note, imageUrl, href }) {
  return (
    <div className="flex gap-3 p-3" style={cardStyle}>
      {imageUrl && (
        <div className="flex items-center justify-center shrink-0" style={{ width: 72, height: 88, backgroundColor: "#EFE7D0", border: `1px solid ${COLORS.mist}`, overflow: "hidden" }}>
          <HeritageThumb imageUrl={imageUrl} name={name} type="figure" />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div style={{ ...serif, fontSize: 16, fontWeight: 700, color: COLORS.ink }}>
          {href ? (
            <Link href={href} style={{ color: COLORS.ink, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
              {name}
            </Link>
          ) : (
            name
          )}
        </div>
        <div style={{ fontSize: 12, color: COLORS.vermilion, marginTop: 2 }}>{role}</div>
        <p style={{ fontSize: 13.5, lineHeight: 1.75, color: COLORS.inkSoft, marginTop: 4 }}>{note}</p>
      </div>
    </div>
  );
}

export default function EnglishSuikodenPage() {
  return (
    <FeaturePage
      title="Water Margin: Mount Liang and the 108 Heroes"
      jaPath="/suikoden"
      intro="Water Margin (Shuihu zhuan) is a long novel set in the reign of Emperor Huizong at the end of the Northern Song, in which 108 heroes, driven out by corrupt officials and treacherous ministers, gather at the Mount Liang marsh and fight under the banner “Carry out the Way on Heaven’s behalf.” It is counted among China’s Four Great Classical Novels, alongside Romance of the Three Kingdoms, Journey to the West and Dream of the Red Chamber. Behind it lies a real rebellion led by Song Jiang at the end of the Northern Song. This page covers the plot and characters, the real Mount Liang, and how history differs from the novel."
      related={[
        { href: "/en/eras/northernsong", label: "The Northern Song" },
        { href: "/en/four-great-novels", label: "The Four Great Classical Novels" },
        { href: "/en/yangjiajiang", label: "The Generals of the Yang Family" },
        { href: "/en/novelists", label: "Japanese novelists of Chinese history" },
        { href: "/en/song-yuan-battles", label: "Song, Jin and Yuan battles" },
      ]}
    >
      <Section title="The story">
        <div className="flex flex-col gap-3">
          {STORY.map((s) => (
            <div key={s.no} className="flex gap-3 p-4" style={cardStyle}>
              <NumberBadge n={s.no} />
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span style={{ ...serif, fontSize: 16, fontWeight: 700, color: COLORS.ink }}>{s.title}</span>
                  <span style={{ fontSize: 12, color: COLORS.goldText }}>{s.range}</span>
                </div>
                <p style={{ ...bodyText, marginTop: 6 }}>{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="The setting: the reign of Huizong" id="background">
        <Paras items={[
          "Huizong, who took the throne in 1100, was an artist by temperament: he created his own “slender gold” style of calligraphy and was a master painter of birds and flowers. But he cared little for government, real power fell to the chief minister Cai Jing and the eunuch Tong Guan, and corruption spread through the court.",
          "The “flower and rock convoys” (huashigang), which brought rare stones and trees from Jiangnan to the capital for Huizong’s gardens, laid a heavy burden on the people. Revolts and banditry broke out everywhere, and in 1120 Fang La rose in Jiangnan. Song Jiang’s rebellion was one of the events of this unsettled time. That Water Margin takes the view that “the fault lies not with the emperor but with the treacherous ministers who deceive him” reflects the memory of this age.",
          "The Song then allied with the rising Jin to attack the Liao, only to be invaded by the Jin itself; in the Jingkang Incident of 1127 the Northern Song fell. The heroes of Water Margin live out their story in the last decade or so of the Northern Song’s slide toward ruin.",
        ]} />
      </Section>

      <Section title="Timeline: the age of Water Margin and how the novel took shape"><FlowList items={FLOW} /></Section>

      <Section title="Where was Mount Liang?">
        <Paras items={[
          "Mount Liang (Liangshanpo) is no imaginary place: it was a marsh spreading out at the foot of Liangshan, a small mountain in modern Liangshan County, Shandong (po means a lake or marsh). The area had been wetland since ancient times, known as the Daye or Juye marsh, and from the Five Dynasties through the Northern Song repeated breaches of the Yellow River poured water into it until it became a great lake.",
          "Surrounded by tangled waterways and thick reeds, Mount Liang was hard for government troops to attack, and in Northern Song times it really did become a hideout for bandits. The vast water fortress of “eight hundred li” described in Water Margin is an exaggeration built on the memory of this landscape.",
          "Later, when the Yellow River shifted its course south, the water receded and the lake gradually dried up. Today Liangshan has been developed as a Water Margin pilgrimage site, with buildings such as the Hall of Loyalty recreated on the mountain, and nearby Dongping Lake is regarded as a remnant of the old expanse of water.",
        ]} />
        <div style={{ marginTop: 16 }}><SuikodenMapCard /></div>
        <div className="flex flex-col gap-2">
          {PLACES.map((p) => (
            <div key={p.no} id={`place-${p.no}`} className="flex gap-3 px-4 py-3" style={{ ...cardStyle, scrollMarginTop: 16 }}>
              <NumberBadge n={p.no} />
              <div>
                <div style={{ ...serif, fontSize: 15, fontWeight: 700, color: COLORS.ink }}>{p.name}</div>
                <div style={{ fontSize: 13.5, lineHeight: 1.7, color: COLORS.inkSoft }}>{p.note}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Main characters">
        <div style={{ ...serif, fontSize: 15, fontWeight: 700, color: "#AB3F2A", marginBottom: 8 }}>The heroes of Mount Liang</div>
        <div className="flex flex-col gap-3">
          {HEROES.map((h) => <PersonCard key={h.name} {...h} imageUrl={jss(h.ja)} href={heroHref(h.ja)} />)}
        </div>
        <div style={{ ...serif, fontSize: 15, fontWeight: 700, color: COURT_COLOR, margin: "20px 0 8px" }}>The court and historical figures</div>
        <div className="flex flex-col gap-3">
          {COURT.map((c) => <PersonCard key={c.name} {...c} imageUrl={c.img?.imageUrl} href={heroHref(c.ja)} />)}
        </div>
        <p style={{ fontSize: 12, color: COLORS.note, marginTop: 8 }}>Hero portraits: {JSS_CREDIT}.{HUIZONG?.credit ? ` Huizong: ${HUIZONG.credit}` : ""}</p>
        <p style={{ fontSize: 13, color: COLORS.inkSoft, marginTop: 10 }}>Click a name for a page on that person: Song Jiang, Huizong, Gao Qiu, Zhang Shuye and Fang La as historical figures, the other heroes as characters of the novel.</p>
      </Section>

      <Section title="The 108 stars">
        <Paras items={[
          "The 108 heroes are said to be reincarnations of 108 stars. The top 36 are the “Heavenly Spirits” (tiangang) and the other 72 the “Earthly Fiends” (disha), and each has a star name of its own, such as “Star of Heavenly Leader” or “Star of Earthly Leader.”",
          "In chapter 71, when Mount Liang holds a ceremony to worship heaven, a stone tablet falls from the sky inscribed with the names, stars and ranks of all 108, fixing Mount Liang’s order as the will of heaven. Each hero also has a nickname — “Timely Rain,” “Panther Head” — that sums up his character in a phrase.",
        ]} />
        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: 12, color: COLORS.goldText, marginBottom: 6 }}>The top ten in rank</div>
          <DataTable head={["Rank", "Star", "Name", "Nickname"]} rows={TOP_TEN} />
        </div>
      </Section>

      <Section title="The historical Song Jiang and the novel" id="history-vs-legend">
        <Paras items={[
          "According to the official History of Song, in the Xuanhe era (1119–1125) Song Jiang rose in revolt with 36 companions and ravaged the country from Shandong to Huainan. Even government troops had trouble with him, but in 1121, when he appeared at Haizhou, the prefect Zhang Shuye ambushed him and burned his boats, and he surrendered.",
          "What became of Song Jiang after his surrender is unclear. Some records say he joined the campaign against Fang La’s rebellion at about the same time, while other sources can be read to say that after Fang La was defeated Song Jiang was still being captured as a bandit, and scholars disagree. Fragmentary facts like these grew, through storytelling and drama, into the grand tale of the 108.",
        ]} />
        <div style={{ marginTop: 12 }}>
          <DataTable head={["", "History (History of Song and other sources)", "The novel Water Margin"]} rows={COMPARE} />
        </div>
      </Section>

      <Section title="How the novel took shape, and its versions" id="versions">
        <Paras items={[
          "Stories of Song Jiang and his band were told by storytellers in the entertainment quarters from Southern Song times. The Yuan-era Old Incidents of the Xuanhe Era already contains plot lines that lead to the later novel, such as Yang Zhi selling his sword and Chao Gai’s band seizing the birthday gifts, and many Yuan plays featured Li Kui and other heroes.",
          "In the Ming these tales and plays were brought together into the long novel Water Margin. It is attributed to Shi Nai’an, or to Shi Nai’an and Luo Guanzhong together, but nothing is certain. The novel exists in several versions of different lengths and endings, of which three main lines are known.",
        ]} />
        <div className="flex flex-col gap-3" style={{ marginTop: 12 }}>
          {VERSIONS.map((v) => <NoteCard key={v.name} title={v.name}>{v.note}</NoteCard>)}
        </div>
      </Section>

      <Section title="Water Margin in Japan">
        <div className="flex flex-col gap-3">
          {JAPAN.map((j) => <NoteCard key={j.title} title={`${j.title} (${j.era})`}>{j.body}</NoteCard>)}
        </div>
        <p style={{ fontSize: 13, color: COLORS.inkSoft, marginTop: 12 }}>
          The story of Yang Ye and his family, Yang Zhi’s ancestors, is told on <Link href="/en/yangjiajiang" style={{ color: COLORS.vermilion }}>The Generals of the Yang Family</Link>.
        </p>
      </Section>

      <Section title="Common questions about Water Margin">
        <div className="flex flex-col gap-3">
          {FAQ.map((f) => <NoteCard key={f.q} title={f.q}>{f.a}</NoteCard>)}
        </div>
      </Section>
    </FeaturePage>
  );
}
