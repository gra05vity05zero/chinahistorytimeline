import Link from "next/link";
import { COLORS, SITE_URL, SITE_NAME, stripRuby, displayPeriod, buildOpenGraph, buildTwitter, buildAmazonUrl } from "@/lib/data";
import { getSortedDramas, realPersonHref } from "@/lib/dramas";
import { getDramaTimeline } from "@/lib/dramaTimeline";
import { BackToTopButton, MiscLinksSection } from "@/components/Shared";
import { DramaTimeline } from "@/components/DramaTimeline";
import { bilingualAlternates } from "@/lib/en";

const { groups, total } = getDramaTimeline();

// 「中国ドラマ 時代劇 一覧」「〜を歴史順に並べる」「〜 実話」でも探されるため、「一覧」「実話」もタイトルに入れる
const title = `中国時代劇ドラマ年表・一覧｜歴史ドラマ${total}作を時代順に（実話か・史実度つき）`;
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  `春秋戦国から清の末まで、中国時代劇ドラマ${total}作を描かれる時代の順（歴史順）に並べた年表・一覧。どの時代の誰の話か、実話か（主役は実在の人物か）、どこまで史実どおりか（史実度★1〜5）がひと目でわかります。瓔珞・如懿伝・武則天などは、史実との違いと史実での「その後」も解説。`;

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/dramas", "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: "/dramas", image: { title: "中国時代劇ドラマ年表", subtitle: "時代順・史実との違い" } }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

// 年表の関連ページ（人物・特集）のリンク文言
const FEATURE_LABELS = {
  "/chunqiu-zhanguo-battles": "春秋戦国時代の戦い →",
  "/chuhan-battles": "楚漢戦争の戦い →",
  "/sanguo-battles": "三国時代の戦い →",
  "/suitang-battles": "隋唐の戦い →",
  "/tang-fall": "唐の滅亡 →",
  "/women-rulers": "女帝と権力を握った女性 →",
  "/suikoden": "水滸伝の解説 →",
  "/ming-fall": "明の滅亡 →",
  "/qing-fall": "清の滅亡 →",
};

// 解説ページの要約は、カードには1文目だけ載せる
function firstSentence(text) {
  const i = text.indexOf("。");
  return i < 0 ? text : text.slice(0, i + 1);
}

function toProduct(title, product) {
  if (!product) return null;
  return { href: buildAmazonUrl(product.asin), image: product.image, label: `${product.label}をAmazonで見る`, alt: `『${stripRuby(title)}』${product.label}のパッケージ画像` };
}

function timelineGroups() {
  return groups.map(({ era, works }) => ({
    id: era.id,
    name: era.name,
    period: displayPeriod(era.period),
    href: `/eras/${era.id}`,
    works: works.map((w) => {
      const personHref = realPersonHref(w.person);
      const lead = w.drama?.characters[0];
      return {
        key: w.drama?.slug || w.en,
        when: w.when,
        title: w.title,
        meta: `${w.year}年${w.drama ? `・全${w.drama.episodes}話` : ""}・原題「${stripRuby(w.original)}」`,
        who: w.who || `主人公：${lead.role}${lead.type !== "fictional" && lead.realName ? `（モデルは${lead.realName}）` : "（架空の人物）"}`,
        lead: w.lead,
        score: w.score,
        estimated: !w.drama,
        summary: w.drama ? firstSentence(w.drama.summary) : null,
        detail: w.drama ? { href: `/dramas/${w.drama.slug}`, label: "史実との違いを読む →" } : null,
        product: toProduct(w.title, w.products?.[0]),
        links: [
          personHref && { href: personHref, label: `${w.person.split("/")[1]}の人物ページ →` },
          w.href && { href: w.href, label: FEATURE_LABELS[w.href] },
        ].filter(Boolean),
      };
    }),
  }));
}

const TIMELINE_TEXT = {
  badges: { real: "実在・モデルあり", fic: "架空の主人公" },
  jump: "時代を選ぶ",
  guideBadge: "史実解説あり",
  score: "史実度",
  starsAria: "史実度 5段階中{n}",
  estimated: "（目安）",
  filterScore: "史実度で絞り込む",
  filterLead: "主役・解説で絞り込む",
  all: "すべて",
  scoreAtLeast: "★{n}以上",
  guideOnly: "史実解説ありだけ",
  showing: "{n}作を表示中",
  none: "条件に合う作品はありません。",
};

export default function DramasPage() {
  const dramas = getSortedDramas();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "中国歴史ドラマ", item: `${SITE_URL}/dramas` },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: dramas.map((d, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `『${stripRuby(d.titleShort)}』`,
      url: `${SITE_URL}/dramas/${d.slug}`,
    })),
  };

  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <div className="max-w-3xl mx-auto px-5 py-10">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <BackToTopButton />
          <Link href="/eras" style={{ color: COLORS.vermilion, fontSize: 13 }}>
            時代一覧へ →
          </Link>
        </div>

        <h1 className="mt-6" style={{ fontFamily: "var(--font-serif), serif", fontSize: 24, fontWeight: 900, color: COLORS.ink, lineHeight: 1.6 }}>
          中国時代劇ドラマ年表と史実の解説
        </h1>
        <p style={{ fontSize: 13.5, lineHeight: 1.9, color: COLORS.inkSoft, marginTop: 10 }}>
          中国の歴史ドラマ{total}作を、作中で描かれる時代の古い順に並べました。どの時代の誰の話か、主役は実在の人物か、どこまで史実どおりか（史実度）がひと目でわかります。赤い枠の{dramas.length}作は、どこが史実と違うのか、史実ではその後どうなったのかを個別のページで解説しています。
        </p>

        <p style={{ fontSize: 13, marginTop: 8 }}>
          <Link href="/drama-ranking" style={{ color: COLORS.vermilion }}>
            中国での人気・評価の順に見る（人気ランキング） →
          </Link>
        </p>

        <div className="mt-5 px-4 py-3" style={{ fontSize: 12, lineHeight: 1.85, color: COLORS.inkSoft, backgroundColor: "#FFFDF7", border: `1px solid ${COLORS.mist}` }}>
          <p>
            <strong style={{ color: COLORS.ink }}>史実度（★1〜5）</strong>
            は「主要人物が実在するか」「主要な事件が史実に沿っているか」「時系列が正しいか」「人物像が史料と合っているか」の4点から、当サイトが独自に付けた目安です。★5ほど史実に近く、★1は史実を舞台にした創作です。「（目安）」の作品は、解説ページを作っていないため、題材と主要人物からおおまかに付けています。
          </p>
          <p style={{ marginTop: 6 }}>
            年代は作中で描かれるおおよその時期、年は本国で初めて公開された年です。「実在・モデルあり」は主役が実在の人物か、実在の人物をもとにした作品、「架空の主人公」は主役が創作の作品です。
          </p>
          <p style={{ marginTop: 6, fontSize: 10.5 }}>※ 商品画像のリンクはAmazonアソシエイトによるアフィリエイト広告です。価格・在庫はリンク先でご確認ください。</p>
        </div>

        <h2 id="timeline" style={{ fontFamily: "var(--font-serif), serif", fontSize: 19, fontWeight: 900, color: COLORS.ink, marginTop: 28, marginBottom: 10, scrollMarginTop: 16 }}>
          中国時代劇ドラマ年表（{total}作）
        </h2>
        <DramaTimeline groups={timelineGroups()} t={TIMELINE_TEXT} />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
