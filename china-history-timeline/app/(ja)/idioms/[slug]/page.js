import Link from "next/link";
import { notFound } from "next/navigation";
import { COLORS, SITE_URL, SITE_NAME, stripRuby, buildOpenGraph, buildTwitter } from "@/lib/data";
import {
  IDIOMS,
  getIdiomBySlug,
  idiomName,
  idiomTitle,
  idiomDescription,
  idiomPath,
  getRelatedIdioms,
  resolveWordList,
  resolvePerson,
  getEra,
  storyLabel,
  KIND_LABELS,
  THEMES,
} from "@/lib/idioms";
import { DRAMAS, toDramaCard } from "@/lib/dramas";
import { InArticleAd, ArticleEndAd, MiscLinksSection, SealMark } from "@/components/Shared";
import { SectionHeading } from "@/components/EraOverview";
import { DramaCard } from "@/components/DramaBlocks";
import { RubyText } from "@/components/Ruby";
import { RelatedEraGuides } from "@/components/RelatedEraGuides";
import { IdiomTimelineBand, IdiomCard, DifficultyBadge } from "@/components/IdiomBlocks";
import { bilingualAlternates } from "@/lib/en";
import { authorship } from "@/lib/site";
import { PublishedDates } from "@/components/TrustBlocks";

const serif = { fontFamily: "var(--font-serif), serif" };
const panel = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };
const bodyText = { fontSize: 13.5, lineHeight: 1.95, color: COLORS.inkSoft };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };

// 公開済みの語だけを静的に生成し、それ以外の slug は 404 にする
export const dynamicParams = false;

export function generateStaticParams() {
  return IDIOMS.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }) {
  const idiom = getIdiomBySlug(params.slug);
  if (!idiom) return {};
  const name = idiomName(idiom);
  const title = idiomTitle(idiom);
  const fullTitle = `${title} | ${SITE_NAME}`;
  const description = idiomDescription(idiom);
  const path = idiomPath(idiom.slug);
  const era = getEra(idiom.storyEraId);
  const image = {
    title: `${name}の意味と由来`,
    subtitle: stripRuby(idiom.meaning),
    kicker: era ? `${storyLabel(idiom)}の故事` : `『${stripRuby(idiom.source[0].title)}』より`,
    seal: era ? era.seal : "語",
  };
  return {
    title,
    description,
    alternates: bilingualAlternates(path, "ja"),
    openGraph: buildOpenGraph({ title: fullTitle, description, path, type: "article", image }),
    twitter: buildTwitter({ title: fullTitle, description }),
  };
}

// 冒頭の答え：1文目で意味、2文目で由来を答える
function leadText(idiom) {
  const name = idiomName(idiom);
  const meaning = idiom.meaning.replace(/。$/, "");
  const book = `『${idiom.source[0].title}』`;
  if (idiom.kind === "history") {
    const who = idiom.personIds.map(resolvePerson).filter(Boolean).map((p) => p.name);
    const whoText = who.length ? `${who.join(who.length > 2 ? "・" : "と")}にまつわる` : "";
    return `${name}とは、${meaning}です。${storyLabel(idiom)}の${whoText}故事に由来し、${book}に記されています。`;
  }
  return `${name}とは、${meaning}です。${book}に出てくる${idiom.kind === "fable" ? "たとえ話" : "言葉"}に由来します。`;
}

function FactRow({ label, children }) {
  return (
    <div className="flex gap-3 py-2" style={{ borderBottom: "1px solid #E6DEC6", fontSize: 13 }}>
      <dt style={{ ...serif, minWidth: 76, color: COLORS.goldText, fontWeight: 700 }}>{label}</dt>
      <dd style={{ color: COLORS.ink, lineHeight: 1.8 }}>{children}</dd>
    </div>
  );
}

function WordLinks({ words }) {
  return words.map((w, i) => (
    <span key={i}>
      {i > 0 && "、"}
      {w.href ? (
        <Link href={w.href} style={linkStyle}>
          <RubyText text={w.label} />
        </Link>
      ) : (
        <RubyText text={w.label} />
      )}
    </span>
  ));
}

