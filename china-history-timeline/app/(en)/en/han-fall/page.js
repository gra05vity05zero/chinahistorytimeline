import { ERAS, stripRuby } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { EnDynastyFallArticle } from "@/components/en/EnDynastyFall";

const title = "Why Did the Han Dynasty Fall? Five Reasons a 400-Year Dynasty Ended";
const description =
  "Why did the Han, which lasted some four hundred years across the Western and Eastern Han, fall in 220? The struggle between consort clans and eunuchs, the Proscriptions, the rise of great landowning families and the sale of offices, the Yellow Turban Rebellion, and Dong Zhuo’s tyranny and the abdication to Cao Pi — with a timeline and comparison table.";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/han-fall", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/han-fall", type: "article", image: { title: "Why Did the Han Fall?", subtitle: "Five reasons", seal: "漢" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

const ja = (eraId, key) => ERAS.find((e) => e.id === eraId)?.events.find((ev) => stripRuby(ev.title).includes(key))?.slug || null;

const ARTICLE = {
  title,
  description,
  jaPath: "/han-fall",
  h1: "Why Did the Han Dynasty Fall?",
  meta: "Founded: 202 BC · Fell: AD 220 · Capitals: Chang’an, then Luoyang",
  intro:
    "The Han was founded by Liu Bang in 202 BC and, despite one interruption, lasted until AD 220 — about four hundred years. It shaped China so deeply that the Chinese still call their script, their people and their classical language “Han.” Yet in the second century the Eastern Han slowly fell apart from a quarrel inside the palace, between the emperor’s in-laws and his eunuchs, until it was swallowed by the warlords of the Three Kingdoms. Here are the five reasons the Han fell, with a timeline and a comparison table.",
  related: [
    { href: "/en/eras/easternhan", label: "The Eastern Han" },
    { href: "/en/sanguo-fall", label: "Why the Three Kingdoms fell" },
    { href: "/en/eunuchs", label: "Eunuchs in Chinese history" },
    { href: "/en/sanguo-battles", label: "Three Kingdoms battles" },
  ],
  factsHeading: "The fall of the Han in brief",
  facts: [
    { q: "When did it fall?", a: "In 220, when Emperor Xian, the last Eastern Han emperor, abdicated in favor of Cao Pi, son of Cao Cao. The Western Han had already been interrupted once, when Wang Mang seized the throne in AD 8." },
    { q: "How long did it last?", a: "The Western Han about 210 years (202 BC–AD 8) and the Eastern Han about 195 years (25–220): some four hundred years in all, the longest of China’s unified dynasties." },
    { q: "Who brought it down?", a: "Formally Cao Pi, who founded the Wei. But for nearly twenty-five years before that, real power had been held by his father Cao Cao, who kept Emperor Xian at his court." },
    { q: "The five reasons", a: "(1) The struggle between consort clans and eunuchs (2) the Proscriptions (3) the rise of the great families and the sale of offices (4) the Yellow Turban Rebellion (5) Dong Zhuo’s tyranny and the abdication to Cao Pi." },
  ],
  basics: {
    heading: "The Han dynasty: basic facts",
    blocks: [
      {
        h3: "Founding and the end of the Western Han (202 BC–AD 8)",
        paras: [
          "After the fall of the Qin, Liu Bang (Emperor Gaozu) defeated his rival Xiang Yu and became emperor in 202 BC, with his capital at Chang’an. Emperor Wu drove back the Xiongnu, extended Han rule into Central Asia and Korea, and made Confucianism the state learning. In the later Western Han, however, the families of empresses — the consort clans — came to run the government. Wang Mang, of the clan of Emperor Yuan’s empress, ruled through child emperors and in AD 8 took the throne himself, naming his dynasty Xin. The Western Han was over.",
          "Wang Mang’s hasty reforms of land and money, modeled on ancient Confucian ideals, threw society into chaos, and he was killed in 23 amid the Red Eyebrows and Lülin uprisings. Liu Xiu (Emperor Guangwu), a member of the Han imperial clan, brought the turmoil under control and restored the Han in 25, with his capital at Luoyang. This is the Eastern Han.",
        ],
      },
      {
        h3: "Key emperors of the Eastern Han’s decline",
        rulers: [
          { name: "Emperor He", reign: "88–105", note: "Enthroned at nine. In 92 he used the eunuch Zheng Zhong to overthrow the consort kinsman Dou Xian, opening the door for eunuchs in politics." },
          { name: "Emperor Huan", reign: "146–167", note: "Put on the throne by the consort kinsman Liang Ji, he destroyed Liang Ji with eunuch help in 159, and in 166 arrested the officials who criticized the eunuchs (the First Proscription)." },
          { name: "Emperor Ling", reign: "168–189", note: "Enthroned at twelve. He trusted the eunuchs known as the Ten Attendants and openly sold official posts. The Yellow Turban Rebellion broke out in his reign." },
          { name: "Emperor Xian", reign: "189–220", note: "Set up by Dong Zhuo at eight and taken in by Cao Cao from 196. He abdicated to Cao Pi in 220 and lived another fourteen years as Duke of Shanyang." },
        ],
      },
      {
        h3: "The fall of the Han (220)",
        paras: [
          "After Dong Zhuo’s death Emperor Xian escaped Chang’an and returned to a ruined Luoyang, where even food was scarce. In 196 Cao Cao brought him to his own base at Xu (modern Xuchang in Henan), gaining the power to “command the lords in the name of the Son of Heaven.” Cao Cao became Duke of Wei in 213 and King of Wei in 216, but never took the throne himself. When he died early in 220, his son Cao Pi received the abdication of Emperor Xian that winter and proclaimed the Wei dynasty. The Han was over, and the Three Kingdoms of Wei, Shu and Wu began.",
        ],
      },
    ],
  },
  reasonsHeading: "Five reasons the Han fell",
  reasonsLead:
    "The Eastern Han fell because a run of child emperors set consort clans and eunuchs against each other (reason 1) in a society where great families absorbed the land and the peasants suffered (3). Honest officials were driven out (2), the Yellow Turban Rebellion (4) broke the state’s hold on the provinces, and Dong Zhuo and Cao Cao (5) delivered the final blow.",
  reasons: [
    {
      title: "The struggle between consort clans and eunuchs",
      body: [
        "From Emperor He onward, almost every Eastern Han emperor came to the throne before the age of fifteen. Each time, the empress dowager and her family — the consort clan — governed in the child’s name and took the highest offices. Liang Ji dominated the court for some twenty years, set up three emperors, and is said to have poisoned the eight-year-old Emperor Zhi, who had called him a “domineering general.”",
        "When a grown emperor wanted his power back, the only people he could rely on were the eunuchs who were always at his side. Emperor He overthrew Dou Xian in 92, and Emperor Huan overthrew Liang Ji in 159, both with eunuch help. The eunuchs were rewarded with noble titles and now ran the government in their turn. For nearly a century power swung between in-laws and eunuchs, and emperors never again governed in their own right.",
      ],
    },
    {
      title: "The Proscriptions",
      body: [
        "As the eunuchs gained power, their relatives and clients took posts in the provinces, and bribery and abuse spread. Officials such as Li Ying, and the students of the Imperial Academy — said to number thirty thousand — called themselves the “pure stream” and the eunuchs the “muddy stream,” and attacked them fiercely.",
        "In 166 the eunuchs accused the officials of forming a faction to slander the court, and more than two hundred, including Li Ying, were arrested and barred from office for life (the First Proscription). In 168 the consort kinsman Dou Wu and the minister Chen Fan tried to destroy the eunuchs and were killed instead; in 169 more than a hundred, Li Ying among them, were executed and six or seven hundred more proscribed (the Second Proscription). The very men who might have saved the state were purged from public life.",
      ],
    },
    {
      title: "The rise of the great families and the sale of offices",
      body: [
        "Emperor Guangwu was himself from a great landowning family of Nanyang, and the Eastern Han rested on the support of such families. They bought up land and expanded their estates, while peasants who lost their land became their tenants or drifted away as vagrants. The state could not properly survey the great estates, so taxes fell heavily on the remaining small farmers. Epidemics and famines struck repeatedly in the later second century.",
        "Then came Emperor Ling’s sale of offices. From about 178 he put prices on official posts in the Western Garden of the palace: a provincial governorship reportedly cost twenty million cash, and even one of the three highest offices could be had for ten million. Men who paid such sums squeezed the people in their new posts to recover their outlay, and the money went into the emperor’s private purse rather than the state treasury.",
      ],
    },
    {
      title: "The Yellow Turban Rebellion",
      body: [
        "Zhang Jue’s Way of Great Peace won the hearts of the suffering. It taught people to confess their sins and healed the sick with water in which charms had been dipped, and within a little over ten years it had hundreds of thousands of followers. Zhang Jue spread the prophecy that “the Blue Heaven is dead and the Yellow Heaven shall rise; in the year jiazi the world will have great fortune,” and in 184, a jiazi year, his followers rose all at once, wearing yellow headscarves.",
        "The alarmed court lifted the Proscriptions and sent Huangfu Song and Zhu Jun, who broke the main rebel armies within the year. But remnants fought on everywhere, and in 188 the court gave provincial governors (mu) sweeping military and civil powers to suppress them. Warlords with their own armies — among them Cao Cao, Sun Jian and Liu Bei, who made their names fighting the Yellow Turbans — grew in the provinces, laying the ground for the coming age of division.",
      ],
    },
    {
      title: "Dong Zhuo’s tyranny and the abdication to Cao Pi",
      body: [
        "When Emperor Ling died in 189, the consort kinsman and general-in-chief He Jin summoned Dong Zhuo and other generals to the capital to help him wipe out the eunuchs. But the Ten Attendants killed He Jin first, and Yuan Shao and others then stormed the palace and killed more than two thousand eunuchs. Into a Luoyang where in-laws and eunuchs had destroyed each other marched Dong Zhuo with his army; he deposed the young emperor and set up the eight-year-old Emperor Xian.",
        "In 190 a coalition led by Yuan Shao rose against Dong Zhuo’s brutal rule. Dong Zhuo burned Luoyang, moved the capital to Chang’an, and was killed in 192 by his own officer Lü Bu. No one obeyed the Han any longer; the warlords fought for territory on their own account. Cao Cao, who held Emperor Xian, defeated Yuan Shao at Guandu in 200, unified the north and tightened his grip in the Han’s name. The Han survived only in form, and in 220 it quietly ended with the abdication to Cao Pi.",
      ],
    },
  ],
  comparison: [
    ["(1) Consort clans and eunuchs", "Foundation", "From the late 1st century", "Emperor He, Liang Ji, Emperor Huan", "Emperors no longer governed in their own right"],
    ["(2) The Proscriptions", "Accelerant", "166 and 169", "Li Ying, Chen Fan, Dou Wu", "Honest officials and scholars were purged"],
    ["(3) Great families and sale of offices", "Foundation", "From the 1st century; c. 178", "Emperor Guangwu, Emperor Ling", "Peasants lost their land and local government rotted"],
    ["(4) The Yellow Turbans", "Turning point", "184", "Zhang Jue, Huangfu Song", "Provincial strongmen gained armies, preparing the age of warlords"],
    ["(5) Dong Zhuo and Cao Pi", "Trigger", "189–220", "He Jin, Dong Zhuo, Cao Cao, Cao Pi", "The capital burned and the Han became a name only"],
  ],
  chronology: {
    heading: "Timeline: from the age of the consort clans to the fall",
    lead: "The roughly seventy-five years from 146, when Liang Ji poisoned Emperor Zhi, to the fall in 220. After the Yellow Turban Rebellion (184) the Han survived for over thirty years in name only; those later events are marked in red.",
    items: [
      { y: "146", text: "The consort kinsman Liang Ji poisons the eight-year-old Emperor Zhi and enthrones Emperor Huan." },
      { y: "159", text: "Emperor Huan destroys Liang Ji with the help of eunuchs; five eunuchs are made marquises." },
      { y: "166", text: "The First Proscription: Li Ying and more than two hundred others are arrested.", sub: "The Proscriptions" },
      { y: "168", text: "Emperor Ling is enthroned. Dou Wu and Chen Fan, plotting against the eunuchs, are killed instead." },
      { y: "169", text: "The Second Proscription: Li Ying and more than a hundred others are executed." },
      { y: "178", text: "Around this time, official posts go on sale in the Western Garden." },
      { y: "184", text: "Zhang Jue launches the Yellow Turban Rebellion. The court lifts the Proscriptions.", late: true, sub: "Yellow Turbans" },
      { y: "188", text: "Provincial governors (mu) are given military powers.", late: true },
      { y: "189", text: "Emperor Ling dies. He Jin is killed by eunuchs, the eunuchs are massacred, and Dong Zhuo enthrones Emperor Xian.", late: true },
      { y: "190", text: "A coalition rises against Dong Zhuo, who burns Luoyang and moves the capital to Chang’an.", late: true },
      { y: "192", text: "Dong Zhuo is killed by Lü Bu.", late: true },
      { y: "196", text: "Cao Cao brings Emperor Xian to Xu.", late: true },
      { y: "200", text: "Cao Cao defeats Yuan Shao at the Battle of Guandu.", late: true },
      { y: "208", text: "Cao Cao is defeated by Sun Quan and Liu Bei at the Red Cliffs; the threefold division takes shape.", late: true },
      { y: "216", text: "Cao Cao becomes King of Wei.", late: true },
      { y: "220", text: "Cao Cao dies; Cao Pi receives Emperor Xian’s abdication and founds the Wei. The Han falls.", late: true, sub: "Fall of the Han" },
    ],
  },
  whatIf: {
    heading: "What if He Jin had never summoned Dong Zhuo?",
    paras: [
      "In 189 He Jin called provincial armies to the capital to deal with the eunuchs. Cao Cao is said to have objected that punishing the ringleaders needed only a jailer, not outside troops. Had He Jin listened, could the Han have lasted much longer?",
      "Without Dong Zhuo, the worst — the burning of Luoyang and the emperor carried off to Chang’an — might have been avoided. But after the Yellow Turbans, governors and great families already had their own armies and were ceasing to obey the court; men such as Liu Yan, who had gone to Yi Province (modern Sichuan), were starting to behave like independent rulers.",
      "Once the great families that had upheld the Han no longer had reason to obey it, division was only a matter of time. Dong Zhuo merely knocked down the last pillar of a house about to collapse; what had rotted the pillars was a century of strife between in-laws and eunuchs. (This section is informed speculation based on the sources.)",
    ],
  },
  after: {
    heading: "What happened after the Han fell?",
    paras: [
      "The year after Cao Pi founded the Wei, Liu Bei, claiming descent from the Han imperial house, declared himself emperor at Chengdu (Shu Han), and in 229 Sun Quan did the same (Wu). Three emperors now stood side by side. But in Wei real power passed to the family of Sima Yi, and in 265 his grandson Sima Yan took the throne and founded the Jin, which conquered Wu and reunified China in 280. Wei tried to remove the causes of the Han’s fall, but did not solve all of them.",
    ],
    cards: [
      ["Keeping in-laws and eunuchs out", "In 222 Cao Pi forbade empresses dowager to meddle in government and consort kinsmen to hold regencies, and capped the ranks eunuchs could reach. (A lesson from reason 1.)"],
      ["The nine-rank system", "From 220 candidates for office were graded on nine ranks. But the graders came from the great families, and high office became the preserve of an aristocracy of birth. (Reason 3 was not solved.)"],
      ["States named Han", "Liu Bei called his state Han as the heir of the dynasty, and in the following centuries other rulers who claimed Han descent also took the name."],
      ["The name lives on", "The name of the four-hundred-year dynasty survives in the words for Chinese characters, the Chinese people and classical Chinese."],
    ],
  },
  summary: [
    "The Han was founded by Liu Bang in 202 BC, interrupted by Wang Mang in AD 8, restored by Emperor Guangwu in 25 and ended by the abdication to Cao Pi in 220. A run of child emperors let consort clans and eunuchs take turns at power, and great families absorbed the land while Emperor Ling sold offices (the foundation); the Proscriptions drove out honest officials (the accelerant); the Yellow Turban Rebellion let provincial strongmen raise armies (the turning point); and Dong Zhuo wrecked the capital while Cao Cao, holding the emperor, prepared the way for his son to take the throne (the trigger).",
    "Over a century the Eastern Han turned a quarrel inside the palace into a crisis for the whole state. It drove out its best officials, sold its offices and ignored the suffering of its people, until the Yellow Turbans shattered it. And in the end the Han was ended not by rebels, but by the Cao family, who had taken in the emperor in the name of protecting him.",
  ],
  faq: [
    { q: "How long did the Han dynasty last?", a: "About 420 years from Liu Bang’s accession in 202 BC to the fall in 220. Because Wang Mang’s Xin dynasty interrupted it from 8 to 23, it is usually described as about four hundred years: some 210 for the Western Han and 195 for the Eastern Han." },
    { q: "What is the difference between the Western and Eastern Han?", a: "The Western Han was founded by Liu Bang with its capital at Chang’an and ended when Wang Mang seized the throne. The Eastern Han was restored by Liu Bang’s descendant Liu Xiu (Emperor Guangwu) with its capital at Luoyang. They are also called the Former and Later Han." },
    { q: "What was the main reason the Han fell?", a: "At root, a run of child emperors let consort clans and eunuchs take turns controlling the government. The Proscriptions purged honest officials, and when peasant discontent exploded in the Yellow Turban Rebellion, provincial strongmen broke away and the Han became a dynasty in name only." },
    { q: "What period of Japanese history was the fall of the Han?", a: "The end of the Yayoi period. Japan in the late second century was in the turmoil known as the “Great Disturbance of Wa,” and in 239, nineteen years after the Han fell, Queen Himiko of Yamatai sent envoys to the Wei, the Han’s successor." },
  ],
  relatedSlugs: [ja("westernhan", "漢を建国"), ja("xin", "皇帝に即位"), ja("easternhan", "漢を再興"), ja("easternhan", "党錮"), ja("easternhan", "黄巾"), ja("sanguo", "魏の建国")],
};

export default function EnglishHanFallPage() {
  return <EnDynastyFallArticle a={ARTICLE} />;
}
