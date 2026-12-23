// このファイルには「軽量な」定数・ヘルパーだけを置く。
// lib/data.js の年表データ（ERAS、約250行超の全イベント本文）と分離することで、
// クライアントコンポーネント（Shared.jsx、EventDetail.jsx、Search.jsxなど）が
// 色やstripRubyのようなちょっとした値のためだけに全イベントデータを
// JSバンドルへ引き込んでしまう事態を防いでいる。

// ---- サイト基本情報 ---------------------------------------------------
export const SITE_URL = "https://chinahistorytimeline.com";
export const SITE_NAME = "中国五千年史";
export const SITE_DESCRIPTION =
  "中国史（中国の歴史）を年表でたどるサイト。新石器時代から中華人民共和国まで、24王朝・約150の出来事を年代順に解説します。王朝の覚え方や人物一覧、故事成語、兵馬俑・万里の長城といった雑学もあわせて掲載。";

// Next.jsはopenGraph/twitterをページ単位で完全に上書きする（親と深いマージをしない）ため、
// 各ページで欠落フィールド（type, siteName, card, image等）が出ないよう共通ヘルパーで組み立てる。
//
// OGP画像は /og ルート（app/og/route.js）でページごとにタイトル入りの画像を生成する。
// トップページはサイト名入りの共通画像（TOP_OG_IMAGE）を使う。以前は app/(ja)/opengraph-image.js を
// /opengraph-image で参照していたが、ルートグループ内のため実際のURLにハッシュが付き404になっていた。
// image: { title, subtitle, kicker, seal } で画像の文言を指定できる。省略時は
// title から「 | 中国五千年史」を除き、「？」の後ろをサブタイトルに回して使う。
const TOP_OG_IMAGE = { title: SITE_NAME, subtitle: "文明の黎明から現代までの年表", seal: "史" };

export function buildOgImageUrl({ title, image = {} }) {
  let main = image.title ?? title.replace(new RegExp(`\\s*\\|\\s*${SITE_NAME}$`), "");
  let subtitle = image.subtitle ?? "";
  const q = main.indexOf("？");
  if (!image.title && q > 0 && q < main.length - 1) {
    subtitle = main.slice(q + 1);
    main = main.slice(0, q + 1);
  }
  const params = new URLSearchParams({ t: main });
  if (subtitle) params.set("s", subtitle);
  if (image.kicker) params.set("k", image.kicker);
  if (image.seal) params.set("m", image.seal);
  return `/og?${params.toString()}`;
}

export function buildOpenGraph({ title, description, path, type = "website", image }) {
  const url = buildOgImageUrl({ title, image: path === "/" ? { ...TOP_OG_IMAGE, ...image } : image });
  return {
    type,
    locale: "ja_JP",
    url: path,
    siteName: SITE_NAME,
    title,
    description,
    images: [{ url, width: 1200, height: 630, alt: title }],
  };
}

// twitter:image を省略するとXは og:image を使うため、画像はOGP側だけで指定する
export function buildTwitter({ title, description }) {
  return {
    card: "summary_large_image",
    title,
    description,
  };
}

// ---- デザイントークン ------------------------------------------------
// paper: 経年した絹布のような生成り色 / ink: 墨の黒
// vermilion: 印章の朱 / gold: 詔勅の金 / jade: 玉の緑（文化イベント用アクセント）
export const COLORS = {
  paper: "#EDE6D3",
  paperDeep: "#E4DBC4",
  ink: "#211D18",
  inkSoft: "#4A443B",
  vermilion: "#A6332A",
  vermilionSoft: "#A8453A",
  gold: "#A9822F",
  jade: "#3E5C4E",
  mist: "#B9AD90",
  // 文字専用。gold・mist は淡いので罫線や図に使い、文字には背景との明暗比4.5以上のこちらを使う
  goldText: "#785816",
  note: "#665D48",
};

export const CATEGORY_STYLE = {
  王朝: { color: COLORS.goldText, label: "王朝" },
  戦争: { color: COLORS.vermilion, label: "戦争・動乱" },
  文化: { color: COLORS.jade, label: "文化" },
  対外: { color: COLORS.inkSoft, label: "対外関係" },
};

