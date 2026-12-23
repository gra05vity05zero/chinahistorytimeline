import Link from "next/link";
import { ERAS, COLORS } from "@/lib/data";
import { SITE_NAME_EN, bilingualAlternates, englishPersonPath } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { FeaturePage, Section, Paras, ItemCard, DataTable, serif } from "@/components/en/EnFeature";

const title = "Japan–China Relations in History: From the Gold Seal and Himiko to the Mongol Invasions";
const description =
  "Two thousand years of contact between Japan and China, in order: the King of Na gold seal, Queen Himiko and the Wei records, the Five Kings of Wa, the embassies to the Sui and Tang with Abe no Nakamaro, Jianzhen and Kūkai, Baekgang, Song trade, the Mongol invasions, Ming tally trade and the wokou pirates, Hideyoshi’s invasion of Korea, Nagasaki, and the Sino-Japanese War.";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/japan-china-relations", "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/japan-china-relations", image: { title: "Japan–China Relations", seal: "交" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

const ev = (slug) => (ERAS.some((era) => era.events.some((e) => e.slug === slug)) ? `/en/events/${slug}` : null);
const person = (eraId, jaSlug, label) => {
  const href = englishPersonPath(eraId, jaSlug);
  return href ? { href, label } : null;
};
const clean = (links) => links.filter(Boolean);

