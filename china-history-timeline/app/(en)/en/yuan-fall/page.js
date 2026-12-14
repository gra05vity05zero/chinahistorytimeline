import { ERAS, stripRuby } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { EnDynastyFallArticle } from "@/components/en/EnDynastyFall";

const title = "Why Did the Yuan Dynasty Fall? Five Reasons Mongol Rule in China Lasted Under a Century";
const description =
  "The Yuan ruled China as part of a Mongol empire that spanned Eurasia, so why was it driven out of China in 1368? Succession struggles, rule that put the Mongols first, runaway paper money and bankruptcy, the Yellow River floods and the great river works, and the Red Turban Rebellion and the dismissal of Toghto — with a timeline and comparison table.";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/yuan-fall", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/yuan-fall", type: "article", image: { title: "Why Did the Yuan Fall?", subtitle: "Five reasons", seal: "元" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

const ja = (eraId, key) => ERAS.find((e) => e.id === eraId)?.events.find((ev) => stripRuby(ev.title).includes(key))?.slug || null;

const ARTICLE = {
  title,
  description,
  jaPath: "/yuan-fall",
  h1: "Why Did the Yuan Dynasty Fall?",
  meta: "Founded: 1271 · Driven from China: 1368 · Capital: Dadu (modern Beijing)",
  intro:
    "The Yuan was founded in 1271 by Khubilai, grandson of Genghis Khan, and after destroying the Southern Song in 1279 it ruled all of China. As part of a Mongol empire linking the east and west of Eurasia, it was the China that Marco Polo visited and that twice sent invasion fleets against Japan. Yet Yuan rule did not last: in 1368 the armies of the new Ming dynasty took Dadu, and the Yuan court withdrew to the Mongolian steppe. How did a dynasty with the most formidable cavalry in the world lose China in less than a century? Here are the five reasons, with a timeline and a comparison table.",
  related: [
    { href: "/en/eras/yuan", label: "The Yuan dynasty" },
    { href: "/en/song-yuan-battles", label: "Song and Yuan battle map" },
    { href: "/en/japan-china-relations", label: "Japan–China relations" },
    { href: "/en/ming-fall", label: "Why the Ming fell" },
  ],
  factsHeading: "The fall of the Yuan in brief",
  facts: [
    { q: "When did it fall?", a: "In 1368, when Ming armies approached Dadu and the Emperor Shun (Toghon Temür) abandoned the city for the Mongolian steppe. The dynasty lived on in Mongolia as the Northern Yuan." },
    { q: "How long did it last?", a: "97 years from its founding in 1271 — only 89 if counted from 1279, when it conquered the Southern Song and united China." },
    { q: "Who brought it down?", a: "Zhu Yuanzhang (the Hongwu Emperor), founder of the Ming, who was born a poor peasant and rose out of the Red Turban Rebellion." },
    { q: "The five reasons", a: "(1) Succession struggles (2) rule that put the Mongols first (3) runaway paper money and bankruptcy (4) the Yellow River floods and the great river works (5) the Red Turban Rebellion and the dismissal of Toghto." },
  ],
  basics: {
    heading: "The Yuan dynasty: basic facts",
    blocks: [
      {
        h3: "Founding and heyday (1260–1294)",
        paras: [
          "The descendants of Genghis Khan, who united the Mongolian steppe in 1206, extended their rule over northern China, Central Asia, Russia and Iran. His grandson Khubilai became Great Khan in 1260, adopted the dynastic name “Great Yuan” in 1271 and made Dadu (modern Beijing) his capital. He took the Southern Song capital Lin’an in 1276 and destroyed the Southern Song completely at Yamen in 1279. A relay-post system and sea trade bound east and west together, and Marco Polo came from Italy in this age.",
          "Yet Khubilai’s expeditions against Japan (1274 and 1281), Vietnam and Java all failed, at a heavy cost in men and money. After his death in 1294 the Yuan, lacking a strong leader, turned to fighting within.",
        ],
      },
      {
        h3: "Key emperors of the Yuan’s decline",
        rulers: [
          { name: "Khubilai (Shizu)", reign: "1260–1294", note: "He founded the Yuan, destroyed the Southern Song and united China. His last years were troubled by failed expeditions and financial strain." },
          { name: "Shidebala (Yingzong)", reign: "1320–1323", note: "He promoted Chinese scholars and pushed reforms, but was murdered at Nanpo by Mongol nobles who opposed him (the Nanpo Incident)." },
          { name: "Tugh Temür (Wenzong)", reign: "1328–1332", note: "Enthroned by the powerful minister El Temür. His elder brother and rival, Mingzong, died suddenly just after taking the throne — probably poisoned." },
          { name: "Toghon Temür (Emperor Shun)", reign: "1333–1370", note: "The last emperor, enthroned at thirteen. The Ming named him “Shun,” meaning he “complied with Heaven” in leaving; his Mongol temple name is Huizong." },
        ],
      },
      {
        h3: "The retreat of the Yuan (1368)",
        paras: [
          "In January 1368 Zhu Yuanzhang proclaimed himself emperor at Yingtian (modern Nanjing) and named his dynasty Ming. He sent his general Xu Da north at once, and by autumn the Ming army was nearing Dadu. The Emperor Shun abandoned the capital without a fight and fled to the summer capital Shangdu; the Ming entered Dadu and renamed it Beiping. Yuan emperors went on claiming the throne on the Mongolian steppe (the Northern Yuan), and the Emperor Shun died at Yingchang in 1370. Chinese history conventionally dates the fall of the Yuan to 1368, when the Ming took Dadu.",
        ],
      },
    ],
  },
  reasonsHeading: "Five reasons the Yuan fell",
  reasonsLead:
    "The succession struggles after Khubilai’s death (reason 1) and a form of rule that kept the Chinese out of power (2) were the foundation. Financial chaos (3) impoverished the people, the Yellow River floods and the great river works (4) sparked the Red Turban Rebellion, and quarrels at court kept the Yuan from putting it down (5).",
  reasons: [
    {
      title: "Succession struggles",
      body: [
        "Mongol tradition chose the next Great Khan in an assembly of leading kinsmen (the kurultai), with no fixed rule such as succession by the eldest son. After Khubilai’s death the throne was decided by maneuvering among the imperial clan and powerful ministers, and in the roughly twenty-five years from 1307 eight emperors came and went.",
        "In 1323 the reforming Shidebala (Yingzong) was murdered by Mongol nobles who opposed him (the Nanpo Incident). In 1328 factions in Dadu and Shangdu each enthroned an emperor and went to war (the War of the Two Capitals), and the victorious minister El Temür took control. Emperors were made by ministers, ministers fought one another, and almost no emperor settled down to govern the country as a whole. Under the Emperor Shun, too, the chief minister Bayan and his nephew Toghto struggled for power.",
      ],
    },
    {
      title: "Rule that put the Mongols first",
      body: [
        "Under the Yuan the key posts in government and the army went to Mongols and to semuren from Central and Western Asia, while the people of the former Jin (“Han”) and of the former Southern Song (“southerners”) found it hard to rise. The fourfold division into Mongols, semuren, Han and southerners was once seen as a rigid caste system; many historians now see it as looser differences of treatment by origin. Even so, the Han and southerners who made up the vast majority of the population were kept from power.",
        "The civil service examinations, the path into government since the Song, were not held for about forty years after the Yuan’s founding, and when they finally resumed in 1315 the hundred places for successful candidates were divided twenty-five to each of the four groups — so Mongols and semuren, under a tenth of the population, took half. In 1335 the chief minister Bayan abolished the examinations for a time. Educated Chinese lost their way into government and never felt Yuan rule as their own; such men would later join the rebels and help found the Ming.",
      ],
    },
    {
      title: "Runaway paper money and bankruptcy",
      body: [
        "The Yuan made its paper currency, the chao, legal tender throughout the empire and backed it with the promise of exchange for silver. But from Khubilai’s later years, the costs of repeated expeditions, the huge gifts every new emperor showered on his kinsmen, and donations to Tibetan Buddhist monasteries piled up, and the budget ran a constant deficit.",
        "The shortfall was covered by printing more chao, and its value kept falling. The new notes issued in 1350 (the Zhizheng chao) were printed in such quantities that they collapsed in value, and people reportedly went back to barter. The state also relied heavily on its salt monopoly and kept salt prices high, so salt smuggling spread everywhere. Zhang Shicheng, who set up for himself during the Red Turban Rebellion, had been a foreman of salt bargemen.",
      ],
    },
    {
      title: "The Yellow River floods and the great river works",
      body: [
        "From the 1330s famines, epidemics and floods struck one region after another. In 1344 the Yellow River burst its dikes and changed course, flooding wide areas of Shandong and Henan and damaging the salt fields — and the salt revenue. In 1351, on the orders of the chief minister Toghto, Jia Lu gathered 150,000 laborers and 20,000 soldiers for a great project to return the river to its old course. The work itself succeeded, and a canal named after Jia Lu survives.",
        "But drawing huge numbers of people from famine-stricken regions created the tinder for revolt. Even before the work began a rhyme went round: “When the one-eyed stone man appears, the Yellow River will be stirred and the realm will rise in revolt.” And a one-eyed stone figure was duly dug up at the works — said to have been buried there in advance by the conspirators. That same year believers in the White Lotus teaching, which proclaimed that the Buddha Maitreya was about to come into the world, rose in arms.",
      ],
    },
    {
      title: "The Red Turban Rebellion and the dismissal of Toghto",
      body: [
        "In 1351 White Lotus followers led by Han Shantong and Liu Futong rose, wearing red headscarves (the Red Turban Rebellion). Han Shantong was soon captured, but Liu Futong set up his son Han Lin’er as ruler of a restored “Song,” and the rebellion spread rapidly from Henan to the Yangtze valley. It was in 1352 that Zhu Yuanzhang, a former mendicant monk, joined the army of Guo Zixing, which had risen at Haozhou.",
        "The Yuan still had the strength to recover. Toghto led a great army in person, defeated the rebels, and in 1354 had Zhang Shicheng — the salt trader turned rebel — besieged at Gaoyou, on the point of surrender. But the Emperor Shun, believing the slanders of Toghto’s enemies at court, dismissed him at this decisive moment. Leaderless, the great army scattered, and many of its soldiers joined the rebels. Toghto was poisoned in exile, and the Yuan never again had a chance to suppress the revolt by its own strength. Zhu Yuanzhang, based at Nanjing, went on to defeat his rivals Chen Youliang and Zhang Shicheng, founded the Ming in 1368 and marched on Dadu.",
      ],
    },
  ],
  comparison: [
    ["(1) Succession struggles", "Foundation", "From 1294", "Yingzong, El Temür, Bayan", "Emperors were puppets of ministers; government never stabilized"],
    ["(2) Mongols first", "Foundation", "From the start", "Khubilai, Bayan", "Chinese scholars were shut out, and Yuan rule never took root"],
    ["(3) Paper money and bankruptcy", "Accelerant", "From the late 13th century", "The Yuan court", "Prices soared, breeding salt smugglers and future rebels"],
    ["(4) Floods and river works", "Turning point", "1344–1351", "Toghto, Jia Lu", "Masses of hungry people were gathered — tinder for revolt"],
    ["(5) Red Turbans and Toghto’s fall", "Trigger", "1351–1368", "Liu Futong, Emperor Shun, Toghto, Zhu Yuanzhang", "The chance to crush the revolt was lost, and the Ming took Dadu"],
  ],
  chronology: {
    heading: "Timeline: from the founding of the Yuan to its retreat",
    lead: "About a century from the founding in 1271 to the loss of Dadu to the Ming in 1368. Just seventeen years after the Red Turban Rebellion (1351) the Yuan lost China; those later events are marked in red.",
    items: [
      { y: "1271", text: "Khubilai adopts the dynastic name “Great Yuan.”" },
      { y: "1274", text: "The first invasion of Japan. With the second in 1281, the Japanese expeditions end in failure." },
      { y: "1279", text: "The Battle of Yamen destroys the Southern Song; China is united." },
      { y: "1294", text: "Khubilai dies.", sub: "Succession struggles" },
      { y: "1315", text: "The examinations resume, with places divided equally among the four groups." },
      { y: "1323", text: "The Nanpo Incident: Shidebala (Yingzong) is murdered." },
      { y: "1328", text: "The War of the Two Capitals: factions in Dadu and Shangdu fight over the throne." },
      { y: "1333", text: "Toghon Temür (the Emperor Shun) takes the throne at thirteen." },
      { y: "1340", text: "Toghto drives out his uncle, the chief minister Bayan, and takes power." },
      { y: "1344", text: "The Yellow River bursts its dikes, devastating Shandong and Henan." },
      { y: "1350", text: "New paper money (the Zhizheng chao) is issued; prices soar." },
      { y: "1351", text: "Jia Lu begins the great Yellow River works. The Red Turban Rebellion breaks out.", late: true, sub: "Red Turbans" },
      { y: "1352", text: "Zhu Yuanzhang joins the army of Guo Zixing.", late: true },
      { y: "1354", text: "Toghto besieges Zhang Shicheng at Gaoyou but is dismissed.", late: true },
      { y: "1356", text: "Zhu Yuanzhang takes Jiqing (Nanjing) and makes it his base.", late: true },
      { y: "1363", text: "Zhu Yuanzhang defeats Chen Youliang at the Battle of Lake Poyang.", late: true },
      { y: "1367", text: "Zhu Yuanzhang destroys Zhang Shicheng.", late: true },
      { y: "1368", text: "Zhu Yuanzhang founds the Ming. The Emperor Shun abandons Dadu and flees north.", late: true, sub: "Retreat of the Yuan" },
      { y: "1370", text: "The Emperor Shun dies at Yingchang. The Yuan lives on in Mongolia as the Northern Yuan.", late: true },
    ],
  },
  whatIf: {
    heading: "What if Toghto had not been dismissed?",
    paras: [
      "In 1354 Toghto’s great army had Zhang Shicheng cornered at Gaoyou. Had he taken the city and gone on to crush the Red Turbans one by one, could Yuan rule in China have lasted much longer?",
      "The rebels were still divided, and a determined effort by the Yuan’s regular army might well have beaten them piecemeal. Toghto was an able minister who restored the examinations, worked with Chinese officials and, with the river works, was trying to rebuild the state. Had he stayed in command, he could at least have slowed the spread of revolt across the south.",
      "But a discredited currency, endless famine and plague, and a court consumed by feuds among ministers were problems no single man could fix. Indeed, the Emperor Shun’s decision to cast off his greatest servant at the most critical moment says everything about the Yuan court. Toghto’s dismissal was the moment the Yuan lost its last chance to recover by its own strength. (This section is informed speculation based on the sources.)",
    ],
  },
  after: {
    heading: "What happened after the Yuan fell?",
    paras: [
      "After taking Dadu, Zhu Yuanzhang (the Hongwu Emperor) kept sending armies onto the steppe. The Yuan imperial line continued in Mongolia as the Northern Yuan until 1388, when Tögüs Temür, routed by a Ming army, was killed by a kinsman and the line of Great Khans descended from Khubilai was broken. Still, the Mongol tribes remained powerful, and for nearly three hundred years the Ming struggled to defend its northern frontier. Some Ming institutions were designed to avoid the Yuan’s mistakes; others repeated them.",
    ],
    cards: [
      ["A Chinese dynasty restored", "In the year of his accession the Hongwu Emperor banned Mongol dress, speech and names and proclaimed a return to the traditions of the Tang and Song. The examinations were honored again and Chinese scholars returned to the center of government. (A lesson from reason 2.)"],
      ["Rules of succession", "The Hongwu Emperor decreed that the throne should pass down the eldest son’s line and named his grandson, the Jianwen Emperor, as heir. Soon after his death the boy’s uncle, the Yongle Emperor, seized the throne (the Jingnan campaign). (Reason 1 was repeated.)"],
      ["Paper money fails again", "The Ming also issued paper money, the Da Ming Baochao, but printed too many notes that could not be exchanged for silver; their value collapsed, and by the fifteenth century silver had become the main currency. (Reason 3 was repeated.)"],
      ["The northern threat endures", "In 1449 the Ming Zhengtong Emperor was captured by the Oirat Mongols (the Tumu Crisis). The Great Wall that survives today was built by the Ming to guard against the Mongols after it had driven out the Yuan."],
    ],
  },
  summary: [
    "The Yuan was founded by Khubilai in 1271 and united China in 1279, but lost Dadu to the Ming in 1368 and withdrew to the Mongolian steppe. After Khubilai’s death, succession struggles brought eight emperors in about twenty-five years, and rule that put the Mongols first shut Chinese scholars out of government (the foundation); runaway paper money and the salt monopoly drove up prices and impoverished the people (the accelerant); the Yellow River floods and the great river works became the tinder for revolt (the turning point); and in the middle of the Red Turban Rebellion the Emperor Shun dismissed Toghto, opening the way for Zhu Yuanzhang (the trigger).",
    "The Yuan won China with the most powerful army in the world, but never shared the running of China with the Chinese. Succession feuds kept the government unstable, and when runaway paper money and natural disasters drove the people to the edge, hardly anyone in the country was willing to defend it. Yet the Yuan was less a dynasty that perished than one that gave up China and went home to the steppe — and the long rivalry between the Mongols and the Ming continued after its time in China was over.",
  ],
  faq: [
    { q: "How long did the Yuan dynasty last?", a: "97 years, from Khubilai’s adoption of the name “Great Yuan” in 1271 to the loss of Dadu in 1368 — 89 years if counted from 1279, when it ruled all of China, short for a unifying dynasty. The Yuan imperial line, however, continued on the Mongolian steppe as the Northern Yuan." },
    { q: "What was the main reason the Yuan fell?", a: "Succession struggles after Khubilai’s death kept the government unstable, and because the Yuan kept the Chinese out of government it never won their support. As runaway paper money and the Yellow River floods brought misery, the Red Turban Rebellion broke out, and quarrels at court kept the Yuan from putting it down." },
    { q: "Who brought down the Yuan?", a: "Zhu Yuanzhang (the Hongwu Emperor), founder of the Ming. Born into a poor peasant family, he rose from mendicant monk to Red Turban soldier to emperor. The army that took Dadu was led by his general Xu Da." },
    { q: "What period of Japanese history was the fall of the Yuan?", a: "The Nanboku-chō period. It was around the time the boy Ashikaga Yoshimitsu became the third Muromachi shogun; Yoshimitsu later opened official relations with the Ming and began the tally trade." },
  ],
  relatedSlugs: [ja("yuan", "元の建国"), ja("yuan", "文永の役"), ja("yuan", "中国統一"), ja("yuan", "紅巾の乱"), ja("yuan", "元の北走"), ja("ming", "明の建国")],
};

export default function EnglishYuanFallPage() {
  return <EnDynastyFallArticle a={ARTICLE} />;
}
