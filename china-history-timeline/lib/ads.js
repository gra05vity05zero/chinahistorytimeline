// A8.netのバナー広告の設定。バナーの定義と、ページの種類ごとに出すバナーをこのファイルにまとめる。
//
// ■ A8のタグの貼り方
// A8の管理画面で発行した広告タグ（<a href="..."><img ... src="..."></a><img ... src="...0.gif?...">）から、
// 次の値を写して下の A8_BANNERS に入れる。href・imgSrc・gifSrc のどれかが空のバナーは表示しない。
//   href   … <a href="https://px.a8.net/svt/ejp?a8mat=...">          のURL
//   imgSrc … バナー画像 <img src="https://www??.a8.net/svt/bgt?...">  のURL
//   gifSrc … 計測用の1x1画像 <img src="https://www??.a8.net/0.gif?a8mat=..."> のURL（必ず入れる）
//   width / height … バナー画像の width・height
//   alt    … 画像の説明（例：「〇〇の広告バナー」）

export const A8_BANNERS = {
  // ---- ページの種類ごとに出すバナー（PAGE_TYPE_ADS で使う） ----

  // ドラマのページ：動画配信サービス
  videoStreaming: {
    alt: "",
    href: "", // 【動画配信のバナー：A8のタグを貼る】
    imgSrc: "",
    gifSrc: "",
    width: "300",
    height: "250",
  },
  // ドラマ以外のページ：中国語学習
  chineseLesson: {
    alt: "",
    href: "", // 【中国語学習のバナー：A8のタグを貼る】
    imgSrc: "",
    gifSrc: "",
    width: "300",
    height: "250",
  },
  // ドラマ以外のページ：中国旅行
  chinaTravel: {
    alt: "",
    href: "", // 【中国旅行のバナー：A8のタグを貼る】
    imgSrc: "",
    gifSrc: "",
    width: "300",
    height: "250",
  },

  // ---- 記事の内容に合わせて、本文の最後に個別に置くバナー（A8AdBlock の ad にキーを指定する） ----

  // 書籍・古典の内容に添える：AmazonのオーディオブックAudible
  audible: {
    alt: "Amazonのオーディオブック Audible の広告バナー",
    href: "https://px.a8.net/svt/ejp?a8mat=4BEL1P+45FTMA+5TB0+5ZMCH",
    imgSrc: "https://www24.a8.net/svt/bgt?aid=261020941251&wid=001&eno=01&mid=s00000027126001006000&mc=1",
    gifSrc: "https://www12.a8.net/0.gif?a8mat=4BEL1P+45FTMA+5TB0+5ZMCH",
    width: "300",
    height: "250",
  },
  // 史跡・都市・世界遺産の内容に添える：アゴダ（航空券）
  agoda: {
    alt: "アゴダの航空券予約の広告バナー",
    href: "https://px.a8.net/svt/ejp?a8mat=4BEK9L+59BV5E+4X1W+NU729",
    imgSrc: "https://www24.a8.net/svt/bgt?aid=261019929318&wid=001&eno=01&mid=s00000022946004004000&mc=1",
    gifSrc: "https://www19.a8.net/0.gif?a8mat=4BEK9L+59BV5E+4X1W+NU729",
    width: "300",
    height: "250",
  },
  // 出来事に関連する建造物・国宝の下に添える：トラベルウエスト（海外ツアー）
  travelWest: {
    alt: "トラベルウエストの海外ツアーの広告バナー",
    href: "https://px.a8.net/svt/ejp?a8mat=4BA6D9+BE7OKY+4R2M+TSQTT",
    imgSrc: "https://www24.a8.net/svt/bgt?aid=260815293689&wid=001&eno=01&mid=s00000022171005005000&mc=1",
    gifSrc: "https://www16.a8.net/0.gif?a8mat=4BA6D9+BE7OKY+4R2M+TSQTT",
    width: "300",
    height: "250",
  },
};

// ページの種類ごとに、本文の最後〜フッターの前に出すバナー（A8_BANNERS のキー、上から順に並べる）。
// 導入文の直後（目次の前）にはA8のバナーを置かない
export const PAGE_TYPE_ADS = {
  dramas: ["videoStreaming"], // /dramas と /dramas/*
  eras: ["chineseLesson", "chinaTravel"], // /eras と /eras/*
  people: ["chineseLesson", "chinaTravel"], // /people と /people/*
  events: ["chineseLesson", "chinaTravel"], // /events/*
  articles: ["chineseLesson", "chinaTravel"], // /articles と記事ページ（lib/articleMeta.js にあるページ）
  other: ["chineseLesson", "chinaTravel"], // それ以外（トップ・年表・検索など）
};

const matches = (pathname, base) => pathname === base || pathname.startsWith(`${base}/`);

// パスからページの種類を決める。articlePaths は記事ページのパスの一覧（lib/articleMeta.js のキー）
export function getPageType(pathname, articlePaths = []) {
  if (matches(pathname, "/dramas")) return "dramas";
  if (matches(pathname, "/eras")) return "eras";
  if (matches(pathname, "/people")) return "people";
  if (matches(pathname, "/events")) return "events";
  if (pathname === "/articles" || articlePaths.includes(pathname)) return "articles";
  return "other";
}

// キーからバナーの定義を返す。タグがまだ貼られていない（href・imgSrc・gifSrc のどれかが空の）ものは null
export function getA8Banner(key) {
  const banner = A8_BANNERS[key];
  if (!banner || !banner.href || !banner.imgSrc || !banner.gifSrc) return null;
  return banner;
}
