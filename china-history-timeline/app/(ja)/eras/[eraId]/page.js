import Link from "next/link";
import { bilingualAlternates } from "@/lib/en";
import { notFound } from "next/navigation";
import { ERAS, ERA_ALIASES, COLORS, SITE_URL, SITE_NAME, stripRuby, buildOpenGraph, buildTwitter, buildOgImageUrl, getEraFigures, displayPeriod, addPeriodToEraTitle } from "@/lib/data";
import { authorship } from "@/lib/site";
import { SourceLabel } from "@/components/SourceLabel";
import { PublishedDates, ContentEndMatter } from "@/components/TrustBlocks";
import { getEraOverview } from "@/lib/eraOverviews";
import { EraOverview } from "@/components/EraOverview";
import { SealMark, EventListItem, BackToTimelineLink, MiscLinksSection, JapanTimelineCallout, ArticleEndAd } from "@/components/Shared";
import Breadcrumbs from "@/components/Breadcrumbs";
import { japanChinaTimelineHref, japaneseErasDuring } from "@/lib/japanChinaTimeline";
import { RubyText } from "@/components/Ruby";
import { getDramaIndex, toDramaCard } from "@/lib/dramas";
import { DramaBacklinks } from "@/components/DramaBlocks";
import { getIdiomsByEra, getRelatedIdiomsByEra } from "@/lib/idioms";
import { IdiomBacklinks } from "@/components/IdiomBlocks";
import { createPersonLinker, linkEraOverview } from "@/lib/autoLinkPeople";

export function generateStaticParams() {
  return ERAS.map((era) => ({ eraId: era.id }));
}

// 解説ページのOGP画像（メタデータとArticleの構造化データで同じものを使う）
function eraOgImage(era) {
  const alias = stripRuby(ERA_ALIASES[era.id]);
  return { title: `${stripRuby(era.name)}とはどんな時代？`, subtitle: alias || "", kicker: displayPeriod(era.period), seal: era.seal };
}

export function generateMetadata({ params }) {
  const era = ERAS.find((e) => e.id === params.eraId);
  if (!era) return {};
  const alias = stripRuby(ERA_ALIASES[era.id]);
  const eraName = stripRuby(era.name);
  const path = `/eras/${era.id}`;
  // 解説コンテンツ登録済みの王朝は「〇〇とはどんな時代？」の解説ページとして扱う
  const overview = getEraOverview(era.id);
  // 「唐 日本何時代」のような検索に説明文の時点で答えるため、同じ頃の日本の時代を末尾に添える
  const japaneseEras = japaneseErasDuring(era.id).map(stripRuby);
  const japanNote = japaneseEras.length > 0 ? `同じ頃の日本は${japaneseEras.join("・")}。` : "";
  if (overview) {
    const title = addPeriodToEraTitle(stripRuby(overview.title), era.period);
    const description = overview.metaDescription + japanNote;
    const image = eraOgImage(era);
    return {
      title,
      description,
      alternates: bilingualAlternates(path, "ja"),
      openGraph: buildOpenGraph({ title, description, path, type: "article", image }),
      twitter: buildTwitter({ title, description }),
    };
  }
  const title = `${eraName}の出来事一覧${alias ? `（${alias}）` : ""}`;
  const description = `${eraName}（${displayPeriod(era.period)}）に起きた出来事を年表順にまとめて紹介します。${
    alias ? `${alias}` : eraName
  }の歴史について知りたい方はこちら。${japanNote}`;
  const image = { title: `${eraName}の出来事一覧`, subtitle: alias || "", kicker: displayPeriod(era.period), seal: era.seal };
  return {
    title,
    description,
    alternates: bilingualAlternates(path, "ja"),
    openGraph: buildOpenGraph({ title, description, path, image }),
    twitter: buildTwitter({ title, description }),
  };
}

