import { COLORS, SITE_NAME, buildOpenGraph, buildTwitter } from "@/lib/data";
import * as data from "@/lib/comparison/world";
import { ComparisonTimeline, comparisonFaq } from "@/components/ComparisonTimeline";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { PageJsonLd } from "@/components/JsonLd";
import { RubyText } from "@/components/Ruby";
import { RelatedEraGuides } from "@/components/RelatedEraGuides";
import { bilingualAlternates } from "@/lib/en";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";

const title = "中国史・世界史 対照年表｜王朝と同じ頃の世界がわかる早見表";
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  "中国の王朝ごとに、同じ頃の日本・朝鮮、インド・東南アジア、西アジア・アフリカ、ヨーロッパ、アメリカ大陸が何時代だったかを一覧できる早見表と、中国と世界の出来事を年代順に並べた対照年表。世界史の「ヨコのつながり」の整理に。";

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
      <PageJsonLd path={data.PATH} title={title} description={description} breadcrumbName="中国史・世界史 対照年表" faq={comparisonFaq(data, "ja")} />
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>
          中国史・世界史 対照年表
        </h1>
        <ArticleDates path="/world-china-timeline" />
        <p style={{ fontSize: 13.5, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 28 }}>
          <RubyText text="{{秦|しん}}の頃のインドはマウリヤ朝、{{唐|とう}}の頃の西アジアはウマイヤ朝とアッバース朝、明の頃のアメリカ大陸ではアステカとインカが栄えていました。このページでは、中国の王朝ごとに世界の5つの地域を並べた早見表と、中国と世界の出来事を年代順に1本に並べた年表で、世界史の「ヨコのつながり」を整理します。" />
        </p>

        <InArticleAd />

        <ComparisonTimeline data={data} lang="ja" from={-5000} otherName={["世界", "The world"]} />

        <section style={{ marginTop: 32 }}>
          <div className="flex items-center gap-2.5 flex-wrap">
            <NavButton href="/europe-china-timeline" variant="solid">中国史・ヨーロッパ史 対照年表</NavButton>
            <NavButton href="/japan-china-timeline" variant="outline">日本史・中国史 対照年表</NavButton>
            <NavButton href="/printable-timeline" variant="outline">印刷できる一枚年表</NavButton>
          </div>
        </section>

        <ArticleEndMatter path="/world-china-timeline" />


        <ArticleEndAd />

        <RelatedEraGuides path={data.PATH} />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
