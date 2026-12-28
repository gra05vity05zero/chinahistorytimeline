import Link from "next/link";
import { COLORS, SITE_NAME, buildOpenGraph, buildTwitter, findEventBySlug } from "@/lib/data";
import { realPersonHref } from "@/lib/dramas";
import { REBELLIONS, REBELLION_TYPES } from "@/lib/rebellions";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";
import { bilingualAlternates } from "@/lib/en";
import { PageJsonLd } from "@/components/JsonLd";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";
import { NextReads } from "@/components/NextReads";

const PATH = "/rebellions";
const title = "中国の反乱一覧｜黄巾の乱・安史の乱・太平天国の乱は誰がいつの王朝で起こした？";
const fullTitle = `${title} | ${SITE_NAME}`;
const description = `中国史の主な反乱${REBELLIONS.length}件を年代順の表で比較。陳勝・呉広の乱（秦）、赤眉の乱（新）、黄巾の乱（後漢）、安史の乱・黄巣の乱（唐）、紅巾の乱（元）、太平天国の乱（清）などを、起こした人物・原因・結果とまぎらわしい反乱の違いまで解説します。`;

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates(PATH, "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: PATH, type: "article" }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

// リンク先が見つからないときはビルドを止める（slug や人物名の書き間違いに気づくため）
const ITEMS = REBELLIONS.map((r) => {
  if (r.event && !findEventBySlug(r.event)) throw new Error(`反乱一覧: 出来事がありません: ${r.event}`);
  const people = r.people.map((id) => {
    const href = realPersonHref(id);
    if (!href) throw new Error(`反乱一覧: 人物ページがありません: ${id}`);
    return { href, name: id.split("/")[1] };
  });
  return { ...r, people, link: r.event ? { href: `/events/${r.event}`, label: "この出来事をくわしく見る" } : r.page };
});

const CONFUSING = [
  { a: "{{黄巾|こうきん}}の乱（184年・後漢）", b: "{{紅巾|こうきん}}の乱（1351年・元）", point: "読みは同じ。黄色い布の{{張角|ちょうかく}}が後漢、赤い頭巾の{{白蓮教徒|びゃくれんきょうと}}が元" },
  { a: "{{紅巾|こうきん}}の乱（1351年・元）", b: "{{白蓮教徒|びゃくれんきょうと}}の乱（1796年・{{清|しん}}）", point: "どちらも白蓮教徒が中心。教科書で「白蓮教徒の乱」といえば、ふつう清のほう" },
  { a: "{{安史|あんし}}の乱（755年・{{唐|とう}}）", b: "{{黄巣|こうそう}}の乱（875年・{{唐|とう}}）", point: "唐が衰えはじめたのが安史の乱（{{節度使|せつどし}}の反乱）、滅亡を決定づけたのが黄巣の乱（塩の密売人の反乱）" },
  { a: "八王の乱（291年）", b: "{{永嘉|えいか}}の乱（311年）", point: "八王は皇族どうしの内乱、永嘉は{{匈奴|きょうど}}の国による{{洛陽|らくよう}}の占領。どちらも{{西晋|せいしん}}" },
  { a: "太平天国（1851年）", b: "{{義和団|ぎわだん}}（1900年）", point: "「{{滅満興漢|めつまんこうかん}}」で清を倒そうとしたのが太平天国、「{{扶清滅洋|ふしんめつよう}}」で外国を追い払おうとしたのが義和団" },
];

const FAQ = [
  { q: "中国で最初の大きな農民反乱は？", a: "前209年に秦で起きた陳勝・呉広の乱です。半年ほどで敗れましたが、各地の挙兵を呼び、秦の滅亡につながりました。" },
  { q: "王朝が滅びる原因になった反乱は？", a: "秦の陳勝・呉広の乱、新の赤眉・緑林の乱、後漢の黄巾の乱、唐の黄巣の乱、元の紅巾の乱、明の李自成の乱などです。直接王朝を倒したものと、衰えるきっかけになったものがあります。" },
  { q: "唐の時代に起きた反乱は？", a: "755年の安史の乱と、875年の黄巣の乱が代表的です。安史の乱は節度使の安禄山と部下の史思明、黄巣の乱は塩の密売人だった王仙芝と黄巣が起こしました。" },
  { q: "清の時代に起きた反乱は？", a: "1673年の三藩の乱、1796年の白蓮教徒の乱、1851年の太平天国の乱、1900年の義和団事件が代表的です。" },
  { q: "宗教と関係の深い反乱は？", a: "太平道の黄巾の乱（後漢）、白蓮教の紅巾の乱（元）と白蓮教徒の乱（清）、キリスト教の影響を受けた拝上帝会の太平天国の乱（清）などがあります。" },
];

const SERIF = "var(--font-serif), serif";
const H2 = { fontFamily: SERIF, fontSize: 19, fontWeight: 900, color: COLORS.ink, marginTop: 40, marginBottom: 12, paddingLeft: 10, borderLeft: `4px solid ${COLORS.vermilion}`, scrollMarginTop: 16 };
const TEXT = { fontSize: 13.5, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 14 };
const CARD = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };
const TH = { padding: "8px 10px", textAlign: "left", fontWeight: 700, color: COLORS.ink, borderBottom: "1px solid #DCD3B8", whiteSpace: "nowrap" };
const TD = { padding: "8px 10px", verticalAlign: "top", borderBottom: "1px solid #E8E0C8", color: COLORS.inkSoft };
const LINK = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist, textUnderlineOffset: 3 };

