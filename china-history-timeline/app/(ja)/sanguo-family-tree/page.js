import Link from "next/link";
import { COLORS, SITE_NAME, buildOpenGraph, buildTwitter, stripRuby } from "@/lib/data";
import { realPersonHref } from "@/lib/dramas";
import { FAMILIES, KINGDOM_COLOR, MARRIAGES } from "@/lib/sanguoFamilyTree";
import { checkPortraits, portraitCredits, portraitFor } from "@/lib/sanguoPortraits";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";
import { FamilyTree } from "@/components/FamilyTree";
import { bilingualAlternates } from "@/lib/en";
import { PageJsonLd } from "@/components/JsonLd";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";
import { NextReads } from "@/components/NextReads";

const PATH = "/sanguo-family-tree";
const title = "三国志の家系図｜曹操・劉備・孫権・司馬懿・諸葛亮の一族を図解";
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  "三国志の家系図を、魏の曹操、蜀の劉備、呉の孫堅・孫権、晋の司馬懿、諸葛亮の一族に分けて図解。魏・蜀・呉の皇帝の続柄と代、母親の違い、養子、孫夫人や大喬・小喬など家どうしの結婚までわかりやすくまとめます。";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates(PATH, "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: PATH, type: "article" }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

// リンク先が見つからないときはビルドを止める（人物名の書き間違いに気づくため）
function personHref(id) {
  const href = realPersonHref(id);
  if (!href) throw new Error(`三国志の家系図: 人物ページがありません: ${id}`);
  return href;
}
const names = new Set(); // 系図に出る全員の名前（ルビなし）
const withHref = (node) => ({
  ...node,
  portrait: portraitFor(stripRuby(node.name)),
  href: node.person ? personHref(node.person) : undefined,
  children: node.children?.map(withHref),
});
const TREES = FAMILIES.map((f) => ({ ...f, tree: withHref(f.tree) }));
const collect = (node) => { names.add(stripRuby(node.name)); node.children?.forEach(collect); };
FAMILIES.forEach((f) => collect(f.tree));
checkPortraits(names);
const CREDITS = portraitCredits("ja");
const WEDDINGS = MARRIAGES.map((m) => ({ ...m, links: m.people.map((id) => ({ href: personHref(id), label: id.split("/")[1] })) }));

const EMPERORS = [
  ["{{魏|ぎ}}", "{{曹丕|そうひ}} → {{曹叡|そうえい}}（子）→ {{曹芳|そうほう}}（養子）→ {{曹髦|そうぼう}}（曹丕の孫）→ {{曹奐|そうかん}}（曹操の孫）", "5代"],
  ["{{蜀|しょく}}", "{{劉備|りゅうび}} → {{劉禅|りゅうぜん}}（子）", "2代"],
  ["{{呉|ご}}", "{{孫権|そんけん}} → {{孫亮|そんりょう}}（末子）→ {{孫休|そんきゅう}}（孫亮の兄）→ {{孫皓|そんこう}}（孫権の孫）", "4代"],
  ["{{晋|しん}}", "{{司馬炎|しばえん}}（{{司馬懿|しばい}}の孫）→ {{司馬衷|しばちゅう}}（子）", "三国統一のころの2代"],
];

const FAQ = [
  { q: "曹操と夏侯惇は親戚？", a: "親戚だったとする説があります。曹操の父の曹嵩は宦官の曹騰の養子で、もとは夏侯氏の生まれだという記録があり、それが正しければ2人はいとこです。『三国志』も夏侯氏と曹氏を同じ巻にまとめています。" },
  { q: "劉備は本当に漢の皇帝の子孫？", a: "『三国志』は、前漢の景帝の子、中山靖王・劉勝の子孫と書いています。ただし劉勝から祖父の劉雄までの続柄は伝わっておらず、確かめることはできません。" },
  { q: "孫策と孫権はどんな関係？", a: "同じ母（呉夫人）から生まれた兄弟です。兄の孫策が200年に26歳で亡くなり、19歳の弟の孫権が後を継ぎました。" },
  { q: "孫尚香は実在した？", a: "孫権の妹で劉備に嫁いだ「孫夫人」は実在します。ただし「孫尚香」は後の時代の物語や芝居での名前で、正史に本名は残っていません。" },
  { q: "諸葛亮と諸葛瑾・諸葛誕の関係は？", a: "諸葛瑾は諸葛亮の実の兄で、呉に仕えました。諸葛誕は同じ一族の年下の男性（族弟）で、魏に仕えました。実の兄弟ではありません。" },
  { q: "諸葛亮の子孫はどうなった？", a: "子の諸葛瞻と孫の諸葛尚は263年に蜀のために戦死しました。もう一人の孫の諸葛京は生き残り、晋に仕えています。" },
  { q: "関羽・張飛は劉備と血のつながりがある？", a: "ありません。桃園で義兄弟の誓いを立てる場面は『三国志演義』の創作です。正史には、3人が兄弟のように親しかったとあります。" },
];

const SERIF = "var(--font-serif), serif";
const H2 = { fontFamily: SERIF, fontSize: 19, fontWeight: 900, color: COLORS.ink, marginTop: 40, marginBottom: 12, paddingLeft: 10, borderLeft: `4px solid ${COLORS.vermilion}`, scrollMarginTop: 16 };
const TEXT = { fontSize: 13.5, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 14 };
const CARD = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };
const TH = { padding: "8px 10px", textAlign: "left", fontWeight: 700, color: COLORS.ink, borderBottom: "1px solid #DCD3B8", whiteSpace: "nowrap" };
const TD = { padding: "8px 10px", verticalAlign: "top", borderBottom: "1px solid #E8E0C8", color: COLORS.inkSoft };
const LINK = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist, textUnderlineOffset: 3 };

