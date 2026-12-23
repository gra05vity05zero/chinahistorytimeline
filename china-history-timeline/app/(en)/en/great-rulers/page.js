import { ERAS, COLORS } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates, englishPersonPath } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { FeaturePage, Section, Paras, ItemCard, cardStyle, serif } from "@/components/en/EnFeature";

const title = "The Greatest Emperors of China: A Top 10 Ranking";
const description =
  "A ranking of China’s greatest rulers — Taizong of Tang and the Zhenguan era, the Kangxi Emperor’s 61-year reign, Emperor Wen of Han, Emperor Guangwu, Emperor Wen of Sui, Taizu of Song, the Yongzheng Emperor, Emperor Xiaowen of Northern Wei, Renzong of Song and the Hongzhi Emperor — what they achieved, their darker side, and emperors whose record is still debated.";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/great-rulers", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/great-rulers", image: { title: "The Greatest Emperors of China", seal: "明" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

const ev = (slug, label) => (slug && ERAS.some((era) => era.events.some((e) => e.slug === slug)) ? { href: `/en/events/${slug}`, label } : null);
const person = (eraId, jaSlug, label) => {
  const href = englishPersonPath(eraId, jaSlug);
  return href ? { href, label } : null;
};
const clean = (links) => links.filter(Boolean);

// Same order as the Japanese page (/great-rulers)
const RULERS = [
  { id: "taizong", name: "Taizong (Li Shimin)", dynasty: "Tang", period: "r. 626–649", key: "The emperor who listened to criticism — a model for rulers ever since",
    body: "The second Tang emperor led most of the campaigns that founded the dynasty. On the throne he promoted Wei Zheng — who had once urged his brother to kill him — and accepted more than two hundred blunt remonstrances. When Wei Zheng died he said that with a man for a mirror one can see one’s own faults, and that he had lost a mirror. Taxes and labor were lightened and punishments applied with care; in one year around 630 only twenty-nine people were executed in the whole empire. He destroyed the Eastern Turks and was hailed by steppe rulers as “Heavenly Khagan.” The Essentials of Government of the Zhenguan Era, a record of his conversations with ministers, became a handbook for rulers in China and Japan alike.",
    shadow: "He took the throne in the Xuanwu Gate Incident of 626, killing his elder brother the crown prince and a younger brother and forcing his father to abdicate. Late in life his invasion of Goguryeo failed and a plot by his crown prince left the succession in turmoil.",
    links: clean([ev("tang--1", "The Xuanwu Gate Incident"), person("tang", "唐太宗", "Taizong of Tang")]) },
  { id: "kangxi", name: "The Kangxi Emperor", dynasty: "Qing", period: "r. 1661–1722", key: "The longest reign in Chinese history opened the Qing golden age",
    body: "Enthroned as a child, he seized power at fifteen by arresting the regent Oboi. He crushed the Revolt of the Three Feudatories (1673–81), took Taiwan from the Zheng family in 1683, fixed the border with Russia in the Treaty of Nerchinsk (1689) and led armies against the Dzungars himself. Frugal in government, he declared in 1712 that population growth would never again raise the poll tax. A keen scholar, he studied mathematics and astronomy with Jesuits and commissioned the Kangxi Dictionary, whose radical system is still the model for character dictionaries.",
    shadow: "He deposed his crown prince twice, and his last years were consumed by a bitter succession struggle among his sons. He also punished writers critical of the Qing in “literary inquisitions.”",
    links: clean([ev("qing--1", "The Kangxi era"), person("qing", "康熙帝", "The Kangxi Emperor")]) },
  { id: "wendi-han", name: "Emperor Wen of Han (Liu Heng)", dynasty: "Western Han", period: "r. 180–157 BC", key: "Low taxes and frugality let the people rest",
    body: "A son of Liu Bang, brought from a provincial kingdom to the throne after Empress Lü’s clan was destroyed. He cut the land tax to one-thirtieth of the harvest and for a time abolished it, and after a girl named Tiying petitioned to save her father, he abolished mutilating punishments. He gave up building a terrace when told it would cost as much as ten middle-class households owned, and ordered a simple funeral for himself. With his son Emperor Jing, his reign became the “Rule of Wen and Jing”: granaries overflowed and the cords stringing coins rotted from disuse — the savings that later funded Emperor Wu’s wars.",
    shadow: "He was indulgent to favorites, giving Deng Tong a copper mine to mint his own coins, put off dealing with the growing power of the regional kings — leading to the Rebellion of the Seven States under his son — and bought peace with the Xiongnu.",
    links: clean([ev("westernhan--1", "The end of Empress Lü’s rule")]) },
  { id: "guangwu", name: "Emperor Guangwu (Liu Xiu)", dynasty: "Eastern Han", period: "r. 25–57", key: "Restored the fallen Han — and never purged a single loyal general",
    body: "A distant member of the Han imperial clan who had farmed in Nanyang, he joined the revolt against Wang Mang’s Xin and at Kunyang in 23 routed an army said to number 400,000. He became emperor in 25 and reunified China by 36. Unlike so many founders, he gave his generals rank and land but kept them out of power, and killed none of them. “I wish to rule the realm by gentleness,” he said: he cut the army, lightened taxes and repeatedly freed people enslaved in the wars. It was he who gave the gold seal to the envoy from Na in Japan in 57.",
    shadow: "He believed deeply in prophetic texts and dismissed scholars who criticized them, and his land survey provoked revolts that forced him to compromise with the great families — whose power would weaken the Eastern Han.",
    links: clean([ev("easternhan--0", "Guangwu restores the Han"), person("easternhan", "光武帝", "Emperor Guangwu")]) },
  { id: "wendi-sui", name: "Emperor Wen of Sui (Yang Jian)", dynasty: "Sui", period: "r. 581–604", key: "Reunified China after nearly three centuries and built the institutions the Tang inherited",
    body: "He destroyed the southern Chen dynasty in 589, ending some 270 years of division. He reformed the law and reduced cruel punishments, began choosing officials by examination rather than family — the foundation of the keju — distributed land to farmers under the equal-field system and filled granaries across the empire. Personally frugal, he left reserves said to have lasted into the early Tang, and the central government of three departments and six ministries took shape under him.",
    shadow: "Suspicious by nature, he executed many of his old comrades in his last years — and chose as heir his second son Yang Guang, the future Emperor Yang, under whom the Sui fell just twenty-nine years after reunification.",
    links: clean([ev("sui--1", "The Sui reunify China"), person("sui", "隋文帝", "Emperor Wen of Sui")]) },
  { id: "songtaizu", name: "Taizu of Song (Zhao Kuangyin)", dynasty: "Northern Song", period: "r. 960–976", key: "Took back his generals’ armies over a cup of wine, ending the age of military coups",
    body: "A Later Zhou general, he was dressed in the imperial yellow robe by his troops in 960. Having seen five dynasties toppled by coups in fifty-three years, in 961 he invited his generals to a banquet and suggested they hand back their commands in exchange for wealth and an easy life — and they did. From then on, officials chosen by examination governed, and the army answered directly to the emperor. He is said to have protected the deposed Zhou imperial family and told his heirs never to kill scholar-officials for speaking out.",
    shadow: "The weakened army left the Song repeatedly at the mercy of the Liao, Western Xia and Jin. His sudden death in 976 is clouded by suspicions that his brother, who succeeded him, murdered him.",
    links: clean([ev("northernsong--1", "Wine and the generals’ armies"), person("northernsong", "宋太祖", "Taizu of Song")]) },
  { id: "yongzheng", name: "The Yongzheng Emperor", dynasty: "Qing", period: "r. 1722–1735", key: "One of the hardest-working emperors in history",
    body: "Kangxi’s fourth son came to the throne at forty-four and set about tightening a government that had grown lax. Every night he wrote detailed instructions in red ink on reports sent directly to him by provincial officials; tens of thousands survive. He merged the poll tax into the land tax, paid officials generous allowances to remove the excuse for bribery, created the Grand Council to handle military and secret affairs, and ended succession struggles by sealing the heir’s name in a box behind the plaque above the throne. The treasury he built up underwrote the Qianlong era.",
    shadow: "He imprisoned the brothers who had contested the throne, even forcing them to take insulting names, and literary inquisitions multiplied. He died suddenly at fifty-seven, perhaps worn out by work.",
    links: [] },
  { id: "xiaowen", name: "Emperor Xiaowen of Northern Wei (Yuan Hong)", dynasty: "Northern Wei", period: "r. 471–499", key: "Remade a steppe dynasty in Chinese form and opened the way to the Sui and Tang",
    body: "Enthroned at four, he ruled first under his grandmother Empress Dowager Feng, whose government introduced the equal-field system (485) inherited by the Sui and Tang. Ruling in person, he moved the capital in 494 from Pingcheng on the frontier to Luoyang, banned the Xianbei language and dress at court, changed the imperial surname from Tuoba to Yuan and encouraged intermarriage — laying the ground for the fusion of north and south. The Longmen Grottoes were begun in this period.",
    shadow: "The sudden reforms embittered the Xianbei soldiers left on the northern frontier; twenty-five years after his death the Six Garrisons revolted, and the Northern Wei split in two.",
    links: clean([ev("nanbei--2", "The Northern Wei’s Sinicization"), person("nanbei", "孝文帝", "Emperor Xiaowen")]) },
  { id: "renzong", name: "Renzong of Song (Zhao Zhen)", dynasty: "Northern Song", period: "r. 1022–1063", key: "A golden age of great ministers and writers",
    body: "True to his temple name, “the Benevolent,” he was known for tolerance and mildness. His reign saw Fan Zhongyan, the incorruptible judge Bao Zheng, the essayist Ouyang Xiu and the rise of Wang Anshi and Sima Guang; Su Shi and his brother Su Zhe passed the examinations in 1057. The first government-issued paper money appeared under him. When he died, it is said, even the emperor of the rival Liao wept.",
    shadow: "Peace with the Liao and Western Xia was bought with annual payments of silver and silk, while swelling numbers of officials and soldiers strained the finances. He abandoned Fan Zhongyan’s reforms after about a year.",
    links: [] },
  { id: "hongzhi", name: "The Hongzhi Emperor (Zhu Youcheng)", dynasty: "Ming", period: "r. 1487–1505", key: "The Ming’s hidden gem — and the emperor with only one wife",
    body: "Said to have been hidden as a child from his father’s jealous favorite, Lady Wan, he dismissed on his accession the eunuchs and charlatans who had flourished under his father and promoted able ministers. He held court diligently — unusual for a Ming emperor — and, uniquely among Chinese emperors, took no concubines, married only to Empress Zhang. His reign is called the “Hongzhi Restoration.”",
    shadow: "He could not restrain the empress’s brothers, and favored eunuchs again late in life. He died at thirty-five, and his only son, the Zhengde Emperor, became notorious as a pleasure-seeking ruler.",
    links: [] },
];

const MIXED = [
  { name: "Qin Shi Huang", body: "He unified China in 221 BC and standardized script, coinage and measures — a framework that lasted two thousand years — but burned books, buried scholars and exhausted the people with vast building projects, and the Qin fell four years after his death.", links: clean([{ href: "/en/qinshihuang", label: "Qin Shi Huang" }, person("qin", "始皇帝", "Person page")]) },
  { name: "Emperor Wu of Han", body: "He drove back the Xiongnu, sent Zhang Qian west to open the Silk Road and made Confucianism the state learning — but fifty-four years of war spent the savings of Wen and Jing, state monopolies on salt and iron burdened the people, and witchcraft accusations drove his crown prince to suicide. Two years before his death he issued an edict regretting his policies.", links: clean([ev("westernhan--3", "Emperor Wu’s accession"), person("westernhan", "武帝", "Emperor Wu")]) },
  { name: "Wu Zetian", body: "China’s only female emperor ruled through informers and cruel officials who destroyed her opponents, yet she also recruited talent through the examinations regardless of family, discovering ministers such as Di Renjie. Rebellions were few and the population grew, and some historians credit her with laying the foundations of Xuanzong’s golden age.", links: clean([{ href: "/en/women-rulers", label: "Women who ruled China" }, person("tang", "武則天", "Wu Zetian")]) },
];

const FAQ = [
  { q: "Who was China’s greatest emperor?", a: "The name most often given is Taizong of Tang (Li Shimin), whose acceptance of criticism produced the Zhenguan era; the record of his conversations with ministers was read as a guide to rulership across East Asia. Many in China instead rank the Kangxi Emperor first." },
  { q: "Which emperors began well and ended badly?", a: "The classic case is Xuanzong of Tang, who presided over the Kaiyuan golden age but in old age left government to favorites while doting on Yang Guifei, and brought on the An Lushan Rebellion. Emperor Wu of Liang and the Qianlong Emperor, who let Heshen’s corruption flourish, are also judged very differently early and late." },
  { q: "If there were great emperors, why did dynasties fall?", a: "Above all because of succession: the throne passed to a son, and a weak heir could undo a great ruler’s work in a single reign — Emperor Yang after Emperor Wen of Sui, Zhengde after Hongzhi. Yongzheng’s secret-succession system was one answer to the problem." },
];

export default function EnglishGreatRulersPage() {
  return (
    <FeaturePage
      title="The Greatest Emperors of China"
      jaPath="/great-rulers"
      intro="The rulers most often named as China’s greatest are Taizong of Tang, who listened to his critics and built the Zhenguan era, and the Kangxi Emperor, who ruled the Qing for sixty-one years. This ranking picks ten emperors who brought the people stability and left institutions that outlasted them — along with the darker side even great rulers had, and three emperors whose record is still argued over. The order is this site’s rough guide."
      related={[
        { href: "/en/tyrants", label: "Tyrants and incompetent rulers" },
        { href: "/en/emperors", label: "Emperors of China" },
        { href: "/en/women-rulers", label: "Women who ruled China" },
      ]}
    >
      <Section title="Top 10">
        <div className="flex flex-col gap-4">
          {RULERS.map((r, i) => (
            <div key={r.id} id={r.id} style={{ ...cardStyle, padding: "14px 16px" }}>
              <div className="flex items-baseline justify-between gap-3 flex-wrap">
                <div style={{ ...serif, fontSize: 17, fontWeight: 700, color: COLORS.ink }}>
                  <span style={{ color: i === 0 ? COLORS.vermilion : COLORS.goldText, fontSize: 13, marginRight: 8 }}>No. {i + 1}</span>
                  {r.name}
                </div>
                <span style={{ ...serif, fontSize: 12, color: COLORS.goldText }}>{r.dynasty} · {r.period}</span>
              </div>
              <p style={{ fontSize: 13.5, fontWeight: 700, color: COLORS.vermilion, marginTop: 6 }}>{r.key}</p>
              <p style={{ fontSize: 13.5, lineHeight: 1.8, color: COLORS.inkSoft, marginTop: 6 }}>{r.body}</p>
              <div style={{ marginTop: 10, padding: "8px 10px", backgroundColor: "#F3ECD9", fontSize: 13, lineHeight: 1.75, color: COLORS.inkSoft }}>
                <b style={{ color: COLORS.goldText, marginRight: 6 }}>The darker side</b>
                {r.shadow}
              </div>
              {r.links.length > 0 && (
                <div className="flex gap-x-4 gap-y-1 flex-wrap mt-2" style={{ fontSize: 13 }}>
                  {r.links.map((l) => (
                    <a key={l.href} href={l.href} style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                      {l.label} →
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Great ruler or tyrant? Emperors still debated">
        <Paras items={["Rulers whose achievements changed history, but who imposed heavy burdens or ruled by fear."]} />
        <div className="flex flex-col gap-3 mt-3">
          {MIXED.map((m) => (
            <ItemCard key={m.name} title={m.name} links={m.links}>{m.body}</ItemCard>
          ))}
        </div>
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
