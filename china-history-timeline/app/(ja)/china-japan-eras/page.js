import Link from "next/link";
import { COLORS, SITE_NAME, buildOpenGraph, buildTwitter } from "@/lib/data";
import { ANSWERS, REVERSE, PEOPLE, WORKS } from "@/lib/chinaJapanEras";
import { japanChinaTimelineHref } from "@/lib/japanChinaTimeline";
import { EraYearLookup } from "@/components/EraYearLookup";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { PageJsonLd } from "@/components/JsonLd";
import { RubyText } from "@/components/Ruby";
import { RelatedEraGuides } from "@/components/RelatedEraGuides";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";

// 「秦の始皇帝 日本は何時代」「宋の時代 日本は何時代」のように、王朝を1つ指定して日本の時代を聞く検索向けのページ。
// 出来事を並べた年表は /japan-china-timeline が受け持つ。日本語の検索専用なので英語版は作らない
const PATH = "/china-japan-eras";
const title = "中国の秦・唐・宋の時代、日本は何時代？王朝別の早見と逆引き";
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  "秦の始皇帝の頃の日本は弥生時代、三国志の頃は卑弥呼の時代、唐の頃は飛鳥〜平安時代。中国の王朝別に「日本は何時代？」へ一問一答で答え、縄文・江戸など日本の時代からの逆引き、人物・作品からの早見、西暦を入れると両国の時代がわかる検索もまとめました。";

export const metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  openGraph: buildOpenGraph({ title: fullTitle, description, path: PATH }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

const FAQ = [
  { q: "縄文時代、中国は何時代？", a: "新石器時代から戦国時代までにあたります。縄文時代は1万年以上続いたため、中国では{{稲作|いなさく}}のはじまりから、{{夏|か}}・{{殷|いん}}・西周・春秋時代を経て、戦国時代に入るまでの長い期間と重なります。" },
  { q: "弥生時代、中国は何時代？", a: "戦国時代の後半から、{{秦|しん}}・漢・三国時代までです。金印の57年は後漢、{{卑弥呼|ひみこ}}が使いを送った239年は三国時代の{{魏|ぎ}}にあたります。" },
  { q: "江戸時代、中国は何時代？", a: "明の終わりと清の時代です。江戸{{幕府|ばくふ}}が開かれた1603年は明の{{万暦帝|ばんれきてい}}の時代で、1644年からは清の時代になります。" },
  { q: "遣唐使の頃、中国と日本はそれぞれ何時代？", a: "中国は{{唐|とう}}、日本は飛鳥時代から平安時代のはじめです。{{遣唐使|けんとうし}}は630年にはじまり、894年に停止されました。" },
];

const h2Style = { fontFamily: "var(--font-serif), serif", fontSize: 19, fontWeight: 900, color: COLORS.ink, marginTop: 34, marginBottom: 12, scrollMarginTop: 16 };
const cardStyle = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };
const cell = { padding: "7px 6px", verticalAlign: "top", textAlign: "left" };

