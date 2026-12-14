import { ERAS, stripRuby } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { EnDynastyFallArticle } from "@/components/en/EnDynastyFall";

const title = "Why Did the Sui Dynasty Fall? Five Reasons It Lasted Only 37 Years";
const description =
  "The Sui reunified China after three centuries of division, so why did it fall in 618, only 37 years after its founding? The Grand Canal and the eastern capital, three failed invasions of Goguryeo, Emperor Yang’s autocracy and tours, Yang Xuangan’s revolt and the spreading rebellions, and Li Yuan’s uprising and the murder of Emperor Yang — with a timeline and comparison table.";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/sui-fall", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/sui-fall", type: "article", image: { title: "Why Did the Sui Fall?", subtitle: "Five reasons", seal: "隋" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

const ja = (eraId, key) => ERAS.find((e) => e.id === eraId)?.events.find((ev) => stripRuby(ev.title).includes(key))?.slug || null;

const ARTICLE = {
  title,
  description,
  jaPath: "/sui-fall",
  h1: "Why Did the Sui Dynasty Fall?",
  meta: "Founded: 581 · Fell: 618 · Capital: Daxing (Chang’an)",
  intro:
    "In 589 the Sui ended nearly three hundred years of division between north and south and reunified China. It began the civil service examinations, opened the Grand Canal, and received the Japanese envoy Ono no Imoko. Yet under its second emperor, Emperor Yang, the state collapsed with astonishing speed, and in 618 — just 37 years after its founding — it was gone. Often compared with the equally short-lived Qin, here are the five reasons the Sui fell, with a timeline and a comparison table.",
  related: [
    { href: "/en/eras/sui", label: "The Sui dynasty" },
    { href: "/en/suitang-battles", label: "Sui and Tang battle map" },
    { href: "/en/tyrants", label: "Tyrants of China" },
    { href: "/en/tang-fall", label: "Why the Tang fell" },
  ],
  factsHeading: "The fall of the Sui in brief",
  facts: [
    { q: "When did it fall?", a: "In 618. Emperor Yang was killed at Jiangdu (modern Yangzhou) by his guards under Yuwen Huaji, and in the same year Li Yuan founded the Tang." },
    { q: "How long did it last?", a: "37 years from its founding in 581, and only about thirty years as the ruler of a united China from 589." },
    { q: "Who brought it down?", a: "Li Yuan (Emperor Gaozu), founder of the Tang. But the man who killed Emperor Yang was not a Tang general: it was Yuwen Huaji, commander of the Sui’s own palace guard." },
    { q: "The five reasons", a: "(1) The Grand Canal and the eastern capital (2) the failed invasions of Goguryeo (3) Emperor Yang’s autocracy and tours (4) Yang Xuangan’s revolt and the spreading rebellions (5) Li Yuan’s uprising and the murder of Emperor Yang." },
  ],
  basics: {
    heading: "The Sui dynasty: basic facts",
    blocks: [
      {
        h3: "Founding and reunification (581–604)",
        paras: [
          "Yang Jian was a leading minister of the Northern Zhou and father-in-law of its emperor. In 581 he received the throne from a child emperor and founded the Sui (Emperor Wen), and in 589 he conquered the southern Chen dynasty, reuniting China for the first time since the Western Jin split apart three centuries before. Emperor Wen organized the equal-field system, the zu-yong-diao tax and the militia army, and began choosing officials by examination rather than birth. He was famously frugal, and the state granaries overflowed; it was said the realm had stores for fifty or sixty years.",
        ],
      },
      {
        h3: "Emperors of the Sui",
        rulers: [
          { name: "Emperor Wen (Yang Jian)", reign: "581–604", note: "The able ruler who reunified China and built its institutions. Grown suspicious in old age, he deposed the crown prince Yang Yong in favor of his second son Yang Guang, the future Emperor Yang." },
          { name: "Emperor Yang (Yang Guang)", reign: "604–618", note: "He opened the Grand Canal and invaded Goguryeo three times, and was killed at Jiangdu. The name “Yang” was given by the Tang and means a ruler who defied Heaven and oppressed the people." },
          { name: "Emperor Gong (Yang You)", reign: "617–618", note: "Emperor Yang’s grandson, set up at twelve by Li Yuan after he took Chang’an, and made to abdicate to him the next year." },
          { name: "Yang Tong", reign: "618–619", note: "Another grandson, enthroned at Luoyang by Wang Shichong and others, who deposed and killed him in 619." },
        ],
      },
      {
        h3: "The fall of the Sui (618)",
        paras: [
          "In 616, with revolts spreading, Emperor Yang left the north for Jiangdu and never returned. In 617 Li Yuan rose at Taiyuan, took Chang’an, enthroned Emperor Yang’s grandson Yang You and made the absent emperor “Retired Emperor.” In the spring of 618 Yuwen Huaji led palace guards who longed to go home to the north in an attack on the palace at Jiangdu, and killed Emperor Yang. Two months later Li Yuan received Yang You’s abdication and founded the Tang. The Sui was over.",
        ],
      },
    ],
  },
  reasonsHeading: "Five reasons the Sui fell",
  reasonsLead:
    "Emperor Yang loaded a newly reunified state with one great construction project after another (reason 1) and with foreign wars (2), and refused to hear any criticism (3). Not only peasants but aristocrats turned against him (4), and in the end Li Yuan and Yuwen Huaji (5) finished the dynasty.",
  reasons: [
    {
      title: "The Grand Canal and the eastern capital",
      body: [
        "From 605, the year after he came to the throne, Emperor Yang had a new eastern capital built at Luoyang, reportedly with two million laborers a month. The same year more than a million people dug the Tongji Canal linking the Yellow River and the Huai, and in 608 the Yongji Canal toward Zhuo Commandery (near modern Beijing) was dug with so many conscripts that, when men ran short, women were drafted too. With the Jiangnan Canal south of the Yangtze in 610, a waterway ran from the Beijing area to Hangzhou. In 607 and 608 more than a million more were sent to repair the Great Wall.",
        "The Grand Canal became the artery that carried the grain of the rich south to northern capitals for the Tang, the Song and beyond, and it is now a World Heritage site. But working millions of people without rest within a few years killed many on the work sites and left farmland untended. The wealth and manpower Emperor Wen had stored up were worn away in a handful of years.",
      ],
    },
    {
      title: "The failed invasions of Goguryeo",
      body: [
        "Goguryeo, which held northern Korea and the Liaodong region, refused to submit to the Sui, and in 612 Emperor Yang led an army of more than 1.13 million men against it in person. The porters supplying it are said to have numbered twice as many, and the columns stretched almost a thousand li. Yet the fortress of Liaodong held out, and a detached force of 305,000 sent toward Pyongyang was routed at the Salsu River by the Goguryeo general Eulji Mundeok; only 2,700 made it back.",
        "Emperor Yang did not give up. A second campaign in 613 had to turn back when Yang Xuangan rebelled in the rear. A third in 614 ended when exhausted Goguryeo offered to submit, but its king never came to court as promised, and the Sui gained nothing. The losses in soldiers, grain, porters and horses were incalculable, and rebellion spread from Shandong and Hebei, the staging areas for the campaigns.",
      ],
    },
    {
      title: "Emperor Yang’s autocracy and tours",
      body: [
        "Emperor Yang was a gifted ruler, but he could not bear contradiction. In 607 he executed the great minister Gao Jiong and the general Heruo Bi, pillars of the state since his father’s reign, for criticizing his government. With no one left to remonstrate, flatterers such as Yu Shiji downplayed or suppressed reports of rebellion.",
        "The emperor rarely stayed in the capital, touring the frontier with the Eastern Turks and Jiangdu again and again. On his voyages to Jiangdu a four-decked dragon boat led thousands of vessels along the canal, hauled by some eighty thousand men. In 615, touring the north, he was surrounded by a huge Turkic army at Yanmen and narrowly escaped capture, a grave blow to his prestige.",
      ],
    },
    {
      title: "Yang Xuangan’s revolt and the spreading rebellions",
      body: [
        "The first to turn against the Sui were the peasants conscripted for the wars. In 611 Wang Bo in Shandong gathered followers with a song urging men not to “die for nothing in Liaodong,” and rose in revolt. Deserters and farmers everywhere began to turn bandit or rebel.",
        "Then in 613 Yang Xuangan — son of Emperor Wen’s great minister Yang Su, and in charge of supplying the Goguryeo campaign — rebelled. The revolt was crushed in about two months, but the shock of a great aristocrat openly defying the throne was enormous, and Emperor Yang alienated the nobility further by executing more than thirty thousand people connected with it. Yang Xuangan’s adviser Li Mi later led the Wagang army against Luoyang, while Dou Jiande in Hebei, Du Fuwei between the Yangtze and the Huai, and many others set up for themselves; by around 616 there were more than a hundred rebel groups.",
      ],
    },
    {
      title: "Li Yuan’s uprising and the murder of Emperor Yang",
      body: [
        "Li Yuan, a great aristocrat and Emperor Yang’s cousin, was in charge of the defenses of Taiyuan. In 617 he rose with his son Li Shimin and others, secured his rear with an alliance with the Turks, and took Chang’an within about six months. He did not claim to overthrow the Sui: he enthroned Emperor Yang’s grandson Yang You as Emperor Gong and ruled as chief minister. Posing as the Sui’s protector won over other nobles and officials.",
        "At Jiangdu, meanwhile, Emperor Yang gave up on returning north and even considered moving the capital south. The discontent of his guards, who wanted to go home to the Guanzhong region, boiled over, and in 618 Yuwen Huaji led them against the palace and killed the emperor. Emperor Yang is said to have looked into a mirror and murmured, “A fine head — who will be the one to cut it off?” Two months after the men meant to protect him killed him, Li Yuan founded the Tang.",
      ],
    },
  ],
  comparison: [
    ["(1) Grand Canal and eastern capital", "Foundation", "605–610", "Emperor Yang", "Millions worked without rest; farmland was left untended"],
    ["(2) The Goguryeo invasions", "Turning point", "612–614", "Emperor Yang, Eulji Mundeok", "Great armies were lost and rebellion spread from the burden of war"],
    ["(3) Autocracy and tours", "Foundation", "From 604", "Emperor Yang, Gao Jiong, Yu Shiji", "No one dared criticize; accurate news stopped reaching the throne"],
    ["(4) Yang Xuangan and the rebels", "Accelerant", "611–617", "Wang Bo, Yang Xuangan, Li Mi", "After the peasants, even aristocrats revolted and the state split"],
    ["(5) Li Yuan and the murder", "Trigger", "617–618", "Li Yuan, Yuwen Huaji", "The capital was lost and the emperor killed by his own guards"],
  ],
  chronology: {
    heading: "Timeline: from Emperor Yang’s accession to the fall",
    lead: "The fourteen years from Emperor Yang’s accession in 604 to the fall in 618. In the five years after Yang Xuangan’s revolt (613) the unified empire vanished; those later events are marked in red.",
    items: [
      { y: "581", text: "Yang Jian receives the throne from the Northern Zhou and founds the Sui." },
      { y: "589", text: "The Sui conquers the southern Chen and reunifies China." },
      { y: "604", text: "Emperor Wen dies and Emperor Yang takes the throne.", sub: "Emperor Yang" },
      { y: "605", text: "Work begins on the eastern capital at Luoyang and the Tongji Canal." },
      { y: "607", text: "Gao Jiong and Heruo Bi are executed. Ono no Imoko delivers Japan’s letter from “the Son of Heaven where the sun rises.”" },
      { y: "608", text: "More than a million people are conscripted for the Yongji Canal." },
      { y: "611", text: "Wang Bo rebels in Shandong; revolts begin to spread." },
      { y: "612", text: "First invasion of Goguryeo; disaster at the Salsu River.", sub: "Goguryeo wars" },
      { y: "613", text: "Second invasion of Goguryeo, abandoned when Yang Xuangan rebels.", late: true },
      { y: "614", text: "Third invasion of Goguryeo; Goguryeo offers submission but the Sui gains nothing.", late: true },
      { y: "615", text: "Emperor Yang is besieged by the Turks at Yanmen.", late: true },
      { y: "616", text: "Emperor Yang moves to Jiangdu. Li Mi joins the Wagang army.", late: true },
      { y: "617", text: "Li Yuan rises at Taiyuan, takes Chang’an and enthrones Emperor Gong.", late: true },
      { y: "618", text: "Yuwen Huaji kills Emperor Yang at Jiangdu. Li Yuan receives Emperor Gong’s abdication and founds the Tang. The Sui falls.", late: true, sub: "Fall of the Sui" },
      { y: "619", text: "Yang Tong at Luoyang is deposed by Wang Shichong; no Sui emperor remains.", late: true },
    ],
  },
  whatIf: {
    heading: "What if Emperor Yang had never invaded Goguryeo?",
    paras: [
      "The decisive blow to the Sui was the three invasions of Goguryeo. Had Emperor Yang stopped after completing the Grand Canal, could the Sui have lasted as long as the Tang?",
      "The canal itself was so useful that the Tang relied on it for nearly three hundred years. Emperor Wen’s reserves were not yet exhausted, and had the works been spread over decades, the burden might have been bearable. Sui institutions such as the examinations and the legal codes, which the Tang took over almost unchanged, could well have supported a long-lived dynasty.",
      "But Emperor Yang’s problem was less the wars themselves than his determination to achieve everything in his own reign and his habit of removing anyone who objected. Without the invasions, some other grand project would probably have done the same damage. The Sui fell because one ruler’s ambition laid too heavy a load on a state too newly united to bear it. (This section is informed speculation based on the sources.)",
    ],
  },
  after: {
    heading: "What happened after the Sui fell?",
    paras: [
      "After Li Yuan founded the Tang, rivals such as Wang Shichong, Dou Jiande and Li Mi still held much of the country. His second son Li Shimin defeated Wang Shichong and Dou Jiande together at Hulao Pass in 621, and by 628 China was largely reunited. Li Shimin became emperor (Taizong) in 626 and built the stable “Reign of Zhenguan.” Taizong treated the fall of the Sui, which he had witnessed, as the warning against which to measure his own rule.",
    ],
    cards: [
      ["An emperor who listened", "Taizong deliberately accepted harsh criticism from ministers such as Wei Zheng, and their exchanges, collected as the Essentials of Government of the Zhenguan Era, were read for centuries — even by Japanese emperors and shoguns. (A lesson from reason 3.)"],
      ["The people as water", "Taizong liked to quote the old saying that “the ruler is the boat and the people are the water; water carries the boat, but it can also overturn it.” Great construction projects were restrained. (A lesson from reason 1.)"],
      ["Keeping the institutions", "The legal codes, the examinations, the equal-field system and the Grand Canal — the Tang kept most of what the Sui had built. The Sui’s failure lay not in its institutions but in how they were used."],
      ["Still, Goguryeo", "Taizong himself invaded Goguryeo in 645 and failed. Goguryeo finally fell in 668, to the Tang in alliance with Silla. (Reason 2.)"],
    ],
  },
  summary: [
    "The Sui was founded in 581, reunified China in 589 and fell in 618 when Emperor Yang was murdered — after just 37 years. The Grand Canal and the eastern capital worked millions without rest, and Emperor Yang executed his critics and toured incessantly (the foundation); three failed invasions of Goguryeo destroyed great armies (the turning point); first peasants, then the aristocrat Yang Xuangan, rebelled (the accelerant); and Li Yuan seized Chang’an while Emperor Yang was killed by his own guards (the trigger).",
    "The Sui fell because Emperor Yang spent in a dozen years the wealth his father had built up. It left things of lasting value, like the Grand Canal and the examinations, but lost the loyalty of the people and the nobles who sustained it — the same reason the Qin was short-lived. And it is one of history’s ironies that the Tang, which had watched the Sui’s failure at close hand, inherited its institutions and built an empire that lasted nearly three centuries.",
  ],
  faq: [
    { q: "How long did the Sui dynasty last?", a: "37 years, from Yang Jian’s founding in 581 to the fall in 618. It ruled a united China for only about thirty years from 589, and is known alongside the fifteen-year Qin as one of China’s short-lived unifying dynasties." },
    { q: "What was the main reason the Sui fell?", a: "Emperor Yang drove his people without rest on great construction projects such as the Grand Canal and on three invasions of Goguryeo, exhausting the country. Rebellion broke out everywhere, and even aristocrats who should have upheld the Sui, such as Yang Xuangan and Li Yuan, turned against it." },
    { q: "Who killed Emperor Yang?", a: "Yuwen Huaji, commander of the palace guard. He killed the emperor at Jiangdu in 618, was defeated by Li Mi and Dou Jiande on his way north, and was killed by Dou Jiande in 619." },
    { q: "What period of Japanese history was the fall of the Sui?", a: "The Asuka period, the age of Empress Suiko and Prince Shōtoku. In 607 Ono no Imoko delivered a letter to Emperor Yang that began “from the Son of Heaven where the sun rises,” which reportedly displeased him." },
  ],
  relatedSlugs: [ja("sui", "隋の建国"), ja("sui", "中国再統一"), ja("sui", "大運河"), ja("sui", "高句麗"), ja("sui", "煬帝暗殺"), ja("tang", "唐の建国")],
};

export default function EnglishSuiFallPage() {
  return <EnDynastyFallArticle a={ARTICLE} />;
}
