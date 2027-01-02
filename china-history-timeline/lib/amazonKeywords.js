// Amazon検索リンク（components/AmazonSearchLink.jsx）の検索語句を、ページのパスから決める表。
// 全ページで読み込まれるので、ERAS などの大きなデータは import せず、ここに短い語句だけを書く。
// 出来事・ドラマ・故事成語・水滸伝の人物を追加したら、ここにも足す（無いときは時代や分野の語句になる）。
// 語句は題名そのままではなく、Amazonで本や作品が見つかりやすい言葉にする。

const DEFAULT_KEYWORD = "中国史";

const ERA_KEYWORDS = {
  neolithic: "中国 古代文明",
  xia: "夏王朝",
  shang: "殷 商 王朝",
  westernzhou: "西周 古代中国",
  chunqiu: "春秋時代 中国",
  zhanguo: "戦国時代 中国",
  qin: "秦 始皇帝",
  westernhan: "前漢 歴史",
  xin: "王莽",
  easternhan: "後漢 光武帝",
  sanguo: "三国志",
  westernjin: "西晋 八王の乱",
  sixteenkingdoms: "五胡十六国",
  nanbei: "南北朝 中国",
  sui: "隋 中国史",
  tang: "唐 中国史",
  wudai: "五代十国",
  northernsong: "北宋 歴史",
  southernsong: "南宋 歴史",
  yuan: "元朝 モンゴル帝国",
  ming: "明朝 歴史",
  qing: "清朝 歴史",
  roc: "中華民国 歴史",
  prc: "中華人民共和国 歴史",
};

const PAGE_KEYWORDS = {
  "age-compare": "中国史 人物",
  eras: "中国史 王朝",
  people: "中国史 人物",
  rebellions: "中国史 反乱",
  "northern-peoples": "遊牧民 中国史",
  "five-hegemons-seven-states": "春秋戦国時代",
  "place-names": "中国 歴史地図",
  "ancient-capitals": "中国 古都",
  "ancient-towns": "中国 古鎮",
  "china-capitals": "中国 都 歴史",
  "china-castles": "中国 城郭",
  "china-japan-eras": "日本史 中国史 年表",
  "chinese-food": "中華料理 歴史",
  "chuhan-battles": "項羽と劉邦",
  "chunqiu-zhanguo-battles": "春秋戦国",
  "drama-ranking": "中国時代劇 DVD",
  dramas: "中国時代劇 DVD",
  "dynasty-territory-map": "中国史 地図",
  emperors: "中国 皇帝",
  eto: "干支",
  eunuchs: "宦官",
  "europe-china-timeline": "世界史 年表",
  "four-beauties": "中国 四大美女",
  "four-great-novels": "中国 四大奇書",
  "four-inventions": "中国 四大発明",
  "funny-episodes": "中国史 エピソード",
  "japan-china-relations": "遣唐使",
  "sanguo-family-tree": "三国志 人物事典",
  "sanguo-yanyi": "正史 三国志",
  "great-rulers": "貞観政要",
  "houshin-engi": "封神演義",
  glossary: "中国史 用語",
  "great-wall": "万里の長城",
  "harem-ranks": "後宮 中国",
  "history-books": "史記",
  "history-movies": "中国 歴史映画",
  "history-manga": "中国史 漫画",
  "hundred-schools": "諸子百家",
  "ichimon-itto": "世界史 一問一答",
  idioms: "故事成語",
  "japan-china-timeline": "日中関係史",
  "jin-fall": "五胡十六国",
  keju: "科挙",
  kingdom: "キングダム 原泰久",
  "koei-sangokushi": "三國志 コーエー",
  kusuriya: "薬屋のひとりごと",
  "han-fall": "後漢 三国志",
  "ming-fall": "明朝 李自成",
  mnemonics: "世界史 語呂合わせ",
  musou: "真・三國無双",
  novelists: "中国歴史小説",
  "printable-timeline": "中国史 年表",
  "qin-fall": "秦 始皇帝 項羽",
  "qing-fall": "清朝 辛亥革命",
  quiz: "中国史 クイズ",
  saiyuki: "西遊記",
  "sanguo-battles": "三国志 戦い",
  "sanguo-comparison": "三国志 正史 演義",
  "sanguo-fall": "三国志 司馬懿",
  shunsetsu: "春節 中国",
  "silk-road": "シルクロード",
  "song-fall": "南宋 モンゴル",
  "song-yuan-battles": "宋 モンゴル帝国 歴史",
  suikoden: "水滸伝",
  "sui-fall": "隋 煬帝",
  "suitang-battles": "隋唐演義",
  "tang-fall": "唐 黄巣の乱",
  "terracotta-army": "兵馬俑",
  timeline: "中国史 年表",
  tyrants: "中国 暴君",
  "women-rulers": "則天武后 西太后",
  "world-china-timeline": "世界史 年表",
  "world-heritage": "中国 世界遺産",
  "wuxia-games": "武侠 ゲーム",
  yangjiajiang: "楊家将",
  "year-mnemonics": "世界史 語呂合わせ",
  "yuan-fall": "元朝 モンゴル帝国",
};