// ---- アフィリエイト設定 ------------------------------------------------
// Amazonアソシエイトのトラッキングタグ（例: "yourid-22"）をここに設定する。
// 個々の作品にはASINを指定すれば自動でリンクが組み立てられる。
export const AMAZON_ASSOCIATE_TAG = "gra05vity05-22";

export function buildAmazonUrl(asin) {
  if (!asin) return null;
  return `https://www.amazon.co.jp/dp/${asin}?tag=${AMAZON_ASSOCIATE_TAG}`;
}

// mediaオブジェクトから実際に開くURLを解決する（関連作品＝Amazonアソシエイトのみ）
export function resolveMediaUrl(med) {
  if (med.url) return med.url;
  if (med.asin) return buildAmazonUrl(med.asin);
  return null;
}

// A8.netのバナーの設定は lib/ads.js にまとめている

// Wikimedia CommonsのSpecial:FilePathは無指定だと原寸画像（数MB）を返してしまうため、
// widthパラメータを付けてサムネイル版（軽量なリサイズ画像）を取得する
export function wikimediaThumb(url, width = 480) {
  if (!url) return url;
  if (!url.includes("commons.wikimedia.org/wiki/Special:FilePath/")) return url;
  return url.includes("?") ? `${url}&width=${width}` : `${url}?width=${width}`;
}

// ---- Google AdSense 設定 -----------------------------------------------
export const ADSENSE_CLIENT_ID = "ca-pub-4606423913155675";
// 手動広告ユニットのスロットID。未設定（空）の間は広告枠を描画しない（自動広告のみ）
export const ADSENSE_SLOT_TIMELINE = "";
// 記事の導入文の直後に置くレスポンシブ広告（AdSenseの広告ユニット「記事導入文の下」）。
// 自動広告は記事の下の方に入りやすく画面に表示される率が低いため、読まれやすい位置に1枠だけ固定で置く
export const ADSENSE_SLOT_IN_ARTICLE = "3951123689";
// 本文の中ほどの見出しの手前に差し込む記事内広告（広告ユニット「記事の中央」）
export const ADSENSE_SLOT_MID_ARTICLE = "8540268633";
// 本文の最後、関連リンク欄の直前に置くレスポンシブ広告（広告ユニット「記事の下」）
export const ADSENSE_SLOT_ARTICLE_END = "5883060568";

// トップページの「時代から探す」「人物から探す」の上に置くレスポンシブ広告。
// 専用の広告ユニットを作ったら、そのスロットIDに差し替える（今は「記事導入文の下」と同じユニットを使う）
export const ADSENSE_SLOT_HOME = ADSENSE_SLOT_IN_ARTICLE;

// ---- Google Analytics（GA4）設定 ---------------------------------------
export const GA_MEASUREMENT_ID = "G-GRELCCWWNV";

// ルビ記法 {{漢字|ふりがな}} を除去し、素のテキストを返す（メタデータ用）
export function stripRuby(text) {
  if (!text) return text;
  // 本文の人名自動リンク（lib/autoLinkPeople.js）のリンク記法 ⟦href⟧中身⟦/⟧ も中身だけにする
  return text.replace(/⟦[^⟧]+⟧(.*?)⟦\/⟧/g, "$1").replace(/\{\{(.+?)\|(.+?)\}\}/g, "$1");
}

// 出来事データの年表記（"c. 2070 BC"・"356 BC"・"AD 23"・"4世紀 BC"・"630s"・"755-763"）を、
// 年表の milestones と同じ「前2070頃」「前356」「23」「前4世紀」「630年代」「755〜763」の形にそろえて表示する
export function displayEventYear(year) {
  const str = String(year).trim();
  const approx = /^c\.\s*/.test(str);
  const bc = /\s*BC$/.test(str);
  const core = str
    .replace(/^c\.\s*/, "")
    .replace(/\s*(BC|AD)$/, "")
    .replace(/^AD\s*/, "")
    .replace(/^(\d+)-(\d+)$/, "$1〜$2")
    .replace(/^(\d+)s$/, "$1年代");
  return `${bc ? "前" : ""}${core}${approx ? "頃" : ""}`;
}

