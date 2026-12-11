import { ERAS, stripRuby, COLORS, SITE_URL, SITE_NAME, buildOpenGraph, buildTwitter } from "@/lib/data";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";
import { RelatedEraGuides } from "@/components/RelatedEraGuides";
import IdiomIndex from "@/components/IdiomIndex";
import { IDIOMS, buildIdiomIndexItems, idiomName, idiomPath, GOJUON_ROW_ORDER, THEMES, DIFFICULTY_LABELS, DIFFICULTY_NOTES } from "@/lib/idioms";
import { bilingualAlternates } from "@/lib/en";

const title = "中国史から生まれた故事成語・慣用句";
const fullTitle = `中国史から生まれた故事成語・慣用句 | ${SITE_NAME}`;
const description =
  "「臥薪嘗胆」「四面楚歌」「矛盾」など、中国の歴史上の出来事や人物のエピソードに由来し、今も日本語として使われている故事成語・慣用句の意味と由来を、年表とあわせて解説します。五十音・時代・テーマ・難易度で探せます。";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/idioms", "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: "/idioms" }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

export default function IdiomsPage() {
  const items = buildIdiomIndexItems();
  const eras = ERAS.filter((e) => items.some((i) => i.eraId === e.id)).map((e) => ({ id: e.id, name: e.name }));
  const difficulties = Object.fromEntries(Object.entries(DIFFICULTY_LABELS).map(([lv, label]) => [lv, { label, note: DIFFICULTY_NOTES[lv] }]));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      name: "中国史から生まれた故事成語",
      description,
      url: `${SITE_URL}/idioms`,
      hasDefinedTerm: IDIOMS.map((i) => ({
        "@type": "DefinedTerm",
        name: idiomName(i),
        alternateName: i.reading,
        description: i.meaning,
        url: `${SITE_URL}${idiomPath(i.slug)}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "故事成語", item: `${SITE_URL}/idioms` },
      ],
    },
  ];

  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      {jsonLd.map((item, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: stripRuby(JSON.stringify(item)) }} />
      ))}
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>
          中国史から生まれた故事成語・慣用句
        </h1>
        <p style={{ fontSize: 13.5, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 28 }}>
          「<ruby>臥薪嘗胆<rt>がしんしょうたん</rt></ruby>」や「<ruby>矛盾<rt>むじゅん</rt></ruby>」のように、中国の歴史上の出来事や人物のエピソードがもとになって、今も日本語の慣用句・四字熟語として使われている言葉があります。
          それぞれの言葉について、意味・由来の物語・出典・例文を、年表や人物のページとあわせて解説しています。
        </p>

        <InArticleAd />

        <section style={{ marginBottom: 28 }}>
          <h2 style={{ fontFamily: "var(--font-serif), serif", fontSize: 17, fontWeight: 700, color: COLORS.ink, marginBottom: 10 }}>
            故事成語とは
          </h2>
          <div style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "14px 16px" }}>
            <p style={{ fontSize: 12.5, lineHeight: 1.85, color: COLORS.inkSoft }}>
              <RubyText text="故事成語とは、昔の出来事や人物のエピソード（故事）がもとになってできた熟語・慣用句のことです。中国の古典（『{{史記|しき}}』『{{韓非子|かんぴし}}』『{{孟子|もうし}}』など）に記された歴史上の事件や{{逸話|いつわ}}が由来となっているものが多く、単なる四字熟語と{{違|ちが}}って、背景にある具体的な物語を知ることで意味を忘れにくくなるという{{特徴|とくちょう}}があります。" />
            </p>
            <p style={{ fontSize: 12.5, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 10 }}>
              由来には、歴史書に記された実際の出来事のほか、思想書の中のたとえ話（寓話）もあります。各ページでは、物語の舞台となった時代と、出典の書物が書かれた時期を分けて示しています。
            </p>
          </div>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontFamily: "var(--font-serif), serif", fontSize: 17, fontWeight: 700, color: COLORS.ink, marginBottom: 12 }}>
            故事成語を探す
          </h2>
          <IdiomIndex items={items} rows={GOJUON_ROW_ORDER} eras={eras} themes={THEMES} difficulties={difficulties} />
        </section>

        <section style={{ marginTop: 32 }}>
          <p style={{ fontSize: 13, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 16 }}>
            それぞれの故事成語が生まれた時代の全体像は、年表や人物一覧からたどれます。あわせて確認してみてください。
          </p>
          <div className="flex items-center gap-2.5 flex-wrap">
            <NavButton href="/eras" variant="solid">時代一覧を見る</NavButton>
            <NavButton href="/people" variant="outline">人物一覧を見る</NavButton>
            <NavButton href="/mnemonics" variant="outline">王朝の覚え方を見る</NavButton>
            <NavButton href="/funny-episodes" variant="outline">笑えるエピソード集を見る</NavButton>
          </div>
        </section>

        <ArticleEndAd />

        <RelatedEraGuides path="/idioms" />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
