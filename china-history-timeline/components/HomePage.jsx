// トップページ（/）。中国史を学ぶための総合案内（入口）。狙う検索語は「中国史 わかりやすく」「中国の歴史」。
// 「中国史年表」の役割は /timeline（全24時代・全出来事の完全年表）に任せ、ここには出来事ページへのリンクを置かない。
// 時代は時代ページ（/eras/<id>）、人物は人物ページへのリンクだけを並べる。
//
// サーバーコンポーネントなので、年表データ（lib/data.js）はクライアントのJSバンドルに入らない。
import Link from "next/link";
import { ERAS, COLORS, SITE_NAME, ADSENSE_SLOT_TIMELINE, ADSENSE_SLOT_HOME, displayPeriod, getEraFigures, personSlug } from "@/lib/data";
import { ARTICLE_CATEGORIES } from "@/lib/articles";
import { AdSenseSlot } from "@/components/Shared";
import LanguageSwitch from "@/components/en/LanguageSwitch";
import HeroImage from "@/components/HeroImage";
import { RubyText } from "@/components/Ruby";
import { NewsList } from "@/components/NewsList";

const serif = "var(--font-serif), serif";
const cardStyle = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist, textUnderlineOffset: 3 };

// ② 目的別の入口。カード全体が記事一覧ページ（/articles）の該当カテゴリへのリンク。
//   7枚目（作品で楽しむ中国史）は3列表示の3段目中央に置く（.hp-purpose-last）
const PURPOSE_CARDS = ARTICLE_CATEGORIES;

// ⑤ よく読まれている記事。Search Console の過去90日（〜2026年11月）の実測から選定：
//   クリック数上位3件（日中対照年表・故事成語・後宮の位）／表示回数が多く順位改善の余地がある記事（宦官）／
//   主要人物への入口（始皇帝）／独自性の高い合戦地図（春秋・戦国の合戦マップ）
const POPULAR_ARTICLES = [
  { href: "/japan-china-timeline", title: "日本史・中国史 対照年表", desc: "中国の王朝と同じ頃の日本が何時代かがわかる早見表。" },
  { href: "/idioms", title: "中国史から生まれた故事成語", desc: "「{{臥薪嘗胆|がしんしょうたん}}」「{{四面楚歌|しめんそか}}」などの由来になった出来事。" },
  { href: "/harem-ranks", title: "後宮の位（妃の階級）一覧", desc: "{{皇后|こうごう}}・{{皇貴妃|こうきひ}}・{{貴妃|きひ}}の違いを清・唐・漢で比較。" },
  { href: "/eunuchs", title: "{{宦官|かんがん}}とは", desc: "中国史で権力を握った有名な{{宦官|かんがん}}と、力を持った理由。" },
  { href: "/people/qin/始皇帝", title: "{{始皇帝|しこうてい}}とは", desc: "生涯・中国統一・{{兵馬俑|へいばよう}}まで、最初の{{皇帝|こうてい}}を解説。" },
  { href: "/chunqiu-zhanguo-battles", title: "春秋・戦国時代 合戦マップ", desc: "{{秦|しん}}の統一までの約550年を主要な合戦と地図でたどる。" },
];

// 「時代から探す」カードの一言説明（30字以内）。時代ページの導入文は長いので、カード用に短くまとめたもの
const ERA_TAGLINES = {
  neolithic: "黄河・長江の流域で農耕と土器の文化が生まれる",
  xia: "{{禹|う}}が開いたと伝わる、中国最古の王朝",
  shang: "甲骨文字が残る、実在が確かな最古の王朝",
  westernzhou: "「天命」を掲げ、封建制で諸侯を治めた王朝",
  chunqiu: "周の力が衰え、覇者が諸侯を率いた時代",
  zhanguo: "七つの強国が生き残りをかけて争った乱世",
  qin: "{{始皇帝|しこうてい}}が初めて中国を統一した帝国",
  westernhan: "{{劉邦|りゅうほう}}が開き、武帝の代に最盛期を迎えた王朝",
  xin: "{{王莽|おうもう}}が漢を奪って開いた短命の王朝",
  easternhan: "{{劉秀|りゅうしゅう}}が再興した漢。紙が改良される",
  sanguo: "魏・呉・蜀が天下を三分した乱世",
  westernjin: "司馬氏が三国を統一するも、八王の乱で崩れる",
  sixteenkingdoms: "華北に諸国が乱立し、江南に東晋が続いた時代",
  nanbei: "南朝と北朝が並び立った約170年の分裂期",
  sui: "南北を統一し、大運河と科挙を生んだ王朝",
  tang: "長安が国際都市として栄えた大帝国",
  wudai: "五つの短命王朝と十の国が興亡した時代",
  northernsong: "文治主義のもと経済と文化が栄えた王朝",
  southernsong: "江南の{{臨安|りんあん}}に都を移して続いた宋",
  yuan: "モンゴルのクビライが開いた統一王朝",
  ming: "{{朱元璋|しゅげんしょう}}が建て、{{鄭和|ていわ}}の大航海を行った王朝",
  qing: "満州族が建てた、中国最後の統一王朝",
  roc: "辛亥革命で生まれた共和国。内戦と戦争の時代",
  prc: "1949年に建国され、改革開放を経て大国へ",
};