// /events/<時代>--<番号>
const EVENT_KEYWORDS = {
  neolithic: { 0: "長江文明 稲作", 1: "黄河文明 仰韶文化", 2: "中国 新石器時代", 3: "黄河文明 竜山文化", 4: "黄帝 中国神話", 5: "堯舜 中国神話" },
  xia: { 0: "夏王朝 禹", 1: "禹 治水 中国神話", 2: "夏王朝", 3: "夏王朝", 4: "夏王朝 桀王", 5: "夏王朝 殷" },
  shang: { 0: "殷王朝 湯王", 1: "殷墟", 2: "甲骨文字", 3: "殷 婦好", 4: "封神演義 紂王", 5: "殷周革命" },
  westernzhou: { 0: "周王朝 太公望", 1: "西周 封建制", 2: "周公旦", 3: "西周 古代中国", 4: "西周 古代中国", 5: "西周 褒姒" },
  chunqiu: { 0: "春秋時代 中国", 1: "管仲 斉桓公", 2: "重耳 晋文公", 3: "孔子 論語", 4: "呉越 臥薪嘗胆", 5: "春秋戦国 晋" },
  zhanguo: { 0: "戦国時代 中国", 1: "商鞅", 2: "諸子百家", 3: "蘇秦 張儀", 4: "長平の戦い 白起", 5: "始皇帝 中国統一" },
  qin: { 0: "始皇帝 中国統一", 1: "始皇帝 秦帝国", 2: "万里の長城", 3: "始皇帝 焚書坑儒", 4: "陳勝 呉広", 5: "項羽と劉邦 鴻門の会" },
  westernhan: { 0: "劉邦 漢帝国", 1: "呂后", 2: "前漢 文帝 景帝", 3: "漢の武帝", 4: "張騫 シルクロード", 5: "儒教 董仲舒" },
  xin: { 0: "王莽", 1: "王莽", 2: "王莽 赤眉の乱", 3: "王莽 光武帝", 4: "光武帝 劉秀", 5: "王莽 光武帝" },
  easternhan: { 0: "光武帝 劉秀", 1: "班超", 2: "紙の歴史 蔡倫", 3: "後漢 宦官", 4: "黄巾の乱 三国志" },
  sanguo: { 0: "赤壁の戦い", 1: "曹丕 魏", 2: "劉備 蜀", 3: "孫権 呉", 4: "諸葛亮 五丈原", 5: "姜維 蜀漢" },
  westernjin: { 0: "司馬炎 西晋", 1: "西晋 三国志", 2: "八王の乱", 3: "五胡十六国", 4: "永嘉の乱 五胡十六国", 5: "西晋 五胡十六国" },
  sixteenkingdoms: { 0: "東晋", 1: "苻堅 五胡十六国", 2: "淝水の戦い 五胡十六国", 3: "五胡十六国", 4: "東晋 桓温", 5: "劉裕 東晋" },
  nanbei: { 0: "劉裕 南朝", 1: "北魏", 2: "北魏 孝文帝", 3: "梁 武帝 南朝", 4: "北魏 北周 北斉", 5: "隋 南北朝" },
  sui: { 0: "隋 楊堅", 1: "隋 南北朝", 2: "科挙", 3: "大運河 中国", 4: "隋 高句麗", 5: "隋 煬帝" },
  tang: { 0: "唐 李淵 李世民", 1: "唐 太宗 李世民", 2: "突厥 唐", 3: "則天武后", 4: "玄奘 大唐西域記", 5: "安史の乱", 6: "唐 朱全忠" },
  wudai: { 0: "五代十国 朱全忠", 1: "五代十国 李存勗", 2: "契丹 遼", 3: "五代十国", 4: "五代十国", 5: "五代十国 柴栄", 6: "趙匡胤" },
  northernsong: { 0: "趙匡胤", 1: "趙匡胤 宋", 2: "契丹 澶淵の盟", 3: "王安石", 4: "金 女真 歴史", 5: "靖康の変", yongxi: "楊家将" },
  southernsong: { 0: "南宋 歴史", 1: "岳飛", 2: "朱子学", 3: "金 女真 モンゴル", 4: "南宋 モンゴル", 5: "文天祥 南宋" },
  yuan: { 0: "クビライ モンゴル帝国", 1: "クビライ 南宋", 2: "元寇 文永の役", 3: "元寇 弘安の役", 4: "マルコ・ポーロ 東方見聞録", 5: "紅巾の乱 朱元璋", 6: "朱元璋 元朝" },
  ming: { 0: "朱元璋", 1: "永楽帝", 2: "鄭和", 3: "紫禁城", 4: "土木の変 明", 5: "文禄・慶長の役", 6: "李自成 明" },
  qing: { 0: "清朝 ドルゴン", 1: "康熙帝", 2: "アヘン戦争", 3: "太平天国", 4: "日清戦争", 5: "義和団事件", 6: "辛亥革命" },
  roc: { 0: "孫文 中華民国", 1: "五四運動", 2: "国共内戦", 3: "満洲事変", 4: "日中戦争", 5: "国共内戦", 6: "台湾 歴史", huanggutun: "張作霖" },
  prc: { 0: "毛沢東 中華人民共和国", 1: "大躍進 毛沢東", 2: "文化大革命", 3: "ニクソン訪中 米中", 4: "鄧小平 改革開放", 5: "天安門事件", 6: "中国経済 歴史", 7: "現代中国 歴史" },
};