export default function IdiomPage({ params }) {
  const idiom = getIdiomBySlug(params.slug);
  if (!idiom) notFound();
  const name = idiomName(idiom);
  const path = idiomPath(idiom.slug);
  const url = `${SITE_URL}${path}`;
  const era = getEra(idiom.storyEraId);
  const people = idiom.personIds.map(resolvePerson).filter(Boolean);
  const synonyms = resolveWordList(idiom.synonyms);
  const antonyms = resolveWordList(idiom.antonyms);
  const related = getRelatedIdioms(idiom);
  const works = idiom.works
    .filter((w) => w.type === "drama")
    .map((w) => DRAMAS.find((d) => d.slug === w.slug))
    .filter(Boolean)
    .map(toDramaCard);
  const description = idiomDescription(idiom);

  // 構造化データ：実際にページに表示している内容だけを書く（docs/idioms-design.md §12）
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "DefinedTerm",
      name,
      alternateName: idiom.reading,
      description: stripRuby(idiom.meaning),
      url,
      inDefinedTermSet: { "@type": "DefinedTermSet", name: "中国史から生まれた故事成語", url: `${SITE_URL}/idioms` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "故事成語", item: `${SITE_URL}/idioms` },
        { "@type": "ListItem", position: 3, name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: `${name}（${idiom.reading}）の意味と由来`,
      description,
      inLanguage: "ja",
      ...authorship(idiom),
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    },
    ...(idiom.faq.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: idiom.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]
      : []),
  ];

  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      {jsonLd.map((item, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: stripRuby(JSON.stringify(item)) }} />
      ))}
      <article className="max-w-2xl mx-auto px-6 py-10">
        <nav aria-label="パンくずリスト" style={{ fontSize: 12, color: COLORS.inkSoft }}>
          <Link href="/" style={linkStyle}>
            ホーム
          </Link>
          <span className="mx-1.5">＞</span>
          <Link href="/idioms" style={linkStyle}>
            故事成語
          </Link>
          <span className="mx-1.5">＞</span>
          <span>{name}</span>
        </nav>

        <div className="flex items-center gap-3 mt-5 mb-3">
          <SealMark char={era ? era.seal : "語"} active />
          <div className="flex items-center gap-2 flex-wrap" style={{ fontSize: 12, color: COLORS.goldText, ...serif }}>
            <span>{KIND_LABELS[idiom.kind]}</span>
            <DifficultyBadge level={idiom.difficulty} />
          </div>
        </div>

        <h1 style={{ ...serif, fontSize: 25, fontWeight: 900, color: COLORS.ink, lineHeight: 1.6 }}>
          <span style={{ color: COLORS.vermilion }}>{name}</span>
          <span style={{ fontSize: 15, fontWeight: 700 }}>（{idiom.reading}）</span>の意味と由来
        </h1>
        <PublishedDates publishedAt={idiom.publishedAt} updatedAt={idiom.updatedAt} />

        <p className="mt-4" style={{ ...bodyText, fontSize: 14, color: COLORS.ink }}>
          <RubyText text={leadText(idiom)} />
        </p>

        <dl className="mt-5" style={{ ...panel, padding: "6px 16px" }}>
          <FactRow label="読み">{idiom.reading}</FactRow>
          <FactRow label="意味">
            <RubyText text={idiom.meaning} />
          </FactRow>
          {era && (
            <FactRow label="物語の舞台">
              <Link href={`/eras/${era.id}`} style={linkStyle}>
                <RubyText text={era.name} />
              </Link>
              {idiom.storyDate && (
                <>
                  ・<RubyText text={idiom.storyDate.label} />
                </>
              )}
            </FactRow>
          )}
          <FactRow label="出典">
            {idiom.source.map((s, i) => (
              <span key={i}>
                {i > 0 && "、"}『<RubyText text={s.title} />』<RubyText text={s.chapter} />
              </span>
            ))}
            {idiom.sourceDate && (
              <span className="block" style={{ fontSize: 12, color: COLORS.inkSoft }}>
                成立：<RubyText text={idiom.sourceDate.label} />
              </span>
            )}
          </FactRow>
          {people.length > 0 && (
            <FactRow label="主な人物">
              <WordLinks words={people.map((p) => ({ label: p.name, href: p.href }))} />
            </FactRow>
          )}
          <FactRow label="テーマ">{idiom.themes.map((t) => THEMES[t]).join("・")}</FactRow>
        </dl>

        <InArticleAd />

        <section className="mt-8">
          <SectionHeading id="meaning" kicker="MEANING">
            {name}の意味
          </SectionHeading>
          <p style={bodyText}>
            <RubyText text={idiom.meaning} />
            {idiom.meaningDetail && <RubyText text={idiom.meaningDetail} />}
          </p>
        </section>

        <section className="mt-10">
          <SectionHeading id="origin" kicker="ORIGIN">
            {name}の由来
          </SectionHeading>
          {idiom.kind !== "history" && (
            <p className="mb-3" style={{ ...panel, padding: "8px 12px", fontSize: 12.5, color: COLORS.inkSoft }}>
              この言葉は、『<RubyText text={idiom.source[0].title} />』に出てくる{idiom.kind === "fable" ? "たとえ話" : idiom.kind === "thought" ? "思想家の言葉・たとえ" : "詩文・物語"}
              に由来します。{idiom.kind === "fable" ? "実際の出来事を記録したものではありません。" : ""}
            </p>
          )}
          <div className="flex flex-col gap-3">
            {idiom.story.map((p, i) => (
              <p key={i} style={bodyText}>
                <RubyText text={p} />
              </p>
            ))}
          </div>
          <IdiomTimelineBand idiom={idiom} />
        </section>

        <section className="mt-10">
          <SectionHeading id="source" kicker="SOURCE">
            出典と成り立ち
          </SectionHeading>
          <ul className="flex flex-col gap-1.5" style={{ ...bodyText, fontSize: 13 }}>
            {idiom.source.map((s, i) => (
              <li key={i}>
                ・『<RubyText text={s.title} />』<RubyText text={s.chapter} />
                {s.role && <span style={{ fontSize: 12 }}>（<RubyText text={s.role} />）</span>}
              </li>
            ))}
          </ul>
          {idiom.sourceDate && (
            <p className="mt-2" style={{ ...bodyText, fontSize: 13 }}>
              出典の成立時期：<RubyText text={idiom.sourceDate.label} />
              {era && idiom.storyDate && (
                <span style={{ fontSize: 12 }}>
                  （物語の舞台は<RubyText text={idiom.storyDate.label} />で、出典が書かれたのはそれより後の時代です）
                </span>
              )}
            </p>
          )}
          {idiom.originNote && (
            <p className="mt-3" style={{ ...bodyText, fontSize: 13 }}>
              <RubyText text={idiom.originNote} />
            </p>
          )}
        </section>

        <section className="mt-10">
          <SectionHeading id="usage" kicker="USAGE">
            {name}の使い方・例文
          </SectionHeading>
          <ul className="flex flex-col gap-2">
            {idiom.examples.map((ex, i) => (
              <li key={i} style={{ ...panel, padding: "8px 14px", fontSize: 13.5, color: COLORS.ink, lineHeight: 1.8 }}>
                <RubyText text={ex} />
              </li>
            ))}
          </ul>
          {idiom.confusions && (
            <p className="mt-3" style={{ ...bodyText, fontSize: 13 }}>
              <span style={{ fontWeight: 700, color: COLORS.ink }}>注意：</span>
              <RubyText text={idiom.confusions} />
            </p>
          )}
        </section>

        {(synonyms.length > 0 || antonyms.length > 0) && (
          <section className="mt-10">
            <SectionHeading id="synonyms" kicker="SYNONYMS">
              {name}の類義語・対義語
            </SectionHeading>
            <dl style={{ ...panel, padding: "6px 16px" }}>
              {synonyms.length > 0 && (
                <FactRow label="類義語">
                  <WordLinks words={synonyms} />
                </FactRow>
              )}
              {antonyms.length > 0 && (
                <FactRow label="対義語">
                  <WordLinks words={antonyms} />
                </FactRow>
              )}
            </dl>
          </section>
        )}

        {idiom.english?.length > 0 && (
          <section className="mt-10">
            <SectionHeading id="english" kicker="ENGLISH">
              {name}を英語で言うと
            </SectionHeading>
            <ul style={{ ...bodyText, fontSize: 13 }}>
              {idiom.english.map((e) => (
                <li key={e}>・{e}</li>
              ))}
            </ul>
          </section>
        )}

        {idiom.examPoint && (
          <aside className="mt-8" style={{ border: `1.5px solid ${COLORS.vermilion}`, padding: "10px 14px", backgroundColor: "#fff" }}>
            <div style={{ ...serif, fontSize: 13, fontWeight: 700, color: COLORS.vermilion, marginBottom: 4 }}>テストのポイント</div>
            <p style={{ fontSize: 13, color: COLORS.ink, lineHeight: 1.8 }}>
              <RubyText text={idiom.examPoint} />
            </p>
          </aside>
        )}

        {idiom.faq.length > 0 && (
          <section className="mt-10">
            <SectionHeading id="faq" kicker="FAQ">
              よくある質問
            </SectionHeading>
            <div className="flex flex-col gap-3">
              {idiom.faq.map((f, i) => (
                <div key={i} style={{ ...panel, padding: "10px 14px" }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: COLORS.ink }}>Q. {f.q}</div>
                  <p style={{ fontSize: 13, color: COLORS.inkSoft, lineHeight: 1.85, marginTop: 4 }}>A. {f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-10">
            <SectionHeading id="related" kicker="RELATED">
              関連する故事成語
            </SectionHeading>
            <div className="grid gap-2">
              {related.map(({ idiom: r, reason }) => (
                <IdiomCard key={r.slug} idiom={r} note={reason} />
              ))}
            </div>
          </section>
        )}

        {works.length > 0 && (
          <section className="mt-10">
            <SectionHeading id="works" kicker="WORKS">
              この故事が描かれる作品
            </SectionHeading>
            <p style={{ fontSize: 12, color: COLORS.inkSoft, marginBottom: 8 }}>ドラマは史実をもとにした創作で、この言葉の出典ではありません。</p>
            <div className="grid gap-2">
              {works.map((d) => (
                <DramaCard key={d.slug} drama={d} />
              ))}
            </div>
          </section>
        )}

        <div className="mt-10 flex items-center justify-between flex-wrap gap-2" style={{ fontSize: 13 }}>
          <Link href="/idioms" style={{ color: COLORS.vermilion }}>
            ← 故事成語の一覧へ
          </Link>
          {idiom.checked?.date && <span style={{ fontSize: 12, color: COLORS.inkSoft }}>出典確認：{idiom.checked.date.replace("-", "/")}</span>}
        </div>

        <ArticleEndAd />

        <RelatedEraGuides path="/idioms" eraIds={era ? [era.id] : []} />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </article>
    </div>
  );
}