export default function RebellionsPage() {
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: SERIF, fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>中国の反乱一覧</h1>
        <ArticleDates path={PATH} />
        <PageJsonLd path={PATH} title={title} description={description} breadcrumbName="中国の反乱一覧" faq={FAQ} />
        <p style={TEXT}>
          <RubyText
            text={
              "中国では、王朝の終わりが近づくと大きな反乱がくり返し起きました。{{秦|しん}}の{{陳勝|ちんしょう}}・{{呉広|ごこう}}の乱、後漢の{{黄巾|こうきん}}の乱、{{唐|とう}}の{{黄巣|こうそう}}の乱、元の{{紅巾|こうきん}}の乱、明の{{李自成|りじせい}}の乱は、どれも王朝の滅亡につながっています。" +
              `このページでは主な反乱${REBELLIONS.length}件を年代順に並べ、「誰が・いつ・どの王朝で起こし、どうなったか」をまとめました。`
            }
          />
        </p>

        <h2 id="list" style={H2}>中国の主な反乱 早見表</h2>
        <p style={{ ...TEXT, fontSize: 12.5, marginBottom: 8 }}>反乱の名前を押すと、原因と結果の説明に移ります。</p>
        <div className="overflow-x-auto" style={CARD}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
            <thead>
              <tr style={{ backgroundColor: "#F3ECD9" }}>
                <th scope="col" style={TH}>反乱</th>
                <th scope="col" style={TH}>王朝・年</th>
                <th scope="col" style={TH}>起こした人</th>
                <th scope="col" className="hidden sm:table-cell" style={TH}>中心</th>
              </tr>
            </thead>
            <tbody>
              {ITEMS.map((r) => (
                <tr key={r.id}>
                  <td style={{ ...TD, fontWeight: 700 }}>
                    <a href={`#${r.id}`} style={LINK}>
                      <RubyText text={r.name} />
                    </a>
                  </td>
                  <td style={TD}>
                    <span style={{ display: "block", color: COLORS.ink }}>
                      <RubyText text={r.dynasty} />
                    </span>
                    {r.years}
                  </td>
                  <td style={TD}>
                    <RubyText text={r.leader} />
                  </td>
                  <td className="hidden sm:table-cell" style={{ ...TD, whiteSpace: "nowrap" }}>{REBELLION_TYPES[r.type].label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul style={{ fontSize: 12.5, lineHeight: 1.9, color: COLORS.inkSoft, marginTop: 10 }}>
          {Object.entries(REBELLION_TYPES).map(([key, t]) => (
            <li key={key}>
              <strong style={{ color: COLORS.ink }}>{t.label}</strong>：<RubyText text={t.desc} />
            </li>
          ))}
        </ul>

        <InArticleAd />

        <h2 id="confusing" style={H2}>まぎらわしい反乱の違い</h2>
        <div className="flex flex-col gap-2.5">
          {CONFUSING.map((c) => (
            <div key={c.a + c.b} style={{ ...CARD, padding: "12px 14px" }}>
              <h3 style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.9, color: COLORS.ink }}>
                <RubyText text={c.a} />
                <span style={{ color: COLORS.goldText, margin: "0 6px" }}>と</span>
                <RubyText text={c.b} />
              </h3>
              <p style={{ fontSize: 13, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 4 }}>
                <RubyText text={c.point} />
              </p>
            </div>
          ))}
        </div>

        <h2 id="details" style={H2}>それぞれの反乱の原因と結果</h2>
        <div className="flex flex-col gap-4">
          {ITEMS.map((r) => (
            <section key={r.id} id={r.id} style={{ ...CARD, padding: "14px 16px", scrollMarginTop: 16 }}>
              <h3 style={{ fontFamily: SERIF, fontSize: 17, fontWeight: 700, color: COLORS.ink }}>
                <RubyText text={r.name} />
              </h3>
              <div style={{ fontSize: 12.5, color: COLORS.goldText, marginTop: 2 }}>
                <RubyText text={`${r.years}・${r.dynasty}／${REBELLION_TYPES[r.type].label}が中心`} />
              </div>
              <dl style={{ fontSize: 13, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 8 }}>
                {[
                  ["起こした人", r.leader],
                  ["原因", r.cause],
                  ["結果", r.result],
                  ["ポイント", r.point],
                ].map(([label, text]) => (
                  <div key={label} style={{ marginBottom: 4 }}>
                    <dt style={{ display: "inline", fontWeight: 700, color: COLORS.ink }}>{label}：</dt>
                    <dd style={{ display: "inline", margin: 0 }}>
                      <RubyText text={text} />
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="flex gap-x-4 gap-y-1 flex-wrap" style={{ fontSize: 12.5, marginTop: 8 }}>
                <Link href={r.link.href} style={LINK}>{r.link.label} →</Link>
                {r.people.map((p) => (
                  <Link key={p.href} href={p.href} style={LINK}>{p.name}</Link>
                ))}
              </div>
            </section>
          ))}
        </div>

        <h2 id="why" style={H2}>なぜ王朝の終わりに反乱が起きるのか</h2>
        <p style={TEXT}>
          <RubyText text="王朝末の反乱には、似た流れがあります。土木工事や戦争、宮廷のぜいたくで税と労役が重くなり、そこへ洪水や{{飢饉|ききん}}が重なって、暮らせなくなった人々が立ち上がるという形です。{{秦|しん}}・新・{{隋|ずい}}・元・明の末期は、いずれもこれに当てはまります。" />
        </p>
        <p style={TEXT}>
          <RubyText text="一方で、反乱を起こした人がそのまま新しい王朝を開くことは多くありません。{{陳勝|ちんしょう}}や{{黄巣|こうそう}}、{{李自成|りじせい}}は敗れ、混乱のなかで力をつけた別の人物や勢力が次の時代をつくりました。{{紅巾|こうきん}}の乱に加わった{{朱元璋|しゅげんしょう}}が明の皇帝になったのは、めずらしい例です。" />
        </p>

        <h2 id="faq" style={H2}>よくある疑問</h2>
        {FAQ.map((f) => (
          <div key={f.q} style={{ ...CARD, padding: "12px 16px", marginBottom: 10 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: COLORS.ink }}>Q. {f.q}</div>
            <p style={{ fontSize: 13, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 6 }}>{f.a}</p>
          </div>
        ))}

        <NextReads path={PATH} />

        <section style={{ marginTop: 32 }}>
          <div className="flex items-center gap-2.5 flex-wrap">
            <NavButton href="/timeline" variant="solid">中国史年表で見る</NavButton>
            <NavButton href="/glossary" variant="outline">中国史の用語集</NavButton>
          </div>
        </section>

        <ArticleEndMatter path={PATH} />

        <ArticleEndAd />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
