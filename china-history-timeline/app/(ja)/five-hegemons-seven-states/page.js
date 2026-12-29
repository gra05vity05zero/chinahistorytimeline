import Link from "next/link";
import { COLORS, SITE_NAME, buildOpenGraph, buildTwitter, findEventBySlug, stripRuby } from "@/lib/data";
import { realPersonHref } from "@/lib/dramas";
import { HEGEMONS, HEGEMON_LISTS, SEVEN_STATES } from "@/lib/hegemonsAndStates";
import { getIdiomBySlug, idiomPath } from "@/lib/idioms";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";
import { bilingualAlternates } from "@/lib/en";
import { PageJsonLd } from "@/components/JsonLd";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";
import { ZhanguoBorderMap } from "@/components/ZhanguoBorderMap";
import { NextReads } from "@/components/NextReads";

const PATH = "/five-hegemons-seven-states";
const title = "春秋五覇と戦国七雄の一覧｜5人の覇者と7つの国の違い・位置・滅んだ順番";
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  "春秋五覇は春秋時代に諸侯をまとめた5人の君主（斉の桓公・晋の文公など）、戦国七雄は戦国時代に争った7つの国（秦・楚・斉・燕・韓・魏・趙）。書物で変わる五覇の数え方、七雄の位置と都、秦に滅ぼされた順番、覚え方を表と地図でわかりやすく解説します。";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates(PATH, "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: PATH, type: "article" }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

// リンク先が見つからないときはビルドを止める（slug や人物名の書き間違いに気づくため）
function withLinks(item) {
  const links = [];
  if (item.event) {
    const found = findEventBySlug(item.event);
    if (!found) throw new Error(`五覇と七雄: 出来事がありません: ${item.event}`);
    links.push({ href: `/events/${item.event}`, label: `${stripRuby(found.event.title)} →` });
  }
  if (item.page) links.push({ href: item.page.href, label: `${stripRuby(item.page.label)} →` });
  item.people.forEach((id) => {
    const href = realPersonHref(id);
    if (!href) throw new Error(`五覇と七雄: 人物ページがありません: ${id}`);
    links.push({ href, label: id.split("/")[1] });
  });
  item.idioms.forEach((slug) => {
    const idiom = getIdiomBySlug(slug);
    if (!idiom) throw new Error(`五覇と七雄: 故事成語がありません: ${slug}`);
    links.push({ href: idiomPath(slug), label: `「${stripRuby(idiom.phrase)}」` });
  });
  return { ...item, links };
}

const RULERS = HEGEMONS.map(withLinks);
const STATES = SEVEN_STATES.map(withLinks);
const LISTS = Object.entries(HEGEMON_LISTS);
LISTS.forEach(([key]) => {
  const n = HEGEMONS.filter((h) => h.lists.includes(key)).length;
  if (n !== 5) throw new Error(`五覇と七雄: ${key} の五覇が${n}人になっています`);
});
const FALL_ORDER = STATES.filter((s) => s.order).sort((x, y) => x.order - y.order);

const COMPARE = [
  ["何の数？", "5人の君主", "7つの国"],
  ["時代", "春秋時代（前770〜前403年）", "戦国時代（前403〜前221年）"],
  ["{{周|しゅう}}の王との関係", "王を立て、その代わりに諸侯をまとめる", "自分たちも「王」を名乗る"],
  ["めざしたもの", "諸侯のまとめ役（覇者）", "領土の拡大と天下統一"],
  ["並び立ったか", "約200年の間に順に現れた", "同じ時期に7か国が並んで争った"],
];

const FAQ = [
  { q: "春秋五覇とは誰のこと？", a: "春秋時代に諸侯をまとめた5人の覇者です。斉の桓公と晋の文公は必ず入り、残る3人は書物によって違います。『荀子』は楚の荘王・呉王闔閭・越王勾践を挙げ、秦の穆公や宋の襄公を入れる数え方もあります。" },
  { q: "戦国七雄とはどの国のこと？", a: "秦（しん）・楚（そ）・斉（せい）・燕（えん）・韓（かん）・魏（ぎ）・趙（ちょう）の7か国です。" },
  { q: "春秋五覇と戦国七雄の違いは？", a: "春秋五覇は「人」、戦国七雄は「国」です。五覇は周の王を立てながら諸侯をまとめた君主、七雄は天下統一をめざして争った国々を指します。" },
  { q: "戦国七雄が滅んだ順番は？", a: "韓（前230年）、趙（前228年）、魏（前225年）、楚（前223年）、燕（前222年）、斉（前221年）の順に秦に滅ぼされました。" },
  { q: "春秋時代の晋と、秦はどう違う？", a: "どちらも「しん」と読みますが別の国です。晋は春秋時代の大国で、のちに韓・魏・趙に分かれました。秦は西の国で、前221年に天下を統一しました。" },
  { q: "戦国七雄で最も強かった国は？", a: "時期によって変わります。初めは改革を進めた魏、続いて斉と秦が強くなり、前260年の長平の戦いの後は秦が圧倒しました。" },
];

const SERIF = "var(--font-serif), serif";
const H2 = { fontFamily: SERIF, fontSize: 19, fontWeight: 900, color: COLORS.ink, marginTop: 40, marginBottom: 12, paddingLeft: 10, borderLeft: `4px solid ${COLORS.vermilion}`, scrollMarginTop: 16 };
const TEXT = { fontSize: 13.5, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 14 };
const CARD = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };
const TH = { padding: "8px 10px", textAlign: "left", fontWeight: 700, color: COLORS.ink, borderBottom: "1px solid #DCD3B8", whiteSpace: "nowrap" };
const TD = { padding: "8px 10px", verticalAlign: "top", borderBottom: "1px solid #E8E0C8", color: COLORS.inkSoft };
const LINK = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist, textUnderlineOffset: 3 };

