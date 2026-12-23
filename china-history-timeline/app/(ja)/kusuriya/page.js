import { ERAS, personSlug, COLORS, SITE_NAME, buildOpenGraph, buildTwitter, buildAmazonUrl } from "@/lib/data";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { PageJsonLd } from "@/components/JsonLd";
import { RubyText } from "@/components/Ruby";
import { RelatedEraGuides } from "@/components/RelatedEraGuides";
import { bilingualAlternates } from "@/lib/en";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";
import { NextReads } from "@/components/NextReads";

const title = "『薬屋のひとりごと』のモデルの時代は？｜後宮・宦官・毒見・花街・西都を中国史で解説";
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  "『薬屋のひとりごと』の舞台はどの時代がモデル？上級妃（貴妃・賢妃・徳妃・淑妃）の元になった唐の四夫人、毒見役と銀の箸、白粉の鉛の毒、宦官、花街の妓楼、西都のモデルと考えられる河西回廊の交易都市まで、作中の設定を実際の中国史と比べて解説。第3期の蝗害・火鼠の皮衣・白蛇仙女、劇場版『亡妃の秘宝』の題材も取り上げます。";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/kusuriya", "ja"),
  openGraph: buildOpenGraph({
    title: fullTitle,
    description,
    path: "/kusuriya",
    type: "article",
    image: { title: "『薬屋のひとりごと』のモデル", subtitle: "後宮・毒見・花街の史実", kicker: "唐", seal: "薬" },
  }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

// 年表データに経歴（bio）付きで載っている人物なら人物ページへのリンクを返す（時代は問わず探す）
function personHref(name) {
  for (const era of ERAS) {
    const found = era.events.some((ev) =>
      (ev.heritage || []).some((it) => it.type === "figure" && it.bio && personSlug(it.name) === name)
    );
    if (found) return `/people/${era.id}/${encodeURIComponent(name)}`;
  }
  return null;
}

// 作中の要素と、モデルと考えられる史実の対応表
const MODELS = [
  { item: "上級妃（{{貴妃|きひ}}・{{賢妃|けんぴ}}・{{徳妃|とくひ}}・{{淑妃|しゅくひ}}）", real: "唐の{{四夫人|しふじん}}（正一品）", era: "唐", href: "#ranks" },
  { item: "{{毒見|どくみ}}役", real: "{{尚食|しょうしょく}}の「先に{{嘗|な}}める」役目、銀の{{箸|はし}}・銀{{牌|はい}}", era: "唐〜清", href: "#poison" },
  { item: "{{白粉|おしろい}}の毒", real: "化粧用の{{鉛白|えんぱく}}（{{鉛粉|えんぷん}}）による{{鉛中毒|なまりちゅうどく}}", era: "古代〜近代", href: "#oshiroi" },
  { item: "後宮で働く{{宦官|かんがん}}", real: "去勢された{{宮廷|きゅうてい}}の{{使用人|しようにん}}", era: "{{殷|いん}}・周〜清", href: "#eunuch" },
  { item: "{{下女|げじょ}}・{{侍女|じじょ}}・女官", real: "{{宮女|きゅうじょ}}と、唐の女官組織「{{六尚|りくしょう}}」", era: "唐〜清", href: "#maids" },
  { item: "花街の{{妓楼|ぎろう}}と{{妓女|ぎじょ}}", real: "長安の{{平康坊|へいこうぼう}}（{{北里|ほくり}}）、教養ある名{{妓|ぎ}}", era: "唐", href: "#hanamachi" },
  { item: "宮中の{{医官|いかん}}", real: "唐の{{太医署|たいいしょ}}、明・清の{{太医院|たいいいん}}", era: "唐〜清", href: "#medicine" },
  { item: "薬草と毒の知識", real: "『{{神農本草経|しんのうほんぞうきょう}}』『{{新修本草|しんしゅうほんぞう}}』『{{本草綱目|ほんぞうこうもく}}』", era: "漢〜明", href: "#medicine" },
  { item: "役人の試験", real: "{{科挙|かきょ}}", era: "{{隋|ずい}}〜清", href: "#others" },
  { item: "{{蝗|いなご}}の害（第3期）", real: "{{太宗|たいそう}}と{{姚崇|ようすう}}の{{蝗害|こうがい}}対策", era: "唐", href: "#season3" },
  { item: "{{火鼠|ひねずみ}}の皮衣（第3期）", real: "{{火浣布|かかんぷ}}（石綿の布）", era: "三国の{{魏|ぎ}}など", href: "#season3" },
  { item: "{{白蛇仙女|はくじゃせんじょ}}（第3期）", real: "{{陳碩真|ちんせきしん}}の乱、『{{白蛇伝|はくじゃでん}}』", era: "唐〜明", href: "#season3" },
  { item: "美しいままの{{妃|ひ}}の遺体（劇場版）", real: "{{馬王堆|まおうたい}}漢墓の遺体、{{香妃|こうひ}}の伝説", era: "前漢・清", href: "#movie" },
  { item: "{{西都|さいと}}（{{玉葉妃|ぎょくようひ}}の故郷）", real: "{{河西回廊|かせいかいろう}}の{{涼州|りょうしゅう}}・{{沙州|さしゅう}}（{{敦煌|とんこう}}）、唐の{{西州|せいしゅう}}（トルファン）", era: "唐", href: "#saito" },
  { item: "異国風の{{容姿|ようし}}の人々・西方との交易", real: "シルクロードと長安の{{胡人|こじん}}（ソグド人など）", era: "唐", href: "#others" },
];

const FAQ = [
  {
    q: "『薬屋のひとりごと』の西都のモデルは？",
    a: "作者はモデルを明かしていないが、砂漠に近く西の国々との交易で栄える町という描き方は、唐の{{河西回廊|かせいかいろう}}にあった{{涼州|りょうしゅう}}（今の{{甘粛|かんしゅく}}省{{武威|ぶい}}）や{{沙州|さしゅう}}（{{敦煌|とんこう}}）、さらに西の{{西州|せいしゅう}}（トルファン）に近い。どれもシルクロードの{{隊商|たいしょう}}が行き交い、ソグド人などの{{胡人|こじん}}が多く暮らした町だった。",
  },
  {
    q: "『薬屋のひとりごと』は中国の話？",
    a: "作中の国は架空で、国名や地名も作品独自のもの。ただし後宮の制度や都の文化は、実際の中国、とくに唐の時代をもとにしていると読める。登場人物の名前や{{官職|かんしょく}}の名前にも、中国の言葉がそのまま使われている。",
  },
  {
    q: "『薬屋のひとりごと』は中国のどの時代がモデル？",
    a: "作中の国は架空で、特定の王朝をそのまま写したものではない。ただし上級妃の位の名前、国際色豊かな都、花街のにぎわいなど、中心にあるのは唐（618〜907年）の制度や文化と読める。一方で、{{宦官|かんがん}}が大勢働く巨大な後宮や{{太医院|たいいいん}}のような{{医官|いかん}}の組織には、明・清の宮廷に近い部分もある。「唐を土台に、後の時代の要素も混ぜた中華風の世界」と考えるのが近い。",
  },
  {
    q: "劇場版『亡妃の秘宝』はいつ公開？ 原作はある？",
    a: "2026年12月11日（金）公開。原作小説の映画化ではなく、{{日向夏|ひゅうがなつ}}が原案を手がけた完全新作の物語で、小説版『{{亡妃|ぼうひ}}の秘宝』の発売日は2026年12月9日。{{舞台|ぶたい}}は、南の地・{{未南州|びなんしゅう}}にある水上都市とされている。",
  },
  {
    q: "第3期はいつ放送？",
    a: "第1クールは2026年10月2日に日本テレビ系で始まり、毎週金曜の夜11時から放送。第2クールは2027年4月からと発表されている。",
  },
  {
    q: "火鼠の皮衣は実在した？",
    a: "火の中の{{鼠|ねずみ}}の毛皮というのは伝説だが、火で洗える布は実在した。中国で{{火浣布|かかんぷ}}と呼ばれたもので、{{石綿|せきめん}}（アスベスト）を織った布と考えられている。239年には西域から三国の{{魏|ぎ}}に贈られ、役人たちの前で試された。",
  },
  {
    q: "上級妃の順番は史実と同じ？",
    a: "唐の制度では{{四夫人|しふじん}}の順番は「{{貴妃|きひ}}・{{淑妃|しゅくひ}}・{{徳妃|とくひ}}・{{賢妃|けんぴ}}」で、{{貴妃|きひ}}が筆頭、{{賢妃|けんぴ}}が最後だった。4人とも同じ正一品で、皇后の次に位置する。作品では4つの位の名前はそのまま使われているが、物語上の順番や力関係は作品独自のものとして描かれている。",
  },
  {
    q: "毒見役は本当にいた？",
    a: "いた。唐の宮廷では、皇帝の食事を{{担当|たんとう}}する{{尚食局|しょうしょくきょく}}の長官が、料理を{{差|さ}}し出す前に自分で先に{{嘗|な}}めることが決まりとされていた。後宮の女官組織にも食事を担当する「{{尚食|しょうしょく}}」があり、同じように味を見た。清の宮中では、料理に銀の{{牌|はい}}を入れて色の変化を確かめ、さらに{{宦官|かんがん}}が{{試食|ししょく}}したと伝わる。",
  },
  {
    q: "銀の箸で本当に毒がわかる？",
    a: "わかるのは一部の毒だけ。昔の{{砒素|ひそ}}の毒「{{砒霜|ひそう}}」は、作るときに混ざる{{硫黄|いおう}}を含むことが多く、その{{硫黄|いおう}}が銀と反応して黒く変わった。そのため銀で毒がわかると信じられたが、{{純粋|じゅんすい}}な{{砒素|ひそ}}や、植物の毒の多くには反応しない。",
  },
  {
    q: "後宮の宮女は一生出られなかった？",
    a: "王朝による。唐では、皇帝の{{即位|そくい}}や{{災害|さいがい}}のときに、宮女をまとめて家に帰す「{{放宮人|ほうきゅうじん}}」がたびたび行われた。清では、{{内務府|ないむふ}}から集められた宮女は25歳前後で宮仕えを終えて実家に帰るのが原則だった。一方で、位を得た{{妃嬪|ひひん}}は皇帝が{{亡|な}}くなっても後宮を出ることはほとんどできなかった。",
  },
];

// 原作小説・漫画・アニメ（Amazonアソシエイト）。image はAmazonの商品画像ID、wide は横長のBlu-rayジャケット
const amazonImage = (id) => `https://m.media-amazon.com/images/I/${id}._SL300_.jpg`;
const BOOKS = [
  { label: "小説 亡妃の秘宝", note: "劇場版の小説・2026年12月9日発売", asin: "4074643952", image: "71JLU+c0EaL" },
  { label: "原作小説 1巻", note: "ヒーロー文庫", asin: "4072981982", image: "91x1Yhj7GiL" },
  { label: "漫画 1巻", note: "ビッグガンガンコミックス", asin: "4757554893", image: "813lU+7JzQL" },
  { label: "漫画 1巻", note: "サンデーGXコミックス", asin: "4091575153", image: "71ZGM6B0UhL" },
  { label: "アニメ 第1期", note: "Blu-ray 第1巻", asin: "B0CL6QGW8Y", image: "61R4ZTlhwEL", wide: true },
  { label: "アニメ 第2期", note: "Blu-ray 第1巻", asin: "B0DSBVMJ7Y", image: "71TIqmqQVqL", wide: true },
  { label: "アニメ 第3期", note: "Blu-ray 第1巻・2027年2月17日発売", asin: "B0HK8JRFNM", image: "71R1H3PzneL", wide: true },
];
// アニメの配信（Prime Video）。動画はASINで /dp/ リンクにできる
const PRIME_VIDEO_ASIN = "B0CH5FZ9MV";

const thStyle = { padding: "8px 10px", textAlign: "left", fontWeight: 700, color: COLORS.ink, borderBottom: "1px solid #DCD3B8", whiteSpace: "nowrap" };
const tdStyle = { padding: "8px 10px", verticalAlign: "top", borderBottom: "1px solid #E8E0C8", color: COLORS.inkSoft };
const h2Style = { fontFamily: "var(--font-serif), serif", fontSize: 19, fontWeight: 900, color: COLORS.ink, marginTop: 36, marginBottom: 10, scrollMarginTop: 16 };
const h3Style = { fontFamily: "var(--font-serif), serif", fontSize: 15, fontWeight: 700, color: COLORS.ink, marginTop: 18, marginBottom: 6 };
const pStyle = { fontSize: 13, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 12 };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };

function Para({ text }) {
  return (
    <p style={pStyle}>
      <RubyText text={text} />
    </p>
  );
}

function Note({ children }) {
  return (
    <div style={{ marginTop: 4, marginBottom: 12, padding: "8px 10px", backgroundColor: "#F3ECD9", fontSize: 12, lineHeight: 1.8, color: COLORS.inkSoft }}>{children}</div>
  );
}

// 本文中の「→ 詳しいページ」リンク
function MoreLink({ href, text }) {
  if (!href) return null;
  return (
    <p style={{ fontSize: 12.5, marginTop: -4, marginBottom: 12 }}>
      <a href={href} style={linkStyle}>
        <RubyText text={text} />
      </a>
    </p>
  );
}

export default function KusuriyaPage() {
  const wuHref = personHref("武則天");
  const yangHref = personHref("楊貴妃");

  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <PageJsonLd path="/kusuriya" title={title} description={description} breadcrumbName="『薬屋のひとりごと』のモデル" faq={FAQ} />
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>
          『<RubyText text="{{薬屋|くすりや}}" />のひとりごと』のモデルの時代と制度
        </h1>
        <ArticleDates path="/kusuriya" />
        <Para
          text={
            "{{日向夏|ひゅうがなつ}}の小説『{{薬屋|くすりや}}のひとりごと』は、薬と毒に{{詳|くわ}}しい少女{{猫猫|マオマオ}}が、{{後宮|こうきゅう}}で起こる事件の{{謎|なぞ}}を解いていく物語。漫画とアニメでも人気を集めている。" +
            "舞台は中華風の架空の国だが、後宮の位、{{毒見|どくみ}}、{{宦官|かんがん}}、花街といった設定の多くは、実際の中国の歴史にモデルを見つけることができる。このページでは、作品の設定と史実を並べて解説する。"
          }
        />

        <InArticleAd />
        <Note>
          <RubyText text="作品の序盤の基本設定には触れますが、物語の大きなネタバレは書いていません。第3期と劇場版については、公式サイトで公開されている各話のタイトルとあらすじの範囲で取り上げます。作品との対応は、制度や風俗の共通点から読み取った当サイトの見立てです。" />
        </Note>

        <div style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "12px 14px", marginBottom: 8 }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", color: COLORS.goldText, marginBottom: 6 }}>結論：モデルの中心は唐の時代</div>
          <div style={{ fontSize: 13.5, lineHeight: 1.9, color: COLORS.ink }}>
            <RubyText text="上級妃の位、国際色豊かな都、花街の文化は{{唐|とう}}（618〜907年）がもと。そこに、{{宦官|かんがん}}が大勢働く後宮や宮廷医の組織など、{{明|みん}}・{{清|しん}}の宮廷に近い要素が混ざっている。" />
          </div>
        </div>
        <nav className="flex gap-x-4 gap-y-1 flex-wrap" style={{ fontSize: 12, marginBottom: 8 }}>
          <a href="#table" style={linkStyle}>対応表</a>
          <a href="#ranks" style={linkStyle}>上級妃と唐の四夫人</a>
          <a href="#poison" style={linkStyle}>毒見役</a>
          <a href="#oshiroi" style={linkStyle}>白粉の毒</a>
          <a href="#eunuch" style={linkStyle}>宦官</a>
          <a href="#maids" style={linkStyle}>宮女</a>
          <a href="#hanamachi" style={linkStyle}>花街</a>
          <a href="#saito" style={linkStyle}>西都のモデル</a>
          <a href="#medicine" style={linkStyle}>宮廷医と本草学</a>
          <a href="#season3" style={linkStyle}>第3期の題材</a>
          <a href="#movie" style={linkStyle}>劇場版の題材</a>
          <a href="#books" style={linkStyle}>原作・漫画・アニメ</a>
          <a href="#faq" style={linkStyle}>よくある疑問</a>
        </nav>

        <h2 id="table" style={h2Style}>作中の設定と史実の対応表</h2>
        <div className="overflow-x-auto" style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5, tableLayout: "fixed" }}>
            <colgroup>
              <col style={{ width: "36%" }} />
              <col style={{ width: "44%" }} />
              <col style={{ width: "20%" }} />
            </colgroup>
            <thead>
              <tr style={{ backgroundColor: "#F3ECD9" }}>
                <th style={thStyle}>作中の設定</th>
                <th style={thStyle}>史実のモデル</th>
                <th style={thStyle}>時代</th>
              </tr>
            </thead>
            <tbody>
              {MODELS.map((m, i) => (
                <tr key={i}>
                  <td style={{ ...tdStyle, fontFamily: "var(--font-serif), serif", fontWeight: 700, color: COLORS.ink }}>
                    <a href={m.href} style={{ color: COLORS.ink, textDecoration: "none" }}>
                      <RubyText text={m.item} />
                    </a>
                  </td>
                  <td style={{ ...tdStyle, fontSize: 12 }}>
                    <RubyText text={m.real} />
                  </td>
                  <td style={{ ...tdStyle, fontSize: 12 }}>
                    <RubyText text={m.era} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="ranks" style={h2Style}>上級妃のモデルは唐の「四夫人」</h2>
        <Para
          text={
            "作中で後宮の頂点に立つ4人の上級妃、{{貴妃|きひ}}・{{賢妃|けんぴ}}・{{徳妃|とくひ}}・{{淑妃|しゅくひ}}。この4つの位は、唐の後宮で皇后のすぐ下に置かれた「{{四夫人|しふじん}}」の名前そのものだ。唐では4人とも正一品で、{{宰相|さいしょう}}と{{並|なら}}ぶ最高の{{品階|ひんかい}}を{{与|あた}}えられていた。" +
            "その下には{{九嬪|きゅうひん}}・{{二十七世婦|にじゅうしちせいふ}}・{{八十一御妻|はちじゅういちぎょさい}}が続き、皇后を除く定員は121人にのぼった。作中の中級妃・下級妃という分け方も、この何段階もの序列を思わせる。"
          }
        />
        <Para
          text={
            "唐の制度での順番は{{貴妃|きひ}}・{{淑妃|しゅくひ}}・{{徳妃|とくひ}}・{{賢妃|けんぴ}}で、{{楊貴妃|ようきひ}}の「{{貴妃|きひ}}」は名前ではなくこの筆頭の位の名前である。皇后が置かれなかった{{玄宗|げんそう}}の後宮で、{{楊貴妃|ようきひ}}は事実上の頂点に立った。" +
            "また{{武則天|ぶそくてん}}は、{{太宗|たいそう}}の後宮に入ったときは{{才人|さいじん}}（正五品）にすぎなかったが、次の{{高宗|こうそう}}の{{昭儀|しょうぎ}}から皇后、さらに女帝へと上りつめた。後宮の位は、生まれた子や皇帝の{{寵愛|ちょうあい}}しだいで大きく動くものだった。"
          }
        />
        <p style={{ fontSize: 12.5, lineHeight: 1.9, marginTop: -4, marginBottom: 12 }}>
          <a href="/harem-ranks#tang" style={linkStyle}>
            <RubyText text="唐・清・漢の後宮の位を表で見る →" />
          </a>
          {yangHref && (
            <>
              {"　"}
              <a href={yangHref} style={linkStyle}>
                <RubyText text="{{楊貴妃|ようきひ}}の人物ページ →" />
              </a>
            </>
          )}
          {wuHref && (
            <>
              {"　"}
              <a href={wuHref} style={linkStyle}>
                <RubyText text="{{武則天|ぶそくてん}}の人物ページ →" />
              </a>
            </>
          )}
        </p>

        <h2 id="poison" style={h2Style}>毒見役は実在した：尚食と銀の箸</h2>
        <Para
          text={
            "{{猫猫|マオマオ}}が任される{{毒見|どくみ}}役にも、はっきりしたモデルがある。唐の宮廷では、皇帝の食事を作る{{尚食局|しょうしょくきょく}}の長官（{{尚食奉御|しょうしょくほうぎょ}}）が、料理を{{差|さ}}し出す前に自分で先に{{嘗|な}}めることが定められていた。後宮の女官組織にも食事を担当する「{{尚食|しょうしょく}}」があり、やはり味見をしてから出した。" +
            "清の宮中では、料理に銀の{{牌|はい}}を差して色の変化を確かめ、さらに{{宦官|かんがん}}が{{試食|ししょく}}してから皇帝に出したと伝わる。"
          }
        />
        <Para
          text={
            "銀で毒を見分ける方法は古くからある。昔の{{砒素|ひそ}}の毒「{{砒霜|ひそう}}」は{{硫黄|いおう}}を含むことが多く、その{{硫黄|いおう}}が銀を黒く変えたため、「銀が黒くなれば毒」と信じられた。ただし植物の毒の多くには反応しないので、銀の器は確実な毒見の方法ではなかった。人が自分の舌で確かめる毒見役が、いつの時代も{{欠|か}}かせなかったのはそのためだ。"
          }
        />
        <Para
          text={
            "後宮で毒が使われた実例もある。前漢の紀元前71年、{{宣帝|せんてい}}の{{許皇后|きょこうごう}}は出産の後、女医の{{淳于衍|じゅんうえん}}が{{丸薬|がんやく}}に混ぜた{{附子|ぶし}}（トリカブトの根）を飲んで{{亡|な}}くなった。{{娘|むすめ}}を皇后にしたかった大将軍{{霍光|かくこう}}の妻が女医に頼んだもので、事件はのちに{{霍氏|かくし}}一族が{{滅|ほろ}}ぼされるきっかけの一つとなった。{{附子|ぶし}}は少量なら薬、多ければ毒になる生薬で、作中の「薬と毒は表裏一体」という考え方そのものの事件といえる。"
          }
        />

        <h2 id="oshiroi" style={h2Style}>白粉（おしろい）の毒は鉛中毒</h2>
        <Para
          text={
            "物語の始まりでは、{{白粉|おしろい}}の毒が大きな{{鍵|かぎ}}になる。昔の{{白粉|おしろい}}には、{{鉛|なまり}}から作った白い粉「{{鉛白|えんぱく}}」が使われていた。中国では{{鉛粉|えんぷん}}・{{胡粉|ごふん}}などと呼ばれ、遅くとも戦国時代から化粧に使われている。化粧を落として飾らない姿になることを「{{鉛華|えんか}}を洗い{{尽|つ}}くす」というほど、{{白粉|おしろい}}と{{鉛|なまり}}は結びついていた。"
          }
        />
        <Para
          text={
            "{{鉛|なまり}}は肌や口から体に入って少しずつたまり、{{貧血|ひんけつ}}や{{腹痛|ふくつう}}、神経の病気を引き起こす。とくに体の小さな{{乳児|にゅうじ}}は影響を受けやすい。日本でも、明治から昭和のはじめに「脳膜炎」と呼ばれていた乳児の病気の多くが、実は母親や乳母の{{白粉|おしろい}}の{{鉛|なまり}}による中毒だったことが、1920年代に京都帝国大学の{{平井毓太郎|ひらいいくたろう}}らの研究で明らかになった。その後、{{鉛白|えんぱく}}を使った{{白粉|おしろい}}は日本で製造が禁止されている。"
          }
        />

        <h2 id="eunuch" style={h2Style}>宦官：後宮に入れる男性</h2>
        <Para
          text={
            "作中の後宮では、去勢した男性である{{宦官|かんがん}}が多く働いている。皇帝以外の男性が後宮に入れないのは、生まれた子が皇帝の子であることを確かにするためで、男の手が必要な{{力仕事|ちからしごと}}や{{警備|けいび}}、{{取次|とりつぎ}}を{{宦官|かんがん}}が担った。" +
            "{{宦官|かんがん}}は{{殷|いん}}・周の時代からいたとされ、唐の後期には皇帝の{{廃立|はいりつ}}を左右するほどの力を持った。明には最も多いときで数万人の{{宦官|かんがん}}がいたといわれ、作中のように後宮の{{隅々|すみずみ}}まで{{宦官|かんがん}}が行き交う光景は、明・清の宮廷に近い。"
          }
        />
        <MoreLink href="/eunuchs" text="{{宦官|かんがん}}の歴史と有名な宦官を読む →" />

        <h2 id="maids" style={h2Style}>宮女と女官：後宮で働く女性たち</h2>
        <Para
          text={
            "後宮には、皇帝の妻である{{妃嬪|ひひん}}のほかに、何千人もの{{宮女|きゅうじょ}}が働いていた。唐の後宮には、{{尚宮|しょうきゅう}}・{{尚儀|しょうぎ}}・{{尚服|しょうふく}}・{{尚食|しょうしょく}}・{{尚寝|しょうしん}}・{{尚功|しょうこう}}の「{{六尚|りくしょう}}」と呼ばれる女官の組織があり、記録・儀式・衣服・食事・寝所・{{裁縫|さいほう}}などを{{分担|ぶんたん}}した。女官にも{{品階|ひんかい}}があり、{{宮女|きゅうじょ}}から女官へと出世する道もあった。"
          }
        />
        <Para
          text={
            "{{猫猫|マオマオ}}は{{下女|げじょ}}として後宮に入り、のちに妃の{{侍女|じじょ}}に取り立てられる。史実でも、位の低い{{宮女|きゅうじょ}}が{{妃嬪|ひひん}}の身の回りの世話を任されることはよくあった。唐では皇帝の{{即位|そくい}}や{{災害|さいがい}}のときに宮女をまとめて家に帰す「{{放宮人|ほうきゅうじん}}」が行われ、清では宮女は25歳前後で宮仕えを終えるのが原則だった。年季が明ければ後宮を出られるという作中の設定は、こうした制度と重なる。"
          }
        />

        <h2 id="hanamachi" style={h2Style}>花街のモデル：長安の平康坊</h2>
        <Para
          text={
            "{{猫猫|マオマオ}}が育った花街にもモデルが考えられる。唐の都・長安では、東の市場に近い{{平康坊|へいこうぼう}}（{{北里|ほくり}}）に{{妓楼|ぎろう}}が集まり、{{科挙|かきょ}}の合格者や役人たちが{{宴|うたげ}}を開く社交の場になっていた。そのにぎわいは、唐の末期に{{孫棨|そんけい}}が書いた『{{北里志|ほくりし}}』に記録されている。"
          }
        />
        <Para
          text={
            "唐の名{{妓|ぎ}}には、詩や音楽、会話の才で知られる者が多かった。{{薛濤|せっとう}}は詩人として{{白居易|はくきょい}}らと詩を{{交|か}}わし、自分で作った紙「{{薛濤箋|せっとうせん}}」の名を今に残している。作中の{{妓楼|ぎろう}}で、位の高い{{妓女|ぎじょ}}が歌や{{舞|まい}}、{{囲碁|いご}}などの教養を{{誇|ほこ}}る存在として描かれるのは、こうした唐の名{{妓|ぎ}}の姿と重なる。"
          }
        />

        <h2 id="medicine" style={h2Style}>宮廷医と本草学：猫猫の薬の知識のルーツ</h2>
        <Para
          text={
            "宮中の{{医官|いかん}}にも実在の組織がある。唐の{{太医署|たいいしょ}}は医療と医学教育を担う役所で、医・{{鍼|はり}}・{{按摩|あんま}}・{{呪禁|じゅごん}}の{{博士|はかせ}}が学生を教え、薬草園まで持っていた。明・清では{{太医院|たいいいん}}が皇帝と後宮の医療を受け持ち、{{妃嬪|ひひん}}の{{診察|しんさつ}}もした。ただし男性の医者が{{妃|ひ}}の体に直接触れることには{{制限|せいげん}}があり、{{出産|しゅっさん}}などでは女医や{{産婆|さんば}}が頼られた。"
          }
        />
        <Para
          text={
            "{{猫猫|マオマオ}}の薬草と毒の知識は、中国の「{{本草学|ほんぞうがく}}」の流れにある。伝説の帝王{{神農|しんのう}}は自ら百草を{{嘗|な}}めて、一日に七十もの毒にあたりながら薬を見つけたと伝えられ、その名を{{冠|かんむり}}した『{{神農本草経|しんのうほんぞうきょう}}』が漢の時代にまとめられた。" +
            "唐の659年には、国が編集した薬の本『{{新修本草|しんしゅうほんぞう}}』が作られ、日本にも伝わった。明の{{李時珍|りじちん}}が約30年をかけて書いた『{{本草綱目|ほんぞうこうもく}}』（1596年刊行）は、1800種あまりの薬を収めた本草学の集大成となっている。自分の体で毒を試す{{猫猫|マオマオ}}の姿は、まるで{{神農|しんのう}}の伝説のようだ。"
          }
        />

        <h2 id="saito" style={h2Style}>西都のモデル：唐の西の交易都市</h2>
        <Para
          text={
            "作中の「{{西都|さいと}}」は、{{玉葉妃|ぎょくようひ}}の故郷として語られる西方の都市で、原作の後半では{{猫猫|マオマオ}}たちが訪れる舞台にもなる。砂漠に近く、西の国々との交易で栄える町として描かれている。作者は特定のモデルを明かしていないが、唐の時代でいえば、長安から西へのびる{{河西回廊|かせいかいろう}}の交易都市がいちばん近い。"
          }
        />
        <Para
          text={
            "唐では都の長安を「{{西京|せいけい}}」、{{洛陽|らくよう}}を「東都」と呼んだが、作中の{{西都|さいと}}のような国境に近い町に当たるのは、{{涼州|りょうしゅう}}（今の{{甘粛|かんしゅく}}省{{武威|ぶい}}）や{{沙州|さしゅう}}（{{敦煌|とんこう}}）である。{{涼州|りょうしゅう}}は{{河西回廊|かせいかいろう}}で最大の町で、ソグド人の商人が多く住み、ぶどう酒や「{{西涼楽|せいりょうがく}}」と呼ばれる西方風の音楽で知られた。唐の詩人{{王翰|おうかん}}の「{{涼州詞|りょうしゅうし}}」は、ぶどうの美酒を光る{{杯|さかずき}}で飲み、戦場へ向かう兵士の姿をうたっている。"
          }
        />
        <Para
          text={
            "さらに西には、640年に唐が{{高昌国|こうしょうこく}}を{{滅|ほろ}}ぼして置いた{{西州|せいしゅう}}（今の新疆ウイグル自治区トルファン）があった。トルファンの墓からは、ソグド人やペルシア人の商人が交わした契約書や、関所を通るための通行証「{{過所|かしょ}}」が数多く見つかっており、ラクダの{{隊商|たいしょう}}が{{絹|きぬ}}や{{香料|こうりょう}}、薬の材料を運んだ様子がわかる。{{猫猫|マオマオ}}が知りたがりそうな異国の薬も、こうした道を通って長安へ届いた。"
          }
        />
        <Para
          text={
            "赤い髪と{{翡翠|ひすい}}色の{{瞳|ひとみ}}を持つ{{玉葉妃|ぎょくようひ}}のように、西方の血を引く人の{{容姿|ようし}}も、唐では珍しくなかった。唐の人々は西方の人を「目が深く鼻が高い」{{胡人|こじん}}として{{俑|よう}}（{{副葬|ふくそう}}の人形）や壁画に描き、長安の酒場では「{{胡姫|こき}}」と呼ばれる西方出身の女性が酒をすすめて、{{李白|りはく}}の詩にもうたわれた。"
          }
        />
        <Note>
          <RubyText text="{{西都|さいと}}と唐の町との対応は、作中の描写と史実の共通点から読み取った当サイトの見立てです。原作後半の展開には触れていません。" />
        </Note>
        <p style={{ fontSize: 12.5, lineHeight: 1.9, marginTop: -4, marginBottom: 12 }}>
          <a href="/silk-road" style={linkStyle}>
            <RubyText text="シルクロードとは →" />
          </a>
          {"　"}
          <a href="/eras/tang" style={linkStyle}>
            <RubyText text="{{唐|とう}}の時代解説 →" />
          </a>
        </p>

        <h2 id="others" style={h2Style}>そのほかの設定：科挙・西方との交易</h2>
        <Para
          text={
            "作中の役人たちの{{背景|はいけい}}には、試験で役人を選ぶ{{科挙|かきょ}}がある。{{科挙|かきょ}}は{{隋|ずい}}に始まり、唐で整えられ、清の末の1905年まで続いた。" +
            "また作中には、西方の国の人々や異国風の{{容姿|ようし}}を持つ人物も登場する。唐の長安はシルクロードの東の終点で、ソグド人やペルシア人など「{{胡人|こじん}}」と呼ばれた外国人が大勢暮らし、{{胡服|こふく}}や{{胡楽|こがく}}が流行した。異国の文化が当たり前のように行き交う作中の都の空気も、唐の長安を思わせる。"
          }
        />
        <p style={{ fontSize: 12.5, lineHeight: 1.9, marginTop: -4, marginBottom: 12 }}>
          <a href="/keju" style={linkStyle}>
            <RubyText text="{{科挙|かきょ}}とは →" />
          </a>
          {"　"}
          <a href="/silk-road" style={linkStyle}>
            <RubyText text="シルクロードとは →" />
          </a>
        </p>

        <h2 id="season3" style={h2Style}>アニメ第3期の題材：蝗・火鼠・白蛇・紙</h2>
        <Para
          text={
            "2026年10月に始まった第3期は、{{舞台|ぶたい}}が後宮から{{市井|しせい}}へ、さらに隣国へと広がる。各話のタイトルには「{{蝗|いなご}}」「{{火鼠|ひねずみ}}の皮衣」「{{白蛇仙女|はくじゃせんじょ}}」「紙の村」「麻と民間信仰」など、中国史でよく知られた題材が並ぶ。"
          }
        />
        <h3 style={h3Style}><RubyText text="{{蝗|いなご}}：皇帝がのみこんだ虫" /></h3>
        <Para
          text={
            "{{蝗|いなご}}の大群が作物を食べつくす{{蝗害|こうがい}}は、水害・{{干害|かんがい}}と並ぶ大災害だった。唐の{{太宗|たいそう}}は628年、都で{{蝗|いなご}}が大発生したとき、畑で数{{匹|ひき}}をつまみ上げ、「民は{{穀物|こくもつ}}で命をつなぐ。{{罪|つみ}}があるなら私一人にある。食うなら私の心臓を食え」と言って、{{周囲|しゅうい}}が止めるのも聞かずにのみこんだと『{{貞観政要|じょうがんせいよう}}』は伝える。" +
            "716年に{{山東|さんとう}}で大発生したときは、人々は{{香|こう}}をたいて{{祈|いの}}るばかりで、{{蝗|いなご}}に手を出せなかった。{{宰相|さいしょう}}の{{姚崇|ようすう}}は、{{蝗|いなご}}が夜に火へ飛びこむ{{性質|せいしつ}}を使い、火のそばに{{穴|あな}}を{{掘|ほ}}って焼いては{{埋|う}}める方法を進めた。災害を{{迷信|めいしん}}ではなく{{観察|かんさつ}}で解こうとした点は、{{猫猫|マオマオ}}に通じる。"
          }
        />
        <h3 style={h3Style}><RubyText text="{{火鼠|ひねずみ}}の皮衣：火で洗う布「{{火浣布|かかんぷ}}」" /></h3>
        <Para
          text={
            "日本では『竹取物語』の{{難題|なんだい}}で知られる{{火鼠|ひねずみ}}の皮衣。中国には、汚れても火に入れればきれいになるという「{{火浣布|かかんぷ}}」の話があり、実物は{{石綿|せきめん}}（アスベスト）の布と考えられている。三国の{{魏|ぎ}}の{{文帝|ぶんてい}}（{{曹丕|そうひ}}）は、そんな布はありえないと『{{典論|てんろん}}』に書き、次の{{明帝|めいてい}}はそれを石に刻ませた。" +
            "ところが239年、西域から本物が届く。『三国志』の注によれば、石に刻んだ論は{{削|けず}}られ、天下の笑いものになったという。"
          }
        />
        <h3 style={h3Style}><RubyText text="{{白蛇仙女|はくじゃせんじょ}}：人々を{{惑|まど}}わす{{巫女|みこ}}と白い{{蛇|へび}}" /></h3>
        <Para
          text={
            "{{不思議|ふしぎ}}な力をうたって人々を集めた女性は、唐の歴史にもいる。653年、{{睦州|ぼくしゅう}}（今の{{浙江|せっこう}}省）の{{陳碩真|ちんせきしん}}は、天から{{戻|もど}}ってきたと{{称|しょう}}して{{信者|しんじゃ}}を集め、「{{文佳皇帝|ぶんかこうてい}}」を名のって反乱を起こした。女性が皇帝を名のったのは、{{武則天|ぶそくてん}}の{{即位|そくい}}（690年）より早い。" +
            "白い{{蛇|へび}}の{{化身|けしん}}といえば、中国では『{{白蛇伝|はくじゃでん}}』が有名だ。{{蛇|へび}}の女性と人間の男性の物語で、明の{{末|すえ}}に{{馮夢龍|ふうむりゅう}}が編んだ『{{警世通言|けいせいつうげん}}』にまとまった形が{{収|おさ}}められている。"
          }
        />
        <h3 style={h3Style}>紙の村・麻と民間信仰</h3>
        <Para
          text={
            "紙は、後漢の{{宦官|かんがん}}{{蔡倫|さいりん}}が105年に、樹皮や麻くず、ぼろ布、{{漁網|ぎょもう}}などから書写に向く紙を作り、皇帝に{{献上|けんじょう}}したことで広まった。" +
            "紙の原料にもなった麻は、薬でもあり毒でもある。『{{神農本草経|しんのうほんぞうきょう}}』には、「{{麻蕡|まふん}}」という麻の薬を多く食べると「{{鬼|おに}}を見て走り{{狂|くる}}い」、長く飲めば「神明に通じる」とある。{{幻覚|げんかく}}を起こす働きと、それを神との交わりと見る考えが、薬の本にそのまま書かれているのだ。"
          }
        />
        <p style={{ fontSize: 12.5, lineHeight: 1.9, marginTop: -4, marginBottom: 12 }}>
          <a href="/four-inventions" style={linkStyle}>四大発明（紙）とは →</a>
          {"　"}
          <a href="/women-rulers" style={linkStyle}>女帝と権力を握った女性 →</a>
        </p>

        <h2 id="movie" style={h2Style}>劇場版『亡妃の秘宝』の題材：遺体・水上都市・水賊</h2>
        <Para
          text={
            "シリーズ初の劇場版『{{亡妃|ぼうひ}}の秘宝』は2026年12月11日公開。{{日向夏|ひゅうがなつ}}が原案を手がけた完全新作で、5年前に後宮で{{亡|な}}くなった{{妃|ひ}}の遺体を故郷へ返すため、{{猫猫|マオマオ}}と{{壬氏|ジンシ}}が南の水上都市へ向かう。公式サイトのあらすじにある題材を、史実から見てみよう。"
          }
        />
        <h3 style={h3Style}><RubyText text="美しいままの遺体：{{馬王堆|まおうたい}}の{{貴婦人|きふじん}}" /></h3>
        <Para
          text={
            "{{湖南|こなん}}省{{長沙|ちょうさ}}の{{馬王堆|まおうたい}}漢墓から1972年に見つかった{{辛追|しんつい}}の遺体は、2000年以上前の前漢の人なのに、{{肌|はだ}}にうるおいが残り、手足の関節も曲げられた。4重の{{棺|ひつぎ}}を{{密閉|みっぺい}}し、木炭と白い{{粘土|ねんど}}で包んで地中深くに{{埋|う}}めたためと考えられているが、よく似た墓でも遺体が残らなかった例があり、完全には{{解明|かいめい}}されていない。" +
            "{{胃|い}}や{{腸|ちょう}}などからは100粒を{{超|こ}}えるウリの種が見つかり、ウリの実る夏に、食べて間もなく{{亡|な}}くなったと推定された。遺体から死の{{状況|じょうきょう}}を読み解くところは、まるで{{猫猫|マオマオ}}の{{謎解|なぞと}}きだ。"
          }
        />
        <h3 style={h3Style}><RubyText text="故郷へ帰る{{妃|ひ}}：{{香妃|こうひ}}の伝説" /></h3>
        <Para
          text={
            "遠くから後宮に入り、故郷をなつかしんだ{{妃|ひ}}といえば、清の{{乾隆帝|けんりゅうてい}}に{{仕|つか}}えたウイグルの「{{香妃|こうひ}}」の伝説がある。生まれつき体からよい{{香|かお}}りがしたといい、{{新疆|しんきょう}}のカシュガルには、{{香妃|こうひ}}の遺体を{{納|おさ}}めたと伝わる墓もある。" +
            "ただし史実では、モデルとされる{{容妃|ようひ}}は1788年に病死し、北京の東にある{{清東陵|しんとうりょう}}に{{葬|ほうむ}}られた。1979年に墓が調べられ、{{棺|ひつぎ}}にはアラビア文字で『コーラン』の言葉が書かれていた。{{妃|ひ}}は{{亡|な}}くなると、実家ではなく皇帝の{{陵墓|りょうぼ}}のそばに{{葬|ほうむ}}られるのがふつうだった。"
          }
        />
        <h3 style={h3Style}>水上都市と水賊</h3>
        <Para
          text={
            "水路が{{縦横|じゅうおう}}に走る南の都市の代表は{{蘇州|そしゅう}}だ。唐の{{白居易|はくきょい}}は{{蘇州|そしゅう}}の長官だったとき、東西南北に緑の水が流れ、赤い{{欄干|らんかん}}の橋が390あると詩によんだ。" +
            "豊かな水路には{{賊|ぞく}}も出る。{{杜牧|とぼく}}は、長江を{{荒|あ}}らす「{{江賊|こうぞく}}」の取りしまりを{{宰相|さいしょう}}の{{李徳裕|りとくゆう}}に{{訴|うった}}える手紙を書いている。"
          }
        />
        <h3 style={h3Style}><RubyText text="{{未|び}}の一族：{{十二支|じゅうにし}}と同じ字" /></h3>
        <Para
          text={
            "水上都市を治める「{{未|び}}の一族」や、これまでに登場した「{{子|し}}の一族」の名は、{{十二支|じゅうにし}}の字と同じだ。「み・ひつじ」と読む{{未|ひつじ}}は、漢音では「ビ」と読む。{{十二支|じゅうにし}}は{{殷|いん}}の時代から日付を数えるのに使われた文字で、もともと動物の意味はなかった。"
          }
        />
        <p style={{ fontSize: 12.5, lineHeight: 1.9, marginTop: -4, marginBottom: 12 }}>
          <a href="/eto" style={linkStyle}><RubyText text="{{干支|えと}}・{{十二支|じゅうにし}}とは →" /></a>
          {"　"}
          <a href="https://kusuriyanohitorigoto.jp/movie/" target="_blank" rel="noopener noreferrer" style={linkStyle}>劇場版の公式サイト →</a>
        </p>

        <h2 id="books" style={h2Style}>原作小説・漫画・アニメで楽しむ</h2>
        <Para text="原作は{{日向夏|ひゅうがなつ}}の小説（ヒーロー文庫）。漫画は、ねこクラゲ作画のスクウェア・エニックス版と、{{倉田三ノ路|くらたみのじ}}作画の小学館版『～{{猫猫|マオマオ}}の後宮{{謎解|なぞと}}き手帳～』の2種類が同時に連載されている。アニメは2023年に第1期、2025年に第2期が放送された。第3期は2026年10月2日に第1クールが始まり、第2クールは2027年4月から。劇場版『{{亡妃|ぼうひ}}の秘宝』は2026年12月11日公開で、{{日向夏|ひゅうがなつ}}による小説版もある。" />
        <div className="flex gap-3 flex-wrap mt-1">
          {BOOKS.map((b) => (
            <a
              key={b.asin}
              href={buildAmazonUrl(b.asin)}
              target="_blank"
              rel="nofollow noreferrer sponsored"
              className="flex flex-col items-center gap-1.5"
              style={{ width: b.wide ? 190 : 118 }}
            >
              <img
                src={amazonImage(b.image)}
                alt={`『薬屋のひとりごと』${b.label}（${b.note}）の画像`}
                loading="lazy"
                style={{ width: b.wide ? 190 : 96, height: 136, objectFit: "contain", border: `1px solid ${COLORS.mist}`, backgroundColor: "#FFFDF7" }}
              />
              <span style={{ fontSize: 12, color: COLORS.goldText, textAlign: "center", lineHeight: 1.4 }}>{b.note}</span>
              <span
                className="px-2 py-1 text-center"
                style={{ width: "100%", fontSize: 12, fontWeight: 700, color: COLORS.vermilion, border: `1px solid ${COLORS.vermilion}`, backgroundColor: "#FFFDF7" }}
              >
                {b.label} →
              </span>
            </a>
          ))}
        </div>
        <p style={{ fontSize: 12.5, color: COLORS.inkSoft, marginTop: 12 }}>
          アニメは
          <a href={buildAmazonUrl(PRIME_VIDEO_ASIN)} target="_blank" rel="nofollow noreferrer sponsored" style={linkStyle}>
            Prime Video
          </a>
          でも配信されています（見放題・レンタルなど視聴方法はリンク先でご確認ください）。
        </p>
        <p style={{ fontSize: 12, color: COLORS.note, marginTop: 10 }}>
          ※ 一部のリンクはAmazonアソシエイトによるアフィリエイト広告を含みます。価格・在庫はリンク先でご確認ください
        </p>

        <h2 id="faq" style={h2Style}>『薬屋のひとりごと』と史実についてよくある疑問</h2>
        <div className="flex flex-col gap-3">
          {FAQ.map((f, i) => (
            <div key={i} style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "12px 14px" }}>
              <h3 style={{ fontFamily: "var(--font-serif), serif", fontSize: 14.5, fontWeight: 700, color: COLORS.ink, marginBottom: 6 }}>
                Q. <RubyText text={f.q} />
              </h3>
              <p style={{ fontSize: 12.5, lineHeight: 1.85, color: COLORS.inkSoft }}>
                <RubyText text={f.a} />
              </p>
            </div>
          ))}
        </div>

        <section style={{ marginTop: 32 }}>
          <p style={{ fontSize: 13, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 16 }}>
            <RubyText text="後宮の制度や、後宮を{{舞台|ぶたい}}にした中国ドラマの史実も別ページで紹介しています。" />
          </p>
          <div className="flex items-center gap-2.5 flex-wrap">
            <NavButton href="/harem-ranks" variant="solid">後宮の位一覧</NavButton>
            <NavButton href="/eunuchs" variant="outline">宦官とは</NavButton>
            <NavButton href="/dramas" variant="outline">中国歴史ドラマの史実</NavButton>
            <NavButton href="/women-rulers" variant="outline">女帝と権力を握った女性</NavButton>
          </div>
        </section>

        <NextReads path="/kusuriya" />

        <ArticleEndMatter path="/kusuriya" />


        <ArticleEndAd />

        <RelatedEraGuides path="/kusuriya" />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