const PERIODS = [
  {
    year: "AD 57",
    china: "Eastern Han",
    japan: "Yayoi period",
    title: "The “King of Na” gold seal",
    paras: [
      "Japan first appears clearly in Chinese records in Ban Gu’s History of the Han: “In the sea beyond Lelang live the people of Wa, divided into more than a hundred countries.” In the first century BC the Japanese islands were split into small polities that sent envoys to the Han commandery of Lelang in Korea.",
      "According to the History of the Later Han, in AD 57 an envoy from the land of Na in Wa reached Luoyang and received a seal and cord from Emperor Guangwu, who had just restored the Han. A gold seal reading “King of Na of Wa of the Han,” dug up by a farmer on Shikanoshima island near Fukuoka in 1784, is thought to be that seal; it is now a National Treasure in the Fukuoka City Museum. It is only about 2.3 cm square, with a knob in the shape of a snake.",
      "Under the Chinese “tributary” system, the emperor granted titles and seals to neighboring rulers, who in turn came bearing tribute. Japan’s relationship with China began within that system.",
    ],
    links: clean([person("easternhan", "光武帝", "Emperor Guangwu"), ev("easternhan--0") && { href: ev("easternhan--0"), label: "Guangwu restores the Han" }]),
  },
  {
    year: "239",
    china: "Three Kingdoms (Wei)",
    japan: "Yayoi period",
    title: "Queen Himiko and the Wei records",
    paras: [
      "After years of war in Wa in the late second century, Himiko, queen of Yamatai, was set up as ruler over some thirty polities. Our source is the account of the Wa in the “Book of Wei” of Chen Shou’s official Records of the Three Kingdoms — only about 2,000 characters, yet the most important written source for Yayoi-period Japan.",
      "In 239 Himiko sent the envoy Nashime to the Wei capital at Luoyang. The Wei emperor Cao Rui granted her the title “Queen of Wa, Friend of Wei,” a gold seal and a hundred bronze mirrors. It was five years after Zhuge Liang’s death, just after Wei had destroyed the Gongsun warlords in Liaodong and opened the road to Korea — so for Wei, too, an embassy from the eastern edge of the world was a welcome display of imperial prestige.",
      "Where Yamatai lay is still argued over — in the Kinai region around Nara or in Kyushu — because the account’s directions and distances do not add up.",
    ],
    links: [{ href: "/en/sanguo-comparison", label: "Wei, Wu and Shu compared" }, { href: "/en/history-books", label: "The Records of the Three Kingdoms" }],
  },
  {
    year: "421–478",
    china: "Southern Dynasties (Liu Song)",
    japan: "Kofun period",
    title: "The Five Kings of Wa",
    paras: [
      "In the fifth century the kings of Wa repeatedly sent envoys to the Liu Song dynasty in the south. The History of the Song names five — San, Chin, Sei, Kō and Bu — known as the Five Kings of Wa. The last, Bu, is widely identified with Emperor Yūryaku, the “Great King Wakatakeru” whose name is inlaid on the Inariyama sword.",
      "Their aim was imperial recognition of their position on the Korean Peninsula. Bu’s memorial of 478 boasts that his ancestors had donned armor themselves to subdue lands east and west, and asks for command over Wa and southern Korea. The Song made him “General Who Pacifies the East, King of Wa,” but would not include Baekje in his authority.",
    ],
    links: [{ href: "/en/eras/nanbei", label: "The Northern and Southern Dynasties" }],
  },
  {
    year: "600 & 607",
    china: "Sui",
    japan: "Asuka period",
    title: "Embassies to the Sui: “the Son of Heaven where the sun rises”",
    paras: [
      "When the Sui reunified China in 589, Wa sent envoys again after some 120 years. In 607 Ono no Imoko delivered a letter that began, “The Son of Heaven where the sun rises addresses the Son of Heaven where the sun sets.” Emperor Yang, for whom there could be only one Son of Heaven, was displeased: a barbarian letter, he said, was being insolent. Even so, facing war with Goguryeo, the Sui did not want Wa as an enemy and sent an envoy, Pei Shiqing, to Japan the following year.",
      "Students and monks who went with Imoko in 608 spent around thirty years in China, saw the Sui fall and the Tang rise, and on their return advised the Taika Reforms of 645.",
    ],
    links: clean([person("sui", "隋煬帝", "Emperor Yang of Sui"), person("sui", "隋文帝", "Emperor Wen of Sui")]),
  },
  {
    year: "663",
    china: "Tang",
    japan: "Asuka period",
    title: "The Battle of Baekgang: Japan and China at war",
    paras: [
      "In 660 a Tang–Silla alliance destroyed Baekje. Wa, Baekje’s ally, sent a large army to restore it, but in 663 at the mouth of the Geum River (Hakusukinoe) it was crushed by the Tang fleet; Chinese records say four hundred Japanese ships burned, smoke and flame filled the sky and the sea ran red.",
      "Fearing a Tang invasion, Wa built the Mizuki earthwork and hill forts in Kyushu and stationed frontier guards. The crisis spurred a stronger, emperor-centered state — and the country’s name changed from “Wa” to “Nihon,” Japan.",
    ],
    links: [{ href: "/en/suitang-battles", label: "Battle map of the Sui, Tang and Five Dynasties" }],
  },
  {
    year: "630–894",
    china: "Tang",
    japan: "Asuka to Heian periods",
    title: "Embassies to the Tang",
    paras: [
      "From 630 Japan appointed nearly twenty embassies to the Tang over 260 years, of which a dozen or so actually sailed. In the eighth century an embassy filled four ships with some five hundred people — envoys, students, monks, doctors, interpreters and shipwrights. Navigation was primitive, and ships were often wrecked or blown as far as Vietnam: it was a voyage that risked one’s life.",
      "After Baekgang, Japan chose to learn from the Tang rather than fight it. The legal codes, the grid-plan capitals of Nara and Kyoto modeled on Chang’an, Buddhist scriptures, calligraphy, music and the calendar brought back by these embassies became the foundation of Nara- and Heian-period Japan; many treasures of the Shōsōin storehouse traveled the Silk Road to Chang’an and then on to Japan.",
      "In 894 Sugawara no Michizane, appointed envoy, urged a rethink, citing the Tang’s turmoil and the dangers of the sea, and no embassy sailed again. The Tang fell thirteen years later.",
    ],
    people: [
      { name: "Abe no Nakamaro (698–770)", text: "Went to the Tang in 717 at nineteen and is said to have passed the imperial examinations. He served Emperor Xuanzong, rose to high office and befriended Li Bai and Wang Wei. His ship home in 753 was wrecked and blown to Vietnam; he returned to Chang’an and died there. When Li Bai heard (wrongly) that he had drowned, he wrote a poem mourning him.", links: [{ href: "/en/keju", label: "The imperial examinations" }] },
      { name: "Kibi no Makibi (695–775)", text: "Sailed on the same voyage as Nakamaro, studied for seventeen years and brought back books on Confucianism, the calendar, military science and music. He later returned to China as a deputy envoy and, though from a provincial family, rose to Minister of the Right." },
      { name: "Jianzhen (Ganjin, 688–763)", text: "A leading monk of Yangzhou. Japan had no monks qualified to perform full ordination, and at the request of two Japanese monks he agreed in 742 to go. Betrayal, storms and shipwreck defeated five attempts, and he is said to have lost his sight. On the sixth, in 753, he reached Japan on a returning embassy ship, set up an ordination platform at Tōdaiji and founded Tōshōdaiji." },
      { name: "Saichō and Kūkai (sailed 804)", text: "The 804 embassy carried Saichō, later founder of the Tendai school, and Kūkai, founder of Shingon, on separate ships. In Chang’an Kūkai met Huiguo, master of esoteric Buddhism, who passed on his teachings within about six months; Kūkai cut a planned twenty-year stay to two.", links: [{ href: "/en/history-movies", label: "Chinese history films" }] },
    ],
    links: [{ href: "/en/silk-road", label: "The Silk Road" }, { href: "/en/tang-fall", label: "Why the Tang fell" }],
  },
  {
    year: "10th–13th c.",
    china: "Song",
    japan: "Heian to Kamakura periods",
    title: "Song trade: copper coins, Zen and tea",
    paras: [
      "Contact did not stop with the embassies. Without formal relations, merchant ships kept coming to Hakata and elsewhere, and in the late twelfth century Taira no Kiyomori improved the harbor at Ōwada (today’s Kobe) to promote trade with the Song.",
      "Japan exported gold, sulfur, timber and swords, and imported silk, ceramics, books and huge quantities of Song copper coins, which circulated as Japan’s own currency. Eisai brought Rinzai Zen and the habit of drinking tea, and Dōgen brought Sōtō Zen; Zen took deep root in samurai culture.",
    ],
    links: [{ href: "/en/chinese-food", label: "The history of Chinese food" }],
  },
  {
    year: "1274 & 1281",
    china: "Yuan",
    japan: "Kamakura period",
    title: "The Mongol invasions of Japan",
    paras: [
      "Kublai Khan, who renamed his realm the Yuan, demanded Japan’s submission while closing in on the Southern Song. When the regent Hōjō Tokimune refused, some 30,000 Mongol and Korean troops landed at Hakata Bay in 1274. Massed tactics and gunpowder bombs troubled the samurai, but the invaders withdrew after a day’s fighting.",
      "The shogunate built a stone wall around Hakata Bay. Having destroyed the Southern Song, the Yuan returned in 1281 with an unprecedented force of about 140,000 in two fleets. Kept offshore by the wall, the fleet was struck by a storm, lost many ships and withdrew — the origin of the “kamikaze,” divine wind.",
      "Victory brought no new land, so the shogunate could not reward its vassals properly — a grievance that helped bring the Kamakura shogunate down. Kublai planned a third expedition, but died before it could be launched.",
    ],
    links: clean([person("yuan", "クビライ", "Kublai Khan"), person("yuan", "北条時宗", "Hōjō Tokimune"), ev("yuan--2") && { href: ev("yuan--2"), label: "The 1274 invasion" }, ev("yuan--3") && { href: ev("yuan--3"), label: "The 1281 invasion" }, { href: "/en/song-yuan-battles", label: "Battle map of the Song, Jin and Yuan" }]),
  },
  {
    year: "1404–1547",
    china: "Ming",
    japan: "Muromachi period",
    title: "Wokou pirates and the tally trade",
    paras: [
      "In the fourteenth century pirate bands called wokou raided the coasts of Korea and China. The Ming founder Zhu Yuanzhang banned private overseas trade and pressed Japan to suppress them.",
      "The shogun Ashikaga Yoshimitsu responded, sending envoys in 1401 and accepting investiture as “King of Japan.” From 1404 official ships carried a tally (kangō) to prove their status — hence the “tally trade.” In form it was tribute, but the Ming’s return gifts far outweighed it, and the shogunate profited handsomely.",
      "After the trade lapsed in the mid-sixteenth century, piracy flared again. These later wokou were mostly Chinese smugglers defying the trade ban; their leader Wang Zhi was based at Hirado and the Gotō islands in Japan. The Ming general Qi Jiguang finally suppressed them.",
    ],
    links: clean([person("ming", "朱元璋", "Zhu Yuanzhang"), person("ming", "永楽帝", "The Yongle Emperor")]),
  },
  {
    year: "1592–1598",
    china: "Ming",
    japan: "Azuchi–Momoyama period",
    title: "Hideyoshi’s invasion of Korea and the Ming",
    paras: [
      "Having unified Japan, Toyotomi Hideyoshi set out to conquer the Ming by way of Korea. In 1592 his army took Seoul in about twenty days; the Wanli Emperor sent an army in response, and Li Rusong retook Pyongyang.",
      "Peace talks collapsed because each side’s envoys reported what their masters wanted to hear; Hideyoshi is said to have flown into a rage at a Ming letter naming him merely “King of Japan.” He invaded again in 1597, and Japan withdrew on his death the next year. For the Ming it was one of the “Three Great Campaigns of Wanli” that drained the treasury and hastened its fall.",
    ],
    links: clean([person("ming", "万暦帝", "The Wanli Emperor"), { href: "/en/ming-fall", label: "Why the Ming fell" }]),
  },
  {
    year: "17th–19th c.",
    china: "Late Ming to Qing",
    japan: "Edo period",
    title: "Nagasaki and the Chinese in Edo Japan",
    paras: [
      "The Tokugawa shogunate had no formal relations with the Ming or Qing, yet Chinese merchant ships came to Nagasaki every year; from 1689 Chinese residents were housed in a walled Chinese quarter, and silk, sugar, medicine and books flowed in. Nagasaki’s Lantern Festival, held at Chinese New Year, still recalls those days.",
      "Some fled the Qing conquest to Japan: the Ming loyalist Zhu Shunshui taught at the court of Tokugawa Mitsukuni, and the monk Yinyuan (Ingen) founded Manpukuji in Uji in 1654. Zheng Chenggong (Koxinga), born at Hirado to a Japanese mother, fought the Qing in the Ming’s name and took Taiwan from the Dutch — and became the hero of Chikamatsu’s hit puppet play The Battles of Coxinga.",
    ],
    links: [{ href: "/en/qing-fall", label: "Why the Qing fell" }, { href: "/en/shunsetsu", label: "Chinese New Year" }],
  },
  {
    year: "1871 on",
    china: "Qing to today",
    japan: "Meiji period on",
    title: "Modern times: from an equal treaty to war and normalization",
    paras: [
      "The 1871 Sino-Japanese Friendship Treaty was the first equal treaty for both countries. Rivalry over Korea led to the Sino-Japanese War of 1894; the defeated Qing ceded Taiwan and paid a huge indemnity.",
      "Meanwhile Meiji Japan drew thousands of Chinese students as a model of modernization: Lu Xun studied medicine in Sendai, and Sun Yat-sen ran his revolutionary movement from Japan. After the Manchurian Incident (1931) and the Second Sino-Japanese War (1937–45), relations were normalized in 1972 by Prime Ministers Tanaka Kakuei and Zhou Enlai.",
    ],
    links: clean([ev("qing--4") && { href: ev("qing--4"), label: "The Sino-Japanese War" }, person("roc", "孫文", "Sun Yat-sen"), person("roc", "魯迅", "Lu Xun"), person("prc", "周恩来", "Zhou Enlai")]),
  },
];

