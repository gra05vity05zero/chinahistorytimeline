// 時代ごとの主な史料（一次史料）。lib/data.js で ERAS の各時代に sources として合流させる。
// era.sources = { primary: string[]; secondary: string[] }
//   primary   … その時代の記述のもとになる主な史料。空配列の時代は note の文を表示する
//   secondary … 概説書・研究書。lib/site.js の SECONDARY_SOURCES（運営者が実際に参照している本）を全時代共通で付ける
import { SECONDARY_SOURCES } from "./site";

export const ERA_PRIMARY_SOURCES = {
  neolithic: [],
  xia: ["『史記』夏本紀"],
  shang: ["『史記』殷本紀", "甲骨文"],
  westernzhou: ["『史記』周本紀", "金文"],
  chunqiu: ["『春秋左氏伝』", "『史記』"],
  zhanguo: ["『史記』", "『戦国策』", "『資治通鑑』"],
  qin: ["『史記』秦始皇本紀"],
  westernhan: ["『史記』", "『漢書』"],
  xin: ["『漢書』王莽伝"],
  easternhan: ["『後漢書』", "『資治通鑑』"],
  sanguo: ["『三国志』（陳寿）", "『資治通鑑』"],
  westernjin: ["『晋書』", "『資治通鑑』"],
  sixteenkingdoms: ["『晋書』", "『資治通鑑』"],
  nanbei: ["『宋書』", "『南斉書』", "『梁書』", "『陳書』", "『魏書』", "『北斉書』", "『周書』", "『南史』", "『北史』", "『資治通鑑』"],
  sui: ["『隋書』", "『資治通鑑』"],
  tang: ["『旧唐書』", "『新唐書』", "『資治通鑑』"],
  wudai: ["『旧五代史』", "『新五代史』", "『資治通鑑』"],
  northernsong: ["『宋史』"],
  southernsong: ["『宋史』"],
  yuan: ["『元史』"],
  ming: ["『明史』"],
  qing: ["『清史稿』"],
  roc: [],
  prc: [],
};

// primary が空の時代に表示する文
export const ERA_SOURCE_NOTES = {
  neolithic: { ja: "考古学的な発掘成果による", en: "Based on archaeological excavations" },
  roc: { ja: "一次史料の一覧は掲載していません", en: "No primary sources are listed for this period" },
  prc: { ja: "一次史料の一覧は掲載していません", en: "No primary sources are listed for this period" },
};

export function buildEraSources(eraId) {
  return { primary: ERA_PRIMARY_SOURCES[eraId] ?? [], secondary: [...SECONDARY_SOURCES] };
}

// 史料名から作品名を取り出す（「『史記』夏本紀」→「史記」、「甲骨文」はそのまま）
export function workOf(source) {
  return source.match(/『([^』]+)』/)?.[1] ?? source;
}

// 英語版の表記（正史はローマ字と英訳を並べる）
export const SOURCE_WORKS_EN = {
  史記: "*Shiji* (Records of the Grand Historian)",
  甲骨文: "Oracle bone inscriptions",
  金文: "Bronze inscriptions",
  春秋左氏伝: "*Zuozhuan* (Zuo Tradition)",
  戦国策: "*Zhanguo ce* (Strategies of the Warring States)",
  資治通鑑: "*Zizhi tongjian* (Comprehensive Mirror in Aid of Governance)",
  漢書: "*Hanshu* (Book of Han)",
  後漢書: "*Hou Hanshu* (Book of the Later Han)",
  三国志: "*Sanguozhi* (Records of the Three Kingdoms)",
  晋書: "*Jinshu* (Book of Jin)",
  宋書: "*Songshu* (Book of Song)",
  南斉書: "*Nan Qi shu* (Book of Southern Qi)",
  梁書: "*Liangshu* (Book of Liang)",
  陳書: "*Chenshu* (Book of Chen)",
  魏書: "*Weishu* (Book of Wei)",
  北斉書: "*Bei Qi shu* (Book of Northern Qi)",
  周書: "*Zhoushu* (Book of Zhou)",
  南史: "*Nanshi* (History of the Southern Dynasties)",
  北史: "*Beishi* (History of the Northern Dynasties)",
  隋書: "*Suishu* (Book of Sui)",
  旧唐書: "*Jiu Tangshu* (Old Book of Tang)",
  新唐書: "*Xin Tangshu* (New Book of Tang)",
  旧五代史: "*Jiu Wudai shi* (Old History of the Five Dynasties)",
  新五代史: "*Xin Wudai shi* (New History of the Five Dynasties)",
  宋史: "*Songshi* (History of Song)",
  元史: "*Yuanshi* (History of Yuan)",
  明史: "*Mingshi* (History of Ming)",
  清史稿: "*Qingshi gao* (Draft History of Qing)",
};

// 史料名の後ろに付く篇名・補足の英訳
const SOURCE_PARTS_EN = {
  夏本紀: "Annals of Xia",
  殷本紀: "Annals of Yin",
  周本紀: "Annals of Zhou",
  秦始皇本紀: "Annals of the First Emperor of Qin",
  王莽伝: "Biography of Wang Mang",
  "（陳寿）": "by Chen Shou",
};

export function sourceToEn(source) {
  const work = workOf(source);
  const rest = source.replace(/『[^』]+』/, "");
  const base = SOURCE_WORKS_EN[work] ?? work;
  return rest ? `${base}, ${SOURCE_PARTS_EN[rest] ?? rest}` : base;
}
