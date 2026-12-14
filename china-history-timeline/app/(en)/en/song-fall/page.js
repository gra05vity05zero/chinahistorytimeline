import { ERAS, stripRuby } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { EnDynastyFallArticle } from "@/components/en/EnDynastyFall";

const title = "Why Did the Song Dynasty Fall? Five Reasons the Northern and Southern Song Ended";
const description =
  "The Song was one of the richest and most cultured ages of Chinese history, so why did the Northern Song fall to the Jin in 1127 and the Southern Song to the Mongol Yuan in 1279? Civil rule and a weak military, the New Policies feud, Huizong’s misrule and the Alliance on the Sea, the Jingkang Incident and the death of Yue Fei, and the Mongol invasion and Jia Sidao’s misgovernment — with a timeline and comparison table.";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/song-fall", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/song-fall", type: "article", image: { title: "Why Did the Song Fall?", subtitle: "Five reasons", seal: "宋" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

const ja = (eraId, key) => ERAS.find((e) => e.id === eraId)?.events.find((ev) => stripRuby(ev.title).includes(key))?.slug || null;

const ARTICLE = {
  title,
  description,
  jaPath: "/song-fall",
  h1: "Why Did the Song Dynasty Fall?",
  meta: "Founded: 960 · Northern Song fell: 1127 · Southern Song fell: 1279 · Capitals: Kaifeng, then Lin’an",
  intro:
    "The Song was founded by Zhao Kuangyin in 960. Paper money, gunpowder, the compass and movable type spread in its time, and its capital Kaifeng, with over a million people, was one of the great cities of the world — in wealth and culture, one of the high points of Chinese history. Yet the Song was destroyed twice by the horse-riding peoples of the north: the Northern Song by the Jin in 1127, and the Southern Song by the Mongol Yuan in 1279. Why could such a rich state not defend itself? Here are the five reasons, with a timeline and a comparison table.",
  related: [
    { href: "/en/eras/northernsong", label: "The Northern Song" },
    { href: "/en/eras/southernsong", label: "The Southern Song" },
    { href: "/en/song-yuan-battles", label: "Song and Yuan battle map" },
    { href: "/en/suikoden", label: "Water Margin" },
  ],
  factsHeading: "The fall of the Song in brief",
  facts: [
    { q: "When did it fall?", a: "The Northern Song fell in 1127, when the Jin took its capital Kaifeng (the Jingkang Incident). The Southern Song, founded by those who escaped south, was destroyed by the Yuan at the Battle of Yamen in 1279." },
    { q: "How long did it last?", a: "319 years from 960 to 1279: about 170 years for the Northern Song and about 150 for the Southern Song." },
    { q: "Who brought it down?", a: "The Jurchen Jin destroyed the Northern Song, and Khubilai Khan’s Yuan the Southern Song — both horse-riding peoples of the north." },
    { q: "The five reasons", a: "(1) Civil rule and a weak military (2) the New Policies feud (3) Huizong’s misrule and the Alliance on the Sea (4) the Jingkang Incident and the death of Yue Fei (5) the Mongol invasion and Jia Sidao’s misgovernment." },
  ],
  basics: {
    heading: "The Song dynasty: basic facts",
    blocks: [
      {
        h3: "Founding and the Northern Song (960–1127)",
        paras: [
          "Zhao Kuangyin, a general of the Later Zhou, the last of the Five Dynasties, was proclaimed emperor by his troops in 960 (the Chenqiao Mutiny) and founded the Song with its capital at Kaifeng (Emperor Taizu). His brother Emperor Taizong had largely reunified China by 979. Having seen the Tang destroyed by its military governors, the Song kept its generals in check and entrusted government to civil officials chosen by examination. Commerce flourished, the world’s first paper money appeared, and writers such as Su Shi and Sima Guang made it an age of culture.",
          "But to the north stood the Khitan Liao and to the northwest the Tangut Western Xia, and the Song never had the Tang’s power to overawe its neighbors. Song history is also the history of buying peace from stronger northern states.",
        ],
      },
      {
        h3: "Key emperors of the Song’s decline",
        rulers: [
          { name: "Emperor Huizong", reign: "1100–1125", note: "An artist-emperor celebrated for his calligraphy and painting. He left government to Cai Jing and others, devoted himself to his gardens, and allied with the Jin against the Liao. Carried off by the Jin in the Jingkang Incident." },
          { name: "Emperor Qinzong", reign: "1125–1127", note: "Given the throne by Huizong as the Jin advanced, he wavered between the peace and war parties, lost Kaifeng and was taken north with his father." },
          { name: "Emperor Gaozong", reign: "1127–1162", note: "Huizong’s ninth son. He founded the Southern Song with its capital at Lin’an (modern Hangzhou), pursued peace with the Jin with Qin Hui, and let Yue Fei die." },
          { name: "Emperor Lizong", reign: "1224–1264", note: "He joined the Mongols to destroy the Jin in 1234, only to be drawn into war with the Mongols at once. In his last years he made Jia Sidao chief minister." },
          { name: "Emperor Duzong", reign: "1264–1274", note: "He left everything to Jia Sidao and was reportedly not even told that Xiangyang was under siege. Lin’an fell two years after his death." },
        ],
      },
      {
        h3: "The falls of the Northern and Southern Song (1127, 1279)",
        paras: [
          "At the end of 1126 the Jin took Kaifeng in their second siege, and in 1127 they carried off the two emperors Huizong and Qinzong along with thousands of members of the imperial clan, consorts and officials (the Jingkang Incident). Huizong’s son Zhao Gou, who had escaped, took the throne and restored the Song; from this point it is called the Southern Song.",
          "The Southern Song faced the Jin across the Huai River for about 150 years. But when the Mongol Yuan army approached Lin’an in 1276, the child Emperor Gong surrendered without a fight. Lu Xiufu and others fled south with young princes and fought on, until in 1279 they were defeated in a sea battle at Yamen in Guangdong, and Lu Xiufu leapt into the sea with the seven-year-old emperor Zhao Bing on his back. The Song was over.",
        ],
      },
    ],
  },
  reasonsHeading: "Five reasons the Song fell",
  reasonsLead:
    "A system that held the generals down so tightly that the army grew weak (reason 1) and a feud among officials over reform (2) were the foundation. Huizong’s diplomatic blunder (3) destroyed the Northern Song; the Southern Song chose a peace that sidelined its fighting generals (4) and never rebuilt its defenses, until it was swallowed by the Mongols, the most formidable enemy in history (5).",
  reasons: [
    {
      title: "Civil rule and a weak military",
      body: [
        "Emperor Taizu persuaded his generals at a banquet to give up their commands (“relinquishing military power over a cup of wine”), rotated commanders so that officers and troops never bonded, and had civil officials decide military strategy; military men were looked down on. There were no more rebellions by governors like those that had destroyed the Tang, but the army, though huge, fought poorly. By the mid-eleventh century it had swollen to 1.25 million men, and their pay consumed most of the state’s spending.",
        "Unable to win wars, the Song bought peace. Under the Treaty of Chanyuan in 1004 it agreed to send the Liao 200,000 bolts of silk and 100,000 taels of silver a year, and in 1044 it made a similar treaty with the Western Xia, paying silk, silver and tea. For the rich Song the sums were affordable and kept the peace for over a century. But its inability to defend itself proved fatal once a stronger enemy appeared.",
      ],
    },
    {
      title: "The New Policies feud",
      body: [
        "As military costs strained the treasury, Emperor Shenzong in 1069 brought in Wang Anshi to launch sweeping reforms — the New Policies: low-interest loans to farmers (the Green Sprouts law), cash payments in place of labor service, and the organization of farmers into militia units — to enrich the state and strengthen the army.",
        "But the New Policies cut into the interests of great landlords and merchants, and Sima Guang, Su Shi and others fiercely opposed them (the Conservatives). When Shenzong died the Conservatives abolished the reforms, and under the next emperor the Reformers returned; the cycle repeated, and reform became a weapon of factional politics. Huizong’s chief minister Cai Jing used the reform banner to purge his opponents, and in 1104 had the names of 309 “Yuanyou partisans,” Sima Guang among them, carved on stone and their descendants barred from office. A program meant to strengthen the state turned into a feud that split the bureaucracy in two.",
      ],
    },
    {
      title: "Huizong’s misrule and the Alliance on the Sea",
      body: [
        "Huizong was a great artist, famous for his “slender gold” calligraphy and his bird-and-flower paintings. He had rare rocks and plants shipped from the south to build his gardens (the “Flower and Rock Network”), and the exactions provoked a great rebellion under Fang La in the south in 1120. Water Margin, too, is set in Huizong’s reign.",
        "Around 1120 the Song exchanged envoys by sea with the Jurchen Jin, who had risen north of the Liao, and agreed to attack the Liao from both sides (the Alliance on the Sea), hoping to regain the Sixteen Prefectures lost in the Five Dynasties period. But Song armies were beaten twice even by the weakened Liao, and it was the Jin who took Yanjing (modern Beijing). The Song could only pay the Jin to buy back Yanjing after its people had been carried off. Having seen how weak the Song was, the Jin used the Song’s sheltering of a defector as a pretext and invaded in 1125.",
      ],
    },
    {
      title: "The Jingkang Incident and the death of Yue Fei",
      body: [
        "As the Jin approached, Huizong hastily abdicated to Qinzong. Qinzong made peace once and the Jin withdrew, but he neither handed over the territory he had promised nor strengthened his defenses, and in 1126 the Jin besieged and took Kaifeng again. In 1127 both emperors were carried off to the far north, never to return (the Jingkang Incident). To lose capital and emperors at one stroke was a humiliation almost without parallel in Chinese history.",
        "Under Gaozong in the south, generals such as Yue Fei and Han Shizhong fought the Jin, and in 1140 Yue Fei advanced almost to Kaifeng. But Gaozong and his chief minister Qin Hui chose peace: they recalled Yue Fei, imprisoned him on false charges and had him killed at the end of 1141. Under the Shaoxing Treaty concluded that year, the Song became a vassal of the Jin and paid 250,000 taels of silver and 250,000 bolts of silk a year. Peace gave the Southern Song another 150 years, but it lost the strength and the will to recover the north, and the chance to rebuild its army.",
      ],
    },
    {
      title: "The Mongol invasion and Jia Sidao’s misgovernment",
      body: [
        "In the thirteenth century the Mongols, united by Genghis Khan, conquered an empire stretching across Eurasia. In 1234 the Southern Song joined them to destroy its old enemy the Jin, then sent troops to retake the old capitals of Kaifeng and Luoyang — starting a war with the Mongols that would last more than forty years. The Song held out well behind the Yangtze and its fortified cities, and in 1259 the Mongol khan Möngke died on campaign in Sichuan, halting the invasion for a time.",
        "At that moment Jia Sidao, facing Khubilai’s army at Ezhou on the middle Yangtze, secretly sued for peace — yet reported a “great victory” to the court and rose to chief minister. To restore the finances he forced landlords to sell land cheaply to the state (the Public Fields Law), angering the powerful, and he kept bad news from the emperor. From 1268 Khubilai’s Yuan army besieged the key Yangtze fortress of Xiangyang for five years, taking it in 1273 with the help of counterweight trebuchets built by engineers from Persia. With its keystone gone, the Southern Song surrendered Lin’an in 1276, and its last resistance ended at Yamen in 1279.",
      ],
    },
  ],
  comparison: [
    ["(1) Civil rule and a weak army", "Foundation", "From the late 10th century", "Zhao Kuangyin", "Rebellions were prevented, but the state could not defend itself"],
    ["(2) The New Policies feud", "Accelerant", "From 1069", "Wang Anshi, Sima Guang, Cai Jing", "Reform became a factional weapon and split the officials"],
    ["(3) Huizong and the Alliance on the Sea", "Turning point", "1100–1125", "Huizong, Cai Jing", "The Jin saw the Song’s weakness and gained a pretext to invade"],
    ["(4) Jingkang and Yue Fei", "Accelerant", "1127 and 1141", "Qinzong, Gaozong, Qin Hui, Yue Fei", "The Northern Song fell and the Southern Song turned purely defensive"],
    ["(5) The Mongols and Jia Sidao", "Trigger", "1234–1279", "Khubilai, Jia Sidao", "Xiangyang fell and the Southern Song was destroyed"],
  ],
  chronology: {
    heading: "Timeline: from the founding of the Song to the fall of the Southern Song",
    lead: "About 320 years from the founding in 960 to the fall in 1279. The Northern Song fell only two years after the Jin invasion, and the Southern Song about ten years after the siege of Xiangyang began; the events leading directly to each fall are marked in red.",
    items: [
      { y: "960", text: "Zhao Kuangyin founds the Song." },
      { y: "1004", text: "The Treaty of Chanyuan: the Song agrees to send the Liao silk and silver every year." },
      { y: "1069", text: "Wang Anshi’s New Policies begin.", sub: "Reform feud" },
      { y: "1086", text: "Sima Guang and the Conservatives abolish the New Policies." },
      { y: "1100", text: "Huizong takes the throne; he later makes Cai Jing chief minister." },
      { y: "1120", text: "The Alliance on the Sea with the Jin. Fang La rebels in the south." },
      { y: "1125", text: "The Jin destroy the Liao and invade the Song. Huizong abdicates to Qinzong.", late: true },
      { y: "1127", text: "The Jingkang Incident: Huizong and Qinzong are carried off and the Northern Song falls. Gaozong founds the Southern Song.", late: true, sub: "Fall of the Northern Song" },
      { y: "1141", text: "The Shaoxing Treaty. Yue Fei, leader of the war party, is killed." },
      { y: "1206", text: "Genghis Khan unites the Mongols." },
      { y: "1234", text: "The Southern Song and the Mongols destroy the Jin. A Song attempt to retake the old capitals starts the war with the Mongols." },
      { y: "1259", text: "Möngke dies on campaign. Jia Sidao secretly makes peace with Khubilai." },
      { y: "1268", text: "The Yuan army begins the siege of Xiangyang.", late: true },
      { y: "1273", text: "Xiangyang falls after a five-year siege.", late: true },
      { y: "1276", text: "The Yuan army enters Lin’an and Emperor Gong surrenders.", late: true },
      { y: "1279", text: "The Battle of Yamen: Lu Xiufu leaps into the sea with Zhao Bing on his back, and the Song falls.", late: true, sub: "Fall of the Southern Song" },
    ],
  },
  whatIf: {
    heading: "What if Yue Fei had not been killed?",
    paras: [
      "Yue Fei became one of the most beloved heroes in Chinese history, the general who might have saved the nation. Had he been allowed to press on in 1140, when he was ordered back within reach of Kaifeng, could the Song have regained the north and become strong enough to face the later Mongols?",
      "Yue Fei’s army was strong and beat the Jin repeatedly. But the Jin cavalry was still intact, and holding the north at the end of long supply lines would not have been easy. For Gaozong, moreover, a successful campaign that brought back his father Huizong or brother Qinzong threatened his own throne, and a general with a powerful army was a danger in itself. The Song’s own principle of civil supremacy, in a sense, forbade Yue Fei’s campaign.",
      "In fact the peace let the Southern Song develop the economy of the south and last nearly 150 years. Yue Fei’s death did less to shorten the Southern Song’s life than to fix its character — a state that chose prosperity and defense — and that character reached its limit when an enemy as overwhelming as the Mongols appeared. (This section is informed speculation based on the sources.)",
    ],
  },
  after: {
    heading: "What happened after the Song fell?",
    paras: [
      "Khubilai, who destroyed the Song, ruled all of China from Dadu (modern Beijing) — the first time a northern people had ruled the whole country. Under the Yuan, with Mongols at the top, the people of the former Southern Song were called “southerners” and kept from high office. Yet the southern economy kept flourishing, and Lin’an (Hangzhou) remained a great city that Marco Polo called the finest and most splendid in the world. The state was gone, but the learning and stories of the Song lived on in China and East Asia.",
    ],
    cards: [
      ["The spread of Neo-Confucianism", "When the Yuan decided in 1313 to restore the examinations, it made Zhu Xi’s commentaries the official interpretation. Neo-Confucianism became the state orthodoxy of the Ming and Qing and spread to Korea and Edo Japan."],
      ["Stories of loyalty", "Wen Tianxiang, who refused to serve the Yuan and was executed, left his “Song of the Righteous Spirit,” and his story and Yue Fei’s became models of loyalty. At Yue Fei’s shrine in Hangzhou, statues of Qin Hui and his wife still kneel in penance."],
      ["Japan and the Mongol invasions", "Of the Yuan forces sent against Japan in 1281, the roughly 100,000-strong southern army was made up mostly of surrendered Southern Song soldiers."],
      ["The northern question", "With the fall of the Song, how to deal with the horse-riding peoples of the north remained China’s greatest challenge, passed on to the Ming and Qing."],
    ],
  },
  summary: [
    "The Song was founded in 960; the Northern Song fell to the Jin in 1127 and the Southern Song to the Yuan in 1279, 319 years in all. Civil rule that held down the generals prevented rebellion but weakened the army (the foundation); the New Policies feud turned reform into a factional weapon (an accelerant); Huizong’s alliance with the Jin against the Liao only revealed the Song’s weakness (the turning point); the Jingkang Incident destroyed the Northern Song, and the Southern Song killed Yue Fei and settled into defense (an accelerant); and before the Mongol invasion Jia Sidao hid his defeats and lost Xiangyang (the trigger).",
    "The Song succeeded in preventing the military rebellions that had destroyed the Tang: no provincial general ever seized the Song throne. But in exchange it lost the strength to defend itself and chose to buy peace with its wealth. That worked against the Liao and the Western Xia, but not against the Jin and the Mongols, enemies money could not satisfy. The fall of the Song shows how hard it is to have both stability at home and strength abroad.",
  ],
  faq: [
    { q: "How long did the Song dynasty last?", a: "319 years, from its founding in 960 to its fall in 1279: 167 years for the Northern Song (960–1127), with its capital at Kaifeng, and 152 years for the Southern Song (1127–1279), with its capital at Lin’an." },
    { q: "What is the difference between the Northern and Southern Song?", a: "The Northern Song ruled most of China from Kaifeng. The Southern Song ruled the lands south of the Huai River after the Jingkang Incident cost it the north. Both were the same Song dynasty of the Zhao family; Gaozong, who founded the Southern Song, was Huizong’s son." },
    { q: "What was the main reason the Song fell?", a: "By putting civil officials in charge and holding down the generals, the Song ended up with a weak army that could not defend the country against the horse-riding states of the north. The Northern Song fell through a diplomatic blunder with the Jin, and the Southern Song through the Mongol invasion and the misgovernment of the chief minister Jia Sidao." },
    { q: "What period of Japanese history was the fall of the Song?", a: "The fall of the Northern Song (1127) came near the end of the Heian period, in the time of rule by the retired emperor Shirakawa. The fall of the Southern Song (1279) came in the Kamakura period, between the Mongol invasions of 1274 and 1281, when Hōjō Tokimune was regent." },
  ],
  relatedSlugs: [ja("northernsong", "宋の建国"), ja("northernsong", "澶淵の盟"), ja("northernsong", "新法"), ja("northernsong", "靖康の変"), ja("southernsong", "岳飛の死"), ja("southernsong", "臨安の陥落"), ja("southernsong", "崖山")],
};

export default function EnglishSongFallPage() {
  return <EnDynastyFallArticle a={ARTICLE} />;
}
