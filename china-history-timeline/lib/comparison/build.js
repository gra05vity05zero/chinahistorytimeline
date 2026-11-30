// 比較年表シリーズ（中国・ヨーロッパ／中国・世界）の共通データと組み立て処理（サーバー側専用）。
// 文言は [日本語, 英語] の組で書き、日英ページで同じデータを使う。日本語はルビ記法 {{漢字|かな}} を使える。
import { ERAS, displayPeriod } from "@/lib/data";
import { ERAS_EN, displayPeriodEn } from "@/lib/en";

export const pick = (text, lang) => (Array.isArray(text) ? text[lang === "en" ? 1 : 0] : text);

// 中国側の出来事: [時代id, 年（紀元前はマイナス）, 日本語, 英語, 出来事ページのslug, "c"なら「頃」]
const CN = [
  ["neolithic", -5000, "{{長江|ちょうこう}}・黄河の流域で{{稲作|いなさく}}や{{彩陶|さいとう}}の文化が栄える", "Rice farming and painted pottery flourish along the Yangtze and Yellow Rivers", "neolithic--1", "c"],
  ["neolithic", -3000, "{{竜山|りゅうざん}}文化が栄える（{{黒陶|こくとう}}・{{城壁|じょうへき}}集落）", "The Longshan culture flourishes (black pottery, walled settlements)", "neolithic--3", "c"],
  ["xia", -2070, "{{禹|う}}が夏を建国（伝承）", "Yu founds the Xia (tradition)", "xia--0", "c"],
  ["shang", -1600, "湯王が{{殷|いん}}を建国", "King Tang founds the Shang", "shang--0", "c"],
  ["shang", -1250, "{{甲骨|こうこつ}}文字が使われる", "Oracle bone script in use", "shang--2", "c"],
  ["westernzhou", -1046, "周が{{殷|いん}}を{{倒|たお}}して建国", "The Zhou overthrows the Shang", "westernzhou--0"],
  ["chunqiu", -770, "周が東の{{洛邑|らくゆう}}に{{遷都|せんと}}（春秋時代）", "The Zhou court moves east to Luoyi (Spring and Autumn period)", "chunqiu--0"],
  ["chunqiu", -551, "{{孔子|こうし}}が生まれる", "Confucius is born", "chunqiu--3"],
  ["zhanguo", -403, "戦国時代がはじまる", "The Warring States period begins", "zhanguo--0"],
  ["zhanguo", -356, "{{秦|しん}}で{{商鞅|しょうおう}}の変法", "Shang Yang’s reforms in Qin", "zhanguo--1"],
  ["zhanguo", -260, "{{長平|ちょうへい}}の戦い", "The Battle of Changping", "zhanguo--4"],
  ["qin", -221, "{{秦|しん}}の{{始皇帝|しこうてい}}が中国を統一", "The First Emperor of Qin unifies China", "qin--0"],
  ["qin", -214, "万里の長城を修築", "The Great Wall is rebuilt", "qin--2"],
  ["westernhan", -202, "{{劉邦|りゅうほう}}が漢を建国", "Liu Bang founds the Han", "westernhan--0"],
  ["westernhan", -141, "武帝が{{即位|そくい}}", "Emperor Wu takes the throne", "westernhan--3"],
  ["westernhan", -138, "{{張騫|ちょうけん}}が西域へ（シルクロードの起点）", "Zhang Qian travels west (start of the Silk Road)", "westernhan--4"],
  ["xin", 8, "{{王莽|おうもう}}が新を建国", "Wang Mang founds the Xin", "xin--0"],
  ["easternhan", 25, "{{光武帝|こうぶてい}}が漢を再興（後漢）", "Emperor Guangwu restores the Han", "easternhan--0"],
  ["easternhan", 73, "{{班超|はんちょう}}が西域へ。のち部下の{{甘英|かんえい}}をローマ方面へ送る（97年）", "Ban Chao goes west; in 97 he sends Gan Ying toward Rome", "easternhan--1"],
  ["easternhan", 105, "{{蔡倫|さいりん}}が製紙法を改良", "Cai Lun improves papermaking", "easternhan--2"],
  ["easternhan", 184, "{{黄巾|こうきん}}の乱が起こる", "The Yellow Turban Rebellion", "easternhan--4"],
  ["sanguo", 220, "後漢が{{滅亡|めつぼう}}し、三国時代へ", "The Han ends; the Three Kingdoms begin", "sanguo--1"],
  ["westernjin", 280, "{{西晋|せいしん}}が中国を再統一", "The Western Jin reunifies China", "westernjin--1"],
  ["westernjin", 316, "{{西晋|せいしん}}が{{滅亡|めつぼう}}（{{華北|かほく}}は{{五胡十六国|ごこじゅうろっこく}}へ）", "The Western Jin falls; the north breaks into the Sixteen Kingdoms", "westernjin--5"],
  ["sixteenkingdoms", 383, "{{淝水|ひすい}}の戦い", "The Battle of the Fei River", "sixteenkingdoms--2"],
  ["nanbei", 439, "{{北魏|ほくぎ}}が{{華北|かほく}}を統一（南北朝時代）", "The Northern Wei unifies the north", "nanbei--1"],
  ["nanbei", 494, "{{北魏|ほくぎ}}の{{孝文帝|こうぶんてい}}が漢化政策を進める", "Emperor Xiaowen’s sinicization reforms", "nanbei--2"],
  ["sui", 589, "{{隋|ずい}}が中国を再統一", "The Sui reunifies China", "sui--1"],
  ["tang", 618, "{{唐|とう}}が建国", "The Tang is founded", "tang--0"],
  ["tang", 630, "{{玄奘|げんじょう}}がインドへの旅の{{途上|とじょう}}にある（629年頃〜645年）", "Xuanzang is on his journey to India (c. 629–645)", "tang--4", "c"],
  ["tang", 690, "{{武則天|ぶそくてん}}が{{皇帝|こうてい}}に{{即位|そくい}}", "Wu Zetian takes the throne as emperor", "tang--3"],
  ["tang", 755, "安史の乱が起こる", "The An Lushan Rebellion", "tang--5"],
  ["wudai", 907, "{{唐|とう}}が{{滅亡|めつぼう}}し、五代十国時代へ", "The Tang falls; the Five Dynasties begin", "tang--6"],
  ["northernsong", 960, "{{趙匡胤|ちょうきょういん}}が{{宋|そう}}を建国", "Zhao Kuangyin founds the Song", "northernsong--0"],
  ["northernsong", 1069, "{{王安石|おうあんせき}}の新法", "Wang Anshi’s reforms", "northernsong--3"],
  ["southernsong", 1127, "{{北宋|ほくそう}}が{{滅亡|めつぼう}}し、{{南宋|なんそう}}が建国", "The Northern Song falls; the Southern Song is founded", "southernsong--0"],
  ["southernsong", 1234, "モンゴルが金を{{滅|ほろ}}ぼす", "The Mongols destroy the Jin", "southernsong--3"],
  ["yuan", 1271, "クビライが元を建国", "Khubilai founds the Yuan", "yuan--0"],
  ["yuan", 1279, "元が{{南宋|なんそう}}を{{滅|ほろ}}ぼし中国統一", "The Yuan destroys the Southern Song", "yuan--1"],
  ["yuan", 1298, "マルコ・ポーロの『東方見聞録』が口述される", "Marco Polo dictates his Travels", "yuan--4"],
  ["yuan", 1351, "{{紅巾|こうきん}}の乱が起こる", "The Red Turban Rebellion", "yuan--5"],
  ["ming", 1368, "{{朱元璋|しゅげんしょう}}が明を建国", "Zhu Yuanzhang founds the Ming", "ming--0"],
  ["ming", 1405, "{{鄭和|ていわ}}の南海{{大遠征|だいえんせい}}がはじまる", "Zheng He’s voyages begin", "ming--2"],
  ["ming", 1449, "土木の変", "The Tumu Crisis", "ming--4"],
  ["ming", 1592, "明が{{朝鮮|ちょうせん}}に{{援軍|えんぐん}}を送る", "The Ming sends an army to Korea (the Imjin War)", "ming--5"],
  ["qing", 1644, "明が{{滅|ほろ}}び、清が北京に入る", "The Ming falls; the Qing enter Beijing", "qing--0"],
  ["qing", 1661, "{{康熙帝|こうきてい}}が{{即位|そくい}}", "The Kangxi Emperor takes the throne", "qing--1"],
  ["qing", 1839, "{{林則徐|りんそくじょ}}がアヘンを{{没収|ぼっしゅう}}（翌年アヘン戦争へ）", "Lin Zexu destroys the opium (war follows in 1840)", "qing--2"],
  ["qing", 1851, "太平天国の乱が起こる", "The Taiping Rebellion", "qing--3"],
  ["qing", 1894, "日清戦争が起こる", "The First Sino-Japanese War", "qing--4"],
  ["qing", 1900, "義和団事件。8か国連合軍が北京を{{占領|せんりょう}}", "The Boxer Rebellion; eight powers occupy Beijing", "qing--5"],
  ["qing", 1911, "{{辛亥革命|しんがいかくめい}}が起こる", "The 1911 Revolution", "qing--6"],
  ["roc", 1912, "{{中華民国|ちゅうかみんこく}}が成立", "The Republic of China is founded", "roc--0"],
  ["roc", 1919, "五四運動が起こる", "The May Fourth Movement", "roc--1"],
  ["roc", 1937, "日中戦争がはじまる", "The Second Sino-Japanese War begins", "roc--4"],
  ["prc", 1949, "{{中華人民共和国|ちゅうかじんみんきょうわこく}}が建国", "The People’s Republic of China is founded", "prc--0"],
  ["prc", 1966, "文化大革命がはじまる", "The Cultural Revolution begins", "prc--2"],
  ["prc", 1978, "改革開放政策がはじまる", "Reform and opening up begins", "prc--4"],
  ["prc", 1989, "天安門事件", "The Tiananmen Square protests", "prc--5"],
  ["prc", 2001, "WTOに加盟", "China joins the WTO", "prc--6"],
  ["prc", 2008, "北京オリンピックが{{開催|かいさい}}される", "Beijing hosts the Olympic Games", "prc--7"],
];

