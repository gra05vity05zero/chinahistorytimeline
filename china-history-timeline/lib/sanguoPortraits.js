// 家系図（日英）に出す顔の絵。public/portraits/sanguo/<slug>.webp は、Wikimedia Commons のパブリックドメインの絵から
// 顔のまわりを132px四方に切り抜いたもの。キーは系図のデータの名前からルビを除いたもの。
// 曹叡・曹芳・曹節は、Commons にあるのが1957年の漫画の絵で、日本では著作権が残っているおそれがあるため使わない。
export const PORTRAIT_SOURCES = [
  {
    ja: "清代の『三国志演義』の挿絵", en: "Qing dynasty illustrations of Romance of the Three Kingdoms",
    people: {
      "孫夫人（娘）": ["lady-sun", "SunShangxiang.jpg"],
      孫策: ["sun-ce", "Sun_Ce_Portrait.jpg"],
      孫堅: ["sun-jian", "Sun_Jian_Qing_dynasty_illustration.jpg"],
      孫皓: ["sun-hao", "Sun_Hao_Qing_portrait.jpg"],
      曹彰: ["cao-zhang", "Cao_Zhang_-_Qing_ZQ-SGYY.jpg"],
      劉禅: ["liu-shan", "Liu_Shan_Qing_illustration.jpg"],
      司馬師: ["sima-shi", "Sima_Shi_Qing_dynasty_portrait.jpg"],
      司馬昭: ["sima-zhao", "SimaZhao.jpg"],
      諸葛瑾: ["zhuge-jin", "Zhuge_Jin_Qing_illustration.jpg"],
      諸葛恪: ["zhuge-ke", "Zhuge_Ke_Qing_illustration.jpg"],
      諸葛瞻: ["zhuge-zhan", "ZhugeZhan.jpg"],
      諸葛尚: ["zhuge-shang", "Zhuge_Shang_Qing_portrait.jpg"],
    },
  },
  {
    ja: "『繡像三国演義続編』（1893年）", en: "Illustrated Sequel to Romance of the Three Kingdoms (1893)",
    people: {
      司馬衷: ["sima-zhong", "Harvard_drs_49802792_繡像三國演義續編_v.1_(晉惠帝).jpg"],
      司馬倫: ["sima-lun", "繡像三國演義續編_趙王司馬倫.jpg"],
    },
  },
  { ja: "『三才図会』（明代）", en: "Sancai Tuhui (Ming dynasty)", people: { 曹操: ["cao-cao", "Cao_Cao_scth.jpg"] } },
  { ja: "「歴代帝王図巻」（伝・閻立本、唐代）", en: "Thirteen Emperors Scroll (attributed to Yan Liben, Tang dynasty)", people: { 曹丕: ["cao-pi", "Cao_Pi_Tang-detail.jpg"] } },
  { ja: "「洛神賦図」（伝・顧愷之）", en: "Nymph of the Luo River (attributed to Gu Kaizhi)", people: { 曹植: ["cao-zhi", "Portrait_Cao_Zhi.jpg"] } },
  { ja: "19〜20世紀初めの肖像画（フィラデルフィア美術館蔵）", en: "Portraits of the 19th to early 20th century (Philadelphia Museum of Art)", people: { 劉備: ["liu-bei", "Portraits_of_Famous_Men_-_Liu_Bei.jpg"], 孫権: ["sun-quan", "Portraits_of_Famous_Men_-_Sun_Quan.jpg"] } },
  { ja: "『歴代名臣像解』（清代）", en: "Portraits of Famous Ministers through the Ages (Qing dynasty)", people: { 陸抗: ["lu-kang", "Lu_Kang.png"] } },
  { ja: "孫氏の族譜『浙江余姚孫氏宗譜』", en: "Genealogy of the Sun clan of Yuyao, Zhejiang", people: { 孫亮: ["sun-liang", "吳會稽王亮公像.jpg"] } },
  { ja: "『歴代古人像賛』（明代）", en: "Portraits and Eulogies of the Ancients (Ming dynasty)", people: { 司馬懿: ["sima-yi", "魏·太傅_司馬懿.jpg"] } },
  { ja: "『聖君賢臣全身像冊』", en: "Album of Sage Rulers and Worthy Ministers", people: { 司馬炎: ["sima-yan", "Sima_Yan_(Emperor_Wu_of_Jin).png"] } },
  { ja: "『晩笑堂竹荘画伝』（清代）", en: "Wanxiaotang Zhuzhuang Huazhuan (Qing dynasty)", people: { 諸葛亮: ["zhuge-liang", "Zhuge_Liang.jpg"] } },
];

const SLUGS = Object.assign({}, ...PORTRAIT_SOURCES.map((s) => s.people));

// 系図の名前（ルビなし）→ 顔の絵のパス。なければ undefined
export const portraitFor = (jaName) => SLUGS[jaName] && `/portraits/sanguo/${SLUGS[jaName][0]}.webp`;

// 出典の一覧：[{ source, people: [{ ja, href }] }]
export const portraitCredits = (lang) =>
  PORTRAIT_SOURCES.map((s) => ({
    source: s[lang],
    people: Object.entries(s.people).map(([ja, [, file]]) => ({ ja, href: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}` })),
  }));

// 絵のファイル名や人物名の書き間違いに気づくため、系図にない人物があればビルドを止める
export function checkPortraits(jaNames) {
  const missing = Object.keys(SLUGS).filter((n) => !jaNames.has(n));
  if (missing.length) throw new Error(`家系図の顔の絵: 系図にない人物です: ${missing.join("、")}`);
}
