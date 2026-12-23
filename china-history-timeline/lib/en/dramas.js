// English text for the historical-drama pages (/en/dramas, /en/dramas/[slug]).
// Structure (years, eras, score, related events, character types) comes from lib/dramas.js;
// characters, divergences and timeline rows are index-aligned with it.
import { getSortedDramas, getDramaBySlug } from "@/lib/dramas";

const TEXT = {
  "yanxi-palace": {
    title: "Story of Yanxi Palace",
    alt: "Original title: Yanxi gonglüe",
    basis: [
      ["Real main characters", "◎", "the Qianlong Emperor, Empress Fucha, the Step Empress and the heroine’s model are all real"],
      ["Main events", "△", "the palace intrigues and the heroine’s revenge are mostly invented"],
      ["Chronology", "○", "big events such as the empress’s death and the Step Empress cutting her hair broadly follow history"],
      ["Characterization", "△", "the sources say almost nothing about personality, so most characterization is invented"],
    ],
    summary: "The heroine Wei Yingluo is modeled on Empress Xiaoyichun (Lady Weigiya), a consort of the Qianlong Emperor and mother of the Jiaqing Emperor. The main consorts, such as Empress Fucha and the Step Empress, are real, but most of the revenge-driven story is invented. The real Lady Weigiya rose no higher than Imperial Noble Consort in her lifetime; the title of empress was conferred posthumously, after her son was named crown prince.",
    background: "The reigns of the Kangxi, Yongzheng and Qianlong Emperors, known as the “Prosperous Age of Kang–Yong–Qian,” were the height of the Qing. Enthroned in 1735, the Qianlong Emperor reigned for about sixty years and brought Qing territory to its greatest extent with the conquest of Xinjiang. The drama is set in the first half of his reign, in the inner palace of the Forbidden City in Beijing, where consorts ranked from empress down through imperial noble consort, noble consort, consort, concubine and noble lady competed for the emperor’s favor and their children’s standing.",
    characters: [
      { role: "Wei Yingluo", real: "Empress Xiaoyichun (Lady Weigiya)", note: "1727–1775. Said to have come from a booi family of the Imperial Household Department. She rose from noble lady to Concubine Ling, Consort Ling and Noble Consort Ling, and after the Step Empress’s fall became Imperial Noble Consort and head of the inner palace. She bore many children, including the future Jiaqing Emperor.", diff: "The story of a woman who enters the palace to uncover the truth about her sister’s death and defeats her enemies by cunning is invented. Almost nothing in the sources reveals her personality." },
      { role: "Empress Fucha (Fucha Rongyin)", real: "Empress Xiaoxianchun (Lady Fuca)", note: "The Qianlong Emperor’s first empress, who died in 1748. Said to have loved simplicity and to have been close to the emperor. She lost both her sons in childhood, and died of illness on the way back from an imperial tour of Shandong.", diff: "In the drama she is the heroine’s protector and takes her own life in grief for her sons. In history she died of illness at Dezhou in Shandong, on the way back from the tour." },
      { role: "Consort Xian (Hoifa-Nara Shushen, later the Step Empress)", real: "The Step Empress (Lady Hoifa-Nara / Ula-Nara)", note: "After serving as Consort Xian and Noble Consort Xian, she became Imperial Noble Consort after Empress Fucha’s death and empress in 1750. On the southern tour of 1765 she cut her own hair — in Manchu custom a sign of mourning, and a grave taboo — and was sent back to Beijing and in effect deposed. She died the next year, 1766; her funeral was reduced to the rank of an imperial noble consort, and she received no posthumous title as empress.", diff: "The drama makes her the center of the palace intrigues. Why she cut her hair is not recorded; the motive the drama gives is its own interpretation." },
      { role: "The Qianlong Emperor (Hongli)", real: "The Qianlong Emperor (Hongli)", note: "Sixth emperor of the Qing (1711–1799). Unwilling to reign longer than his grandfather Kangxi, he abdicated in favor of the Jiaqing Emperor in 1796 but held real power as retired emperor until his death. He boasted of his “Ten Great Campaigns” and is also known for his poetry and art collecting.", diff: "The story centers on his romances and maneuverings with the consorts; politics and campaigns hardly appear." },
      { role: "Fucha Fuheng", real: "Fuheng", note: "Empress Fucha’s younger brother. Trusted by the Qianlong Emperor as a Grand Councillor, he led armies in the Jinchuan campaigns and the Burma campaign. He died in 1770.", diff: "His romance with the heroine is invented, as is his death from gathering a medicinal herb to save her. No record links the two; Fuheng died of illness after returning from the Burma campaign." },
      { role: "Erqing", real: null, note: "There is no corresponding real person. Fuheng’s real principal wife is said to have been a Lady Nara.", diff: "A character original to the drama." },
    ],
    divergences: [
      { title: "The heroine’s “revenge” is invented", body: "The story begins with the heroine entering the palace to find out the truth about her sister’s death, but nothing of the kind is recorded of her model, Lady Weigiya. The sources tell us little more than that she entered the palace from an Imperial Household Department family and rose through the ranks." },
      { title: "Empress Fucha’s death", body: "Empress Fucha is said to have died of illness in 1748 on the way back from the Qianlong Emperor’s tour of Shandong, which she had accompanied. She had lost a young son to smallpox the year before and is thought to have been weak in body and spirit. There is no record that she took her own life, as she does in the drama." },
      { title: "She never became empress in her lifetime", body: "Titles such as “empress” in the drama’s marketing suggest she rose to the very top, but Lady Weigiya’s highest rank in life was Imperial Noble Consort. The title of empress was conferred in 1795, twenty years after her death, when her son (the future Jiaqing Emperor) was named crown prince." },
      { title: "The romance with Fuheng", body: "Fuheng was a real senior minister, but there is no evidence of a romance with the heroine. Erqing, presented as Fuheng’s wife, is also an original character." },
      { title: "Why the Step Empress cut her hair", body: "That the Step Empress cut her hair on the 1765 southern tour and fell from power is historical, but why she did it is not recorded. The Qianlong Emperor condemned the act but never explained what led to it, and the drama’s version is only one interpretation." },
    ],
    aftermath: "The Step Empress died in 1766 and was buried with the rites of an imperial noble consort, not an empress. No new empress was named, and Lady Weigiya, as Imperial Noble Consort, headed the inner palace until her death in 1775 at the age of 47. In 1795 the Qianlong Emperor named her son Yongyan crown prince and posthumously made her Empress Xiaoyichun; in 1796 Yongyan took the throne as the Jiaqing Emperor. The Qianlong Emperor died in 1799 and was buried in the Yu Mausoleum (Eastern Qing Tombs) with Empresses Xiaoxianchun and Xiaoyichun.",
    timeline: [
      "The Qianlong Emperor takes the throne (the era name changes the next year)",
      "Empress Fucha (Xiaoxianchun) dies on the way back from the eastern tour",
      "Noble Consort Xian (Lady Nara) is made empress",
      "Lady Weigiya gives birth to Prince Yongyan (the future Jiaqing Emperor)",
      "On the southern tour the Step Empress cuts her hair and is sent back to Beijing; Lady Weigiya becomes Imperial Noble Consort",
      "Imperial Noble Consort Weigiya dies",
      "Yongyan is named crown prince, and Lady Weigiya is posthumously made Empress Xiaoyichun",
      "The Qianlong Emperor abdicates and the Jiaqing Emperor takes the throne",
    ],
  },
  "ruyis-royal-love-in-the-palace": {
    title: "Ruyi’s Royal Love in the Palace",
    alt: "Original title: Ruyi zhuan",
    basis: [
      ["Real main characters", "◎", "the heroine’s model, the Step Empress, the Qianlong Emperor and nearly all the main consorts and princes are real"],
      ["Main events", "○", "the broad outline — Empress Fucha’s death, the Step Empress’s elevation and her cutting her hair — follows history"],
      ["Chronology", "○", "the heroine’s path from secondary consort to empress, the hair-cutting and her death follow the historical order"],
      ["Characterization", "△", "the sources say almost nothing about personality; the heroine’s love story with the emperor is invented"],
    ],
    summary: "The heroine Ruyi is modeled on the Step Empress (Lady Nara, 1718–1766), the Qianlong Emperor’s second empress. Her rise from secondary consort through Consort Xian, Noble Consort Xian and Imperial Noble Consort to empress in 1750, and her fall after cutting her hair on the southern tour of 1765, follow history; her childhood romance with the emperor and most of the palace intrigues are inventions of the original novel. Why she cut her hair is not recorded; the motive the drama gives is one interpretation.",
    background: "The reigns of the Kangxi, Yongzheng and Qianlong Emperors, known as the “Prosperous Age of Kang–Yong–Qian,” were the height of the Qing. The drama begins late in the Yongzheng Emperor’s reign with the choosing of consorts for Prince Hongli (the future Qianlong Emperor), and is set in the inner palace during the first half of Qianlong’s reign. It is based on Liu Lianzi’s novel Hougong: Ruyi zhuan and was released on a streaming service in 2018. Part of the fun is that, compared with Story of Yanxi Palace — which portrays the same period and the same consorts — the heroes and villains are almost reversed.",
    characters: [
      { role: "Ruyi (Qingying)", real: "The Step Empress (Lady Nara, also called Hoifa-Nara)", note: "1718–1766. In 1734 she became a secondary consort of Prince Hongli. After his accession she was made Consort Xian in 1737 and Noble Consort Xian in 1745. When Empress Fucha died in 1748 she became Imperial Noble Consort in charge of the inner palace, and in 1750 she was made empress. She bore Prince Yongji in 1752. On the southern tour of 1765 she cut her own hair at Hangzhou, was sent back to Beijing, and died the following year.", diff: "The names Ruyi and Qingying, and her childhood romance with Hongli, are inventions of the original novel. Her real given name is not recorded, and even her clan — Ula-Nara or Hoifa-Nara — is disputed." },
      { role: "The Qianlong Emperor (Hongli)", real: "The Qianlong Emperor (Hongli)", note: "Sixth emperor of the Qing (1711–1799). Enthroned in 1735, he reigned for about sixty years, and after abdicating in favor of the Jiaqing Emperor in 1796 kept real power as retired emperor.", diff: "His love for the heroine, and its cooling, are the heart of the story; politics and campaigns appear little." },
      { role: "Fucha Langhua (Empress Fucha)", real: "Empress Xiaoxianchun (Lady Fuca)", note: "The Qianlong Emperor’s first empress. She lost both her sons young — Yonglian (died 1738, aged nine) and Yongcong (died of smallpox in 1747) — and in 1748 died of illness aboard a boat at Dezhou on the way back from the eastern tour of Shandong.", diff: "She is often shown in conflict with the heroine, but the sources tell us almost nothing about the two women’s relationship." },
      { role: "Wei Yanwan", real: "Empress Xiaoyichun (Lady Weigiya)", note: "1727–1775. Daughter of Wei Qingtai, an official of the Imperial Household Department. She became Concubine Ling in 1745 and Consort Ling in 1749, then Noble Consort Ling, and in 1765, when the Step Empress fell, Imperial Noble Consort. In 1760 she bore Yongyan, the future Jiaqing Emperor, and in 1795 she was posthumously made empress.", diff: "She is portrayed as an ambitious villain, but nothing in the sources supports this. In Story of Yanxi Palace the same woman is the heroine." },
      { role: "Hailan", real: "Consort Yu (Lady Hai, also called Keliyete)", note: "1714–1792. She served Hongli while he was still a prince, became Attendant Hai after his accession and Noble Lady Hai in 1738. After bearing his fifth son, Yongqi, in 1741 she became Concubine Yu, and in 1745 Consort Yu. She stayed at that rank for 47 years, died in 1792 at 78, and was posthumously made Noble Consort Yu.", diff: "She is the heroine’s closest friend, but no source records their relationship. The name Hailan echoes “Lady Hai,” the name she is recorded under." },
      { role: "Gao Xiyue (Noble Consort Hui)", real: "Imperial Noble Consort Huixian (Lady Gao)", note: "1711–1745. Daughter of the senior minister Gao Bin, who served as director-general of river conservancy. Made Noble Consort in 1737, she ranked next to the empress in the early Qianlong harem. She had no children, and died in 1745 just after being raised to Imperial Noble Consort on her sickbed.", diff: "She is portrayed as a haughty favorite who hates the heroine, but nothing in the sources reveals her personality." },
      { role: "Su Lüyun (Consort Chun)", real: "Imperial Noble Consort Chunhui (Lady Su)", note: "1713–1760. Of Han Chinese family. Made Consort Chun in 1737 and Noble Consort Chun in 1745, she bore the third and sixth princes, Yongzhang and Yongrong, and Princess Hejia, and for a time had more sons than any other consort. She died in 1760.", diff: "She is shown as timid and wavering, but the sources tell us nothing about her character." },
      { role: "Jin Yuyan (Consort Jia)", real: "Imperial Noble Consort Shujia (Lady Gingiya)", note: "1713–1755. From a booi family (hereditary servants of the imperial house) of Korean descent. She became Concubine Jia in 1737, Consort Jia after bearing the fourth prince, Yongcheng, in 1739, and Noble Consort Jia in 1748. She bore four sons and died in 1755.", diff: "The drama makes her a princess sent as tribute from “Yushi,” a vassal kingdom modeled on Korea. The real Lady Gingiya was of Korean descent, but came from a family that had served the Qing house for generations, not from foreign royalty." },
      { role: "Han Xiangjian", real: "Consort Rong (Lady Hojo)", note: "1734–1788. From the Hojo family, Uyghur religious nobility of Xinjiang whose members helped the Qing conquer the region. She entered the harem in 1760 as Noble Lady He, rose to Concubine Rong and Consort Rong, and died in 1788; she was buried among the consorts’ tombs of the Yu Mausoleum at the Eastern Qing Tombs. She is thought to be the model for the legend of the Fragrant Concubine.", diff: "Her endless refusal of the emperor after losing her homeland and her lover draws on the later legend of the Fragrant Concubine. The real Consort Rong rose steadily in rank, and records show the emperor treated her generously." },
      { role: "Yongqi", real: "Yongqi (Prince Rong)", note: "1741–1766. The Qianlong Emperor’s fifth son, by Consort Yu. He was versed in Manchu, Mongolian and Chinese, mounted archery, astronomy and mathematics, and the emperor later wrote that he had had the fifth prince in mind as his heir. Made Prince Rong on his sickbed, he died of tuberculosis of the bone in 1766 at the age of 25.", diff: "That he was a likely heir is historical; his part in the drama’s palace struggles is invented." },
      { role: "Ling Yunche", real: null, note: "There is no corresponding real person.", diff: "The guard who secretly supports the heroine is original to the drama (and the novel)." },
    ],
    divergences: [
      { title: "The heroine and the emperor were not childhood sweethearts", body: "The drama opens with Hongli choosing his childhood friend as his consort, but no source records how the two met or any romance between them. What the records show is that in 1734, by order of the Yongzheng Emperor, the daughter of the company captain Narbu was assigned to Hongli as a secondary consort." },
      { title: "Why she cut her hair is not recorded", body: "That the Step Empress cut her hair at Hangzhou on the 1765 southern tour is historical, but the official records do not give the reason. In Manchu custom, hair was cut only in mourning, and cutting it while the emperor and empress dowager were alive was a grave taboo. The motive the drama gives is the novel’s interpretation." },
      { title: "She was never formally deposed", body: "The Qianlong Emperor sent her back to Beijing, took away the patents and seals that proved her office, and reduced her household. But he never formally stripped her of the title of empress, and she still held it when she died in 1766. He ordered her funeral held with the rites of an imperial noble consort, not an empress." },
      { title: "Was Wei Yanwan (Consort Ling) a villain?", body: "In the drama she schemes to destroy the heroine, but no source says her model, Lady Weigiya, plotted against anyone. Almost nothing about her character is recorded at all, and Story of Yanxi Palace, set in the same period, portrays her in exactly the opposite way." },
      { title: "Han Xiangjian and the Fragrant Concubine", body: "The tale of a foreign consort whose body gave off a sweet scent, who refused the Qianlong Emperor to the end and chose death, is a later legend. Her presumed model, Consort Rong, came from a Uyghur family that sided with the Qing; after entering the harem in 1760 she rose in rank, died in 1788 and was buried at the Eastern Qing Tombs." },
      { title: "Yongqi’s death and the succession", body: "The fifth prince, Yongqi, died in 1766 at 25, four months before the Step Empress. Years later the Qianlong Emperor wrote that he had considered Yongqi his heir. In the end the crown went to the fifteenth prince, Yongyan (the Jiaqing Emperor), son of Lady Weigiya." },
      { title: "The heroine’s name", body: "Qing consorts were usually recorded only by clan name and rank, and the Step Empress’s given name is unknown. “Ruyi,” said in the story to be a name given her by the emperor, is an invention of the drama and novel." },
    ],
    aftermath: "Sent back to Beijing, the Step Empress was stripped of the patents and seals of her office within 1765, and her household was reduced. When she died in August 1766 the Qianlong Emperor was away hunting at Mulan, and he ordered her funeral held with the rites of an imperial noble consort. She received no posthumous title and was buried not in the emperor’s Yu Mausoleum but in its consorts’ tombs. Her son Yongji, too, remained out of favor and died in 1776 at 23. The Qianlong Emperor never named another empress, and Lady Weigiya, as Imperial Noble Consort, headed the inner palace. Her son Yongyan took the throne in 1796 as the Jiaqing Emperor.",
    timeline: [
      "The Yongzheng Emperor dies and the Qianlong Emperor takes the throne",
      "Lady Nara is made Consort Xian and Lady Su Consort Chun",
      "Consort Xian becomes Noble Consort Xian; Noble Consort Gao (Huixian) dies",
      "Empress Fucha (Xiaoxianchun) dies; Noble Consort Xian becomes Imperial Noble Consort in charge of the inner palace",
      "Imperial Noble Consort Nara is made empress",
      "The empress gives birth to the twelfth prince, Yongji",
      "Noble Consort Jia (Shujia) dies",
      "Consort Rong enters the harem as Noble Lady He; Lady Weigiya gives birth to Yongyan (the future Jiaqing Emperor); Imperial Noble Consort Chunhui dies",
      "On the southern tour the empress cuts her hair at Hangzhou and is sent back to Beijing; Lady Weigiya becomes Imperial Noble Consort",
      "The fifth prince, Yongqi, dies, followed by the Step Empress",
      "Imperial Noble Consort Weigiya dies",
      "The Qianlong Emperor abdicates and the Jiaqing Emperor takes the throne",
    ],
    faq: [
      { q: "Was Ruyi a real person?", a: "Her model is the Qianlong Emperor’s second empress, the Step Empress (Lady Nara, 1718–1766). Her rise from secondary consort to empress and her fall after the hair-cutting incident are historical, but the names Ruyi and Qingying and her childhood romance with the emperor are inventions of the original novel. Her real given name is unknown." },
      { q: "Why did Ruyi (the Step Empress) cut her hair?", a: "The sources do not say. It happened at Hangzhou during the southern tour of 1765. In Manchu custom, cutting the hair was a sign of mourning, so doing it while the emperor and empress dowager were alive was an ill-omened, serious taboo. There are many guesses, such as a breakdown of the marriage, but nothing is certain." },
      { q: "What happened to Ruyi in the end, historically?", a: "She was sent back to Beijing and stripped of the patents and seals of her office, though never formally deposed. She died the next year, 1766, aged 48. Her funeral followed the rites of an imperial noble consort rather than an empress; she received no posthumous title and was buried among the consorts rather than in the emperor’s tomb." },
      { q: "Which is more historically accurate, Ruyi’s Royal Love in the Palace or Story of Yanxi Palace?", a: "Both portray the same Qianlong harem and the same consorts, but this site rates Ruyi 3 stars and Yanxi Palace 2. Ruyi follows the Step Empress’s career in historical order, while Yanxi Palace is built around an invented revenge plot. Both invent most of the characters’ personalities, and Lady Weigiya (Wei Yanwan / Wei Yingluo) switches between villain and heroine in the two dramas." },
      { q: "What happened to Wei Yanwan historically?", a: "Her model, Lady Weigiya, became Imperial Noble Consort in 1765, when the Step Empress fell, and ran the inner palace in the absence of an empress. She died in 1775. When her son Yongyan was named crown prince in 1795 she was posthumously made Empress Xiaoyichun, and the next year Yongyan took the throne as the Jiaqing Emperor." },
      { q: "Were Hailan and Yongqi real?", a: "Yes. Hailan is modeled on Consort Yu (Lady Hai, 1714–1792), who bore the fifth prince, Yongqi, in 1741. Yongqi excelled in learning and martial skills and was the son the Qianlong Emperor had in mind as heir, but he died of illness in 1766 at 25. Consort Yu outlived him by many years and died at 78." },
      { q: "Who is Han Xiangjian based on?", a: "Consort Rong (1734–1788), a Uyghur noblewoman thought to be the model for the legend of the Fragrant Concubine. The real Consort Rong came from a family that sided with the Qing, entered the harem in 1760, rose to Concubine Rong and then Consort Rong, and was treated generously. Her tragic, unending refusal of the emperor is drawn from the legend." },
    ],
  },
  "the-long-ballad": {
    title: "The Long Ballad",
    alt: "Original title: Chang ge xing",
    basis: [
      ["Real main characters", "△", "Li Shimin and his ministers are real, but the heroine Li Changge and the hero Ashile Sun are fictional"],
      ["Main events", "○", "the Xuanwu Gate Incident, the revolt of Li Yuan, Prince of Lujiang, and the conflict with the Eastern Göktürks are historical"],
      ["Chronology", "○", "the order of early Tang events broadly follows history"],
      ["Characterization", "△", "the relationships around the heroine are almost entirely invented"],
    ],
    summary: "The heroine Li Changge is fictional — the daughter of Crown Prince Li Jiancheng, killed in the Xuanwu Gate Incident. The events in the background, such as the Xuanwu Gate Incident, Li Yuan’s revolt at Youzhou and the struggle with the Göktürks, are historical. In history Li Jiancheng’s sons were all killed right after the incident, and there is no record of a daughter plotting revenge.",
    background: "In the Tang, founded by Li Yuan (Emperor Gaozu) in 618, the crown prince Li Jiancheng clashed with Li Shimin, the second son, who had done much to found the dynasty. In 626 Li Shimin killed his elder brother Li Jiancheng and younger brother Li Yuanji at the Xuanwu Gate in Chang’an and soon took the throne as Emperor Taizong. To the north, the nomadic Eastern Göktürk khaganate was at the height of its power and threatened the newly enthroned emperor. The drama portrays this turbulent time just after the Tang’s founding.",
    characters: [
      { role: "Li Changge", real: null, note: "There is no corresponding real person. The histories record that five of Li Jiancheng’s sons were put to death after the Xuanwu Gate Incident.", diff: "A crown prince’s daughter who survives and, disguised as a man, seeks revenge — the whole setup is invented (the original is a manhua by Xia Da)." },
      { role: "Li Shimin", real: "Emperor Taizong of Tang (Li Shimin)", note: "Second emperor of the Tang (r. 626–649). He took the throne after killing his brothers in the Xuanwu Gate Incident and, governing with an ear to the criticism of ministers such as Wei Zheng, built the stable era known as the “Reign of Zhenguan.”", diff: "He appears as the heroine’s uncle and enemy; there is no record of Taizong clashing with a niece." },
      { role: "Ashile Sun", real: null, note: "There is no corresponding real person. The royal clan of the Eastern Göktürks was the Ashina; the “Ashile tribe” is an invented name that recalls it.", diff: "His role as the adopted son of a steppe khagan is an invention of the drama (and manhua)." },
      { role: "Wei Shuyu", real: "Wei Shuyu", note: "Named in the histories as a son of Taizong’s famous minister Wei Zheng. He inherited his father’s title, Duke of Zheng. A marriage to one of Taizong’s daughters had been arranged for him, but is said to have been called off after Wei Zheng’s death.", diff: "His role as the heroine’s childhood friend who loves her is invented." },
      { role: "Li Yuan, Prince of Lujiang", real: "Li Yuan (Prince of Lujiang)", note: "A member of the Tang imperial family who governed Youzhou. Close to Li Jiancheng, he raised troops at Youzhou after the Xuanwu Gate Incident but was betrayed and killed by his subordinate Wang Junkuo.", diff: "The revolt and Wang Junkuo’s betrayal follow history; the heroine’s involvement in it is invented." },
      { role: "Du Ruhui and Fang Xuanling", real: "Du Ruhui and Fang Xuanling", note: "Both were Li Shimin’s close advisers and took part in planning the Xuanwu Gate Incident; later they were celebrated together as the great chancellors of the Zhenguan era.", diff: "Their scenes pursuing the heroine are invented." },
    ],
    divergences: [
      { title: "Li Jiancheng’s daughter is fictional", body: "According to the histories, after the Xuanwu Gate Incident all the sons of Li Jiancheng and Li Yuanji were killed. The daughters, however, were spared: some are known to have married officials later, such as Li Wanshun, Lady of Wenxi County. Li Changge, who escapes alone and swears revenge, is an invention of the original manhua." },
      { title: "Li Yuan’s revolt is historical", body: "That Li Yuan, Prince of Lujiang, who governed Youzhou, rose in revolt in 626 and was betrayed and killed by his confidant Wang Junkuo is historical. The drama builds its story by weaving a fictional heroine into this event." },
      { title: "The “Ashile tribe” and the Eastern Göktürks", body: "The drama’s “Ashile tribe” is a fictional people recalling the Ashina, royal clan of the Eastern Göktürks who fought the Tang. In history, in 626, just after Li Shimin took the throne, Illig Qaghan of the Eastern Göktürks advanced to near Chang’an, and Taizong went out in person to make peace (the Pact of the Wei River)." },
    ],
    aftermath: "Emperor Taizong stabilized the realm by relying on ministers such as Fang Xuanling, Du Ruhui and Wei Zheng. In 630 the great general Li Jing defeated the Eastern Göktürks and captured Illig Qaghan, and the northern nomads hailed Taizong as “Heavenly Khan.” His reign, known as the “Reign of Zhenguan,” was held up as a model of government for centuries.",
    timeline: ["Li Yuan, Prince of Lujiang, revolts at Youzhou and is killed by Wang Junkuo; the Pact of the Wei River with the Eastern Göktürks"],
  },
  "qin-dynasty-epic": {
    title: "Qin Dynasty Epic",
    alt: "Original title: Da Qin fu",
    basis: [
      ["Real main characters", "◎", "Ying Zheng, Lü Buwei, Li Si, Lady Zhao and almost all the main characters are real"],
      ["Main events", "◎", "Lao Ai’s revolt, Lü Buwei’s fall, Jing Ke’s assassination attempt and the fall of the six states follow the Records of the Grand Historian"],
      ["Chronology", "○", "broadly as in history"],
      ["Characterization", "○", "tends to portray the First Emperor sympathetically, as a ruler with a vision of unification"],
    ],
    summary: "The hero is Ying Zheng, king of Qin — the First Emperor himself. From his birth in Handan through Lü Buwei’s dominance, Lao Ai’s revolt and the annexation of the six states, it follows the events recorded in the Records of the Grand Historian, making it highly faithful to history. Dialogue, the characters’ inner lives and the finer details of their relationships, however, are heavily dramatized.",
    background: "In the Warring States period, after Zhou authority had collapsed, seven states — Qin, Chu, Qi, Yan, Han, Wei and Zhao — fought one another. Qin, strengthened by Shang Yang’s reforms, crushed Zhao at Changping in 260 BC, opening the road to unification. The next year, in Handan, the Zhao capital, Ying Zheng was born, the son of a Qin prince held there as a hostage.",
    characters: [
      { role: "Ying Zheng", real: "The First Emperor (Ying Zheng)", note: "259–210 BC. King of Qin at thirteen, he seized real power once he began to rule in person by removing Lao Ai and Lü Buwei. In the ten years from 230 BC he destroyed Han, Zhao, Wei, Chu, Yan and Qi, and in 221 BC unified China and took the title “emperor.”", diff: "He is portrayed largely as an ideal ruler who cares for his people; because the story ends with unification, the harsh side of his later rule, such as the burning of books and burying of scholars, is not its focus." },
      { role: "Lü Buwei", real: "Lü Buwei", note: "A great merchant who invested in Yiren (the future King Zhuangxiang), a hostage in Zhao, helped him to the throne and wielded great power as chancellor of Qin. He had the Annals of Lü Buwei compiled. Implicated in the Lao Ai affair, he fell from power and took his own life in 235 BC.", diff: "The treatment of the Records’ claim that he was Ying Zheng’s real father, and the way the two men’s conflict is portrayed, are dramatized." },
      { role: "Lady Zhao", real: "The Queen Dowager (Lady Zhao)", note: "Ying Zheng’s mother. The Records say she was originally Lü Buwei’s favorite concubine. She had two children with Lao Ai, and after his revolt was moved to Yong, though she was soon brought back to the capital, Xianyang.", diff: "The sources stress her misconduct, but the drama treats her feelings sympathetically." },
      { role: "Li Si", real: "Li Si", note: "A Legalist statesman from Chu who studied under Xunzi. After unification he became chancellor and pushed through the commandery-county system and the standardization of script, weights and measures.", diff: "Broadly historical; his relationship with his fellow student Han Fei and other details are dramatized." },
      { role: "Jing Ke", real: "Jing Ke", note: "The assassin who, at the request of Crown Prince Dan of Yan, tried and failed to kill King Ying Zheng of Qin in 227 BC — famous from the “Biographies of Assassins” in the Records.", diff: "The course of the assassination attempt follows the Records’ account." },
    ],
    divergences: [
      { title: "Was Lü Buwei Ying Zheng’s real father?", body: "The Records’ biography of Lü Buwei says Lady Zhao was already pregnant with Lü Buwei’s child when she married Yiren. But the Records’ own Basic Annals of the First Emperor call him simply the son of King Zhuangxiang, and many scholars see it as a later invention or slander. Viewers should bear in mind that it is not established fact." },
      { title: "A sympathetic First Emperor", body: "The Records portray the First Emperor partly as a suspicious tyrant, but the drama shows him as a ruler striving for unification and peace. In recent years an assessment that weighs his achievement in creating a unified state more heavily has spread in China." },
      { title: "The finer relationships are dramatized", body: "While the main events follow the histories, the exchanges and inner lives of Ying Zheng, Lü Buwei, Li Si, Han Fei and others fill in scenes the sources never describe. The histories record the outcomes of events; the words spoken at the time are almost never preserved." },
    ],
    aftermath: "Having unified China in 221 BC, the First Emperor extended the commandery-county system across the country, standardized script, coinage and weights and measures, and rebuilt the Great Wall — while oppressing the people with the burning of books, the burying of scholars and vast building projects. When he died at Shaqiu on a tour of inspection in 210 BC, the eunuch Zhao Gao and Li Si rewrote his will to put his youngest son Huhai on the throne. Revolts broke out everywhere, and Qin fell in 206 BC, just fifteen years after unification.",
    timeline: [
      "Ying Zheng is born in Handan, the Zhao capital",
      "Ying Zheng becomes king of Qin at thirteen; Lü Buwei holds real power",
      "Lao Ai’s revolt is crushed, and Ying Zheng begins to rule in person",
      "Lü Buwei takes his own life",
      "Qin destroys Han, beginning the annexation of the six states",
      "Jing Ke’s attempt to assassinate the king of Qin",
    ],
  },
  "royal-feast": {
    title: "Royal Feast",
    alt: "Original title: Shang shi",
    basis: [
      ["Real main characters", "○", "Zhu Zhanji, the Yongle Emperor and Hu Shanxiang are real, and the heroine Yao Zijin is modeled on Empress Sun"],
      ["Main events", "△", "the palace-cooking story is invented; parts of the background, such as Zhu Gaoxu’s revolt, are historical"],
      ["Chronology", "○", "the succession from the Yongle Emperor to the Xuande Emperor broadly follows history"],
      ["Characterization", "△", "the romance-centered characterization is invented"],
    ],
    summary: "The heroine Yao Zijin is modeled on Lady Sun, who became the Xuande Emperor’s second empress, but her name and her career as a woman official of the Palace Food Service, which cooked for the court, are invented. The hero, Imperial Grandson Zhu Zhanji, later the Xuande Emperor, is real, as are his grandfather the Yongle Emperor and his first consort Hu Shanxiang. The Palace Food Service itself really existed in the Ming palace, but the story of cooking and love is almost entirely invented.",
    background: "Having seized the throne from his nephew in the Jingnan campaign, the Yongle Emperor sent Zheng He on his voyages to the southern seas, campaigned against the Mongols, and in 1421 moved the capital to Beijing. Envoys from many lands visited the newly built Forbidden City, and inside the palace the “Six Services” of women officials, such as the Palace Service and the Food Service, supported the lives of the empress and consorts. The drama covers the last years of the Yongle Emperor to the first years of the reign of his grandson Zhu Zhanji.",
    characters: [
      { role: "Yao Zijin", real: "Empress Xiaogongzhang (Lady Sun)", note: "Died in 1462. Said to have entered the palace as a child on the recommendation of Zhu Zhanji’s maternal grandmother. She became his secondary consort, then Noble Consort after his accession, and empress in 1428. She is regarded as the mother of Yingzong, though the History of Ming says she took a palace woman’s child as her own.", diff: "Her entry into the Food Service under the name Yao Zijin and her rise through cooking are invented. No record says Lady Sun ever worked as a palace cook." },
      { role: "Zhu Zhanji", real: "The Xuande Emperor (Zhu Zhanji)", note: "1399–1435. A favorite of the Yongle Emperor, he was named imperial grandson early. He took the throne in 1425, and his reign and his father’s are known together as the “Rule of Ren and Xuan.” He is also known for his love of painting and cricket fighting.", diff: "His love affair with an official of the Food Service is invented. The historical Lady Sun served him as a secondary consort, not as a woman official." },
      { role: "Hu Shanxiang", real: "Empress Gongrang Zhang (Hu Shanxiang)", note: "Zhu Zhanji’s first principal consort, who became empress after his accession. She had no son, and in 1428 was made to give up her position as empress, with Lady Sun becoming the new empress.", diff: "In the drama she becomes consort with the backing of her elder sister Hu Shanwei, head of the palace women officials, and in the end leaves the palace to travel. In history she lived on in the palace after giving up her position, and died in 1443." },
      { role: "The Yongle Emperor (Zhu Di)", real: "The Yongle Emperor (Zhu Di)", note: "Third emperor of the Ming (r. 1402–1424). He seized the throne in the Jingnan campaign, moved the capital to Beijing and sent Zheng He on his voyages. He died in 1424 on the way back from a campaign against the Mongols.", diff: "He is portrayed as a stern but loving grandfather watching over his grandson." },
      { role: "Zhu Gaoxu (Prince of Han)", real: "Zhu Gaoxu", note: "The Yongle Emperor’s second son. He contended for the throne with his elder brother (the Hongxi Emperor), and in 1426, the year after his nephew the Xuande Emperor took the throne, he rebelled and was crushed.", diff: "His role as Zhu Zhanji’s antagonist follows history." },
    ],
    divergences: [
      { title: "The cook heroine is modeled on Empress Sun", body: "No one named Yao Zijin appears in the histories. But her early entry into the palace, the choice of Hu Shanxiang over her as principal consort, and her later rise to empress all point to Lady Sun as the model. Her career as a cook is invented. That the Ming palace had a Food Service of women officials is historical, but the names and deeds of the individual women who worked there are almost never recorded." },
      { title: "Hu Shanxiang, her sister and her fate", body: "Later books say that her elder sister Hu Shanwei was a palace official, but some doubt it, partly because the age gap would be too great. Hu Shanxiang became consort of the imperial grandson in 1417. In the drama she leaves the empress’s throne to travel freely; in history she moved to the Chang’an Palace, was given the Daoist title Jingci Xianshi, and lived out her life in the palace." },
      { title: "Zhu Zhanji’s consorts", body: "The historical Zhu Zhanji favored Lady Sun; after taking the throne the Xuande Emperor set aside Empress Hu Shanxiang and made Lady Sun, mother of his son (the future Yingzong), empress. The History of Ming, however, says she had taken the boy from a palace woman, so who his birth mother was remains uncertain." },
    ],
    aftermath: "When the Yongle Emperor died in 1424 his son the Hongxi Emperor succeeded, but died within a year, and in 1425 Zhu Zhanji took the throne as the Xuande Emperor. The next year he personally put down the revolt of his uncle Zhu Gaoxu. In 1428 he set aside Empress Hu Shanxiang and made Lady Sun empress. The Xuande Emperor died in 1435 at the age of 35, and his seven-year-old son Zhu Qizhen (Yingzong) took the throne — the same Yingzong who was captured by the Mongols in 1449 in the Tumu Crisis.",
    timeline: [
      "The Yongle Emperor dies and the Hongxi Emperor takes the throne",
      "Zhu Zhanji takes the throne as the Xuande Emperor",
      "The revolt of Zhu Gaoxu, Prince of Han, is crushed",
      "Empress Hu Shanxiang is set aside and Lady Sun becomes empress",
      "The Xuande Emperor dies",
    ],
  },
  "empresses-in-the-palace": {
    title: "Empresses in the Palace",
    alt: "Original title: Hougong Zhen Huan zhuan (The Legend of Zhen Huan)",
    basis: [
      ["Real main characters", "○", "the Yongzheng Emperor, the empress, Lady Nian, Prince Guo and the heroine’s model are real; Shen Meizhuang and An Lingrong are fictional"],
      ["Main events", "△", "events such as the fall of Nian Gengyao are historical; the palace intrigues and romances are invented"],
      ["Chronology", "△", "the death of Prince Guo and the birth of Hongli are placed very differently from history"],
      ["Characterization", "△", "the sources say little about personality; most comes from the original novel"],
    ],
    summary: "The heroine Zhen Huan is thought to be modeled on Empress Xiaoshengxian (Lady Niohuru, Noble Consort Xi), mother of the Qianlong Emperor. The Yongzheng Emperor, Lady Nian (the model for Consort Hua) and Prince Guo are real, but the palace feuds and the romance with Prince Guo are invented. The real Lady Niohuru had been in Yongzheng’s household long before he took the throne, and was the birth mother of Hongli, the future Qianlong Emperor.",
    background: "The Yongzheng Emperor, fifth emperor of the Qing, took the throne in 1722 after a fierce succession struggle among the sons of the Kangxi Emperor. In some thirteen years he restored the finances and strengthened imperial power with the Grand Council, preparing the way for Qianlong’s golden age. The drama runs from Zhen Huan’s entry into the palace soon after his accession to the enthronement of the Qianlong Emperor. The original novel was set in an imaginary dynasty; the setting was moved to the Yongzheng reign for television. Ruyi’s Royal Love in the Palace is its sequel, by the same author.",
    characters: [
      { role: "Zhen Huan (Niohuru Zhen Huan, Noble Consort Xi)", real: "Empress Xiaoshengxian (Lady Niohuru)", note: "1692–1777. She entered the household of the future Yongzheng Emperor while he was a prince and gave birth to Hongli in 1711. After his accession she became Consort Xi, in 1730 Noble Consort Xi, and in 1735, when her son took the throne, empress dowager.", diff: "The story of a Han Chinese daughter of the Zhen family who is later given a Manchu surname is invented. The name Zhen Huan comes from the novel; her real name is unknown. Nor did she ever become a nun and return to court." },
      { role: "The Yongzheng Emperor (Yinzhen)", real: "The Yongzheng Emperor (Yinzhen)", note: "1678–1735. Known as a tireless worker who answered vast numbers of reports in his own red ink. He died suddenly in 1735 at the Yuanmingyuan.", diff: "He is shown as a cold, suspicious ruler haunted by the late Empress Chunyuan. His poisoning by his consorts is invented; overwork and elixir poisoning are among the theories about his death." },
      { role: "Consort Hua (Nian Shilan)", real: "Imperial Noble Consort Dunsu (Lady Nian)", note: "Died 1725. Younger sister of General Nian Gengyao. She married the future emperor in 1711 and became noble consort after his accession. She had three sons and a daughter, all of whom died young, and died of illness in 1725, eight days after being raised to imperial noble consort.", diff: "She is an arrogant villain who kills herself by striking her head against a wall. In history she died of illness, before her brother was ordered to take his own life. The title “Consort Hua” and the plot that left her unable to bear children are also invented." },
      { role: "The Empress (Ula-Nara Yixiu)", real: "Empress Xiaojingxian (Lady Ula-Nara)", note: "1681–1731. Principal wife of Yongzheng from his days as a prince, and empress after his accession. She died of illness in 1731.", diff: "She is the mastermind who killed her elder sister, Empress Chunyuan, but Chunyuan is fictional. The real empress died before her husband and never fell from power." },
      { role: "Prince Guo (Yunli)", real: "Yunli, Prince Guo", note: "1697–1738. Seventeenth son of the Kangxi Emperor and half-brother of Yongzheng, who trusted him. He was made Prince Guo of the second rank in 1723 and of the first rank in 1728.", diff: "His love for Zhen Huan and his poisoning on the emperor’s order are invented. In history he outlived Yongzheng and died in 1738." },
      { role: "Shen Meizhuang", real: null, note: "There is no corresponding real person.", diff: "Zhen Huan’s best friend is an invention of the original novel." },
      { role: "An Lingrong", real: null, note: "There is no corresponding real person.", diff: "The consort who wins favor with her singing is an invention of the original novel." },
    ],
    divergences: [
      { title: "The heroine joined Yongzheng long before his accession", body: "In the drama Zhen Huan enters the palace in a selection held after the emperor’s accession. The real Lady Niohuru joined his household as a prince nearly twenty years earlier, and had already given birth to Hongli in 1711." },
      { title: "Qianlong was her own son, not adopted", body: "In the drama Zhen Huan adopts the neglected prince Hongli, opening her way to becoming empress dowager. The official Qing record says he was Lady Niohuru’s own child, and he was favored early on by his grandfather, the Kangxi Emperor." },
      { title: "Prince Guo outlived the emperor", body: "The poisoning of Prince Guo is a climax of the drama, but the real Yunli was a trusted younger brother who died in 1738, in the Qianlong reign. No source suggests a romance with Lady Niohuru." },
      { title: "Consort Hua did not kill herself", body: "Lady Nian died of illness in the winter of 1725. Her brother Nian Gengyao had already fallen from power, and was ordered to kill himself soon after her death. That she was promoted just before dying suggests the emperor valued her to the end." },
      { title: "The empress died before the emperor", body: "In the drama the empress’s crimes are exposed and she is confined, dying near the end. The real Empress Xiaojingxian died of illness in 1731 and was buried with an empress’s honors. There was no earlier empress like Chunyuan." },
    ],
    aftermath: "When the Yongzheng Emperor died suddenly in 1735 and Hongli took the throne as the Qianlong Emperor, Lady Niohuru became Empress Dowager Chongqing. Qianlong was a devoted son: he took her on his southern tours and celebrated her sixtieth, seventieth and eightieth birthdays lavishly. The Qingyiyuan, forerunner of the Summer Palace in Beijing, was begun for her sixtieth birthday. She died in 1777 at the age of 85 and was buried in the Tai East Mausoleum, near Yongzheng’s Tai Mausoleum.",
    timeline: [
      "Lady Niohuru gives birth to Hongli (the future Qianlong Emperor)",
      "The Kangxi Emperor dies and the Yongzheng Emperor takes the throne",
      "Lady Niohuru becomes Consort Xi and Lady Nian noble consort",
      "Nian Gengyao falls; Lady Nian becomes imperial noble consort and soon dies",
      "Lady Niohuru becomes Noble Consort Xi",
      "Empress Ula-Nara dies",
      "The Yongzheng Emperor dies suddenly; Qianlong takes the throne and Lady Niohuru becomes empress dowager",
      "Yunli, Prince Guo, dies",
      "Empress Dowager Niohuru dies",
    ],
  },
  "the-empress-of-china": {
    title: "The Empress of China",
    alt: "Original title: Wu Meiniang chuanqi",
    basis: [
      ["Real main characters", "○", "Wu Zetian, Taizong, Gaozong, Empress Wang and Zhangsun Wuji are real"],
      ["Main events", "△", "the deposing of Crown Prince Chengqian and Wu Zetian’s rise to empress and emperor are historical; the intrigues in Taizong’s palace are mostly invented"],
      ["Chronology", "△", "the deaths of Noble Consort Wei and Xu Hui, among others, differ from history"],
      ["Characterization", "△", "the innocent heroine adored by Taizong is heavily fictionalized"],
    ],
    summary: "The heroine Wu Meiniang is Wu Zetian, the only woman in Chinese history to rule as emperor in her own name. Her entry into Taizong’s palace, her marriage to his son Gaozong and her accession are historical, but the romance with Taizong and the many false accusations are invented. The real Wu Zetian spent twelve years in Taizong’s palace without promotion or children.",
    background: "The reign of Taizong (Li Shimin), second emperor of the Tang, is remembered as the “Good Government of Zhenguan,” a model of good rule. Wu Zetian entered his palace late in his life and went to a convent when he died, but was brought back by the next emperor, Gaozong, and became empress. She governed in place of the ailing Gaozong, and in 690 made herself emperor and renamed the dynasty Zhou. The drama follows her for some seventy years, from entering the palace in 637 to her death in 705; the first half is set in Taizong’s palace.",
    characters: [
      { role: "Wu Meiniang (Wu Ruyi)", real: "Wu Zetian", note: "624–705. She became a cairen (a fifth-rank consort) of Taizong around 637 and was given the name Wu Mei. After his death she entered a convent, was brought back by Gaozong, and became empress in 655 and emperor in 690.", diff: "She is shown as deeply loved by Taizong, but there is no record of any promotion in his lifetime. The name Ruyi is the drama’s invention; her original name is unknown." },
      { role: "Emperor Taizong (Li Shimin)", real: "Emperor Taizong of Tang (Li Shimin)", note: "598–649. He took power by killing his elder brother, the crown prince, at the Xuanwu Gate, and laid the foundations of the Tang by listening to able ministers.", diff: "His love for Wu Meiniang drives the first half. Almost the only story of the two in the sources is her answer about how to tame a wild horse." },
      { role: "Emperor Gaozong (Li Zhi)", real: "Emperor Gaozong of Tang (Li Zhi)", note: "628–683. Ninth son of Taizong, made crown prince after his brother Chengqian was deposed in 643, and enthroned in 649. From about 660 illness led him to leave more and more of government to Wu Zetian.", diff: "His devotion to Wu Meiniang from boyhood is fiction. When the two were first drawn to each other is not clear." },
      { role: "Xu Hui", real: "Xu Hui (Worthy Consort Xu)", note: "627–650. Known for her literary talent, she rose from cairen to chongrong and wrote a memorial urging Taizong to limit campaigns and palace building. Grieving at his death she fell ill, refused medicine and died at 24, and was posthumously made worthy consort.", diff: "She turns from the heroine’s friend into a jealous enemy and kills herself in Gaozong’s reign. History records no conflict with Wu Zetian and no crimes, and she died the year after Taizong." },
      { role: "Noble Consort Wei", real: "Wei Gui (Noble Consort Wei)", note: "597–665. Made noble consort in 627, she lived with her son after Taizong’s death, died at 69 and was buried near Taizong’s Zhao Mausoleum.", diff: "She is a villain who plots against the heroine and dies in prison in Taizong’s reign. In history no crimes are recorded, and she lived on into Gaozong’s reign." },
      { role: "Empress Wang", real: "Empress Wang, wife of Gaozong", note: "Died 655. From a great family, she became Gaozong’s empress. To counter the favored Consort Xiao she is said to have helped bring Wu Zetian into the palace. She was deposed in 655 and soon killed.", diff: "She is an enemy in the drama, but the outline — that she helped Wu Zetian’s rise and was then brought down by it — is based on history." },
      { role: "Zhangsun Wuji", real: "Zhangsun Wuji", note: "Died 659. Brother of Taizong’s empress and his foremost minister. He remained powerful under Gaozong but opposed making Wu Zetian empress, and in 659 was driven to suicide in exile.", diff: "He is a ruthless politician wary of the heroine from Taizong’s day. In history their conflict became clear only over the choice of empress under Gaozong." },
    ],
    divergences: [
      { title: "She was not Taizong’s favorite", body: "The first half of the drama turns on the love of Taizong and Wu Meiniang. The real Wu Zetian stayed a cairen for about twelve years until his death and had no children by him — unlike Xu Hui, whose talent won her one promotion after another." },
      { title: "Xu Hui was no villain", body: "Her model appears in the histories as a wise consort who admonished Taizong. The woman who betrays her friend and kills others is pure invention." },
      { title: "Noble Consort Wei died of old age", body: "One of the drama’s chief villains, the real Wei Gui lived until 665 and was buried near Taizong’s mausoleum. Her villainy comes from dramas, not from the record." },
      { title: "How the baby daughter died is unknown", body: "The New Book of Tang and others say Wu Zetian killed her own newborn daughter and blamed Empress Wang. Wu Zetian’s biography in the older Old Book of Tang does not tell the story, and many scholars think it a later invention." },
      { title: "“Wu Zetian” was not her name", body: "Taizong called her Wu Mei, and around her accession she took the name Zhao, written with a character of her own invention. “Zetian” comes from the title she received on abdicating, Zetian Dasheng Huangdi." },
    ],
    aftermath: "In 690 Wu Zetian became emperor at the age of 67 by East Asian reckoning and renamed the dynasty Zhou. She crushed opponents through informers, but also promoted talent regardless of birth, including men who later served Xuanzong. In 705, while she lay ill, a coup led by Zhang Jianzhi forced her to abdicate; her son Zhongzong returned to the throne and the Tang was restored. She died that winter at 82. By her will she gave up the title of emperor and was buried as an empress in 706 beside Gaozong in the Qianling, where a stele said to have been left without an inscription stands before the tomb.",
    timeline: [
      "Wu Zetian enters Taizong’s palace as a cairen (or in 638)",
      "Crown Prince Chengqian is deposed and Li Zhi becomes crown prince",
      "Taizong dies and Gaozong takes the throne; Wu Zetian enters a convent",
      "Empress Wang is deposed and Wu Zetian becomes empress",
      "Zhangsun Wuji is driven to suicide",
      "Gaozong dies and Zhongzong takes the throne (deposed the next year)",
      "Wu Zetian becomes emperor and names her dynasty Zhou",
      "She is forced to abdicate in a coup and dies the same year",
    ],
  },
  "the-legend-of-mi-yue": {
    title: "The Legend of Mi Yue",
    alt: "Original title: Mi Yue zhuan",
    basis: [
      ["Real main characters", "○", "Queen Dowager Xuan, King Huiwen, King Zhaoxiang, Huang Xie and Zhang Yi are real; the king of Yiqu’s name is unknown"],
      ["Main events", "△", "King Wu’s sudden death, the succession struggle and the conquest of Yiqu are historical; the romances and palace feuds are invented"],
      ["Chronology", "△", "some generations do not fit, such as Huang Xie as a childhood friend"],
      ["Characterization", "△", "sources are scarce and most characterization is invented"],
    ],
    summary: "The heroine Mi Yue is modeled on Queen Dowager Xuan (Mi Bazi), mother of King Zhaoxiang of Qin and great-great-grandmother of the First Emperor. That she came from Chu to Qin, saw her son made king, dominated politics for decades and had two sons by the king of Yiqu is in the histories. Her love for Huang Xie (Lord Chunshen) and the idea that Queen Huiwen was her sister are invented.",
    background: "The setting is the later Warring States, when seven great states fought for supremacy. Strengthened by Shang Yang’s reforms, Qin under King Huiwen took the royal title and broke up its rivals’ alliances through the diplomacy of Zhang Yi. His successor, King Wu, was fatally injured trying to lift a heavy bronze cauldron at Luoyang and died childless. The winner of the succession struggle was King Zhaoxiang, Mi Bazi’s son, who had been a hostage in Yan. As Queen Dowager Xuan she governed for decades and laid the ground for Qin’s unification. The story takes place about half a century before the manga Kingdom.",
    characters: [
      { role: "Mi Yue", real: "Queen Dowager Xuan (Mi Bazi)", note: "Died 265 BC. From Chu, she became a concubine of King Huiwen of Qin with the rank of bazi. She had three sons including King Zhaoxiang, and held power as queen dowager for some forty years. She is regarded as the first woman recorded with the title taihou (queen dowager).", diff: "The name Mi Yue and her birth as a daughter of the king of Chu are invented. Only her clan name Mi and rank bazi are recorded; nothing is known of her early life." },
      { role: "Ying Si (King Huiwen)", real: "King Huiwen of Qin", note: "Died 311 BC. He executed Shang Yang but kept his reforms, was the first ruler of Qin to call himself king, employed Zhang Yi and conquered Shu.", diff: "He is a husband who recognizes Mi Yue’s talent and teaches her politics; almost no source describes their relationship." },
      { role: "Mi Shu (Queen Huiwen)", real: "Queen Huiwen", note: "Died 305 BC. Principal wife of King Huiwen and mother of King Wu. The Records of the Grand Historian suggests she came from Wei. She lost the succession struggle after King Wu’s death and is usually thought to have been killed in 305 BC.", diff: "Her role as Mi Yue’s elder sister and a princess of Chu is invented, as is her name; the two women were not sisters." },
      { role: "Huang Xie (Lord Chunshen)", real: "Lord Chunshen (Huang Xie)", note: "Died 238 BC. Chancellor of Chu and one of the Four Lords of the Warring States. He became chancellor in 262 BC and was assassinated in 238 BC.", diff: "He is Mi Yue’s childhood friend and first love, but nothing in the histories connects them. Active until 238 BC, he probably belonged to a younger generation." },
      { role: "Zhai Li (king of Yiqu)", real: "The king of Yiqu (name unknown)", note: "Ruler of the Yiqu, a people northwest of Qin. He had two sons with Queen Dowager Xuan, but in 272 BC was lured to the Ganquan Palace and killed, and Qin destroyed Yiqu.", diff: "The name Zhai Li is invented. In the drama the two are tragic lovers; in the histories the queen dowager herself had him killed by a ruse." },
      { role: "Wei Ran", real: "Wei Ran, Marquis of Rang", note: "Half-brother of Queen Dowager Xuan by the same mother. He backed King Zhaoxiang in the succession struggle, was chancellor several times, and promoted the great general Bai Qi.", diff: "His role as the brother who supports her is historical; his childhood hardships are invented." },
      { role: "Zhang Yi", real: "Zhang Yi", note: "Died 309 BC. A strategist who became King Huiwen’s chancellor and pursued the “horizontal alliance” of separate pacts between Qin and each state.", diff: "His friendship with Mi Yue is invented." },
    ],
    divergences: [
      { title: "Queen Huiwen was not her sister", body: "The drama is a story of two sisters from Chu who marry the same king and become enemies. The historical Queen Huiwen seems to have come from Wei and was not related to Mi Bazi. The drama’s villain Wei Yan (Lady Wei) is closer to the real queen’s position." },
      { title: "Huang Xie was of a different generation", body: "Huang Xie appears in history from the 270s BC and died in 238 BC. Mi Bazi gave birth to King Zhaoxiang in 325 BC, so the two can hardly have grown up together." },
      { title: "How the king of Yiqu died", body: "According to the Book of the Later Han, the queen dowager had two sons with the king of Yiqu yet killed him at the Ganquan Palace in 272 BC and at once sent troops to destroy his people. It reads less like tragic love than like a long-laid plan." },
      { title: "A lover in old age", body: "The Strategies of the Warring States says that on her deathbed she ordered her lover Wei Choufu buried with her, until a courtier talked her out of it. Another story has her lecturing an envoy from Han with a bedroom metaphor. She seems to have been even bolder than the drama’s heroine." },
      { title: "Was the Terracotta Army hers?", body: "A theory that the Terracotta Army belonged to Queen Dowager Xuan rather than the First Emperor once made headlines in China. But weapons found there bear dates of the First Emperor’s reign and the name of Lü Buwei, and scholars do not accept it." },
    ],
    aftermath: "Under King Zhaoxiang the queen dowager shared power with her brothers Wei Ran and Mi Rong and her sons, the princes Kui and Fu; the clan were known as the “Four Nobles.” In 266 BC the king, advised by Fan Ju, took power back from his mother and drove Wei Ran and the others from the capital. She died the next year, 265 BC. King Zhaoxiang reigned until 251 BC, crushing Zhao at Changping in 260 BC. His great-grandson Ying Zheng unified China in 221 BC as the First Emperor.",
    timeline: [
      "Mi Bazi gives birth to Ji (the future King Zhaoxiang); the same year King Huiwen takes the title of king",
      "King Huiwen dies and King Wu takes the throne",
      "King Wu is fatally injured trying to lift a cauldron",
      "King Zhaoxiang takes the throne and Mi Bazi becomes Queen Dowager Xuan",
      "Wei Ran crushes the rebellion of Prince Zhuang",
      "Queen Dowager Xuan has the king of Yiqu killed and Qin destroys Yiqu",
      "On Fan Ju’s advice, the queen dowager and Wei Ran are stripped of power",
      "Queen Dowager Xuan dies",
    ],
  },
};

