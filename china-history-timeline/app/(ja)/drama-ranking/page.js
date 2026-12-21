import Link from "next/link";
import { COLORS, SITE_NAME, stripRuby, buildOpenGraph, buildTwitter, buildAmazonUrl } from "@/lib/data";
import { getDramaTimeline } from "@/lib/dramaTimeline";
import { DOUBAN, DOUBAN_CHECKED_AT } from "@/lib/dramaRanking";
import { BackToTopButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";
import { PageJsonLd } from "@/components/JsonLd";
import { DramaRanking } from "@/components/DramaRanking";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";
import { NextReads } from "@/components/NextReads";

// ドラマ年表の作品に、豆瓣の評価数・評点をつなげる。豆瓣のデータがない作品はランキングに出さない
function buildItems() {
  const items = getDramaTimeline().groups.flatMap(({ era, works }) =>
    works
      .map((w) => {
        const original = stripRuby(w.original);
        const db = DOUBAN[original];
        if (!db) return null;
        const lead = w.drama?.characters[0];
        const product = w.products?.[0];
        return {
          key: w.drama?.slug || w.en,
          title: w.title,
          original,
          year: w.year,
          eraName: era.name,
          when: w.when,
          who: w.who || `主人公：${lead.role}${lead.type !== "fictional" && lead.realName ? `（モデルは${lead.realName}）` : ""}`,
          lead: w.lead,
          score: w.score,
          rating: db.rating,
          votes: db.votes,
          doubanUrl: `https://movie.douban.com/subject/${db.id}/`,
          detailHref: w.drama ? `/dramas/${w.drama.slug}` : null,
          product: product
            ? { href: buildAmazonUrl(product.asin), image: product.image, label: `${product.label}をAmazonで見る`, alt: `『${stripRuby(w.title)}』${product.label}のパッケージ画像` }
            : null,
        };
      })
      .filter(Boolean)
  );
  // 原題の書き間違いで豆瓣のデータが使われずに消えるのを、ビルド時に見つける
  const used = new Set(items.map((i) => i.original));
  const unused = Object.keys(DOUBAN).filter((k) => !used.has(k));
  if (unused.length) throw new Error(`ドラマ年表にない原題の豆瓣データがあります: ${unused.join("、")}`);
  return items;
}

const ITEMS = buildItems();
const byVotes = [...ITEMS].sort((a, b) => b.votes - a.votes);
const byRating = [...ITEMS].sort((a, b) => b.rating - a.rating || b.votes - a.votes);
const faithful = ITEMS.filter((i) => i.score >= 4).sort((a, b) => b.rating - a.rating);
const t = (i) => `『${stripRuby(i.title)}』`;
const man = (n) => `約${Math.round(n / 10000)}万人`;

const title = `中国時代劇ドラマ人気ランキング${ITEMS.length}作｜中国での評価数と評点・史実度つき`;
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  `中国の歴史ドラマ${ITEMS.length}作を、中国最大のレビューサイト「豆瓣」で評価した人の数（人気）と評点で順位づけ。1位は${t(byVotes[0])}、評点トップは${t(byRating[0])}。史実度や日本で見られるDVDもあわせて紹介します。`;

export const metadata = {
  title,
  description,
  alternates: { canonical: "/drama-ranking" },
  openGraph: buildOpenGraph({ title: fullTitle, description, path: "/drama-ranking", image: { title: "中国時代劇ドラマ人気ランキング", subtitle: "中国での評価数と評点・史実度つき" } }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

const FAQ = [
  {
    q: "中国で一番人気の時代劇ドラマは？",
    a: `中国のレビューサイト豆瓣で評価した人の数が最も多いのは${t(byVotes[0])}（${man(byVotes[0].votes)}）で、${t(byVotes[1])}（${man(byVotes[1].votes)}）、${t(byVotes[2])}（${man(byVotes[2].votes)}）が続きます。`,
  },
  {
    q: "評価が最も高い中国時代劇ドラマは？",
    a: `豆瓣の評点（10点満点）が最も高いのは${t(byRating[0])}の${byRating[0].rating.toFixed(1)}点で、${t(byRating[1])}の${byRating[1].rating.toFixed(1)}点が続きます。`,
  },
  {
    q: "史実に忠実で評価も高いドラマは？",
    a: `当サイトの史実度が★4の作品では、${faithful.slice(0, 3).map((i) => `${t(i)}（${i.rating.toFixed(1)}点）`).join("、")}が高く評価されています。`,
  },
];

function formatDate(ymd) {
  const [y, m, d] = ymd.split("-").map(Number);
  return `${y}年${m}月${d}日`;
}

const pStyle = { fontSize: 14, lineHeight: 1.95, color: COLORS.ink, marginBottom: 14 };
const h2Style = { fontFamily: "var(--font-serif), serif", fontSize: 19, fontWeight: 900, color: COLORS.ink, marginTop: 30, marginBottom: 10 };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };

function Picks({ heading, list, value }) {
  return (
    <div style={{ flex: "1 1 200px" }}>
      <div style={{ fontFamily: "var(--font-serif), serif", fontSize: 13, fontWeight: 700, color: COLORS.vermilion, marginBottom: 4 }}>{heading}</div>
      <ol style={{ fontSize: 13, lineHeight: 1.9, color: COLORS.ink, paddingLeft: "1.4em", listStyle: "decimal" }}>
        {list.map((i) => (
          <li key={i.key}>
            <a href={`#rank-${i.key}`} style={linkStyle}>
              <RubyText text={stripRuby(i.title)} />
            </a>
            <span style={{ fontSize: 11.5, color: COLORS.inkSoft }}>（{value(i)}）</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function DramaRankingPage() {
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <PageJsonLd path="/drama-ranking" title={title} description={description} breadcrumbName="中国時代劇ドラマ人気ランキング" faq={FAQ} />
      <div className="max-w-3xl mx-auto px-5 py-10">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <BackToTopButton />
          <Link href="/dramas" style={{ color: COLORS.vermilion, fontSize: 13 }}>
            ドラマ年表へ →
          </Link>
        </div>

        <h1 className="mt-6" style={{ fontFamily: "var(--font-serif), serif", fontSize: 24, fontWeight: 900, color: COLORS.ink, lineHeight: 1.6 }}>
          中国時代劇ドラマ人気ランキング
        </h1>
        <ArticleDates path="/drama-ranking" />
        <p style={{ ...pStyle, marginTop: 10 }}>
          中国の歴史ドラマ{ITEMS.length}作を、中国最大のレビューサイト「豆瓣（ドウバン）」で作品を評価した人の数が多い順に並べました。評価した人の数は、どれだけ多くの人に見られたかの目安になります。
          {t(byVotes[0])}（{man(byVotes[0].votes)}）と{t(byVotes[1])}（{man(byVotes[1].votes)}）がほぼ並んで首位を争い、{t(byVotes[2])}、{t(byVotes[3])}が続きます。評点（10点満点）の順にも並べ替えられます。
        </p>

        <div className="flex flex-wrap gap-4 px-4 py-3" style={{ backgroundColor: "#FFFDF7", border: "1px solid #DCD3B8", marginBottom: 14 }}>
          <Picks heading="人気（評価数）TOP5" list={byVotes.slice(0, 5)} value={(i) => man(i.votes)} />
          <Picks heading="評点TOP5" list={byRating.slice(0, 5)} value={(i) => `${i.rating.toFixed(1)}点`} />
        </div>

        <InArticleAd />

        <h2 style={h2Style}>人気と評価の傾向</h2>
        <p style={pStyle}>
          評価した人の数が多いのは、2010年代後半からネット配信で大ヒットした宮廷ドラマや恋愛時代劇です。一方、評点が高いのは{t(byRating[0])}や{t(byRating[1])}のような、歴史をじっくり描いた重厚な作品に多く見られます。
          当サイトの史実度が★4の作品では、{faithful.slice(0, 3).map(t).join("・")}がいずれも9点台。史実に近い作品ほど見る人は限られますが、見た人の満足度は高い傾向があります。
        </p>

        <h2 style={h2Style}>ランキング（{ITEMS.length}作）</h2>
        <p style={{ fontSize: 12, lineHeight: 1.85, color: COLORS.inkSoft, marginBottom: 12 }}>
          評価数・評点は豆瓣の作品ページの値で、{formatDate(DOUBAN_CHECKED_AT)}時点の概数です。豆瓣では作品を見た人が5段階で評価し、それを10点満点に換算して評点を出しています。史実度（★1〜5）は当サイトの目安です。豆瓣の作品が特定できなかった『恕の人 -孔子伝-』は除いています。
          <br />
          <span style={{ fontSize: 10.5 }}>※ 商品画像のリンクはAmazonアソシエイトによるアフィリエイト広告です。価格・在庫はリンク先でご確認ください。</span>
        </p>
        <DramaRanking items={ITEMS} />

        <h2 style={h2Style}>よくある質問</h2>
        <dl>
          {FAQ.map((f) => (
            <div key={f.q} style={{ marginBottom: 12 }}>
              <dt style={{ fontSize: 14, fontWeight: 700, color: COLORS.ink }}>Q. {f.q}</dt>
              <dd style={{ fontSize: 13.5, lineHeight: 1.9, color: COLORS.inkSoft, marginTop: 2 }}>A. {f.a}</dd>
            </div>
          ))}
        </dl>

        <p style={{ ...pStyle, marginTop: 20 }}>
          作品が描く時代の順に見たいときは
          <Link href="/dramas" style={linkStyle}>
            中国時代劇ドラマ年表
          </Link>
          を、映画は
          <Link href="/history-movies" style={linkStyle}>
            中国歴史映画おすすめ
          </Link>
          をどうぞ。
        </p>

        <NextReads path="/drama-ranking" />

        <ArticleEndMatter path="/drama-ranking" />


        <ArticleEndAd />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
