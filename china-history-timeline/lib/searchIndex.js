// サイト内検索（/search）の索引。出来事・人物・時代・特集記事・故事成語・ドラマ・水滸伝の好漢を1つの配列にまとめる。
// 各項目: { type, href, title, note, text, keys }
//   note … 結果の右端に出す短い補足（時代名・年代など）
//   text … 結果の2行目に出す説明文（検索対象にもなる）
//   keys … 画面には出さない検索語（ふりがな・別名・関係する人物など）
// ページを足したときは元データ（ERAS・IDIOMS・DRAMAS・ARTICLE_CATEGORIES など）に入れれば自動で検索に出る。
import { ERAS, ERA_ALIASES, displayEventYear, displayPeriod, getAllPersons, getPersonById, personSlug, stripRuby } from "@/lib/data";
import { ARTICLE_CATEGORIES } from "@/lib/articles";
import { DRAMAS } from "@/lib/dramas";
import { IDIOMS, idiomPath } from "@/lib/idioms";
import { SUIKODEN_CHARACTERS, suikodenCharacterPath } from "@/lib/suikodenCharacters";

// 記事名に出てこないが、その記事を探す人が打ち込みそうな語
const ARTICLE_KEYWORDS = {
  "/eras": "歴代王朝 順番 一覧",
  "/timeline": "年表 中国史年表",
  "/japan-china-relations": "遣隋使 勘合貿易 卑弥呼 日宋貿易",
  "/keju": "かきょ 進士 官僚 試験 状元",
  "/harem-ranks": "こうきゅう 皇后 貴妃 妃嬪 側室",
  "/history-books": "史記 漢書 三国志 資治通鑑 二十四史 正史",
  "/emperors": "こうてい 歴代皇帝 天子",
  "/women-rulers": "武則天 則天武后 西太后 呂后 三大悪女 悪女",
  "/four-beauties": "西施 王昭君 貂蝉 楊貴妃 美人",
  "/sanguo-comparison": "魏呉蜀 三国志 曹操 孫権 劉備",
  "/sanguo-yanyi": "三国志演義 さんごくしえんぎ 正史三国志 桃園の誓い",
  "/chuhan-battles": "項羽 劉邦 垓下の戦い 鴻門の会",
  "/sanguo-battles": "三国志 赤壁 官渡 夷陵",
  "/dynasty-territory-map": "領土 地図 版図",
  "/china-capitals": "首都 長安 洛陽 北京 南京 開封",
  "/ancient-capitals": "西安 洛陽 北京 南京 開封 杭州 旅行",
  "/world-heritage": "紫禁城 故宮 莫高窟 敦煌 観光",
  "/sanguo-family-tree": "系図 家系 一族 親子 兄弟 続柄 曹操 曹丕 曹植 劉備 劉禅 孫堅 孫策 孫権 司馬懿 司馬昭 司馬炎 諸葛亮 諸葛瑾 子孫 妻",
  "/five-hegemons-seven-states": "春秋の五覇 戦国の七雄 覇者 桓公 文公 穆公 襄公 荘王 闔閭 夫差 勾践 秦 楚 斉 燕 韓 魏 趙",
  "/great-wall": "ばんりのちょうじょう 長城",
  "/northern-peoples": "異民族 遊牧民 騎馬民族 五胡 征服王朝 匈奴 鮮卑 羯 氐 羌 柔然 突厥 ウイグル 沙陀 契丹 遼 タングート 西夏 女真 金 モンゴル オイラト 満洲",
  "/silk-road": "絹の道 西域 敦煌 張騫",
  "/terracotta-army": "へいばよう 秦始皇帝陵",
  "/idioms": "こじせいご ことわざ 四字熟語",
  "/hundred-schools": "儒家 道家 法家 墨家 孔子 老子 韓非子",
  "/four-inventions": "紙 火薬 羅針盤 印刷術 発明",
  "/eto": "えと 十干 十二支 六十干支",
  "/shunsetsu": "しゅんせつ 旧正月 爆竹 正月",
  "/chinese-food": "中華料理 餃子 麺 ラーメン 麻婆豆腐",
  "/four-great-novels": "三国志演義 水滸伝 西遊記 紅楼夢 四大奇書",
  "/suikoden": "梁山泊 百八星 好漢",
  "/saiyuki": "さいゆうき 孫悟空 三蔵法師 玄奘 猪八戒 沙悟浄",
  "/houshin-engi": "太公望 妲己 哪吒",
  "/quiz": "問題 テスト",
  "/ichimon-itto": "問題 テスト 受験 世界史",
  "/mnemonics": "語呂合わせ 殷周秦漢 暗記 もしもしかめよ",
  "/year-mnemonics": "語呂合わせ 暗記 年号",
  "/printable-timeline": "PDF 印刷 プリント",
  "/dramas": "時代劇 華流 宮廷ドラマ",
  "/history-manga": "マンガ 漫画 横山光輝",
  "/kusuriya": "薬屋のひとりごと 猫猫 壬氏",
  "/koei-sangokushi": "三国志 コーエー 光栄",
  "/musou": "三国無双 コーエー",
  "/wuxia-games": "黒神話 悟空",
  "/novelists": "吉川英治 司馬遼太郎 宮城谷昌光 小説",
};