export function yearLabel(year, approx, lang) {
  if (lang === "en") return `${approx ? "c. " : ""}${Math.abs(year)}${year < 0 ? " BC" : ""}`;
  return `${year < 0 ? "前" : ""}${Math.abs(year)}年${approx ? "頃" : ""}`;
}

const prefix = (lang) => (lang === "en" ? "/en" : "");
const erasOf = (lang) => (lang === "en" ? ERAS_EN : ERAS);

function eraOf(id, lang) {
  const era = erasOf(lang).find((e) => e.id === id);
  if (!era) throw new Error(`comparison timeline: unknown era ${id}`);
  return era;
}

function eventTitle(slug, lang) {
  for (const era of erasOf(lang)) {
    const ev = era.events.find((e) => e.slug === slug);
    if (ev) return ev.title;
  }
  throw new Error(`comparison timeline: unknown event slug ${slug}`);
}

// 年代順の1本の年表にする。others の1件は [区分id, 年, 日本語, 英語, { c: 1なら「頃」, cn: 関わりの深い中国側の出来事slug }]
// groups: { 区分id: [日本語名, 英語名] }。banded が true なら、区分の変わり目で背景の濃淡を切り替え、ジャンプ用のアンカーを付ける
export function buildTimeline({ others, groups, from, banded, lang }) {
  const entries = [
    ...CN.filter((e) => e[1] >= from).map(([id, year, ja, en, slug, c]) => {
      eventTitle(slug, lang); // slug の書き間違いをビルド時に検出する
      return {
        side: "cn", id, year, label: yearLabel(year, c, lang), event: lang === "en" ? en : ja, era: eraOf(id, lang).name,
        href: `${prefix(lang)}/events/${slug}`, eraHref: `${prefix(lang)}/eras/${id}`,
      };
    }),
    ...others.map(([id, year, ja, en, opt = {}]) => {
      if (!groups[id]) throw new Error(`comparison timeline: unknown group ${id}`);
      return {
        side: "ot", id, year, label: yearLabel(year, opt.c, lang), event: lang === "en" ? en : ja, era: pick(groups[id], lang),
        china: opt.cn ? { href: `${prefix(lang)}/events/${opt.cn}`, label: eventTitle(opt.cn, lang) } : null,
      };
    }),
  ].sort((a, b) => a.year - b.year);

  const current = { cn: null, ot: null };
  const band = { cn: -1, ot: -1 };
  const seen = new Set();
  return entries.map((entry) => {
    const { side, id } = entry;
    const starts = current[side] !== id;
    if (starts) {
      current[side] = id;
      band[side] += 1;
    }
    const key = `${side}-${id}`;
    const anchorId = (side === "cn" || banded) && !seen.has(key) ? key : null;
    seen.add(key);
    return { entry, starts, anchorId, band: { cn: band.cn, ot: banded ? band.ot : -1 } };
  });
}

// 王朝ごとの早見表。rows: { 時代id: [[日本語, 英語], ...列の数] }
export function buildTable(rows, timeline, lang) {
  const anchors = new Set(timeline.map((r) => r.anchorId));
  return ERAS.map(({ id }) => {
    if (!rows[id]) throw new Error(`comparison timeline: no table row for ${id}`);
    const era = eraOf(id, lang);
    return {
      id,
      name: era.name,
      period: lang === "en" ? displayPeriodEn(era.period) : displayPeriod(era.period),
      href: `${prefix(lang)}/eras/${id}`,
      anchor: anchors.has(`cn-${id}`) ? `#cn-${id}` : null,
      cells: rows[id].map((c) => pick(c, lang)),
    };
  });
}

export function buildJumps(timeline, side) {
  return timeline.filter((r) => r.anchorId?.startsWith(`${side}-`)).map((r) => ({ href: `#${r.anchorId}`, label: r.entry.era }));
}