// 「人物から探す」に並べる主要人物（[時代id, 人物ページのslug]）。人物データにいない人は自動で除く
const FEATURED_PEOPLE = [
  ["chunqiu", "孔子"],
  ["qin", "始皇帝"],
  ["qin", "項羽"],
  ["westernhan", "劉邦"],
  ["sanguo", "曹操"],
  ["sanguo", "劉備"],
  ["sanguo", "諸葛亮"],
  ["tang", "唐太宗"],
  ["tang", "武則天"],
  ["tang", "楊貴妃"],
  ["ming", "朱元璋"],
  ["qing", "西太后"],
];

const EVENT_COUNT = ERAS.reduce((n, era) => n + era.events.length, 0);
const ALL_PEOPLE = ERAS.flatMap((era) => getEraFigures(era).filter((p) => p.bio).map((p) => ({ era, p })));

// 人物の説明文の最初の1文（カードでは2行に収まる長さだけ見せる）
function firstSentence(text) {
  const end = text.indexOf("。");
  return end > 0 ? text.slice(0, end + 1) : text;
}

function featuredPeople() {
  return FEATURED_PEOPLE.map(([eraId, slug]) => ALL_PEOPLE.find(({ era, p }) => era.id === eraId && personSlug(p.name) === slug))
    .filter(Boolean)
    .map(({ era, p }) => ({
      href: `/people/${era.id}/${personSlug(p.name)}`,
      name: p.name.replace(/（.*?）$/, ""),
      eraName: era.name,
      desc: firstSentence(p.description || ""),
    }));
}

// 外部から旧アンカー（/#era-qin など）で来た人を、年表ページの同じ時代（/timeline#era-qin）へ移す
const LEGACY_HASH_REDIRECT = `if(location.hash.indexOf("#era-")===0)location.replace("/timeline"+location.hash);`;