// /people/<時代>/<名前> は名前で探す。名前だけでは別の結果になりやすい人物だけをここに書く
const PERSON_KEYWORDS = {
  堯: "堯舜 中国神話",
  舜: "堯舜 中国神話",
  禹: "禹 夏王朝",
  啓: "夏王朝",
  少康: "夏王朝",
  桀: "夏王朝 桀王",
  湯王: "殷王朝 湯王",
  盤庚: "殷墟",
  武丁: "殷 婦好",
  武王: "周王朝 武王",
  厲王: "西周 古代中国",
  幽王: "西周 褒姒",
  李信: "李信 秦 始皇帝",
  景帝: "前漢 文帝 景帝",
  武帝: "漢の武帝",
  更始帝: "光武帝 劉秀",
  樊崇: "王莽 赤眉の乱",
  李膺: "後漢 宦官",
  司馬衷: "西晋 八王の乱",
  高宗: "南宋 高宗",
  高俅: "水滸伝",
  張叔夜: "水滸伝",
  方臘: "水滸伝 方臘",
  劉福通: "紅巾の乱 朱元璋",
  "トゴン・テムル": "元朝 モンゴル帝国",
  英宗: "土木の変 明",
  于謙: "土木の変 明",
  孝賢純皇后: "乾隆帝 皇后",
  継皇后: "乾隆帝 皇后",
  令妃: "乾隆帝 皇后",
};

const DRAMA_KEYWORDS = {
  "yanxi-palace": "瓔珞 エイラク",
  "ruyis-royal-love-in-the-palace": "如懿伝",
  "the-long-ballad": "長歌行 ドラマ",
  "qin-dynasty-epic": "始皇帝 天下統一",
  "royal-feast": "尚食 ドラマ",
  "empresses-in-the-palace": "宮廷の諍い女",
  "the-empress-of-china": "武則天 The Empress",
  "the-legend-of-mi-yue": "ミーユエ 王朝を照らす月",
};

