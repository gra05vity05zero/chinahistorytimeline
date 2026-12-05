import Link from "next/link";
import { ERAS, getEraFigures, personSlug, stripRuby, COLORS, SITE_URL, SITE_NAME, buildOpenGraph, buildTwitter } from "@/lib/data";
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

// 人物名から、伝記（bio）が用意されている場合のみ個別ページへのリンクを探す
function findPersonHref(eraId, name) {
  const era = ERAS.find((e) => e.id === eraId);
  if (!era) return null;
  const figure = getEraFigures(era).find((f) => stripRuby(f.name) === name);
  return figure && figure.bio ? `/people/${eraId}/${encodeURIComponent(personSlug(figure.name))}` : null;
}

// 個別の解説ページをまだ作っていない語（lib/idioms/ へ移して公開したら、ここから消す）
const PENDING_IDIOMS = [
  {
    phrase: "{{破釜沈舟|はふちんしゅう}}",
    meaning: "決死の{{覚悟|かくご}}で物事にあたること。",
    origin:
      "{{秦打倒|しんだとう}}の兵を挙げた{{項羽|こうう}}が、{{鉅鹿|きょろく}}の戦いで自軍の{{釜|かま}}を破り船を{{沈|しず}}めて退路を断ち、兵に決死の{{覚悟|かくご}}で戦わせたという故事。",
    era: "{{秦末|しんまつ}}",
    href: findPersonHref("qin", "項羽"),
    linkLabel: "{{項羽|こうう}}のページを読む",
  },
  {
    phrase: "{{漁夫の利|ぎょふのり}}",
    meaning: "両者が争っている{{隙|すき}}に、無関係な第三者が利益を横取りすること。",
    origin: "シギとハマグリが争ううちに、通りかかった漁師が両方とも{{捕|と}}らえてしまったという『{{戦国策|せんごくさく}}』の説話。",
    era: "戦国時代",
  },
  {
    phrase: "{{蛇足|だそく}}",
    meaning: "余計な、なくてもよい付け足し。",
    origin: "{{蛇|へび}}の絵を早く{{描|えが}}く競争で、一番早く{{描|えが}}き終えた者が調子に乗って足まで{{描|えが}}き足したため負けにされたという{{楚|そ}}の故事。",
    era: "戦国時代",
  },
  {
    phrase: "{{蛍雪の功|けいせつのこう}}",
    meaning: "苦労して勉学に{{励|はげ}}んだ成果。「{{蛍雪|けいせつ}}時代」の語源。",
    origin: "貧しくて灯油が買えなかった{{車胤|しゃいん}}は{{蛍|ほたる}}の光で、{{孫康|そんこう}}は雪明かりで、それぞれ夜も書を読んだという故事。",
    era: "{{東晋|とうしん}}",
  },
  {
    phrase: "{{髀肉の嘆|ひにくのたん}}",
    meaning: "実力を発揮する機会に{{恵|めぐ}}まれず、時を{{無駄|むだ}}に過ごすことを{{嘆|なげ}}くこと。",
    origin: "{{不遇|ふぐう}}の時代を送っていた{{劉備|りゅうび}}が、久しく馬に乗らず{{腿|もも}}に肉がついたことに気づき、功を立てられぬまま{{歳月|さいげつ}}が過ぎることを{{嘆|なげ}}いたという故事。",
    era: "三国時代",
  },
  {
    phrase: "{{塞翁が馬|さいおうがうま}}",
    meaning: "人生の幸不幸は予測しがたく、簡単に喜んだり悲しんだりできないということ。",
    origin:
      "国境の老人（{{塞翁|さいおう}}）の馬が{{逃|に}}げたり、{{駿馬|しゅんば}}を連れて{{戻|もど}}ってきたり、息子が落馬して足を折ったり、そのおかげで戦争を{{免|まぬが}}れたりと、{{禍福|かふく}}が二転三転したという『{{淮南子|えなんじ}}』の説話。",
    era: "前漢（思想書の説話）",
  },
  {
    phrase: "{{助長|じょちょう}}",
    meaning: "余計な{{力添|ちからぞ}}えが、かえって物事を悪くすること。",
    origin: "{{苗|なえ}}の生長が{{遅|おそ}}いのを気にした{{宋|そう}}の農夫が、{{苗|なえ}}を引っ張って{{伸|の}}ばそうとし、かえって{{枯|か}}らしてしまったという『{{孟子|もうし}}』の説話。",
    era: "戦国時代",
  },
];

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
        { "@type": "ListItem", position: 1, name: "年表", item: SITE_URL },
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

        <section style={{ marginBottom: 28 }}>
          <h2 style={{ fontFamily: "var(--font-serif), serif", fontSize: 17, fontWeight: 700, color: COLORS.ink, marginBottom: 6 }}>
            そのほかの故事成語
          </h2>
          <p style={{ fontSize: 12, color: COLORS.inkSoft, marginBottom: 10 }}>次の言葉は、くわしい解説ページを準備中です。</p>
          <div className="flex flex-col gap-3">
            {PENDING_IDIOMS.map((idiom, i) => (
              <div key={i} style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "14px 16px" }}>
                <div className="flex items-baseline justify-between gap-3 flex-wrap">
                  <span style={{ fontFamily: "var(--font-serif), serif", fontSize: 18, fontWeight: 700, color: COLORS.vermilion }}>
                    <RubyText text={idiom.phrase} />
                  </span>
                  <span style={{ fontSize: 11, color: COLORS.gold, fontFamily: "var(--font-serif), serif" }}>
                    <RubyText text={idiom.era} />
                  </span>
                </div>
                <p style={{ fontSize: 13, fontWeight: 700, color: COLORS.ink, marginTop: 6 }}>
                  <RubyText text={idiom.meaning} />
                </p>
                <p style={{ fontSize: 12.5, lineHeight: 1.8, color: COLORS.inkSoft, marginTop: 4 }}>
                  <RubyText text={idiom.origin} />
                </p>
                {idiom.href && (
                  <Link href={idiom.href} style={{ display: "inline-block", marginTop: 8, fontSize: 12, color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                    <RubyText text={idiom.linkLabel} /> →
                  </Link>
                )}
              </div>
            ))}
          </div>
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