const FAQ = [
  { q: "Is the “King of Na” gold seal genuine?", a: "Because the circumstances of its discovery in 1784 are unclear, some suspected a forgery. But the “Seal of the King of Dian,” granted by a Western Han emperor, was found in Yunnan in 1956, and the Eastern Han “Seal of the King of Guangling” in Jiangsu in 1981. Their lettering and size are very close, and most scholars now regard the Na seal as genuine." },
  { q: "Why did Japan stop sending embassies to the Tang?", a: "Sugawara no Michizane’s proposal of 894 cited the Tang’s decline and the dangers of the voyage. The huge cost, and the fact that private merchant ships now brought Chinese goods and books anyway, also lay behind it. The plan simply lapsed, and the fall of the Tang in 907 ended any chance of reviving it." },
  { q: "When did China start calling Japan “Japan”?", a: "Chinese histories long called it “Wa,” but in the late seventh century Japan began to use the name “Nihon.” The envoy Awata no Mahito, who reached the Tang in 702, is recorded as introducing himself as the envoy of Nihon, and the Old Book of Tang has separate chapters on “Wa” and “Japan.” A Chinese source says Wu Zetian approved the change." },
  { q: "What angered Emperor Yang about the “land of the rising sun” letter?", a: "Less the phrase “where the sun sets” than the King of Wa calling himself “Son of Heaven.” In China the Son of Heaven was the one ruler entrusted by Heaven with all under it; other kings were his subjects. A king of Wa claiming equal standing ignored that order." },
];

