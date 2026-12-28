import Link from "next/link";
import { COLORS, SITE_NAME, buildOpenGraph, buildTwitter, findEventBySlug, stripRuby } from "@/lib/data";
import { realPersonHref } from "@/lib/dramas";
import { NORTHERN_PEOPLES } from "@/lib/northernPeoples";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";
import { bilingualAlternates } from "@/lib/en";
import { PageJsonLd } from "@/components/JsonLd";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";
import { NextReads } from "@/components/NextReads";

const PATH = "/northern-peoples";
const title = "中国史の北方民族一覧｜匈奴・鮮卑・突厥・契丹・女真の順番と建てた国";
const fullTitle = `${title} | ${SITE_NAME}`;
const description = `中国史に登場する北方民族${NORTHERN_PEOPLES.length}を、時代順の表で整理。匈奴・鮮卑・羯・氐・羌の五胡から、柔然・突厥・ウイグル、契丹（遼）・タングート（西夏）・女真（金）・モンゴル（元）・満洲（清）まで、活躍した時代と建てた国、まぎらわしい民族の違いを解説します。`;

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates(PATH, "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: PATH, type: "article" }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

// リンク先が見つからないときはビルドを止める（slug や人物名の書き間違いに気づくため）
const ITEMS = NORTHERN_PEOPLES.map((r) => {
  const found = r.event && findEventBySlug(r.event);
  if (r.event && !found) throw new Error(`北方民族一覧: 出来事がありません: ${r.event}`);
  const people = r.people.map((id) => {
    const href = realPersonHref(id);
    if (!href) throw new Error(`北方民族一覧: 人物ページがありません: ${id}`);
    return { href, name: id.split("/")[1] };
  });
  return { ...r, people, link: found ? { href: `/events/${r.event}`, label: stripRuby(found.event.title) } : r.page };
});

// モンゴル高原を支配した順
const STEPPE = ["kyodo", "senpi", "juzen", "tokketsu", "uighur", "kittan", "mongol"].map((id) => {
  const item = ITEMS.find((r) => r.id === id);
  if (!item) throw new Error(`北方民族一覧: 民族がありません: ${id}`);
  return item;
});

const CONQUEST = [
  { state: "{{遼|りょう}}", people: "{{契丹|きったん}}", years: "916〜1125年", area: "{{燕雲十六州|えんうんじゅうろくしゅう}}など華北の北の端" },
  { state: "金", people: "{{女真|じょしん}}", years: "1115〜1234年", area: "{{淮河|わいが}}より北の華北" },
  { state: "元", people: "モンゴル", years: "1271〜1368年", area: "中国全土" },
  { state: "{{清|しん}}", people: "{{満洲|まんしゅう}}", years: "1636〜1912年", area: "中国全土（1644年に北京へ）" },
];

const CONFUSING = [
  { a: "{{契丹|きったん}}", b: "{{遼|りょう}}", point: "契丹は民族の名、遼はその国の名。国号は「契丹」と「遼」が時期によって使い分けられた" },
  { a: "{{女真|じょしん}}", b: "{{満洲|まんしゅう}}", point: "同じ系統の民族。12世紀に金を建てたときは女真、17世紀にホンタイジが満洲と改め、清を建てた" },
  { a: "金", b: "{{後金|こうきん}}", point: "金は1115年に{{完顔阿骨打|わんやんあくだ}}が、後金は1616年にヌルハチが建てた国。後金はのちに国号を清に改めた" },
  { a: "{{突厥|とっけつ}}", b: "ウイグル", point: "どちらもトルコ系。{{唐|とう}}の太宗が破ったのが東突厥、{{安史|あんし}}の乱で唐を助けたのがウイグル" },
  { a: "モンゴル（{{韃靼|だったん}}）", b: "オイラト", point: "明の時代、モンゴル高原の東のモンゴルを明は韃靼（タタール）と呼び、西のオイラトと区別した。{{土木|どぼく}}の変を起こしたのはオイラト" },
  { a: "{{西夏|せいか}}", b: "{{吐蕃|とばん}}", point: "西夏はタングートが11世紀に西北に建てた国。吐蕃は7〜9世紀にチベット高原にあった国で、唐と争った" },
];

const FAQ = [
  { q: "五胡とはどの民族のこと？", a: "匈奴（きょうど）・鮮卑（せんぴ）・羯（けつ）・氐（てい）・羌（きょう）の5つです。4世紀初めから華北に次々と国を建て、五胡十六国時代と呼ばれます。" },
  { q: "モンゴル高原を支配した民族の順番は？", a: "おおまかには、匈奴、鮮卑、柔然、突厥、ウイグル、契丹、モンゴルの順です。ウイグルと契丹の間には、ウイグルを破ったキルギスの時期があります。" },
  { q: "征服王朝とは？", a: "北方民族が建て、中国の一部または全部を支配した王朝のうち、遼（契丹）・金（女真）・元（モンゴル）・清（満洲）の4つを指す言葉です。自分たちの制度や文化を保ちながら漢人を治めた点が特徴とされます。" },
  { q: "北魏は征服王朝に入る？", a: "ふつうは入れません。鮮卑が建てた北魏は、中国の内側に移り住んだ人々がしだいに力をつけて建てた国とみなされ、遼・金・元・清とは区別されます。" },
  { q: "北方民族が中国全土を支配した王朝は？", a: "モンゴルの元と、満洲の清の2つです。" },
  { q: "万里の長城はどの民族を防ぐためのもの？", a: "秦や漢の時代は主に匈奴、今残る長城の多くを築いた明の時代はモンゴルやオイラトなどに備えるためのものでした。" },
];

const SERIF = "var(--font-serif), serif";
const H2 = { fontFamily: SERIF, fontSize: 19, fontWeight: 900, color: COLORS.ink, marginTop: 40, marginBottom: 12, paddingLeft: 10, borderLeft: `4px solid ${COLORS.vermilion}`, scrollMarginTop: 16 };
const TEXT = { fontSize: 13.5, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 14 };
const CARD = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };
const TH = { padding: "8px 10px", textAlign: "left", fontWeight: 700, color: COLORS.ink, borderBottom: "1px solid #DCD3B8", whiteSpace: "nowrap" };
const TD = { padding: "8px 10px", verticalAlign: "top", borderBottom: "1px solid #E8E0C8", color: COLORS.inkSoft };
const LINK = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist, textUnderlineOffset: 3 };