// 1列目は見出し。href があればリンクにする
function Table({ head, rows }) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5, lineHeight: 1.7, color: COLORS.inkSoft }}>
      <thead>
        <tr style={{ borderBottom: `1px solid ${COLORS.mist}` }}>
          {head.map((h) => <th key={h} scope="col" style={cell}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map(([first, second, third, href]) => (
          <tr key={first} style={{ borderBottom: "1px solid #E6DEC6" }}>
            <th scope="row" style={{ ...cell, color: COLORS.ink }}>
              {href ? <Link href={href} style={linkStyle}><RubyText text={first} /></Link> : <RubyText text={first} />}
            </th>
            <td style={cell}><RubyText text={second} /></td>
            <td style={cell}><RubyText text={third} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ChinaJapanErasPage() {
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <PageJsonLd path={PATH} title={title} description={description} breadcrumbName="中国の王朝別・日本は何時代？" faq={[...ANSWERS.map((a) => ({ q: a.q, a: `${a.japan}。${a.body}` })), ...FAQ]} />
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 25, fontWeight: 900, color: COLORS.ink, lineHeight: 1.4, marginTop: 16, marginBottom: 14 }}>
          中国の◯◯時代、日本は何時代？
        </h1>
        <ArticleDates path="/china-japan-eras" />
        <p style={{ fontSize: 13.5, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 24 }}>
          <RubyText text="{{秦|しん}}の{{始皇帝|しこうてい}}の頃の日本は{{弥生|やよい}}時代、三国志の頃は{{卑弥呼|ひみこ}}の時代、{{唐|とう}}の頃は飛鳥〜平安時代、明の頃は室町〜江戸時代です。中国の王朝別に日本の時代を一問一答でまとめました。日本の時代からの逆引きや、人物・作品からの早見もあります。" />
        </p>

        <InArticleAd />

        <h2 id="list" style={h2Style}>王朝別の早見表</h2>
        <p style={{ fontSize: 12, color: COLORS.inkSoft, marginBottom: 8 }}>王朝名を選ぶと、下のくわしい答えに進みます。</p>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, lineHeight: 1.7, color: COLORS.inkSoft }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${COLORS.mist}` }}>
              <th scope="col" style={cell}>中国</th>
              <th scope="col" style={cell}>日本は何時代？</th>
            </tr>
          </thead>
          <tbody>
            {ANSWERS.map((a) => (
              <tr key={a.id} style={{ borderBottom: "1px solid #E6DEC6" }}>
                <th scope="row" style={{ ...cell, width: "46%" }}>
                  <a href={`#${a.id}`} style={linkStyle}><RubyText text={a.name} /></a>
                  <div style={{ fontSize: 12, fontWeight: 400 }}>{a.period}</div>
                </th>
                <td style={{ ...cell, fontWeight: 700, color: COLORS.ink }}><RubyText text={a.japan} /></td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 id="year" style={h2Style}>西暦から調べる</h2>
        <EraYearLookup />

        <h2 id="answers" style={h2Style}>王朝別のくわしい答え</h2>
        <div className="flex flex-col gap-3">
          {ANSWERS.map((a) => (
            <section key={a.id} id={a.id} style={{ ...cardStyle, padding: "14px 16px", scrollMarginTop: 16 }}>
              <h3 style={{ fontFamily: "var(--font-serif), serif", fontSize: 15.5, fontWeight: 700, color: COLORS.ink }}>{a.q}</h3>
              <p style={{ fontFamily: "var(--font-serif), serif", fontSize: 17, fontWeight: 900, color: COLORS.vermilion, marginTop: 4 }}>
                <RubyText text={a.japan} />
              </p>
              <div style={{ fontSize: 12, color: COLORS.goldText, marginTop: 2 }}>{a.period}</div>
              <p style={{ fontSize: 13, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 6 }}>
                <RubyText text={a.body} />
              </p>
              <div className="flex gap-x-4 gap-y-1 flex-wrap" style={{ fontSize: 12, marginTop: 8 }}>
                <Link href={`/eras/${a.id}`} style={linkStyle}>どんな時代？ →</Link>
                <Link href={japanChinaTimelineHref(a.id)} style={linkStyle}>出来事を日本史と並べて見る →</Link>
              </div>
            </section>
          ))}
        </div>

        <h2 id="reverse" style={h2Style}>逆引き：日本の◯◯時代、中国は何時代？</h2>
        <Table head={["日本", "年代", "同じ頃の中国"]} rows={REVERSE} />

        <h2 id="people" style={h2Style}>あの人物の頃、日本は何時代？</h2>
        <Table head={["人物", "年代", "日本"]} rows={PEOPLE} />

        <h2 id="works" style={h2Style}>あの作品の頃、日本は何時代？</h2>
        <Table head={["作品", "描かれる時代", "日本"]} rows={WORKS} />

        <h2 id="faq" style={h2Style}>よくある疑問</h2>
        <div className="flex flex-col gap-3">
          {FAQ.map((f) => (
            <div key={f.q} style={{ ...cardStyle, padding: "12px 14px" }}>
              <h3 style={{ fontFamily: "var(--font-serif), serif", fontSize: 14.5, fontWeight: 700, color: COLORS.ink, marginBottom: 6 }}>Q. {f.q}</h3>
              <p style={{ fontSize: 13, lineHeight: 1.85, color: COLORS.inkSoft }}><RubyText text={f.a} /></p>
            </div>
          ))}
        </div>

        <section style={{ marginTop: 32 }}>
          <div className="flex items-center gap-2.5 flex-wrap">
            <NavButton href="/japan-china-timeline" variant="solid">日本史・中国史 対照年表</NavButton>
            <NavButton href="/world-china-timeline" variant="outline">中国史・世界史 対照年表</NavButton>
            <NavButton href="/mnemonics" variant="outline">王朝の覚え方</NavButton>
          </div>
        </section>

        <ArticleEndMatter path="/china-japan-eras" />


        <ArticleEndAd />

        <RelatedEraGuides path={PATH} />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