// 時代の期間表記（"c. 8000 BC – 2070 BC"・"206 BC – 8 AD"・"1949 – 現在"）を「前8000頃 – 前2070」の形で表示する
export function displayPeriod(period) {
  if (!period) return period;
  return String(period)
    .split(/\s+–\s+/)
    .map((part) => (part === "現在" ? part : displayEventYear(part)))
    .join(" – ");
}

// 時代の期間を検索タイトル向けに「618〜907年」「前1600〜前1046年」「前206年〜後8年」「1949年〜」の形にする
export function periodForTitle(period) {
  if (!period) return "";
  const parts = String(period)
    .split(/\s+–\s+/)
    .map((part) => {
      const str = part.trim();
      if (str === "現在") return null;
      return {
        n: str.replace(/^c\.\s*/, "").replace(/\s*(BC|AD)$/, "").replace(/^AD\s*/, ""),
        bc: /\s*BC$/.test(str),
        approx: /^c\.\s*/.test(str),
      };
    });
  const [start, end] = parts;
  if (!start) return "";
  if (!end) return `${start.bc ? "前" : ""}${start.n}年${start.approx ? "頃" : ""}〜`;
  const mixed = start.bc && !end.bc;
  const fmt = (p, withYear) => `${p.bc ? "前" : mixed ? "後" : ""}${p.n}${withYear ? "年" : ""}${p.approx ? "頃" : ""}`;
  // 両端とも同じ紀元で概数でなければ「618〜907年」と前の「年」を省く
  const compact = !mixed && !start.approx && !end.approx;
  return `${fmt(start, !compact)}〜${fmt(end, true)}`;
}

// 時代解説ページの検索タイトルに年号を差し込む（「唐とはどんな時代？」→「唐（618〜907年）とはどんな時代？」）。
// 「三国時代（三国志）とは」のように括弧が直前にあるときは「三国時代（三国志・220〜280年）とは」とまとめる。
// すでに年号を含むタイトル（中華民国など）はそのまま返す。
export function addPeriodToEraTitle(title, period) {
  const years = periodForTitle(period);
  if (!years || /\d{3,4}/.test(title)) return title;
  const m = title.match(/とは|の歴史/);
  if (!m) return title;
  const head = title.slice(0, m.index);
  const tail = title.slice(m.index);
  if (head.endsWith("）")) return `${head.slice(0, -1)}・${years}）${tail}`;
  return `${head}（${years}）${tail}`;
}

// 人物名から個別ページのURLスラッグを作る。
// 「武帝（劉徹）」のような別名付き表記は括弧より前の主要な呼び名だけを使う。
export function personSlug(name) {
  if (!name) return name;
  return stripRuby(name).replace(/[（(].*$/, "").trim();
}

// 人物の説明文の頭に「〇〇とは、」を付け、検索で「〇〇とは」と調べた人に一文目で答える形にする。
// subject は検索される呼び名（seoTitle が「李世民（唐の太宗）とは？…」なら「李世民（唐の太宗）」）。
// 一文目が動詞で終わる説明（「…とされる。」など）は「〇〇とは、…とされる」と不自然になるのでそのまま返す。
export function personSubject(person) {
  const fromSeo = person.seoTitle?.split("とは")[0];
  return fromSeo && fromSeo !== person.seoTitle ? fromSeo : stripRuby(person.name);
}

export function leadWithSubject(subject, text) {
  if (!text || !subject) return text;
  const plain = stripRuby(text);
  if (plain.startsWith(subject)) return text;
  const first = plain.split("。")[0];
  if (/[たるいだすくうむぬぶつ]$/.test(first)) return text;
  return `${subject}とは、${text}`;
}

export const HERITAGE_TYPES = {
  building: { label: "建造物・{{遺跡|いせき}}" },
  artifact: { label: "国宝・出土品" },
  figure: { label: "関連する人物" },
};

// 王朝IDに対応する、検索されやすい通称・別名（人物一覧・出来事一覧ページのタイトルやSEO説明文に使用）
export const ERA_ALIASES = {
  sanguo: "三国志",
  zhanguo: "戦国時代",
  chunqiu: "春秋時代",
  sixteenkingdoms: "{{五胡十六国|ごこじゅうろっこく}}時代",
  nanbei: "南北朝時代",
  wudai: "五代十国時代",
};
