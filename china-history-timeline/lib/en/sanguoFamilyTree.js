// English text for /en/sanguo-family-tree. The trees, years and links come from lib/sanguoFamilyTree.js; only wording is kept here.
// PEOPLE_EN is keyed by the Japanese name without ruby; an unnamed daughter (娘) is keyed as "娘/" + her note.
// name: English name; note: replaces the Japanese note.
export const PEOPLE_EN = {
  曹騰: { name: "Cao Teng", note: "Eunuch" },
  曹嵩: { name: "Cao Song" },
  曹操: { name: "Cao Cao" },
  曹昂: { name: "Cao Ang" },
  曹丕: { name: "Cao Pi" },
  曹叡: { name: "Cao Rui" },
  曹芳: { name: "Cao Fang" },
  曹霖: { name: "Cao Lin" },
  曹髦: { name: "Cao Mao" },
  曹彰: { name: "Cao Zhang" },
  曹植: { name: "Cao Zhi" },
  曹沖: { name: "Cao Chong" },
  曹宇: { name: "Cao Yu" },
  曹奐: { name: "Cao Huan" },
  曹節: { name: "Cao Jie", note: "Empress of Emperor Xian" },
  劉雄: { name: "Liu Xiong", note: "County magistrate" },
  劉弘: { name: "Liu Hong", note: "Died early" },
  劉備: { name: "Liu Bei" },
  劉封: { name: "Liu Feng" },
  劉禅: { name: "Liu Shan" },
  劉璿: { name: "Liu Xuan", note: "Crown prince" },
  劉諶: { name: "Liu Chen", note: "Killed himself rather than surrender" },
  "娘/諸葛瞻の妻": { name: "Daughter", note: "Wife of Zhuge Zhan" },
  劉永: { name: "Liu Yong", note: "Different mother from Liu Shan" },
  劉理: { name: "Liu Li", note: "Different mother from both brothers" },
  孫堅: { name: "Sun Jian", note: "Wife: Lady Wu" },
  孫策: { name: "Sun Ce" },
  孫紹: { name: "Sun Shao" },
  "娘/陸遜の妻": { name: "Daughter", note: "Wife of Lu Xun" },
  陸抗: { name: "Lu Kang", note: "Wu general" },
  孫権: { name: "Sun Quan", note: "Children: next chart" },
  孫翊: { name: "Sun Yi" },
  孫匡: { name: "Sun Kuang", note: "Wife: Cao Cao’s niece" },
  "孫夫人（娘）": { name: "Lady Sun", zh: "孫夫人", note: "Daughter; wife of Liu Bei" },
  孫登: { name: "Sun Deng", note: "First crown prince" },
  "孫魯班（娘）": { name: "Sun Luban", zh: "孫魯班", note: "Daughter; Princess Quan" },
  "孫魯育（娘）": { name: "Sun Luyu", zh: "孫魯育", note: "Daughter; Princess Zhu" },
  孫和: { name: "Sun He", note: "Second crown prince" },
  孫皓: { name: "Sun Hao" },
  孫覇: { name: "Sun Ba", note: "Rival of Sun He" },
  孫休: { name: "Sun Xiu" },
  孫亮: { name: "Sun Liang" },
  司馬防: { name: "Sima Fang" },
  司馬朗: { name: "Sima Lang" },
  司馬懿: { name: "Sima Yi", note: "Wife: Zhang Chunhua" },
  司馬師: { name: "Sima Shi" },
  司馬昭: { name: "Sima Zhao", note: "Wife: Wang Yuanji" },
  司馬炎: { name: "Sima Yan" },
  司馬衷: { name: "Sima Zhong" },
  司馬攸: { name: "Sima You", note: "Adopted by his uncle Sima Shi" },
  司馬亮: { name: "Sima Liang", note: "One of the Eight Princes" },
  司馬倫: { name: "Sima Lun", note: "One of the Eight Princes" },
  司馬孚: { name: "Sima Fu" },
  諸葛珪: { name: "Zhuge Gui" },
  諸葛瑾: { name: "Zhuge Jin", note: "Served Wu" },
  諸葛恪: { name: "Zhuge Ke", note: "Regent of Wu" },
  諸葛喬: { name: "Zhuge Qiao", note: "Adopted by his uncle Zhuge Liang" },
  諸葛融: { name: "Zhuge Rong" },
  諸葛亮: { name: "Zhuge Liang", note: "Chancellor of Shu" },
  諸葛瞻: { name: "Zhuge Zhan", note: "Wife: Liu Shan’s daughter" },
  諸葛尚: { name: "Zhuge Shang", note: "Died in battle with his father" },
  諸葛京: { name: "Zhuge Jing", note: "Served Jin" },
  諸葛均: { name: "Zhuge Jun", note: "Served Shu" },
};