// ⑧ 記事一覧：記事一覧ページと同じ7カテゴリで、全記事のタイトルだけを並べる（説明文なし）
function ArticleIndex() {
  return (
    <section aria-labelledby="all-articles" className="max-w-4xl mx-auto px-5 pt-12 pb-12">
      <SectionHeading id="all-articles">記事一覧</SectionHeading>
      <div className="hp-index">
        {ARTICLE_CATEGORIES.map((c) => (
          <div key={c.id}>
            <h3 className="hp-index-title">
              <Link href={`/articles#${c.id}`}>{c.title}</Link>
            </h3>
            <ul>
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>
                    <RubyText text={l.label} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link href="/articles" className="hp-all-articles">
          カテゴリの説明つきで記事一覧を見る<span aria-hidden> →</span>
        </Link>
      </div>
    </section>
  );
}

function SectionHeading({ id, children, sub }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <h2 id={id} style={{ fontFamily: serif, fontSize: 21, fontWeight: 900, color: COLORS.ink, letterSpacing: "0.04em", scrollMarginTop: 16 }}>
        {children}
      </h2>
      {sub && <p style={{ fontSize: 12.5, lineHeight: 1.8, color: COLORS.inkSoft, marginTop: 4 }}>{sub}</p>}
    </div>
  );
}

function PurposeCards() {
  return (
    <section aria-labelledby="purpose" className="max-w-4xl mx-auto px-5 pt-10">
      <SectionHeading id="purpose">目的から探す</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {PURPOSE_CARDS.map((card) => (
          <Link
            key={card.id}
            href={`/articles#${card.id}`}
            className={card.id === "works" ? "hp-purpose hp-purpose-last" : "hp-purpose"}
          >
            <span aria-hidden="true" className="seal-char hp-purpose-seal" data-char={card.seal} />
            <div className="min-w-0 flex flex-col">
              <h3 className="hp-purpose-title">{card.title}</h3>
              <p className="hp-purpose-desc">
                <RubyText text={card.desc} />
              </p>
              <p className="hp-purpose-more">
                記事を見る（{card.links.length}件）<span aria-hidden> →</span>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function PopularArticles() {
  return (
    <section aria-labelledby="popular" className="max-w-4xl mx-auto px-5 pt-10">
      <SectionHeading id="popular">よく読まれている記事</SectionHeading>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {POPULAR_ARTICLES.map((a) => (
          <li key={a.href}>
            <Link href={a.href} className="block h-full hover:shadow-md transition-shadow" style={{ ...cardStyle, padding: "12px 14px", borderLeft: `3px solid ${COLORS.vermilion}` }}>
              <span className="block" style={{ fontFamily: serif, fontSize: 15, fontWeight: 700, color: COLORS.ink, lineHeight: 1.5 }}>
                <RubyText text={a.title} />
              </span>
              <span className="block" style={{ fontSize: 12, lineHeight: 1.7, color: COLORS.inkSoft, marginTop: 4 }}>
                <RubyText text={a.desc} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function EraTiles() {
  return (
    <section aria-labelledby="eras" className="max-w-4xl mx-auto px-5 pt-12">
      <SectionHeading id="eras" sub="新石器時代から中華人民共和国まで。時代名を選ぶと、その時代の流れ・人物・出来事をまとめた解説ページを読めます。">
        時代から探す
      </SectionHeading>
      <ol className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
        {ERAS.map((era) => (
          <li key={era.id} className="min-w-0">
            <Link href={`/eras/${era.id}`} className="hp-tile">
              <span className="hp-tile-name">
                <RubyText text={era.name} />
              </span>
              <span className="hp-tile-period">
                <RubyText text={displayPeriod(era.period)} />
              </span>
              {ERA_TAGLINES[era.id] && (
                <span className="hp-tile-desc">
                  <RubyText text={ERA_TAGLINES[era.id]} />
                </span>
              )}
            </Link>
          </li>
        ))}
      </ol>
      <div className="mt-6 text-center">
        <Link href="/timeline" className="hp-cta">
          全{ERAS.length}時代・{EVENT_COUNT}の出来事を年表で見る<span aria-hidden>&nbsp;→</span>
        </Link>
        <div className="mt-3">
          <Link href="/printable-timeline" style={{ color: COLORS.vermilion, fontSize: 13, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
            A4一枚の印刷できる中国史年表（PDF保存可）
          </Link>
        </div>
      </div>
    </section>
  );
}

function PeopleTiles() {
  const people = featuredPeople();
  return (
    <section aria-labelledby="people" className="max-w-4xl mx-auto px-5 pt-12">
      <SectionHeading id="people" sub="中国史を動かした皇帝・武将・思想家たち。名前を選ぶと、生涯と業績の解説を読めます。">
        人物から探す
      </SectionHeading>
      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
        {people.map((person) => (
          <li key={person.href} className="min-w-0">
            <Link href={person.href} className="hp-tile">
              <span className="hp-tile-name">
                <RubyText text={person.name} />
              </span>
              <span className="hp-tile-period">
                <RubyText text={person.eraName} />
              </span>
              <span className="hp-tile-desc line-clamp-2">
                <RubyText text={person.desc} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 text-center">
        <Link href="/people" className="hp-all-articles">
          人物事典で全{ALL_PEOPLE.length}人を見る<span aria-hidden> →</span>
        </Link>
      </div>
    </section>
  );
}

// セクションの間に置くAdSense広告枠。配信されなかったとき（unfilled）は globals.css の .in-article-ad でラベルごと隠す
function HomeAd() {
  if (!ADSENSE_SLOT_HOME) return null;
  return (
    <div className="in-article-ad max-w-4xl mx-auto px-5 pt-10">
      <div style={{ fontSize: 10.5, color: COLORS.inkSoft, marginBottom: 6, textAlign: "center" }}>広告</div>
      <AdSenseSlot slot={ADSENSE_SLOT_HOME} />
    </div>
  );
}

export default function HomePage({ latestNews = [] }) {
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <script dangerouslySetInnerHTML={{ __html: LEGACY_HASH_REDIRECT }} />
      {/* ① ヒーロー（H1・サイト内検索） */}
      <div className="relative max-w-4xl mx-auto px-5 pt-8 pb-2">
        <div className="absolute" style={{ top: 10, right: 16 }}>
          <LanguageSwitch lang="ja" style={{ fontSize: 13 }} />
        </div>
        <div className="text-center">
          <div style={{ fontFamily: serif, fontSize: 30, lineHeight: 1.35, fontWeight: 900, letterSpacing: "0.1em", color: COLORS.ink }}>{SITE_NAME}</div>
          <div style={{ fontFamily: serif, fontSize: 15, letterSpacing: "0.2em", color: COLORS.vermilion }}>CHINESE HISTORY TIMELINE</div>
          <h1 style={{ fontFamily: serif, fontWeight: 900, color: COLORS.ink, marginTop: 6, lineHeight: 1.35 }}>
            <span className="block" style={{ fontSize: 17, fontWeight: 700 }}>中国史をわかりやすく</span>
            <span className="sr-only"> — </span>
            <span className="block" style={{ fontSize: 17, fontWeight: 700, marginTop: 2 }}>王朝・人物・出来事から学ぶ五千年</span>
          </h1>
          <p className="max-w-xl mx-auto" style={{ fontSize: 13.5, lineHeight: 1.8, color: COLORS.inkSoft, marginTop: 10 }}>
            中国の歴史を、古代から現代まで時代・王朝・人物・出来事から分かりやすく紹介します。
          </p>
          <form action="/search" method="get" role="search" className="max-w-xl mx-auto flex" style={{ marginTop: 14 }}>
            <label htmlFor="home-search" className="sr-only">サイト内検索</label>
            <input
              id="home-search"
              type="search"
              name="q"
              placeholder="時代・人物・出来事を検索"
              className="flex-1 min-w-0 px-4 outline-none"
              style={{ height: 46, backgroundColor: "#fff", border: `1.5px solid ${COLORS.mist}`, borderRight: "none", fontSize: 15, color: COLORS.ink }}
            />
            <button
              type="submit"
              className="shrink-0"
              style={{ height: 46, padding: "0 18px", backgroundColor: COLORS.vermilion, color: "#fff", fontFamily: serif, fontSize: 14, fontWeight: 700 }}
            >
              検索
            </button>
          </form>
        </div>
        <div className="mt-6" style={{ border: `1.5px solid ${COLORS.gold}` }}>
          <HeroImage />
        </div>
      </div>

      {/* ② 目的から探す */}
      <PurposeCards />

      {/* ③ 時代から探す（24時代のカード ＋ 年表ページへのボタン）。直前に広告 */}
      <HomeAd />
      <EraTiles />

      {/* ④ 人物から探す。直前に広告 */}
      <HomeAd />
      <PeopleTiles />

      {/* ⑤ よく読まれている記事 */}
      <PopularArticles />

      {/* ⑦ 考古学・歴史の最新ニュース（最新記事が60日以内のときだけ） */}
      {latestNews.length > 0 && (
        <section aria-labelledby="news" className="max-w-4xl mx-auto px-5 pt-12">
          <div className="flex items-baseline justify-between gap-3">
            <SectionHeading id="news">考古学・歴史の最新ニュース</SectionHeading>
            <Link href="/news" style={{ ...linkStyle, fontSize: 12.5, whiteSpace: "nowrap" }}>
              ニュース一覧 →
            </Link>
          </div>
          <NewsList items={latestNews} compact />
        </section>
      )}

      {/* ⑧ 記事一覧（タイトルだけ）。全特集記事へトップから直接リンクする */}
      <ArticleIndex />

      {ADSENSE_SLOT_TIMELINE && (
        <div className="max-w-2xl mx-auto px-5 pb-16">
          <div style={{ fontSize: 10.5, color: COLORS.inkSoft, marginBottom: 8 }}>広告</div>
          <AdSenseSlot slot={ADSENSE_SLOT_TIMELINE} />
        </div>
      )}
    </div>
  );
}
