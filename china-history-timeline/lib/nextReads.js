// 特集ページの本文末（よくある疑問のすぐ後）に出す「次に読む」の行き先。キーはページのパス。
// GA4 で、検索から来た人の多くが1ページで離脱していた入口ページ（2026-12 時点）に置く。
// 行き先は、その記事を読み終えた人が次に気になりそうなページを選び、note には「なぜ読むと面白いか」を一言で書く。
import { ICHIMON_QUESTIONS } from "./ichimonQuestions";

export const NEXT_READS = {
  "/sanguo-family-tree": [
    { href: "/sanguo-comparison", title: "魏・呉・蜀の違い", note: "3つの家が建てた国は、どこが強く、どこが弱かったのか" },
    { href: "/sanguo-yanyi", title: "三国志演義と正史の違い", note: "桃園の誓いや孫尚香など、物語で足された部分を知る" },
    { href: "/sanguo-fall", title: "三国はなぜ滅亡した？", note: "後継ぎ争いと司馬氏の台頭が、三国をどう終わらせたか" },
    { href: "/sanguo-battles", title: "三国時代の合戦マップ", note: "系図の人物たちが戦った場所を地図で見る" },
    { href: "/people/sanguo/曹植", title: "曹植とは？", note: "兄の曹丕と後継ぎを争った詩人と「七歩の詩」" },
  ],
  "/five-hegemons-seven-states": [
    { href: "/chunqiu-zhanguo-battles", title: "春秋・戦国時代 合戦マップ", note: "覇者と七雄の戦いが、地図のどこで起きたか" },
    { href: "/kingdom", title: "漫画『キングダム』と史実", note: "七雄の最後の争いを描く作品の、どこまでが本当か" },
    { href: "/hundred-schools", title: "諸子百家とは？", note: "七雄が競って招いた思想家たちは、何を説いたのか" },
    { href: "/idioms", title: "中国史から生まれた故事成語", note: "「完璧」「矛盾」「漁夫の利」など、この時代の話が多い" },
    { href: "/ichimon-itto", title: "中国史 一問一答", note: `五覇と七雄を覚えたら、テストによく出る${ICHIMON_QUESTIONS.length}問で確認` },
  ],
  "/northern-peoples": [
    { href: "/great-wall", title: "万里の長城", note: "北方民族に備えて、歴代の王朝が築きつづけた壁の歴史" },
    { href: "/dynasty-territory-map", title: "王朝の領土の変遷マップ", note: "北方民族の国と中国の王朝の範囲を、時代ごとの地図で見くらべる" },
    { href: "/song-fall", title: "宋はなぜ滅亡した？", note: "遼・西夏・金・モンゴルと向き合いつづけた王朝の結末" },
    { href: "/people/yuan/チンギス・ハン", title: "チンギス・ハンとは？", note: "草原を統一し、世界帝国の土台を築いたテムジンの生涯" },
    { href: "/ichimon-itto", title: "中国史 一問一答", note: `民族と国の組み合わせを覚えたら、テストによく出る${ICHIMON_QUESTIONS.length}問で確認` },
  ],
  "/rebellions": [
    { href: "/ichimon-itto", title: "中国史 一問一答", note: `反乱の名前と王朝を覚えたら、テストによく出る${ICHIMON_QUESTIONS.length}問で確認` },
    { href: "/tang-fall", title: "唐はなぜ滅亡したのか？", note: "安史の乱から黄巣の乱まで、大帝国が崩れていく150年" },
    { href: "/qing-fall", title: "清はなぜ滅亡した？", note: "太平天国と義和団のあと、最後の王朝はどう終わったのか" },
    { href: "/tyrants", title: "中国の暴君・暗君ランキング", note: "反乱を招いた皇帝たちは、何をしてしまったのか" },
    { href: "/year-mnemonics", title: "中国史 年号ゴロ合わせ集", note: "大事な年号を語呂で覚える" },
  ],
  "/harem-ranks": [
    { href: "/dramas/yanxi-palace", title: "『瓔珞〈エイラク〉』は史実？", note: "宮女から皇貴妃にまで上りつめた令妃の実話と、ドラマとの違い" },
    { href: "/dramas/ruyis-royal-love-in-the-palace", title: "『如懿伝』は史実？", note: "乾隆帝の継皇后はなぜ「廃后」同然の扱いを受けたのか" },
    { href: "/eunuchs", title: "宦官とは？", note: "後宮を支えた去勢された役人たち。王朝を傾けた宦官も" },
    { href: "/women-rulers", title: "中国の女帝と三大悪女", note: "後宮から国の頂点に立った呂后・武則天・西太后" },
    { href: "/kusuriya", title: "『薬屋のひとりごと』のモデルの時代", note: "上級妃・毒見・花街を、唐の後宮の史実で読み解く" },
  ],
  "/kusuriya": [
    { href: "/harem-ranks", title: "後宮の位（妃の階級）一覧", note: "貴妃・淑妃・徳妃・賢妃は本当はどんな位だったのか" },
    { href: "/eunuchs", title: "宦官とは？", note: "壬氏が名乗る「宦官」の実像と、権力を握った有名な宦官" },
    { href: "/people/tang/楊貴妃", title: "楊貴妃とは？", note: "唐の後宮で皇帝の寵愛を一身に受けた女性の生涯と最期" },
    { href: "/eras/tang", title: "唐はどんな時代？", note: "作品の雰囲気のもとになった、国際色豊かな唐の約290年" },
    { href: "/four-beauties", title: "中国四大美女", note: "西施・王昭君・貂蝉・楊貴妃、それぞれの伝説と史実" },
  ],
  "/suikoden": [
    { href: "/people/northernsong/宋江", title: "史実の宋江", note: "『水滸伝』の主人公は実在した？ 記録に残る反乱の姿" },
    { href: "/people/northernsong/徽宗", title: "徽宗とは？", note: "好漢たちの敵役・高俅を重用した、芸術の天才皇帝" },
    { href: "/events/northernsong--5", title: "靖康の変", note: "物語の数年後、北宋は金に攻められて滅亡する" },
    { href: "/four-great-novels", title: "中国の四大名著", note: "『三国志演義』『西遊記』『紅楼夢』と並べて読む" },
    { href: "/yangjiajiang", title: "楊家将とは？", note: "梁山泊の楊志の祖先、楊業一族の宋と遼の戦い" },
  ],
  "/drama-ranking": [
    { href: "/dramas", title: "中国時代劇ドラマ年表", note: "ランキングの作品を時代順に並べると、歴史の流れがつかめる" },
    { href: "/dramas/yanxi-palace", title: "『瓔珞〈エイラク〉』は史実？", note: "人気作の主人公のモデル・令妃は、宮女から皇貴妃になった" },
    { href: "/harem-ranks", title: "後宮の位一覧", note: "皇后・皇貴妃・貴妃・嬪…ドラマの位の上下がひと目でわかる" },
    { href: "/history-movies", title: "中国歴史映画おすすめ27選", note: "ドラマの次は映画で。時代順に史実との違いつき" },
    { href: "/history-manga", title: "中国史の歴史漫画おすすめ21選", note: "キングダムほか、時代順に史実との違いを解説" },
  ],
  "/mnemonics": [
    { href: "/ichimon-itto", title: "中国史 一問一答", note: `覚えた王朝の順番を、テストによく出る${ICHIMON_QUESTIONS.length}問で確認` },
    { href: "/year-mnemonics", title: "中国史 年号ゴロ合わせ集", note: "王朝の順番の次は、大事な年号を語呂で覚える" },
    { href: "/china-japan-eras", title: "唐の時代、日本は何時代？", note: "中国の王朝と日本の時代の対応を早見表で" },
    { href: "/printable-timeline", title: "印刷できる中国史年表", note: "A4一枚に王朝の流れをまとめた無料の年表" },
    { href: "/quiz", title: "中国史クイズ", note: "王朝の順番・年号・出来事を4択で確認" },
  ],
  "/tyrants": [
    { href: "/great-rulers", title: "中国の名君ランキングTOP10", note: "暴君の反対側。唐の太宗・康熙帝らは何がすごかったのか" },
    { href: "/people/shang/紂王", title: "紂王とは？", note: "「酒池肉林」の暴君伝説は、どこまで本当なのか" },
    { href: "/women-rulers", title: "中国の女帝と三大悪女", note: "呂后・武則天・西太后は本当に「悪女」だったのか" },
    { href: "/eunuchs", title: "宦官とは？", note: "暗君の陰で国を動かした「九千歳」魏忠賢たち" },
    { href: "/funny-episodes", title: "中国史の笑えるエピソード", note: "皇帝たちのちょっと信じられない逸話集" },
  ],
  "/kingdom": [
    { href: "/people/zhanguo/李信", title: "李信とは？", note: "主人公「信」のモデルになった秦の将軍の、史実の戦歴" },
    { href: "/people/qin/始皇帝", title: "始皇帝とは？", note: "嬴政は天下統一のあと、どんな皇帝になったのか" },
    { href: "/chunqiu-zhanguo-battles", title: "春秋・戦国時代 合戦マップ", note: "作品に出てくる戦いが、地図のどこで起きたか" },
    { href: "/qin-fall", title: "秦はなぜ滅亡したのか？", note: "統一からわずか15年で滅びた5つの理由" },
    { href: "/hundred-schools", title: "諸子百家とは？", note: "李斯や韓非子の法家など、戦国の思想家たち" },
  ],
  "/history-movies": [
    { href: "/drama-ranking", title: "中国時代劇ドラマ人気ランキング", note: "映画の次は長編ドラマで。中国での評価と史実度つき" },
    { href: "/history-manga", title: "中国史の歴史漫画おすすめ21選", note: "時代順に、史実との違いを解説" },
    { href: "/four-great-novels", title: "中国の四大名著", note: "映画になった『三国志』『西遊記』の原作を知る" },
    { href: "/history-books", title: "中国の歴史書とは？", note: "映画のもとになった史記・三国志などの史書" },
    { href: "/timeline", title: "中国史年表", note: "観た作品が、中国史のどこにあたるかを年表で" },
  ],
};