const QUICK = PERIODS.map((p) => [p.year, p.china, p.japan, p.title]);

export default function EnglishJapanChinaRelationsPage() {
  return (
    <FeaturePage
      title="Japan–China Relations in History"
      jaPath="/japan-china-relations"
      intro="Contact between Japan and China goes back at least two thousand years. Japan’s name first appears, and Queen Himiko is first described, in Chinese histories; Chinese characters, Buddhism, legal codes, city planning, tea and Zen all crossed the sea to Japan. Yet the two countries also fought — at Baekgang, in the Mongol invasions and in Hideyoshi’s invasion of Korea. This page follows the story in order, from the gold seal to modern times, with the Chinese dynasty of each period."
      related={[
        { href: "/en/japan-china-timeline", label: "Japan–China comparative timeline" },
        { href: "/en/keju", label: "The imperial examinations" },
        { href: "/en/silk-road", label: "The Silk Road" },
      ]}
    >
      <Section title="At a glance">
        <DataTable head={["When", "China", "Japan", "What happened"]} rows={QUICK} />
      </Section>

      {PERIODS.map((p) => (
        <Section key={p.title} title={p.title}>
          <div style={{ ...serif, fontSize: 12.5, color: COLORS.goldText, marginBottom: 10 }}>
            {p.year} · China: {p.china} · Japan: {p.japan}
          </div>
          <Paras items={p.paras} />
          {p.people && (
            <div className="flex flex-col gap-3 mt-3">
              {p.people.map((x) => (
                <ItemCard key={x.name} title={x.name} links={x.links || []}>
                  {x.text}
                </ItemCard>
              ))}
            </div>
          )}
          {p.links.length > 0 && (
            <div className="flex gap-x-4 gap-y-1 flex-wrap mt-3" style={{ fontSize: 13 }}>
              {p.links.map((l) => (
                <Link key={l.href} href={l.href} style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                  {l.label} →
                </Link>
              ))}
            </div>
          )}
        </Section>
      ))}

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