export const MOTHERS_EN = {
  劉夫人: "Lady Liu", 卞氏: "Lady Bian", 甄氏: "Lady Zhen", 仇氏: "Lady Qiu", 環夫人: "Lady Huan",
  甘夫人: "Lady Gan", 王貴人: "Lady Wang", 呉夫人: "Lady Wu", 歩夫人: "Lady Bu", 王夫人: "Lady Wang",
  別の王夫人: "another Lady Wang", 何姫: "Lady He", 潘夫人: "Lady Pan", 張春華: "Zhang Chunhua",
  王元姫: "Wang Yuanji", 楊艶: "Yang Yan", 伏夫人: "Lady Fu", 柏夫人: "Lady Bai",
};

export const TITLES_EN = {
  魏の土台: "Built Wei’s power", 娘: "Daughter",
  初代皇帝: "1st emperor", "2代皇帝": "2nd emperor", "3代皇帝": "3rd emperor", "4代皇帝": "4th emperor", "5代皇帝": "5th emperor",
  晋の初代皇帝: "1st emperor of Jin", 晋の2代皇帝: "2nd emperor of Jin",
};

// boxWidth: width of each box in px, as wide as the chart allows in the page column
export const FAMILIES_EN = {
  cao: {
    name: "Cao Cao’s family tree (Wei)", boxWidth: 73,
    lead: "The Cao were the imperial family of Wei. Their rise began with a eunuch’s adopted son, and Cao Cao’s son Cao Pi became the first emperor.",
    points: [
      "Cao Cao had 25 sons. Cao Pi, Cao Zhang, Cao Zhi and Cao Xiong were full brothers, all born to Lady Bian.",
      "The eldest son, Cao Ang, was killed in 197 in the fighting against Zhang Xiu, which opened the way for Cao Pi to become heir.",
      "The third emperor, Cao Fang, was adopted by Cao Rui. His birth father is uncertain; some said it was Cao Kai, a son of Cao Zhang.",
      "The fifth emperor, Cao Huan, was a grandson of Cao Cao, and so a generation above the fourth, Cao Mao, who was a great-grandson.",
    ],
  },
  liu: {
    name: "Liu Bei’s family tree (Shu)", boxWidth: 88,
    lead: "The Liu were the imperial family of Shu (Shu Han). Liu Bei claimed descent from Liu Sheng, Prince of Zhongshan, a son of Emperor Jing of the Western Han.",
    points: [
      "Liu Bei’s known wives were Lady Gan, the mother of Liu Shan; Lady Mi; Lady Sun, the sister of Sun Quan; and Lady Wu, who became his empress.",
      "Liu Feng was adopted before Liu Shan was born. Blamed among other things for not going to Guan Yu’s aid, he was ordered to die in 220.",
      "Liu Shan married a daughter of Zhang Fei and, after her death, made her younger sister empress. That makes Zhang Fei his father-in-law.",
    ],
  },
  sun: {
    name: "The family tree of Sun Jian and Sun Ce (Wu)", boxWidth: 88,
    lead: "The Sun were the imperial family of Wu. Sun Quan inherited the power built up by his father, Sun Jian, and his elder brother, Sun Ce.",
    points: [
      "The Records of the Three Kingdoms says Lady Wu bore “four sons and one daughter.” Some sources add a half-brother, Sun Lang.",
      "Sun Ce and Zhou Yu took the two Qiao sisters, Da Qiao and Xiao Qiao, and so became brothers-in-law.",
      "Lu Kang, the general who held Wu together in its last years, was Sun Ce’s grandson through his mother.",
    ],
  },
  sunquan: {
    name: "Sun Quan’s children (Wu)", boxWidth: 84,
    lead: "Sun Quan lived long and had many children. The fight over who would succeed him did lasting damage to Wu.",
    points: [
      "After Crown Prince Sun Deng died in 241, Sun He and Sun Ba became rivals (the Conflict of the Two Palaces). Sun He was deposed and Sun Ba was ordered to die.",
      "The youngest son, Sun Liang, became the second emperor. His elder brother Sun Xiu was the third, and Sun He’s son Sun Hao the fourth.",
      "Sun Xiu’s empress was the daughter of his sister Sun Luyu, which means he married his own niece.",
    ],
  },
  sima: {
    name: "Sima Yi’s family tree (Jin)", boxWidth: 84,
    lead: "The Sima took control of Wei, founded the Jin and brought the Three Kingdoms to an end. Sima Yi’s grandson Sima Yan was the first emperor.",
    points: [
      "Sima Fang’s eight sons were all so able that they were called the “Eight Da of the Sima,” after the character da (達) in each of their courtesy names.",
      "Sima Shi had no son and adopted Sima You, a son of his younger brother Sima Zhao.",
      "Sima Yi was never emperor in his lifetime. The title Emperor Xuan was given to him after the Jin was founded.",
    ],
  },
  zhuge: {
    name: "Zhuge Liang’s family tree (Shu and Wu)", boxWidth: 88,
    lead: "Zhuge Liang (Kongming) served Shu while his elder brother Zhuge Jin served Wu, and their kinsman Zhuge Dan rose high in Wei.",
    points: [
      "While he had no son, Zhuge Liang adopted Zhuge Qiao, his brother’s second son. His own son Zhuge Zhan was born later.",
      "Zhuge Zhan and his eldest son, Zhuge Shang, both died at the Battle of Mianzhu in 263, as Shu was falling.",
      "Zhuge Liang’s wife, Lady Huang, is popularly called Huang Yueying, but the histories do not record her given name.",
    ],
  },
};

