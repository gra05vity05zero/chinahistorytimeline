import { COLORS, SITE_NAME, buildOpenGraph, buildTwitter } from "@/lib/data";
import * as data from "@/lib/comparison/europe";
import { ComparisonTimeline, comparisonFaq } from "@/components/ComparisonTimeline";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { PageJsonLd } from "@/components/JsonLd";
import { RubyText } from "@/components/Ruby";
import { RelatedEraGuides } from "@/components/RelatedEraGuides";
import { bilingualAlternates } from "@/lib/en";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";

const title = "中国史・ヨーロッパ史 対照年表｜王朝と同じ頃のヨーロッパ早見表";
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  "秦の頃のヨーロッパは共和政ローマ、唐の頃は中世前期、明の頃はルネサンスと大航海時代。中国の王朝ごとに同じ頃のヨーロッパがわかる早見表と、出来事を年代順に並べた対照年表、孔子とピタゴラスなど同時代の人物の比較をまとめます。";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates(data.PATH, "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: data.PATH }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

export default function Page() {
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <PageJsonLd path={data.PATH} title={title} description={description} breadcrumbName="中国史・ヨーロッパ史 対照年表" faq={comparisonFaq(data, "ja")} />
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>
          中国史・ヨーロッパ史 対照年表
        </h1>
        <ArticleDates path="/europe-china-timeline" />
        <p style={{ fontSize: 13.5, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 28 }}>
          <RubyText text="{{秦|しん}}が中国を統一した頃のヨーロッパは共和政ローマ、三国志の頃はローマ帝国、{{唐|とう}}の頃は中世前期、明の頃はルネサンスと大航海時代です。このページでは、王朝ごとの早見表と、両方の出来事を実際の年代順に1本に並べた年表で、中国とヨーロッパの歴史の重なりをたどります。" />
        </p>

        <InArticleAd />

        <ComparisonTimeline data={data} lang="ja" from={-2100} banded otherName={["ヨーロッパ", "Europe"]} />

        <section style={{ marginTop: 32 }}>
          <div className="flex items-center gap-2.5 flex-wrap">
            <NavButton href="/world-china-timeline" variant="solid">中国史・世界史 対照年表</NavButton>
            <NavButton href="/japan-china-timeline" variant="outline">日本史・中国史 対照年表</NavButton>
            <NavButton href="/silk-road" variant="outline">シルクロード</NavButton>
          </div>
        </section>

        <ArticleEndMatter path="/europe-china-timeline" />


        <ArticleEndAd />

        <RelatedEraGuides path={data.PATH} />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