// Merge with the structural data, checking alignment so a new Japanese entry can't silently lose its English text.
function merge(d) {
  const t = TEXT[d.slug];
  if (!t) throw new Error(`Missing English text for drama: ${d.slug}`);
  if (t.characters.length !== d.characters.length) throw new Error(`English drama characters differ: ${d.slug}`);
  if (t.divergences.length !== d.divergences.length) throw new Error(`English drama divergences differ: ${d.slug}`);
  if (t.timeline.length !== d.timeline.length) throw new Error(`English drama timeline differs: ${d.slug}`);
  if ((t.faq || []).length !== (d.faq || []).length) throw new Error(`English drama FAQ differs: ${d.slug}`);
  return {
    slug: d.slug,
    title: t.title,
    alt: t.alt,
    year: d.year,
    episodes: d.episodes,
    eraIds: d.eraIds,
    period: d.period,
    score: d.historicity.score,
    basis: t.basis,
    summary: t.summary,
    background: t.background,
    characters: d.characters.map((c, i) => ({ ...t.characters[i], type: c.type, realPersonId: c.realPersonId || null })),
    divergences: t.divergences,
    aftermath: t.aftermath,
    relatedEventIds: d.relatedEventIds,
    timeline: d.timeline.map((row, i) => ({ year: row.year, text: t.timeline[i] })),
    faq: t.faq || [],
  };
}

export function getSortedDramasEn() {
  return getSortedDramas().map(merge);
}

export function getDramaEn(slug) {
  const d = getDramaBySlug(slug);
  return d ? merge(d) : null;
}

export function formatYearEn(y) {
  return y < 0 ? `${-y} BC` : `${y}`;
}

export function formatPeriodEn({ start, end }) {
  return start < 0 && end < 0 ? `${-start}–${-end} BC` : `${formatYearEn(start)}–${formatYearEn(end)}`;
}
