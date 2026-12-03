import Link from "next/link";
import { ERAS, COLORS, SITE_URL, SITE_NAME, stripRuby, displayPeriod, buildOpenGraph, buildTwitter } from "@/lib/data";
import { getSortedDramas, realPersonHref, toDramaCard } from "@/lib/dramas";
import { getDramaTimeline } from "@/lib/dramaTimeline";
import { BackToTopButton, MiscLinksSection } from "@/components/Shared";
import DramaHub from "@/components/DramaHub";
import { DramaTimeline } from "@/components/DramaTimeline";
import { bilingualAlternates } from "@/lib/en";

const { groups, total } = getDramaTimeline();

const title = `中国時代劇ドラマ年表｜歴史ドラマ${total}作を時代順に・史実との違い`;
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  `春秋戦国から清の末まで、中国時代劇ドラマ${total}作を描かれる時代の順に並べた年表。どの時代の誰の話か、主役は実在の人物かがひと目でわかります。瓔珞・如懿伝・武則天などは、史実との違いと史実での「その後」も解説。`;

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
        meta: `${w.year}年・原題「${stripRuby(w.original)}」`,
        who: w.who || `主人公：${lead.role}${lead.type !== "fictional" && lead.realName ? `（モデルは${lead.realName}）` : "（架空の人物）"}`,
        lead: w.lead,
        detail: w.drama ? { href: `/dramas/${w.drama.slug}`, label: "史実との違いを読む →" } : null,
        links: [
          personHref && { href: personHref, label: `${w.person.split("/")[1]}の人物ページ →` },
          w.href && { href: w.href, label: FEATURE_LABELS[w.href] },
        ].filter(Boolean),
      };
    }),
  }));
}

export default function DramasPage() {
  const dramas = getSortedDramas().map(toDramaCard);
  // 作品が少ないうちは、作品のない時代を出さない
  const eras = ERAS.filter((era) => dramas.some((d) => d.eraIds.includes(era.id))).map((era) => ({
    id: era.id,
    name: era.name,
    period: era.period,
  }));

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "年表", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "中国歴史ドラマ", item: `${SITE_URL}/dramas` },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: dramas.map((d, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `『${stripRuby(d.title)}』`,
      url: `${SITE_URL}/dramas/${d.slug}`,
    })),
  };

  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <div className="max-w-2xl mx-auto px-6 py-10">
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
          中国の歴史ドラマを、作中で描かれる時代の古い順に並べました。年表では{total}作を春秋時代から清の末まで見渡せます。そのうち{dramas.length}作は、主人公や登場人物は実在したのか、どこが史実と違うのか、史実ではその後どうなったのかを個別のページで解説しています。
        </p>
        <nav className="flex gap-x-5 gap-y-1 flex-wrap" style={{ fontSize: 13, marginTop: 10 }}>
          <a href="#timeline" style={{ color: COLORS.vermilion }}>ドラマ年表（{total}作） ↓</a>
          <a href="#guide" style={{ color: COLORS.vermilion }}>史実の解説（{dramas.length}作） ↓</a>
        </nav>

        <h2 id="timeline" style={{ fontFamily: "var(--font-serif), serif", fontSize: 19, fontWeight: 900, color: COLORS.ink, marginTop: 30, marginBottom: 8, scrollMarginTop: 16 }}>
          中国時代劇ドラマ年表
        </h2>
        <p style={{ fontSize: 12, lineHeight: 1.8, color: COLORS.inkSoft, marginBottom: 12 }}>
          年代は、作中で描かれるおおよその時期です。「実在・モデルあり」は主役が実在の人物か、実在の人物をもとにした作品、「架空の主人公」は主役が創作の作品です。赤い丸の作品には史実の解説ページがあります。年は本国で初めて公開された年です。
        </p>
        <DramaTimeline groups={timelineGroups()} t={{ badges: { real: "実在・モデルあり", fic: "架空の主人公" }, jump: "時代を選ぶ" }} />

        <h2 id="guide" style={{ fontFamily: "var(--font-serif), serif", fontSize: 19, fontWeight: 900, color: COLORS.ink, marginTop: 34, scrollMarginTop: 16 }}>
          史実との違いを解説しているドラマ
        </h2>

        <DramaHub eras={eras} dramas={dramas} />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