export default function EraEventsPage({ params }) {
  const era = ERAS.find((e) => e.id === params.eraId);
  if (!era) notFound();
  const alias = ERA_ALIASES[era.id];
  const overview = getEraOverview(era.id);
  const crumbs = [
    { name: "ホーム", href: "/" },
    { name: "中国の王朝・時代一覧", href: "/eras" },
    { name: overview ? `${era.name}とはどんな時代？` : era.name, href: `/eras/${era.id}` },
  ];
  const dramaBlock = (
    <>
      <DramaBacklinks heading="この時代を描いたドラマ" dramas={(getDramaIndex().byEra.get(era.id) || []).map(toDramaCard)} />
      <IdiomBacklinks
        heading="この時代を舞台にした故事成語"
        lead="この時代の出来事や人物から生まれた言葉です。意味と由来を解説しています。"
        idioms={getIdiomsByEra(era.id)}
        showIndexLink={getRelatedIdiomsByEra(era.id).length === 0}
      />
      <IdiomBacklinks
        heading="この時代ゆかりのたとえ話"
        lead="この時代の思想家や人物が語ったとされる話から生まれた言葉です。"
        idioms={getRelatedIdiomsByEra(era.id)}
      />
    </>
  );
  const japanCallout = (
    <JapanTimelineCallout eraName={era.name} href={japanChinaTimelineHref(era.id)} japaneseEras={japaneseErasDuring(era.id)} />
  );

  if (overview) {
    const idx = ERAS.indexOf(era);
    const path = `/eras/${era.id}`;
    const japaneseEras = japaneseErasDuring(era.id).map(stripRuby);
    const articleJsonLd = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: stripRuby(overview.title),
      description: overview.metaDescription + (japaneseEras.length > 0 ? `同じ頃の日本は${japaneseEras.join("・")}。` : ""),
      image: `${SITE_URL}${buildOgImageUrl({ title: stripRuby(overview.title), image: eraOgImage(era) })}`,
      inLanguage: "ja",
      ...authorship(overview),
      articleSection: stripRuby(era.name),
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
      mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${path}` },
    };
    const faqJsonLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: overview.faq.map((f) => ({
        "@type": "Question",
        name: stripRuby(f.q),
        acceptedAnswer: { "@type": "Answer", text: stripRuby(f.a) },
      })),
    };

    return (
      <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <div className="max-w-2xl mx-auto px-6 py-10">
          <Breadcrumbs items={crumbs} />
          <div className="flex items-center justify-between flex-wrap gap-2 mt-3">
            <BackToTimelineLink eraId={era.id} />
            <div className="flex items-center gap-4 flex-wrap">
              <Link href="/mnemonics" style={{ color: COLORS.vermilion, fontSize: 13 }}>
                王朝の順番の覚え方
              </Link>
              <Link href="/eras" style={{ color: COLORS.vermilion, fontSize: 13 }}>
                ← 時代一覧へ
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-5 mb-4">
            <SealMark char={era.seal} active />
            <div style={{ fontSize: 12, color: COLORS.goldText, fontFamily: "var(--font-serif), serif" }}><RubyText text={displayPeriod(era.period)} /></div>
          </div>

          <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 24, fontWeight: 900, color: COLORS.ink, lineHeight: 1.6 }}>
            <RubyText text={overview.title} />
            {overview.titleLabel && <SourceLabel kind={overview.titleLabel} />}
          </h1>
          <PublishedDates publishedAt={overview.publishedAt} updatedAt={overview.updatedAt} />

          <EraOverview
            era={era}
            overview={linkEraOverview(overview, createPersonLinker({ eraId: era.id }).link)}
            figures={getEraFigures(era)}
            prevEra={ERAS[idx - 1]}
            nextEra={ERAS[idx + 1]}
            japanCallout={japanCallout}
            endMatter={<ContentEndMatter path={path} eras={[era]} />}
          />

          <ArticleEndAd />

          {dramaBlock}

          <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
            <MiscLinksSection />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <div className="max-w-2xl mx-auto px-6 py-10">
        <Breadcrumbs items={crumbs} />
        <div className="flex items-center justify-between flex-wrap gap-2 mt-3">
          <BackToTimelineLink eraId={era.id} />
          <div className="flex items-center gap-4 flex-wrap">
            <Link href="/mnemonics" style={{ color: COLORS.vermilion, fontSize: 13 }}>
              王朝の順番の覚え方
            </Link>
            <Link href="/eras" style={{ color: COLORS.vermilion, fontSize: 13 }}>
              ← 時代一覧へ
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-5 mb-4">
          <SealMark char={era.seal} active />
          <div style={{ fontSize: 12, color: COLORS.goldText, fontFamily: "var(--font-serif), serif" }}><RubyText text={displayPeriod(era.period)} /></div>
        </div>

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 24, fontWeight: 900, color: COLORS.ink }}>
          <RubyText text={era.name} />の出来事一覧
          {alias && (
            <span style={{ fontSize: 13, color: COLORS.inkSoft, fontWeight: 400, marginLeft: 8 }}>（<RubyText text={alias} />）</span>
          )}
        </h1>

        {era.description && (
          <p style={{ fontSize: 13, lineHeight: 1.8, color: COLORS.inkSoft, marginTop: 10 }}><RubyText text={era.description} /></p>
        )}

        <div className="mt-8">
          {era.events.map((ev, i) => (
            <EventListItem key={i} event={ev} />
          ))}
        </div>

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <Link href={`/people/${era.id}`} style={{ color: COLORS.vermilion, fontSize: 13, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
            <RubyText text={era.name} />の人物一覧を見る →
          </Link>
          {japanCallout}
        </div>

        {dramaBlock}

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