const SUIKODEN_KEYWORDS = {
  "wu-yong": "水滸伝 呉用",
  "lin-chong": "水滸伝 林冲",
  "lu-zhishen": "水滸伝 魯智深",
  "wu-song": "水滸伝 武松",
  "yang-zhi": "水滸伝 楊志",
  "li-kui": "水滸伝 李逵",
  "yan-qing": "水滸伝 燕青",
};

// 故事成語は1語だけの本が少ないので、もとになった話や出典で探す
const IDIOM_KEYWORDS = {
  "gashin-shotan": "呉越 臥薪嘗胆",
  "goetsu-doshu": "孫子の兵法",
  "kanpo-no-majiwari": "管仲",
  "shuchi-nikurin": "封神演義 紂王",
  "kuchibiru-horobite-ha-samushi": "春秋左氏伝",
  "sansha-wo-sakeru": "重耳 晋文公",
  "sojo-no-jin": "春秋左氏伝",
  "kanae-no-keicho-wo-tou": "春秋左氏伝",
  "shokushi-ga-ugoku": "春秋左氏伝",
  "yamai-koko-ni-iru": "春秋左氏伝",
  "kanpeki": "藺相如",
  "gojippo-hyappo": "孟子",
  "mujun": "韓非子",
  "kiyu": "列子",
  "gyofu-no-ri": "戦国策",
  "dasoku": "戦国策",
  "josho": "孟子",
  "keiko-gyugo": "蘇秦 張儀",
  "kai-yori-hajimeyo": "戦国策",
  "keimei-kuto": "孟嘗君",
  "funkei-no-majiwari": "藺相如",
  "bojaku-bujin": "荊軻 史記",
  "shimen-soka": "項羽と劉邦",
  "haisui-no-jin": "韓信",
  "hafu-chinshu": "項羽と劉邦",
  "saiou-ga-uma": "淮南子",
  "kokushi-muso": "韓信",
  "hyakubun-wa-ikken-ni-shikazu": "漢書",
  "koketsu-ni-irazunba-koji-wo-ezu": "班超",
  "sakinzureba-hito-wo-seisu": "項羽と劉邦",
  "komon-no-kai": "項羽と劉邦 鴻門の会",
  "kendo-chorai": "項羽と劉邦",
  "yaro-jidai": "史記 列伝",
  "sanko-no-rei": "諸葛亮 劉備",
  "naite-bashoku-wo-kiru": "諸葛亮",
  "hiniku-no-tan": "劉備 三国志",
  "hakubi": "三国志 正史",
  "suigyo-no-majiwari": "諸葛亮 劉備",
  "goka-no-amo": "呂蒙 三国志",
  "keiroku": "曹操",
  "shichiho-no-sai": "曹植",
  "kikyu-sonbo-no-toki": "諸葛亮 出師の表",
  "shiseru-komei": "諸葛亮 司馬懿",
  "keisetsu-no-ko": "蒙求",
  "hachiku-no-ikioi": "西晋 三国志",
  "suiko": "唐詩",
  "hakuhatsu-sanzenjo": "李白 漢詩",
};

const lookup = (table, key) => (key && Object.hasOwn(table, key) ? table[key] : undefined);

// pathname は usePathname() の値（日本語はURLエンコードされていることがある）
export function amazonKeywordFor(pathname) {
  const [first, second, third] = (pathname || "/")
    .split("/")
    .filter(Boolean)
    .map((p) => {
      try {
        return decodeURIComponent(p);
      } catch {
        return p;
      }
    });
  const section = lookup(PAGE_KEYWORDS, first) || DEFAULT_KEYWORD;
  if (first === "events" && second) {
    const [era, id] = second.split("--");
    return lookup(lookup(EVENT_KEYWORDS, era) || {}, id) || lookup(ERA_KEYWORDS, era) || DEFAULT_KEYWORD;
  }
  if (first === "people" && third) return lookup(PERSON_KEYWORDS, third) || third;
  if (first === "people" || first === "eras") return lookup(ERA_KEYWORDS, second) || section;
  if (first === "dramas") return lookup(DRAMA_KEYWORDS, second) || section;
  if (first === "suikoden") return lookup(SUIKODEN_KEYWORDS, second) || section;
  if (first === "idioms") return lookup(IDIOM_KEYWORDS, second) || section;
  return section;
}
