import Link from "next/link";
import { COLORS, SITE_NAME, buildOpenGraph, buildTwitter } from "@/lib/data";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";
import { AgeCompare } from "@/components/AgeCompare";
import { bilingualAlternates } from "@/lib/en";
import { PageJsonLd } from "@/components/JsonLd";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";
import { getLifespans, getDatedEvents, formatYear, lifeAge } from "@/lib/lifespans";

const PATH = "/age-compare";
const title = "中国史の人物 年齢比べツール｜曹操と劉備は何歳差？赤壁の戦いのとき何歳？";
const fullTitle = `${title} | ${SITE_NAME}`;

const PEOPLE = getLifespans();
const BY_ID = new Map(PEOPLE.map((p) => [p.id, p]));

const description = `始皇帝から毛沢東まで、生年のわかる中国史の人物${PEOPLE.length}人の年齢を比べられるツール。人物と年を選ぶと「赤壁の戦いのとき曹操53歳・劉備47歳・諸葛亮27歳」のように、その年に何歳だったかと年齢差がわかります。生没年・享年の一覧、長生きした人物・若くして亡くなった人物も掲載。`;

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates(PATH, "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: PATH, image: { title: "中国史の人物 年齢比べツール", subtitle: "あの出来事のとき、誰が何歳だった？" } }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

// よく比べられる組み合わせ（ツールのボタンと、本文の「有名な組み合わせ」の両方に使う）
const PRESETS = [
  { label: "三国志の英雄", event: "赤壁の戦い", year: 208, ids: ["sanguo/曹操", "sanguo/劉備", "sanguo/孫権", "sanguo/諸葛亮", "sanguo/周瑜"] },
  { label: "始皇帝と劉邦・項羽", event: "始皇帝の死", year: -210, ids: ["qin/始皇帝", "westernhan/劉邦", "qin/項羽", "westernhan/呂后", "qin/李斯"] },
  { label: "漢の武帝の時代", event: "漠北の戦い", year: -119, ids: ["westernhan/武帝", "westernhan/霍去病", "westernhan/司馬遷", "westernhan/董仲舒"] },
  { label: "玄宗・楊貴妃・李白・杜甫", event: "安史の乱", year: 755, ids: ["tang/唐玄宗", "tang/楊貴妃", "tang/安禄山", "tang/李白", "tang/杜甫"] },
  { label: "王安石と司馬光・蘇軾", event: "王安石の新法の開始", year: 1069, ids: ["northernsong/王安石", "northernsong/司馬光", "northernsong/蘇軾"] },
  { label: "宋の時代", event: "靖康の変・北宋の滅亡", year: 1127, ids: ["northernsong/徽宗", "northernsong/欽宗", "southernsong/高宗", "northernsong/張叔夜", "southernsong/岳飛"] },
  { label: "クビライと北条時宗", event: "文永の役", year: 1274, ids: ["yuan/クビライ", "yuan/北条時宗", "yuan/マルコ・ポーロ"] },
  { label: "康熙帝・雍正帝・乾隆帝", event: "康熙帝の死", year: 1722, ids: ["qing/康熙帝", "qing/雍正帝", "qing/乾隆帝"] },
  { label: "孫文・袁世凱・蔣介石・毛沢東", event: "辛亥革命", year: 1911, ids: ["roc/孫文", "roc/袁世凱", "roc/魯迅", "roc/蔣介石", "prc/毛沢東"] },
];
PRESETS.forEach((pr) =>
  pr.ids.forEach((id) => {
    if (!BY_ID.has(id)) throw new Error(`年齢比べの組み合わせに、生年のわかる人物データがありません: ${id}`);
  })
);

const about = (p) => (p.bornApprox ? "約" : "");
const ageText = (p, year) => `${about(p)}${lifeAge(p.born, year)}歳`;
function diffSentence(a, b) {
  const [older, younger] = a.born <= b.born ? [a, b] : [b, a];
  if (older.born === younger.born) return `${older.name}と${younger.name}は同い年です。`;
  const approx = older.bornApprox || younger.bornApprox ? "約" : "";
  return `${older.name}（${formatYear(older.born)}生まれ）は${younger.name}（${formatYear(younger.born)}生まれ）より${approx}${lifeAge(older.born, younger.born)}歳年上です。`;
}
const P = (id) => BY_ID.get(id);

const FAQ = [
  { q: "曹操と劉備は何歳差？", a: diffSentence(P("sanguo/曹操"), P("sanguo/劉備")) + "孫権は曹操より27歳年下で、曹操の子の曹丕（187年生まれ）とほぼ同世代です。" },
  { q: "赤壁の戦いのとき、諸葛亮は何歳？", a: `赤壁の戦い（208年）のとき、諸葛亮は${ageText(P("sanguo/諸葛亮"), 208)}（数え年で${lifeAge(P("sanguo/諸葛亮").born, 208) + 1}歳）でした。劉備に「三顧の礼」で迎えられた前年（207年）は26歳です。` },
  { q: "劉邦と項羽は何歳離れている？", a: diffSentence(P("westernhan/劉邦"), P("qin/項羽")) + "劉邦の生年には前247年とする説もあり、その場合の差は15歳です。" },
  { q: "李白と杜甫の年齢差は？", a: diffSentence(P("tang/李白"), P("tang/杜甫")) + "2人は744年に洛陽で出会い、ともに旅をしました。このとき李白43歳、杜甫32歳です。" },
  { q: "玄宗と楊貴妃の年齢差は？", a: diffSentence(P("tang/唐玄宗"), P("tang/楊貴妃")) + "楊貴妃が貴妃に立てられた745年、玄宗は60歳、楊貴妃は26歳でした。" },
];

const byAgeDesc = [...PEOPLE].filter((p) => !p.diedUnknown).sort((a, b) => b.age - a.age || a.born - b.born);
const LONGEST = byAgeDesc.slice(0, 10);
const SHORTEST = [...byAgeDesc].reverse().slice(0, 10);

const H2 = { fontFamily: "var(--font-serif), serif", fontSize: 19, fontWeight: 900, color: COLORS.ink, marginTop: 40, marginBottom: 12, paddingLeft: 10, borderLeft: `4px solid ${COLORS.vermilion}` };
const H3 = { fontFamily: "var(--font-serif), serif", fontSize: 15.5, fontWeight: 900, color: COLORS.ink, marginTop: 22, marginBottom: 6 };
const TEXT = { fontSize: 13.5, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 14 };
const CARD = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };
const TH = { padding: "7px 8px", fontSize: 11.5, fontWeight: 700, color: "#FBF8F0", backgroundColor: COLORS.ink, textAlign: "left", whiteSpace: "nowrap" };
const TD = { padding: "6px 8px", fontSize: 12.5, color: COLORS.inkSoft, borderTop: "1px solid #DCD3B8", verticalAlign: "top" };
const LINK = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };

const lifeRange = (p) => `${formatYear(p.born)}${p.bornApprox ? "頃" : ""}〜${formatYear(p.died)}${p.diedApprox ? "頃" : ""}`;

function RankTable({ caption, rows }) {
  return (
    <div style={{ overflowX: "auto", marginBottom: 16 }}>
      <table style={{ width: "100%", borderCollapse: "collapse", ...CARD }}>
        <caption style={{ captionSide: "top", textAlign: "left", fontSize: 12.5, fontWeight: 700, color: COLORS.ink, paddingBottom: 6 }}>{caption}</caption>
        <thead>
          <tr>
            <th style={TH}>順位</th>
            <th style={TH}>人物</th>
            <th style={TH}>時代</th>
            <th style={TH}>生没年</th>
            <th style={TH}>享年</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p, i) => (
            <tr key={p.id}>
              <td style={TD}>{i + 1}</td>
              <td style={{ ...TD, whiteSpace: "nowrap" }}>
                <Link href={p.href} style={LINK}>
                  {p.name}
                </Link>
              </td>
              <td style={TD}>{p.eraName}</td>
              <td style={{ ...TD, whiteSpace: "nowrap" }}>{lifeRange(p)}</td>
              <td style={{ ...TD, fontWeight: 700, color: COLORS.ink, whiteSpace: "nowrap" }}>
                {about(p)}
                {p.age}歳
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AgeComparePage() {
  // ツールに渡すのは表示に要る項目だけ
  const people = PEOPLE.map(({ id, name, eraId, eraName, href, born, bornApprox, died, diedApprox, diedUnknown, age }) => ({ id, name, eraId, eraName, href, born, bornApprox, died, diedApprox, diedUnknown, age }));
  const events = getDatedEvents().filter((ev) => ev.year >= PEOPLE[0].born);
  const presets = PRESETS.map(({ label, year, ids }) => ({ label, year, ids }));

  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>中国史の人物 年齢比べツール</h1>
        <ArticleDates path={PATH} />
        <PageJsonLd path={PATH} title={title} description={description} breadcrumbName="中国史の人物 年齢比べツール" faq={FAQ} />
        <p style={TEXT}>
          <RubyText
            text={
              "赤壁の戦いのとき、曹操と劉備はそれぞれ何歳だったのでしょうか。教科書や小説では同じ場面に登場する人物でも、年齢を並べてみると、親子ほど離れていたり、意外に同世代だったりします。" +
              `このツールでは、当サイトの人物事典のうち生まれた年のわかる${PEOPLE.length}人から好きな人物を選び、年を選ぶだけで、その年に何歳だったかを並べて表示します。年表の出来事から年を選ぶこともできます。` +
              "なお、関羽・張飛・趙雲・韓信のように生まれた年が記録に残っていない（生年不詳の）人物は、年齢を出せないため対象外です。"
            }
          />
        </p>

        <h2 style={H2}>人物と年を選んで年齢を比べる</h2>
        <AgeCompare people={people} events={events} presets={presets} defaultIds={PRESETS[0].ids} defaultYear={PRESETS[0].year} />
        <p style={{ ...TEXT, fontSize: 12, marginTop: 10 }}>
          各人物ページの「生涯年表」の下にあるリンクからも、その人物と同じ時代の人物を並べた状態でこのツールを開けます。比べた結果はページのURLに残るので、そのまま共有できます。
        </p>

        <InArticleAd />

        <h2 style={H2}>有名な組み合わせの年齢</h2>
        <p style={TEXT}>よく一緒に語られる人物たちが、大きな出来事の年にそれぞれ何歳だったかをまとめました。</p>
        {PRESETS.map((pr) => {
          const ps = pr.ids.map(P);
          return (
            <section key={pr.label}>
              <h3 style={H3}>
                {pr.label}：{pr.event}（{formatYear(pr.year)}）のとき
              </h3>
              <p style={{ ...TEXT, marginBottom: 6 }}>
                {ps.map((p, i) => (
                  <span key={p.id}>
                    {i > 0 && "、"}
                    <Link href={p.href} style={LINK}>
                      {p.name}
                    </Link>
                    {pr.year < p.born ? "は未誕生" : pr.year > p.died ? "はすでに死去" : `${ageText(p, pr.year)}`}
                  </span>
                ))}
                。
              </p>
              <p style={{ ...TEXT, fontSize: 12.5 }}>{diffSentence(ps[0], ps[1])}</p>
            </section>
          );
        })}

        <h2 style={H2}>長生きした人物・若くして亡くなった人物</h2>
        <p style={TEXT}>
          <RubyText
            text={
              "生没年のわかる人物を、亡くなったときの年齢（満年齢の目安）で並べました。上位には、近代の政治家や、乾隆帝・梁武帝・武則天のように長く権力の座にあった君主が並びます。" +
              "一方、若くして亡くなった人物には、霍去病・孫策・項羽・周瑜のように戦場で名を上げた武将や、病で早世した皇帝・皇后が並びます。"
            }
          />
        </p>
        <RankTable caption="長生きした人物 トップ10" rows={LONGEST} />
        <RankTable caption="若くして亡くなった人物 トップ10" rows={SHORTEST} />

        <h2 style={H2}>人物の生没年・享年一覧（{PEOPLE.length}人）</h2>
        <p style={TEXT}>
          ツールで選べる人物の一覧です。生まれた年の順に並べています。享年は「没年 − 生年」で出した満年齢の目安で、当時の数え年ではこれより1歳多くなります。生年に「頃」とある人物は、生年に諸説があります。生年不詳の人物は、この一覧にもツールにも含めていません。
        </p>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", ...CARD }}>
            <thead>
              <tr>
                <th style={TH}>人物</th>
                <th style={TH}>時代</th>
                <th style={TH}>生年</th>
                <th style={TH}>没年</th>
                <th style={TH}>享年</th>
              </tr>
            </thead>
            <tbody>
              {PEOPLE.map((p) => (
                <tr key={p.id}>
                  <td style={{ ...TD, whiteSpace: "nowrap" }}>
                    <Link href={p.href} style={LINK}>
                      {p.name}
                    </Link>
                  </td>
                  <td style={TD}>{p.eraName}</td>
                  <td style={{ ...TD, whiteSpace: "nowrap" }}>
                    {formatYear(p.born)}
                    {p.bornApprox ? "頃" : ""}
                  </td>
                  <td style={{ ...TD, whiteSpace: "nowrap" }}>
                    {formatYear(p.died)}
                    {p.diedApprox ? "頃" : ""}
                    {p.diedNote && <div style={{ fontSize: 10.5 }}>{p.diedNote}</div>}
                  </td>
                  <td style={{ ...TD, whiteSpace: "nowrap", color: COLORS.ink }}>{p.diedUnknown ? "不明" : `${about(p)}${p.age}歳`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 style={H2}>年齢の数え方について</h2>
        <p style={TEXT}>
          <RubyText
            text={
              "このページの年齢は、「その年 − 生まれた年」で出した満年齢の目安です。誕生日を考えていないため、実際にはその年の誕生日の前なら1歳若くなります。" +
              "昔の中国や日本では、生まれた年を1歳とし、正月を迎えるごとに1歳ずつ加える「数え年」が使われていました。史書や小説に出てくる年齢は数え年のことが多く、このページの年齢より1歳（誕生日前なら2歳）多くなります。"
            }
          />
        </p>
        <p style={TEXT}>
          <RubyText
            text={
              "また、西暦には0年がなく、紀元前1年の次は紀元1年です。そのため、紀元前と紀元後をまたぐ年齢は単純な引き算より1歳少なくなります。たとえば前5年生まれの光武帝は、紀元25年に即位したとき29歳です。" +
              "古い時代の人物ほど生年に諸説があり、とくに春秋・戦国時代や秦・漢の人物は、数年から十数年ずれる説があることに注意してください。"
            }
          />
        </p>

        <h2 style={H2}>よくある疑問</h2>
        {FAQ.map((f) => (
          <div key={f.q} style={{ ...CARD, padding: "12px 16px", marginBottom: 10 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: COLORS.ink }}>Q. {f.q}</div>
            <p style={{ fontSize: 13, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 6 }}>{f.a}</p>
          </div>
        ))}

        <section style={{ marginTop: 32 }}>
          <div className="flex items-center gap-2.5 flex-wrap">
            <NavButton href="/people" variant="solid">
              人物事典
            </NavButton>
            <NavButton href="/emperors" variant="outline">
              歴代皇帝一覧
            </NavButton>
            <NavButton href="/japan-china-timeline" variant="outline">
              日本史・中国史 対照年表
            </NavButton>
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