export default function SanguoFamilyTreePage() {
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: SERIF, fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>
          <RubyText text="三国志の家系図" />
        </h1>
        <ArticleDates path={PATH} />
        <PageJsonLd path={PATH} title={title} description={description} breadcrumbName="三国志の家系図" faq={FAQ} />
        <p style={TEXT}>
          <RubyText text="三国志の主な一族を、{{魏|ぎ}}の{{曹|そう}}氏、{{蜀|しょく}}の{{劉|りゅう}}氏、{{呉|ご}}の{{孫|そん}}氏、{{晋|しん}}の{{司馬|しば}}氏、そして{{諸葛|しょかつ}}氏に分けて図にしました。続柄は、小説の『三国志演義』ではなく、正史の『三国志』と『{{晋書|しんじょ}}』にもとづいています。" />
        </p>

        <nav aria-label="家系図の目次" style={{ ...CARD, padding: "12px 16px", fontSize: 13.5, lineHeight: 2.1 }}>
          <ul className="flex flex-wrap gap-x-5">
            {TREES.map((f) => (
              <li key={f.id}><a href={`#${f.id}`} style={LINK}><RubyText text={f.name} /></a></li>
            ))}
            <li><a href="#marriages" style={LINK}>家どうしの結婚</a></li>
          </ul>
        </nav>

        <h2 id="how-to" style={H2}>図の見方</h2>
        <ul style={{ ...CARD, padding: "12px 16px", fontSize: 13, lineHeight: 1.95, color: COLORS.inkSoft }}>
          <li>・色をぬった枠は皇帝です（<span style={{ color: KINGDOM_COLOR.wei, fontWeight: 700 }}>青＝魏</span>、<span style={{ color: KINGDOM_COLOR.shu, fontWeight: 700 }}>緑＝蜀</span>、<span style={{ color: KINGDOM_COLOR.wu, fontWeight: 700 }}>赤＝呉</span>、<span style={{ color: KINGDOM_COLOR.jin, fontWeight: 700 }}>紫＝晋</span>）。</li>
          <li>・点線の枠は養子です。</li>
          <li>・顔の絵は、後の時代に想像で描かれたものです。使える絵が見つからない人は名前だけにしています（<a href="#portraits" style={LINK}>絵の出典</a>）。</li>
          <li>・数字は生まれた年と亡くなった年（西暦）です。わからない年は「？」とするか、省いています。</li>
          <li>・子が多い家は、主な人物だけをのせています。並びは年齢順とは限りません。</li>
          <li>・スマートフォンでは、図を横に動かして見られます。</li>
        </ul>

        {TREES.map((f, i) => (
          <section key={f.id}>
            <h2 id={f.id} style={{ ...H2, borderLeftColor: KINGDOM_COLOR[f.kingdom] }}><RubyText text={f.name} /></h2>
            <p style={TEXT}><RubyText text={f.lead} /></p>
            <FamilyTree tree={f.tree} color={KINGDOM_COLOR[f.kingdom]} motherLabel="母:" adoptedLabel="養子" label={f.name.replace(/\{\{([^|]+)\|[^}]+\}\}/g, "$1")} />
            <ul style={{ fontSize: 13, lineHeight: 1.9, color: COLORS.inkSoft, marginTop: 12 }}>
              {f.points.map((p) => (
                <li key={p} style={{ paddingLeft: "1em", textIndent: "-1em" }}>・<RubyText text={p} /></li>
              ))}
            </ul>
            {i === 1 && <InArticleAd />}
          </section>
        ))}

        <h2 id="emperors" style={H2}>魏・蜀・呉・晋の皇帝の続柄</h2>
        <div className="overflow-x-auto" style={CARD}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
            <thead>
              <tr style={{ backgroundColor: "#F3ECD9" }}>
                <th scope="col" style={TH}>国</th>
                <th scope="col" style={TH}>皇帝の順番</th>
                <th scope="col" style={TH}>代数</th>
              </tr>
            </thead>
            <tbody>
              {EMPERORS.map(([k, line, n]) => (
                <tr key={k}>
                  <th scope="row" style={{ ...TD, textAlign: "left", fontWeight: 700, color: COLORS.ink }}><RubyText text={k} /></th>
                  <td style={{ ...TD, lineHeight: 2 }}><RubyText text={line} /></td>
                  <td style={TD}>{n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ ...TEXT, marginTop: 12 }}>
          <RubyText text="三国のうち、親から子へまっすぐ続いたのは蜀だけです。魏は{{曹叡|そうえい}}の実の男子が早くに亡くなり、そのあとは{{司馬|しば}}氏が皇帝を廃したり立てたりしました。呉も、孫権の死後は有力者が皇帝をすげかえています。" />
        </p>

        <h2 id="marriages" style={H2}>家と家をつなぐ結婚</h2>
        <p style={TEXT}>敵どうしの国の間にも、結婚による親戚関係がありました。</p>
        <div className="flex flex-col gap-3">
          {WEDDINGS.map((m) => (
            <section key={m.houses} style={{ ...CARD, padding: "12px 16px" }}>
              <h3 style={{ fontFamily: SERIF, fontSize: 15.5, fontWeight: 700, color: COLORS.ink }}><RubyText text={m.houses} /></h3>
              <p style={{ fontSize: 13, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 4 }}><RubyText text={m.text} /></p>
              <div className="flex gap-x-4 gap-y-1 flex-wrap" style={{ fontSize: 12.5, marginTop: 4 }}>
                {m.links.map((l) => <Link key={l.href} href={l.href} style={LINK}>{l.label}</Link>)}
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

        <h2 id="portraits" style={H2}>顔の絵の出典</h2>
        <p style={TEXT}>
          <RubyText text="三国時代に本人を写した絵は残っていません。ここでは、{{唐|とう}}代以後に描かれた絵の、顔のまわりを切り抜いて使っています。どれも Wikimedia Commons で公開されているパブリックドメインの絵です。" />
        </p>
        <ul style={{ ...CARD, padding: "12px 16px", fontSize: 12.5, lineHeight: 2, color: COLORS.inkSoft }}>
          {CREDITS.map((c) => (
            <li key={c.source}>
              {c.source}：{c.people.map((p, i) => <span key={p.ja}>{i > 0 && "、"}<a href={p.href} target="_blank" rel="noopener noreferrer" style={LINK}>{p.ja.replace("（娘）", "")}</a></span>)}
            </li>
          ))}
        </ul>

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