// 人物名の表記に出てこない、よく使われる呼び名（字・別名・表記ゆれ）。キーは人物ID
const PERSON_ALIASES = {
  "westernzhou/太公望": "姜子牙 姜尚",
  "zhanguo/韓非": "韓非子",
  "qin/始皇帝": "秦王政 政",
  "westernhan/劉邦": "高祖 漢の高祖 沛公",
  "westernhan/呂后": "呂太后",
  "westernhan/武帝": "漢の武帝 漢武帝",
  "sanguo/諸葛亮": "孔明 諸葛孔明 しょかつこうめい",
  "sanguo/曹操": "孟徳 曹孟徳",
  "sanguo/劉備": "玄徳 劉備玄徳",
  "sanguo/関羽": "雲長 関帝 関聖帝君",
  "sanguo/張飛": "翼徳 益徳",
  "sanguo/趙雲": "子龍 趙子龍",
  "sanguo/孫権": "仲謀",
  "sanguo/周瑜": "公瑾",
  "sanguo/司馬懿": "仲達 司馬仲達",
  "sanguo/龐統": "鳳雛 士元",
  "easternhan/呂布": "奉先 呂布奉先",
  "sui/隋煬帝": "煬帝 ようだい",
  "tang/玄奘三蔵": "三蔵法師 玄奘",
  "tang/武則天": "則天武后 そくてんぶこう",
  "southernsong/朱熹": "朱子 しゅし",
  "yuan/クビライ": "フビライ フビライハン クビライハン",
  "qing/溥儀": "愛新覚羅溥儀 ラストエンペラー",
  "roc/孫文": "孫中山 孫逸仙",
  "roc/蔣介石": "蒋介石",
};

// ルビ記法をふりがなだけにした文字列。ルビが無ければ空（「{{曹操|そうそう}}」→「そうそう」）
function reading(text) {
  const str = String(text || "");
  return str.includes("{{") ? str.replace(/\{\{(.+?)\|(.+?)\}\}/g, "$2") : "";
}

const compact = (list) => [...new Set(list.map((v) => stripRuby(v)).filter(Boolean))];

// 「唐太宗（李世民）」の「李世民」のような、かっこの中の別名
function parenName(name) {
  return stripRuby(name).match(/[（(](.+?)[）)]/)?.[1];
}

export function buildSearchIndex() {
  Object.keys(PERSON_ALIASES).forEach((id) => {
    if (!getPersonById(id)) throw new Error(`PERSON_ALIASES に存在しない人物IDがあります: ${id}`);
  });
  const hrefs = new Set(ARTICLE_CATEGORIES.flatMap((c) => c.links.map((l) => l.href)));
  Object.keys(ARTICLE_KEYWORDS).forEach((href) => {
    if (!hrefs.has(href)) throw new Error(`ARTICLE_KEYWORDS に存在しない記事があります: ${href}`);
  });
  const eraName = new Map(ERAS.map((era) => [era.id, stripRuby(era.name)]));

  const people = getAllPersons().map((p) => ({
    type: "person",
    href: `/people/${p.eraId}/${encodeURIComponent(personSlug(p.name))}`,
    title: stripRuby(p.name),
    note: eraName.get(p.eraId),
    text: stripRuby(p.description),
    keys: compact([personSlug(p.name), reading(p.name), parenName(p.name), ...(PERSON_ALIASES[p.id] || "").split(" ")]),
  }));

  const eras = ERAS.map((era) => ({
    type: "era",
    href: `/eras/${era.id}`,
    title: stripRuby(era.name),
    note: displayPeriod(era.period),
    text: stripRuby(era.description),
    keys: compact([reading(era.name), ...[ERA_ALIASES[era.id] || []].flat()]),
  }));

  // 人物ページへのリンク（始皇帝）は人物として索引に入っているので除く
  const articles = ARTICLE_CATEGORIES.flatMap((c) =>
    c.links
      .filter((l) => !l.href.startsWith("/people/"))
      .map((l) => ({
        type: "article",
        href: l.href,
        title: stripRuby(l.label),
        note: c.title,
        text: "",
        keys: compact([reading(l.label), ...(ARTICLE_KEYWORDS[l.href] || "").split(" ")]),
      }))
  );

  const idioms = IDIOMS.map((i) => ({
    type: "idiom",
    href: idiomPath(i.slug),
    title: stripRuby(i.phrase),
    note: eraName.get(i.storyEraId) || "",
    text: stripRuby(i.meaning),
    keys: compact([i.reading, ...(i.personIds || []).map((id) => getPersonById(id)?.name), ...(i.otherPeople || [])]),
  }));

  const dramas = DRAMAS.map((d) => ({
    type: "drama",
    href: `/dramas/${d.slug}`,
    title: stripRuby(d.titleShort),
    note: d.eraIds.map((id) => eraName.get(id)).join("・"),
    text: stripRuby(d.summary),
    keys: compact([d.titleJa, d.titleOriginal, ...d.aliases, ...d.characters.flatMap((c) => [c.role, c.realName])]),
  }));

  const suikoden = SUIKODEN_CHARACTERS.map((c) => ({
    type: "suikoden",
    href: suikodenCharacterPath(c.slug),
    title: c.ja.plain,
    note: "水滸伝",
    text: stripRuby(c.ja.description),
    keys: compact([reading(c.ja.name), c.ja.nickname, reading(c.ja.nickname)]),
  }));

  const events = ERAS.flatMap((era) =>
    era.events.map((ev) => ({
      type: "event",
      href: `/events/${ev.slug}`,
      title: stripRuby(ev.title),
      note: `${eraName.get(era.id)}・${displayEventYear(ev.year)}`,
      text: stripRuby(ev.summary),
      keys: compact([reading(ev.title), ev.category, ...ev.people.map((id) => getPersonById(id).name)]),
    }))
  );

  return [...people, ...eras, ...articles, ...idioms, ...dramas, ...suikoden, ...events];
}