export default function FiveHegemonsSevenStatesPage() {
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: SERIF, fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>
          <RubyText text="{{春秋五覇|しゅんじゅうごは}}と{{戦国七雄|せんごくしちゆう}}" />
        </h1>
        <ArticleDates path={PATH} />
        <PageJsonLd path={PATH} title={title} description={description} breadcrumbName="春秋五覇と戦国七雄" faq={FAQ} />
        <p style={TEXT}>
          <RubyText text="{{春秋五覇|しゅんじゅうごは}}は、春秋時代に諸侯をまとめた5人の君主のこと。{{戦国七雄|せんごくしちゆう}}は、戦国時代に天下を争った7つの国のことです。名前は似ていますが、五覇は「人」、七雄は「国」を数えています。" />
        </p>

        <h2 id="difference" style={H2}>春秋五覇と戦国七雄の違い</h2>
        <div className="overflow-x-auto" style={CARD}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
            <thead>
              <tr style={{ backgroundColor: "#F3ECD9" }}>
                <th scope="col" style={TH}><span className="sr-only">項目</span></th>
                <th scope="col" style={TH}>春秋五覇</th>
                <th scope="col" style={TH}>戦国七雄</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([label, x, y]) => (
                <tr key={label}>
                  <th scope="row" style={{ ...TD, textAlign: "left", fontWeight: 700, color: COLORS.ink }}><RubyText text={label} /></th>
                  <td style={TD}>{x}</td>
                  <td style={TD}>{y}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="hegemons" style={H2}>春秋五覇は誰？ 書物で変わる5人</h2>
        <p style={TEXT}>
          <RubyText text="{{斉|せい}}の{{桓公|かんこう}}と{{晋|しん}}の{{文公|ぶんこう}}は必ず入りますが、残りの3人は書物によって違います。代表的な3つの数え方を比べると、次の8人の名前が挙がります。" />
        </p>
        <div className="overflow-x-auto" style={CARD}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
            <thead>
              <tr style={{ backgroundColor: "#F3ECD9" }}>
                <th scope="col" style={TH}>君主</th>
                {LISTS.map(([key, l]) => (
                  <th key={key} scope="col" style={{ ...TH, whiteSpace: "normal", textAlign: "center" }}>
                    <RubyText text={l.label} />
                    <span style={{ display: "block", fontSize: 11, fontWeight: 400, color: COLORS.inkSoft }}><RubyText text={l.note} /></span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RULERS.map((r) => (
                <tr key={r.id}>
                  <td style={{ ...TD, fontWeight: 700 }}>
                    <span style={{ color: COLORS.ink }}><RubyText text={`${r.state}の`} /></span>
                    <a href={`#${r.id}`} style={LINK}><RubyText text={r.name} /></a>
                  </td>
                  {LISTS.map(([key]) => (
                    <td key={key} style={{ ...TD, textAlign: "center", color: r.lists.includes(key) ? COLORS.vermilion : COLORS.mist }}>
                      {r.lists.includes(key) ? "○" : "—"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: 12, lineHeight: 1.8, color: COLORS.inkSoft, marginTop: 10 }}>
          <RubyText text="※このほかの組み合わせを挙げる書物もあります。覚えるときは、どの数え方にも入る桓公と文公から始めるのがおすすめです。" />
        </p>

        <InArticleAd />

        <h2 id="hegemon-details" style={H2}>覇者それぞれの業績</h2>
        <div className="flex flex-col gap-4">
          {RULERS.map((r) => (
            <section key={r.id} id={r.id} style={{ ...CARD, padding: "14px 16px", scrollMarginTop: 16 }}>
              <h3 style={{ fontFamily: SERIF, fontSize: 17, fontWeight: 700, color: COLORS.ink }}>
                <RubyText text={`${r.state}の${r.name}`} />
              </h3>
              <div style={{ fontSize: 12.5, color: COLORS.goldText, marginTop: 2 }}>
                <RubyText text={`在位 ${r.reign}`} />
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 8 }}>
                <RubyText text={r.text} />
              </p>
              <p style={{ fontSize: 13, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 4 }}>
                <strong style={{ color: COLORS.ink }}>ポイント：</strong>
                <RubyText text={r.point} />
              </p>
              <div className="flex gap-x-4 gap-y-1 flex-wrap" style={{ fontSize: 12.5, marginTop: 8 }}>
                {r.links.map((l) => (
                  <Link key={l.href} href={l.href} style={LINK}>{l.label}</Link>
                ))}
              </div>
            </section>
          ))}
        </div>

        <h2 id="states" style={H2}>戦国七雄 早見表</h2>
        <div className="overflow-x-auto" style={CARD}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
            <thead>
              <tr style={{ backgroundColor: "#F3ECD9" }}>
                <th scope="col" style={TH}>国</th>
                <th scope="col" style={TH}>位置</th>
                <th scope="col" style={TH}>都</th>
                <th scope="col" style={TH}>滅亡</th>
              </tr>
            </thead>
            <tbody>
              {STATES.map((r) => (
                <tr key={r.id}>
                  <td style={{ ...TD, fontWeight: 700 }}><a href={`#${r.id}`} style={LINK}><RubyText text={r.name} /></a></td>
                  <td style={TD}>
                    <span style={{ display: "block", color: COLORS.ink }}>{r.place}</span>
                    <RubyText text={r.now} />
                  </td>
                  <td style={TD}><RubyText text={r.capital} /></td>
                  <td style={TD}>{r.fell}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="remember" style={H2}>戦国七雄の覚え方</h2>
        <p style={TEXT}>
          <RubyText text="地図の上で「外側の4つ」と「内側の3つ」に分けると覚えやすくなります。" />
        </p>
        <ul style={{ ...CARD, padding: "12px 16px", fontSize: 13.5, lineHeight: 2, color: COLORS.inkSoft }}>
          <li><strong style={{ color: COLORS.ink }}>外側</strong>：<RubyText text="西の{{秦|しん}}、南の{{楚|そ}}、東の{{斉|せい}}、北の{{燕|えん}}" /></li>
          <li><strong style={{ color: COLORS.ink }}>内側</strong>：<RubyText text="{{韓|かん}}・{{魏|ぎ}}・{{趙|ちょう}}（もとは{{晋|しん}}という一つの国）" /></li>
        </ul>
        <p style={{ ...TEXT, marginTop: 12 }}>
          <RubyText text="春秋時代の大国だった{{晋|しん}}を、家臣の韓・魏・趙の三家が分け合い、前403年に周の王から諸侯と認められました。これを{{三家分晋|さんかぶんしん}}といい、戦国時代の始まりとされます。" />
        </p>

        <h2 id="map" style={H2}>地図で見る戦国七雄</h2>
        <ZhanguoBorderMap />

        <h2 id="fall-order" style={{ ...H2, marginTop: 12 }}>秦に滅ぼされた順番</h2>
        <ol className="flex flex-wrap items-center gap-y-2" style={{ ...CARD, padding: "12px 14px", fontSize: 13.5, lineHeight: 2 }}>
          {FALL_ORDER.map((r, i) => (
            <li key={r.id} style={{ color: COLORS.inkSoft }}>
              <a href={`#${r.id}`} style={{ ...LINK, fontWeight: 700 }}><RubyText text={r.name} /></a>
              <span style={{ fontSize: 12 }}>（{r.fell}）</span>
              {i < FALL_ORDER.length - 1 && <span aria-hidden="true" style={{ color: COLORS.goldText, margin: "0 6px" }}>→</span>}
            </li>
          ))}
        </ol>
        <p style={{ ...TEXT, marginTop: 12 }}>
          <RubyText text="秦王政（のちの{{始皇帝|しこうてい}}）は、隣の小国の韓から始めて、約10年で6か国をすべて滅ぼしました。最も遠い斉は秦と争わずにいたため最後まで残りましたが、ほとんど戦わずに降伏しました。" />
        </p>

        <h2 id="state-details" style={H2}>7つの国の特徴</h2>
        <div className="flex flex-col gap-4">
          {STATES.map((r) => (
            <section key={r.id} id={r.id} style={{ ...CARD, padding: "14px 16px", scrollMarginTop: 16 }}>
              <h3 style={{ fontFamily: SERIF, fontSize: 17, fontWeight: 700, color: COLORS.ink }}>
                <RubyText text={r.name} />
              </h3>
              <div style={{ fontSize: 12.5, color: COLORS.goldText, marginTop: 2 }}>
                <RubyText text={`${r.place}／都：${r.capital}／${r.order ? `${r.fell}に滅亡` : r.fell}`} />
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 8 }}>
                <RubyText text={r.text} />
              </p>
              <p style={{ fontSize: 13, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 4 }}>
                <strong style={{ color: COLORS.ink }}>ポイント：</strong>
                <RubyText text={r.point} />
              </p>
              <div className="flex gap-x-4 gap-y-1 flex-wrap" style={{ fontSize: 12.5, marginTop: 8 }}>
                {r.links.map((l) => (
                  <Link key={l.href} href={l.href} style={LINK}>{l.label}</Link>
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
