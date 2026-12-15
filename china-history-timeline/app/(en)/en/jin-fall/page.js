import { ERAS, stripRuby } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { EnDynastyFallArticle } from "@/components/en/EnDynastyFall";

const title = "Why Did the Western Jin Dynasty Fall? Five Reasons, from the Eight Princes to the Five Barbarians";
const description =
  "The Western Jin reunified China after the Three Kingdoms, so why did it fall in 316, only 36 years later? Princes with private armies, the feeble Emperor Hui and Empress Jia Nanfeng, the War of the Eight Princes, the uprising of Liu Yuan and the “Five Barbarians,” and the Yongjia Disaster and the fall of Chang’an — with a timeline and comparison table.";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/jin-fall", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/jin-fall", type: "article", image: { title: "Why Did the Western Jin Fall?", subtitle: "Five reasons", seal: "晋" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

const ja = (eraId, key) => ERAS.find((e) => e.id === eraId)?.events.find((ev) => stripRuby(ev.title).includes(key))?.slug || null;

const ARTICLE = {
  title,
  description,
  jaPath: "/jin-fall",
  h1: "Why Did the Western Jin Dynasty Fall?",
  meta: "Founded: 265 · Reunified China: 280 · Fell: 316 · Capital: Luoyang",
  intro:
    "The Jin — known as the Western Jin — was the dynasty that ended the struggle of Wei, Shu and Wu familiar from the Three Kingdoms and reunified China in 280. Its founder was Sima Yan (Emperor Wu), grandson of Sima Yi. Yet only eleven years after reunification the imperial family plunged into civil war, the War of the Eight Princes, and in the chaos the peoples later called the “Five Barbarians” rose up, led by the Xiongnu. By 316 the Western Jin was gone. Here are the five reasons a unified empire collapsed so quickly, with a timeline and a comparison table.",
  related: [
    { href: "/en/eras/westernjin", label: "The Western Jin dynasty" },
    { href: "/en/sanguo-fall", label: "Why the Three Kingdoms fell" },
    { href: "/en/women-rulers", label: "Women who ruled China" },
    { href: "/en/sui-fall", label: "Why the Sui fell" },
  ],
  factsHeading: "The fall of the Western Jin in brief",
  facts: [
    { q: "When did it fall?", a: "In 316, when Emperor Min surrendered Chang’an to Liu Yao of the Xiongnu state of Han (later Former Zhao). The capital Luoyang had already fallen five years earlier, in the Yongjia Disaster of 311." },
    { q: "How long did it last?", a: "51 years from its founding in 265, but only 36 years as the ruler of a united China, from the conquest of Wu in 280." },
    { q: "Who brought it down?", a: "The Han state founded in 304 by the Xiongnu leader Liu Yuan. Luoyang fell to Liu Yao, Wang Mi and Shi Le; Chang’an fell to Liu Yao." },
    { q: "The five reasons", a: "(1) Princes given armies of their own (2) the feeble Emperor Hui and Empress Jia Nanfeng (3) the War of the Eight Princes (4) the rising of the Five Barbarians amid famine (5) the Yongjia Disaster and the fall of Chang’an." },
  ],
  basics: {
    heading: "The Western Jin dynasty: basic facts",
    blocks: [
      {
        h3: "Founding and reunification (265–280)",
        paras: [
          "Sima Yi, a leading minister of Wei, seized real power in a coup in 249, and his sons Sima Shi and Sima Zhao kept it. Sima Zhao conquered Shu in 263, and in 265 his son Sima Yan received the throne from the last Wei emperor and founded the Jin (Emperor Wu). In 280 the Wu ruler Sun Hao surrendered, ending almost a century of division that had begun with the Yellow Turban Rebellion of 184. The dynasty is called the Western Jin to distinguish it from the Jin restored later in the south, the Eastern Jin.",
        ],
      },
      {
        h3: "Emperors of the Western Jin",
        rulers: [
          { name: "Emperor Wu (Sima Yan)", reign: "265–290", note: "Reunified China. After reunification he lost interest in government and is said to have filled his harem with ten thousand women." },
          { name: "Emperor Hui (Sima Zhong)", reign: "290–306", note: "Notoriously simple-minded; power passed to Empress Jia Nanfeng and then to the imperial princes. Sima Lun, Prince of Zhao, usurped his throne in 301. He died suddenly in 306, possibly poisoned." },
          { name: "Emperor Huai (Sima Chi)", reign: "306–311", note: "Emperor Hui’s younger brother. Captured when Luoyang fell in 311 and killed at Pingyang in 313." },
          { name: "Emperor Min (Sima Ye)", reign: "313–316", note: "Emperor Wu’s grandson, enthroned at Chang’an. He surrendered to Liu Yao in 316 and was killed the following year." },
        ],
      },
      {
        h3: "The fall of the Western Jin (311–316)",
        paras: [
          "In 311 the armies of the Xiongnu Han state took Luoyang and captured Emperor Huai. The palaces were burned and more than thirty thousand people, including members of the imperial family and officials, were killed; the event is named the Yongjia Disaster after the reign period. Survivors enthroned Emperor Wu’s grandson Sima Ye at Chang’an as Emperor Min, but in 316 Liu Yao besieged the city, food ran out and the emperor surrendered. The Western Jin was over. The next year Sima Rui, a prince of the imperial clan at Jiankang (modern Nanjing), restored the Jin in the south as the Eastern Jin.",
        ],
      },
    ],
  },
  reasonsHeading: "Five reasons the Western Jin fell",
  reasonsLead:
    "Emperor Wu gave his kinsmen armies (reason 1) and left the throne to the feeble Emperor Hui (2). The princes went to war with one another for control of the throne (3); peoples they had used as soldiers broke away as famine swept the north (4); and finally Luoyang and Chang’an fell (5).",
  reasons: [
    {
      title: "Princes given armies of their own",
      body: [
        "The Wei had kept its imperial clansmen weak, and when the Sima family took power no one came to the dynasty’s rescue. Having watched this, Sima Yan made his uncles, brothers and sons kings of fiefs across the country, allowed them troops of their own, and appointed princes as commanders (dudu) of the most important regional armies. The idea was that the family would be the shield of the throne.",
        "When Wu fell in 280, Emperor Wu decided there would be no more wars and all but abolished the troops of the provinces and commanderies. From then on the only forces in the empire that could fight a large war were the palace army at the capital and the regional armies commanded by imperial princes. Under a strong emperor the princes were a shield; under a weak one, princes with armies were rivals for the throne. This arrangement laid the foundation for the War of the Eight Princes.",
      ],
    },
    {
      title: "The feeble Emperor Hui and Empress Jia Nanfeng",
      body: [
        "Emperor Wu’s heir, Sima Zhong (Emperor Hui), was thought slow-witted from childhood. Told that his people were starving because they had no grain, he is said to have asked, “Why don’t they eat meat porridge?” Ministers urged a change of heir, but Emperor Wu kept him, out of respect for the rule of primogeniture and in hope of his bright grandson Sima Yu. Emperor Wu’s popular brother Sima You, Prince of Qi, was instead sent away from the capital.",
        "When Emperor Wu died in 290, power went first to the empress dowager’s father, Yang Jun. In 291 Emperor Hui’s wife, Empress Jia Nanfeng, used the troops of Sima Wei, Prince of Chu, to wipe out Yang Jun’s family, then disposed of Sima Liang, Prince of Runan, and the Prince of Chu himself. Her rule was steadied for a time by capable ministers such as Zhang Hua, but in 299 she deposed the crown prince Sima Yu, who was not her son, and had him killed the next year — handing the princes a reason to take up arms.",
      ],
    },
    {
      title: "The War of the Eight Princes",
      body: [
        "In 300 Sima Lun, Prince of Zhao, killed Empress Jia in the name of punishing the crown prince’s murder, and in 301 he set Emperor Hui aside and made himself emperor. The princes of Qi, Chengdu and Hejian raised armies against him, and he was killed after a little over two months, but this round of fighting alone is said to have cost nearly a hundred thousand lives. The Prince of Qi was then killed by Sima Ai, Prince of Changsha, and the Prince of Changsha by Sima Yue, Prince of Donghai, and others: each victor fell in the next struggle.",
        "In 304 the Prince of Donghai led Emperor Hui himself against Sima Ying, Prince of Chengdu, and was defeated; the emperor was captured on the battlefield. The loyal minister Ji Shao was killed shielding him, and his blood stained the emperor’s robe — “It is Attendant Ji’s blood; do not wash it out,” Emperor Hui is said to have told his servants. The emperor was dragged between Luoyang, Ye and Chang’an by rival princes. In 306 the Prince of Donghai emerged the last man standing; Emperor Hui died suddenly and his brother became Emperor Huai. Of the eight princes, only Donghai was still alive. Sixteen years of civil war had used up the Jin’s armies, its treasury and the prestige of the throne.",
      ],
    },
    {
      title: "The Five Barbarians rise amid famine",
      body: [
        "Since Han times many people of the Xiongnu, Xianbei, Jie, Di and Qiang — later called the “Five Barbarians” (Wu Hu) — had settled in northern China. In the Guanzhong region around Chang’an they were said to make up half the population, and the heavy demands of officials bred resentment. In 299 Jiang Tong wrote his “Essay on Moving the Rong,” urging that they be sent back to their old lands; he was ignored.",
        "In the War of the Eight Princes, the princes recruited these warlike peoples as soldiers. Liu Yuan, a Xiongnu noble serving the Prince of Chengdu, went home in 304 claiming he would raise troops for his master, gathered fifty thousand men, proclaimed himself King of Han and broke away from the Jin. In the same year Li Xiong of the Di founded the state of Cheng (later Cheng-Han) in Sichuan. In the 300s drought and locusts struck year after year, and starving refugees rose in revolt across the country. Men such as Shi Le of the Jie, a former slave who became one of Liu Yuan’s generals, grew powerful in the chaos.",
      ],
    },
    {
      title: "The Yongjia Disaster and the fall of Chang’an",
      body: [
        "In 311 Sima Yue, Prince of Donghai, who held power at court, died of illness while campaigning away from Luoyang. The army of more than a hundred thousand escorting his coffin east was surrounded by Shi Le’s cavalry at Ningping and annihilated, and its commander, the chief minister Wang Yan, was killed. With no army left to defend it, Luoyang fell in the sixth month to Liu Yao, Wang Mi and Shi Le, and Emperor Huai was captured. At the Han capital Pingyang he was made to serve wine at banquets dressed as a servant, and in 313 he was killed.",
        "At Chang’an, Emperor Min was enthroned, but so few officials followed him that the whole court reportedly had only four carriages. In 316 Liu Yao besieged the city; famine drove the price of grain to two taels of gold a peck, and the emperor rode out in a cart drawn by sheep, bringing his own coffin, to surrender. Fifty-one years after its founding and only thirty-six after it had united China, the Western Jin was finished.",
      ],
    },
  ],
  comparison: [
    ["(1) Princes given armies", "Foundation", "265–280", "Sima Yan (Emperor Wu)", "Princes with troops became rivals for the throne"],
    ["(2) Emperor Hui and Jia Nanfeng", "Foundation", "290–300", "Emperor Hui, Jia Nanfeng, Yang Jun", "The emperor could not rule; the empress and in-laws fought for power"],
    ["(3) War of the Eight Princes", "Turning point", "291–306", "Sima Lun, Sima Ying, Sima Yue and five other princes", "Sixteen years of civil war exhausted armies, treasury and imperial prestige"],
    ["(4) The Five Barbarians and famine", "Accelerant", "304–311", "Liu Yuan, Shi Le, Li Xiong", "The north and Sichuan broke away; refugee revolts spread"],
    ["(5) Yongjia Disaster and Chang’an", "Trigger", "311–316", "Liu Yao, Shi Le, Emperors Huai and Min", "Both capitals fell and two emperors in a row were captured"],
  ],
  chronology: {
    heading: "Timeline: from reunification to the fall of the Western Jin",
    lead: "The thirty-six years from the conquest of Wu in 280 to the fall of Chang’an in 316. Within ten years of the end of the War of the Eight Princes in 306, the unified empire had vanished; those later events are marked in red.",
    items: [
      { y: "265", text: "Sima Yan receives the throne from the Wei and founds the Jin." },
      { y: "280", text: "Wu surrenders and China is reunified. Provincial troops are largely abolished.", sub: "Reunification" },
      { y: "290", text: "Emperor Wu dies and Emperor Hui takes the throne; Yang Jun holds power." },
      { y: "291", text: "Jia Nanfeng kills Yang Jun, then the princes of Runan and Chu. The War of the Eight Princes begins.", sub: "Eight Princes" },
      { y: "299", text: "Jiang Tong writes the “Essay on Moving the Rong.” Crown prince Sima Yu is deposed." },
      { y: "300", text: "Sima Lun, Prince of Zhao, kills Jia Nanfeng." },
      { y: "301", text: "Sima Lun usurps the throne and is overthrown by the princes of Qi, Chengdu and Hejian." },
      { y: "304", text: "Emperor Hui is captured in battle by the Prince of Chengdu. Liu Yuan proclaims himself King of Han; Li Xiong breaks away in Sichuan." },
      { y: "306", text: "The Prince of Donghai wins out and the war ends. Emperor Hui dies and Emperor Huai succeeds.", late: true },
      { y: "308", text: "Liu Yuan proclaims himself emperor.", late: true },
      { y: "311", text: "Shi Le destroys the Prince of Donghai’s army. Luoyang falls and Emperor Huai is captured (Yongjia Disaster).", late: true, sub: "Yongjia Disaster" },
      { y: "313", text: "Emperor Huai is killed at Pingyang. Emperor Min is enthroned at Chang’an.", late: true },
      { y: "316", text: "Besieged by Liu Yao, Emperor Min surrenders Chang’an. The Western Jin falls.", late: true, sub: "Fall of the Western Jin" },
      { y: "317", text: "Sima Rui becomes King of Jin at Jiankang and restores the dynasty as the Eastern Jin (taking the imperial title the next year).", late: true },
    ],
  },
  whatIf: {
    heading: "What if Emperor Wu had left the empire to his brother Sima You?",
    paras: [
      "Trace the fall of the Western Jin back far enough and you arrive at the choice of Emperor Hui as heir. Emperor Wu’s brother Sima You was so highly regarded that their father Sima Zhao had once considered making him his successor, and much of the court looked to him. What if Emperor Wu had made him regent, or even passed him the throne?",
      "With a capable emperor or guardian, Jia Nanfeng might never have seized power and the princes might never have fought over the throne. The princes with their armies would then have served as the shield of the dynasty that Emperor Wu intended, and the unrest among the northern peoples might have been contained early.",
      "But the system of arming the princes while disarming the provinces would have remained. The same struggle might simply have broken out a generation later, and neither the resentment of the peoples settled in the north nor the droughts and famines would have gone away. The Western Jin fell because a failed succession met a weak institution and a changing age. (This section is informed speculation based on the sources.)",
    ],
  },
  after: {
    heading: "What happened after the Western Jin fell?",
    paras: [
      "When Luoyang fell, great numbers of aristocrats and commoners crossed the Yangtze to the south. Supported by the great Wang clan under Wang Dao, the prince Sima Rui restored the Jin at Jiankang as the Eastern Jin — a dynasty so dominated by aristocrats that people said “the Wang and the Ma [Sima] share the realm.” In the north began the age of the Sixteen Kingdoms, as states founded by Xiongnu, Jie, Xianbei, Di, Qiang and Han Chinese rose and fell. The Eastern Jin’s victory over Fu Jian of the Former Qin at the Battle of Fei River in 383 confirmed the division between north and south. After Emperor Taiwu of the Northern Wei unified the north in 439, China entered the age of the Northern and Southern Dynasties; it would not be reunited until the Sui in 589, some 270 years after the fall of the Western Jin.",
    ],
    cards: [
      ["Developing the south", "The refugees accelerated the development of the region south of the Yangtze, until then a frontier. Jiangnan would become the richest part of China — and the Sui’s Grand Canal was dug to carry its wealth north."],
      ["An age of aristocrats", "Under the Nine-Rank system, which chose officials by family standing, great clans monopolized office: “no humble families in the upper ranks, no great families in the lower.” The Sui’s examinations were created to break this."],
      ["Steppe and Han mixing", "In the states of the Five Barbarians and the Northern Wei, nomadic peoples and Han Chinese intermingled. The imperial houses of the Sui and Tang both came from this mixed northern aristocracy. (What became of reason 4.)"],
      ["Wang Xizhi and Six Dynasties culture", "The Eastern Jin was the age of the “Sage of Calligraphy” Wang Xizhi and the painter Gu Kaizhi, and Buddhism spread widely. Many of the models of writing later transmitted to Japan trace back to this period."],
    ],
  },
  summary: [
    "The Western Jin was founded in 265, reunified China in 280 and fell in 316 — after only 36 years of unity. Emperor Wu armed his princes while disbanding provincial troops, and left the throne to the feeble Emperor Hui, under whom Empress Jia Nanfeng and the in-laws fought for power (the foundation); the princes slaughtered one another for sixteen years in the War of the Eight Princes (the turning point); Liu Yuan and other leaders of the peoples they had used as soldiers broke away as famine spread revolt (the accelerant); and in the Yongjia Disaster and the fall of Chang’an both capitals were lost and two emperors captured (the trigger).",
    "The Western Jin learned from the Wei’s mistake by empowering its imperial clan — and that was its undoing. Under a weak emperor, princes with armies fought over the throne, and the peoples drawn into their wars took the emptied capitals. The unity that ended the Three Kingdoms lasted just 36 years, and China entered some 270 years of division until the Sui.",
  ],
  faq: [
    { q: "Which dynasty ruled China during the War of the Eight Princes?", a: "The Western Jin (Jin), which had reunified China in 280. The war broke out in 291, in the reign of its second emperor, Emperor Hui, as eight princes of the imperial family fought for control until 306. It opened the way for the rise of the Five Barbarians, and the Western Jin fell in 316." },
    { q: "How long did the Western Jin last?", a: "51 years, from its founding in 265 to its fall in 316. It ruled a united China for only 36 years, from the conquest of Wu in 280." },
    { q: "Who were the Five Barbarians?", a: "The Xiongnu, Xianbei, Jie, Di and Qiang — peoples who had settled in northern China from Han times and who founded most of the states of the Sixteen Kingdoms period after the fall of the Western Jin. “Barbarians” is a translation of the Chinese term hu, used by Chinese historians of the time." },
    { q: "What is the difference between the Western Jin and the Eastern Jin?", a: "Both are the Jin dynasty of the Sima family. The Western Jin (265–316) ruled a united China from Luoyang; the Eastern Jin (317–420) was the restored dynasty in the south, with its capital at Jiankang (modern Nanjing). The names refer to the locations of their capitals." },
  ],
  relatedSlugs: [ja("westernjin", "西晋の建国"), ja("westernjin", "中国再統一"), ja("westernjin", "八王の乱"), ja("westernjin", "五胡の侵入"), ja("westernjin", "永嘉の乱"), ja("westernjin", "西晋の滅亡"), ja("sixteenkingdoms", "東晋の成立")],
};

export default function EnglishJinFallPage() {
  return <EnDynastyFallArticle a={ARTICLE} />;
}