// Same order as MARRIAGES in lib/sanguoFamilyTree.js, which holds the links
export const MARRIAGES_EN = [
  ["Sun and Liu Bei", "Sun Quan’s sister, Lady Sun, married Liu Bei to seal an alliance. She later returned to Wu."],
  ["Sun and Zhou Yu", "The elder Qiao sister went to Sun Ce and the younger to Zhou Yu. Zhou Yu’s daughter later married Sun Deng, and his son Zhou Xun married Sun Luban."],
  ["Sun and Lu Xun", "Sun Quan gave a daughter of his brother Sun Ce to Lu Xun. Their son was Lu Kang."],
  ["Sun and Cao", "Wary of Sun Ce’s rise, Cao Cao married his younger brother’s daughter to Sun Kuang, and took the daughter of Sun Ben, a kinsman of the Sun, as a wife for his son Cao Zhang."],
  ["The Han emperor and Cao", "Cao Cao married daughters to Emperor Xian, and Cao Jie became empress."],
  ["Liu and Zhang Fei", "Two daughters of Zhang Fei became Liu Shan’s empress, one after the other."],
  ["Zhang Fei and Xiahou", "According to the Weilüe, Zhang Fei’s wife was a cousin of Xiahou Ba of Wei, a son of Xiahou Yuan. Xiahou Ba later fled to Shu."],
  ["Liu and Zhuge", "A daughter of Liu Shan married Zhuge Zhan."],
  ["Sima and Xiahou", "Sima Shi’s first wife was Xiahou Hui, from Xiahou Yuan’s family."],
  ["Sima and Zhuge", "Sima Zhou, a son of Sima Yi, married a daughter of Zhuge Dan. His grandson Sima Rui later founded the Eastern Jin."],
];