export default function NorthernPeoplesPage() {
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: SERIF, fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>中国史の北方民族一覧</h1>
        <ArticleDates path={PATH} />
        <PageJsonLd path={PATH} title={title} description={description} breadcrumbName="中国史の北方民族一覧" faq={FAQ} />
        <p style={TEXT}>
          <RubyText
            text={
              "中国の歴史は、北の草原や森林に暮らす民族との関わりぬきには語れません。漢を苦しめた{{匈奴|きょうど}}、{{北魏|ほくぎ}}を建てた{{鮮卑|せんぴ}}、{{唐|とう}}と争った{{突厥|とっけつ}}、{{遼|りょう}}の{{契丹|きったん}}、金の{{女真|じょしん}}、元のモンゴル、そして{{清|しん}}の{{満洲|まんしゅう}}と、時代ごとに主役が入れかわりました。" +
              `このページでは主な${NORTHERN_PEOPLES.length}の民族を時代順に並べ、「いつ活躍し、どの国を建てたか」をまとめました。`
            }
          />
        </p>

        <h2 id="list" style={H2}>北方民族 早見表</h2>
        <p style={{ ...TEXT, fontSize: 12.5, marginBottom: 8 }}>民族の名前を押すと、くわしい説明に移ります。「五胡」の印は五胡十六国時代の五胡にふくまれる民族です。</p>
        <div className="overflow-x-auto" style={CARD}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
            <thead>
              <tr style={{ backgroundColor: "#F3ECD9" }}>
                <th scope="col" style={TH}>民族</th>
                <th scope="col" style={TH}>時代</th>
                <th scope="col" style={TH}>建てた国</th>
                <th scope="col" className="hidden sm:table-cell" style={TH}>系統</th>
              </tr>
            </thead>
            <tbody>
              {ITEMS.map((r) => (
                <tr key={r.id}>
                  <td style={{ ...TD, fontWeight: 700 }}>
                    <a href={`#${r.id}`} style={LINK}>
                      <RubyText text={r.name} />
                    </a>
                    {r.goko && <span style={{ display: "block", fontSize: 11, fontWeight: 400, color: COLORS.goldText }}>五胡</span>}
                  </td>
                  <td style={TD}>
                    <span style={{ display: "block", color: COLORS.ink }}>
                      <RubyText text={r.eras} />
                    </span>
                    {r.years}
                  </td>
                  <td style={TD}>
                    <RubyText text={r.states} />
                  </td>
                  <td className="hidden sm:table-cell" style={TD}>{r.origin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: 12, lineHeight: 1.8, color: COLORS.inkSoft, marginTop: 10 }}>
          <RubyText text="※{{犬戎|けんじゅう}}・{{月氏|げっし}}・{{氐|てい}}・{{羌|きょう}}・タングートは西や北西の民族ですが、北方民族とあわせて学ぶことが多いためふくめました。年代は中国史で目立った活動をした時期の目安で、系統には諸説あります。" />
        </p>

        <InArticleAd />

        <h2 id="order" style={H2}>モンゴル高原を支配した民族の順番</h2>
        <p style={TEXT}>
          <RubyText text="北の草原では、強い民族が衰えると次の民族がその場所をおさえました。大きな流れは次の順です。" />
        </p>
        <ol className="flex flex-wrap items-center gap-y-2" style={{ ...CARD, padding: "12px 14px", fontSize: 13.5, lineHeight: 2 }}>
          {STEPPE.map((r, i) => (
            <li key={r.id} style={{ color: COLORS.inkSoft }}>
              <a href={`#${r.id}`} style={{ ...LINK, fontWeight: 700 }}>
                <RubyText text={r.name.replace(/（.*）$/, "")} />
              </a>
              {i < STEPPE.length - 1 && <span aria-hidden="true" style={{ color: COLORS.goldText, margin: "0 8px" }}>→</span>}
            </li>
          ))}
        </ol>
        <p style={{ ...TEXT, marginTop: 12 }}>
          <RubyText text="ウイグルが840年にキルギスに敗れたあと、草原にはしばらく大きな国が現れず、10世紀に{{契丹|きったん}}が勢力を広げました。{{女真|じょしん}}と{{満洲|まんしゅう}}は草原ではなく、東北部の森林地帯から出た民族です。" />
        </p>

        <h2 id="conquest" style={H2}>征服王朝（遼・金・元・清）</h2>
        <p style={TEXT}>
          <RubyText text="北方民族が中国の一部や全部を支配した王朝のうち、次の4つを「征服王朝」と呼びます。自分たちの制度や文化を保ちながら、多数の漢人を治めたのが特徴とされます。" />
        </p>
        <div className="overflow-x-auto" style={CARD}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
            <thead>
              <tr style={{ backgroundColor: "#F3ECD9" }}>
                <th scope="col" style={TH}>王朝</th>
                <th scope="col" style={TH}>民族</th>
                <th scope="col" style={TH}>支配した範囲</th>
              </tr>
            </thead>
            <tbody>
              {CONQUEST.map((c) => (
                <tr key={c.state}>
                  <td style={TD}>
                    <span style={{ display: "block", fontWeight: 700, color: COLORS.ink }}>
                      <RubyText text={c.state} />
                    </span>
                    {c.years}
                  </td>
                  <td style={TD}><RubyText text={c.people} /></td>
                  <td style={TD}><RubyText text={c.area} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="confusing" style={H2}>まぎらわしい民族・国の違い</h2>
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

        <h2 id="details" style={H2}>それぞれの民族の歴史</h2>
        <div className="flex flex-col gap-4">
          {ITEMS.map((r) => (
            <section key={r.id} id={r.id} style={{ ...CARD, padding: "14px 16px", scrollMarginTop: 16 }}>
              <h3 style={{ fontFamily: SERIF, fontSize: 17, fontWeight: 700, color: COLORS.ink }}>
                <RubyText text={r.name} />
              </h3>
              <div style={{ fontSize: 12.5, color: COLORS.goldText, marginTop: 2 }}>
                <RubyText text={`${r.years}／${r.eras}${r.goko ? "／五胡の一つ" : ""}`} />
              </div>
              <dl style={{ fontSize: 13, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 8 }}>
                {[
                  ["いた場所", r.home],
                  ["系統", r.origin],
                  ["建てた国", r.states],
                  ["歴史", r.history],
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
