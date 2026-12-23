import { ERAS, personSlug, getEraFigures, COLORS, SITE_NAME, buildOpenGraph, buildTwitter } from "@/lib/data";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";
import { RelatedEraGuides } from "@/components/RelatedEraGuides";
import { bilingualAlternates } from "@/lib/en";
import { PageJsonLd } from "@/components/JsonLd";
import { AmazonBookShelf } from "@/components/AmazonBookShelf";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";

const title = "封神演義とは？あらすじ・登場人物と、殷周革命の史実との違いをわかりやすく解説";
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  "『封神演義』とは、殷の紂王と妲己の暴政から周の武王の殷討伐までを舞台に、太公望・哪吒・楊戩ら仙人と妖怪が戦う明代の小説。あらすじ、主な登場人物、牧野の戦いなど史実との違い、物語から生まれた中国の神々、藤崎竜の漫画や安能務の小説など日本での受容までまとめます。";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/houshin-engi", "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: "/houshin-engi" }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

function eventHref(slug) {
  return ERAS.some((era) => era.events.some((ev) => ev.slug === slug)) ? `/events/${slug}` : null;
}

// 人物ページがある人物ならそのURLを返す
function personHref(eraId, name) {
  const era = ERAS.find((e) => e.id === eraId);
  const found = era && getEraFigures(era).some((p) => p.bio && personSlug(p.name) === name);
  return found ? `/people/${eraId}/${encodeURIComponent(name)}` : null;
}

const FACTS = [
  ["成立", "{{明|みん}}代後半（16世紀後半）。現存最古の刊本は{{万暦|ばんれき}}年間のもの"],
  ["作者", "{{許仲琳|きょちゅうりん}}とも{{陸西星|りくせいせい}}ともいわれ、はっきりしない"],
  ["長さ", "全100回"],
  ["舞台", "{{殷|いん}}（{{商|しょう}}）の末期〜{{周|しゅう}}の建国（紀元前11世紀ごろ）"],
  ["ジャンル", "神怪小説（仙人や{{妖怪|ようかい}}が活躍する物語）。『西遊記』と並ぶ代表作"],
  ["もとになった話", "元代の講談本『{{武王伐紂平話|ぶおうばっちゅうへいわ}}』など"],
];

// あらすじ（段階ごと）
const STORY = [
  {
    head: "{{女媧|じょか}}の怒りと{{妲己|だっき}}",
    text: "{{殷|いん}}の{{紂王|ちゅうおう}}は、人類を作った女神{{女媧|じょか}}の{{廟|びょう}}に参拝した際、女神の像の美しさに心を奪われ、壁にみだらな詩を書きつけてしまう。怒った{{女媧|じょか}}は{{殷|いん}}を{{滅|ほろ}}ぼすため、千年生きた狐の精を送りこむ。狐の精は、{{紂王|ちゅうおう}}に{{献上|けんじょう}}される途中の美女{{妲己|だっき}}の体を乗っ取り、後宮に入りこんだ。",
  },
  {
    head: "{{紂王|ちゅうおう}}の暴政",
    text: "{{妲己|だっき}}に{{溺|おぼ}}れた{{紂王|ちゅうおう}}は、酒の池と肉の林で{{宴|うたげ}}を開き（酒池肉林）、{{諫|いさ}}める臣下を焼けた銅の柱の上を歩かせる{{炮烙|ほうらく}}の刑で殺していった。西方の諸侯をまとめる{{西伯侯|せいはくこう}}{{姫昌|きしょう}}（のちの{{文王|ぶんおう}}）は{{羑里|ゆうり}}に{{幽閉|ゆうへい}}され、助けに来た長男{{伯邑考|はくゆうこう}}は殺されて肉の料理にされ、何も知らない父に食べさせられる。",
  },
  {
    head: "{{太公望|たいこうぼう}}の下山",
    text: "仙人の世界では、{{崑崙山|こんろんさん}}の{{元始天尊|げんしてんそん}}が、天命が{{殷|いん}}から{{周|しゅう}}へ移ることを知り、弟子の{{姜子牙|きょうしが}}（{{太公望|たいこうぼう}}）に、戦いで死ぬ者たちの魂を神に任じる名簿「{{封神榜|ほうしんぼう}}」を授けて人間界へ送り出す。{{姜子牙|きょうしが}}は{{渭水|いすい}}のほとりで、まっすぐな針で釣りをしながら時を待ち、やがて{{姫昌|きしょう}}に見いだされて{{周|しゅう}}の軍師となる。",
  },
  {
    head: "仙人たちの大戦争",
    text: "{{殷|いん}}の側には、{{殷|いん}}の{{太師|たいし}}{{聞仲|ぶんちゅう}}と、{{通天教主|つうてんきょうしゅ}}が率いる{{截教|せっきょう}}の仙人たちがつき、{{周|しゅう}}の側には{{元始天尊|げんしてんそん}}の{{闡教|せんきょう}}の仙人たちがつく。{{哪吒|なた}}・{{楊戩|ようせん}}・{{雷震子|らいしんし}}ら若い英雄たちが、「{{宝貝|ぱおぺい}}」と呼ばれる不思議な武器を使って戦い、{{誅仙陣|ちゅうせんじん}}・{{万仙陣|ばんせんじん}}といった巨大な陣をめぐって、仙界をあげた戦争になっていく。",
  },
  {
    head: "{{殷|いん}}の{{滅亡|めつぼう}}と「封神」",
    text: "{{姫昌|きしょう}}の死後、子の{{武王|ぶおう}}{{姫発|きはつ}}が諸侯を率いて{{殷|いん}}を攻め、{{牧野|ぼくや}}の戦いで勝利する。{{紂王|ちゅうおう}}は{{鹿台|ろくだい}}に火を放って自ら命を絶ち、{{妲己|だっき}}は捕らえられて処刑された。最後に{{姜子牙|きょうしが}}は{{封神台|ほうしんだい}}に立ち、敵味方を問わず戦いで死んだ者たち365人を神に任じる。これが題名の「封神」である。",
  },
];

const PEOPLE = [
  { name: "{{姜子牙|きょうしが}}（{{太公望|たいこうぼう}}）", side: "周", text: "主人公。{{元始天尊|げんしてんそん}}の弟子だが仙術の腕はそれほどでもなく、知恵と人柄で仲間をまとめる。72歳で下山した遅咲きの軍師。", person: ["westernzhou", "太公望"], label: "{{太公望|たいこうぼう}}" },
  { name: "{{哪吒|なた}}", side: "周", text: "{{太乙真人|たいおつしんじん}}の弟子で、{{乾坤圏|けんこんけん}}・{{混天綾|こんてんりょう}}・{{風火輪|ふうかりん}}を操る少年。竜王の息子を殺した責任をとって自ら命を絶ち、師匠に{{蓮|はす}}の花と葉で体を作ってもらって{{蘇|よみがえ}}った。" },
  { name: "{{楊戩|ようせん}}", side: "周", text: "72の変化の術を使い、額に第三の目を持つ天才道士。民間で信仰される水の神「{{二郎神|じろうしん}}」と同じ人物とされ、『西遊記』では{{孫悟空|そんごくう}}と戦う。" },
  { name: "{{雷震子|らいしんし}}", side: "周", text: "{{姫昌|きしょう}}が拾って育てた子で、仙人の果実を食べて背中に翼が生えた。雷のような棒を振るって空から戦う。" },
  { name: "{{黄飛虎|こうひこ}}", side: "殷→周", text: "{{殷|いん}}の武成王。妻を{{紂王|ちゅうおう}}に死に追いやられて{{周|しゅう}}に寝返る。死後、泰山の神「{{東岳大帝|とうがくたいてい}}」に封じられる。" },
  { name: "{{聞仲|ぶんちゅう}}", side: "殷", text: "{{殷|いん}}の{{太師|たいし}}で、額の第三の目で真実を見抜く。暴君と知りつつ{{殷|いん}}への忠義を貫く悲劇の名将。死後、雷の神々の長に封じられる。" },
  { name: "{{申公豹|しんこうひょう}}", side: "殷", text: "{{姜子牙|きょうしが}}の兄弟弟子だが、彼をねたんで{{殷|いん}}の側に味方する仙人を次々と送りこむ、物語の{{黒幕|くろまく}}的な存在。" },
  { name: "{{妲己|だっき}}", side: "殷", text: "{{紂王|ちゅうおう}}の妃。実は千年生きた狐の精で、{{女媧|じょか}}の命で{{殷|いん}}を{{滅|ほろ}}ぼすために送りこまれた。", person: ["shang", "妲己"], label: "{{妲己|だっき}}" },
  { name: "{{紂王|ちゅうおう}}", side: "殷", text: "{{殷|いん}}最後の王。もとは文武に優れた王だったが、{{妲己|だっき}}に{{溺|おぼ}}れて暴政を行う。", person: ["shang", "紂王"], label: "{{紂王|ちゅうおう}}" },
  { name: "{{姫昌|きしょう}}（{{文王|ぶんおう}}）・{{姫発|きはつ}}（{{武王|ぶおう}}）", side: "周", text: "{{周|しゅう}}の君主の父子。徳の高い{{文王|ぶんおう}}が基盤を作り、{{武王|ぶおう}}が{{殷|いん}}を倒して{{周|しゅう}}を建てる。", person: ["westernzhou", "武王"], label: "{{武王|ぶおう}}" },
];

const COMPARE = [
  { item: "{{紂王|ちゅうおう}}", novel: "{{妲己|だっき}}に{{溺|おぼ}}れた残虐な暴君", history: "『史記』も暴君として描くが、もとは有能な王だったとも書く。甲骨文からは祭祀に熱心だったことや、東方への大規模な遠征を行ったことがわかり、悪行には{{周|しゅう}}による誇張が含まれるとみられている" },
  { item: "{{妲己|だっき}}", novel: "王を惑わす千年狐の精", history: "{{有蘇|ゆうそ}}氏の娘として史書に名が出てくるが、詳しいことはわからない。狐の精とする話は、宋・元代の講談で広まった創作" },
  { item: "{{太公望|たいこうぼう}}", novel: "{{崑崙山|こんろんさん}}で修行した仙人の弟子", history: "{{呂尚|りょしょう}}という名の実在の人物で、{{周|しゅう}}の軍師として活躍し、のちに{{斉|せい}}の国を与えられた。{{渭水|いすい}}で釣りをしていて{{文王|ぶんおう}}に見いだされた話は『史記』にもあるが、出自には諸説ある" },
  { item: "{{伯邑考|はくゆうこう}}の悲劇", novel: "殺されて肉料理にされ、父に食べさせられる", history: "{{文王|ぶんおう}}の長男だったことは史書にあるが、この話は後世の伝説" },
  { item: "{{牧野|ぼくや}}の戦い", novel: "仙人たちの大戦争のクライマックス", history: "紀元前1046年ごろに実際にあった戦い。{{周|しゅう}}の青銅器「{{利簋|りき}}」の{{銘文|めいぶん}}に、甲子の日の朝に{{殷|いん}}を破ったと刻まれている" },
  { item: "{{哪吒|なた}}・{{楊戩|ようせん}}", novel: "{{周|しゅう}}に味方する仙人の弟子", history: "架空の人物。{{哪吒|なた}}は仏教の{{毘沙門天|びしゃもんてん}}の子が中国で姿を変えたもの、{{楊戩|ようせん}}は民間信仰の{{二郎神|じろうしん}}がもとになっている" },
];

const GODS = [
  ["{{趙公明|ちょうこうめい}}", "財神（お金の神）", "{{殷|いん}}の側について戦った{{截教|せっきょう}}の仙人。今も中国では商売繁盛の神として春節に祀られる"],
  ["{{黄飛虎|こうひこ}}", "{{東岳大帝|とうがくたいてい}}（泰山の神）", "人の生死をつかさどる泰山の神。各地の{{東岳廟|とうがくびょう}}に祀られている"],
  ["{{聞仲|ぶんちゅう}}", "雷部の長", "雷の神々をまとめる神（{{九天応元雷声普化天尊|きゅうてんおうげんらいせいふかてんそん}}）"],
  ["{{姜子牙|きょうしが}}", "神に任じる側", "自分は神にならず、のちに民間では魔よけの神として「姜太公在此（{{姜太公|きょうたいこう}}ここにあり）」の札が貼られた"],
];

const JAPAN = [
  { name: "安能務『封神演義』（1988〜89年）", text: "日本で『封神演義』を広めた小説。原作を大胆に再構成・翻案したもので、太公望の性格などは原作とかなり違う。" },
  { name: "藤崎竜の漫画『封神演義』（1996〜2000年、週刊少年ジャンプ）", text: "安能務版をもとにした漫画で、大ヒットした。とぼけた性格の太公望、哪吒や楊戩のキャラクター、物語の黒幕を女媧とする後半の展開など、独自の要素が多い。アニメ『仙界伝 封神演義』（1999年）、『覇穹 封神演義』（2018年）にもなった。" },
  { name: "横山光輝の漫画『殷周伝説』", text: "『三国志』の横山光輝による、殷周革命を描いた漫画。仙人たちの戦いよりも、人間どうしの戦争に重きを置いている。" },
];

const FAQ = [
  {
    q: "封神演義は四大名著に入る？",
    a: "入らない。四大名著は『三国志演義』『{{水滸伝|すいこでん}}』『西遊記』『{{紅楼夢|こうろうむ}}』の4作。『封神演義』は文学的な評価ではこれらに一歩{{譲|ゆず}}るとされるが、仙人や{{妖怪|ようかい}}が戦う「神怪小説」としては『西遊記』と並ぶ代表作で、中国の民間信仰や芝居、ドラマ・映画への影響はきわめて大きい。",
  },
  {
    q: "封神演義の作者は誰？",
    a: "はっきりしていない。明代の刊本に「{{許仲琳|きょちゅうりん}}」の名があることから{{許仲琳|きょちゅうりん}}とする説と、道士の{{陸西星|りくせいせい}}とする説がある。『三国志演義』や『西遊記』と同じく、元代の講談本『{{武王伐紂平話|ぶおうばっちゅうへいわ}}』などの先行する物語をもとに、まとめあげられたものと考えられている。",
  },
  {
    q: "太公望は実在の人物？",
    a: "実在した。本名は{{呂尚|りょしょう}}（{{姜|きょう}}が姓、{{尚|しょう}}が名とされる）で、{{周|しゅう}}の{{文王|ぶんおう}}・{{武王|ぶおう}}に仕えて{{殷|いん}}を倒すのに大きな功績をあげ、のちに{{斉|せい}}の国の初代君主になった。「{{太公望|たいこうぼう}}」は「{{太公|たいこう}}（{{文王|ぶんおう}}の祖父）が待ち望んでいた人物」という意味で、日本語で釣り好きの人を「{{太公望|たいこうぼう}}」と呼ぶのは、{{渭水|いすい}}で釣りをしていたという伝説から。",
  },
  {
    q: "哪吒（ナタ）はなぜ人気？",
    a: "親に反発して自ら命を絶ち、{{蓮|はす}}の体で{{蘇|よみがえ}}るという激しい物語と、少年の姿で強大な敵と戦う英雄像が、古くから芝居や絵本で愛されてきた。中国のアニメ映画『{{哪吒之魔童降世|なたしまどうこうせい}}』（2019年）とその続編（2025年）は、中国の映画興行収入の記録を塗り替える大ヒットになった。",
  },
];

const thStyle = { padding: "8px 10px", textAlign: "left", fontWeight: 700, color: COLORS.ink, borderBottom: "1px solid #DCD3B8", whiteSpace: "nowrap" };
const tdStyle = { padding: "8px 10px", verticalAlign: "top", borderBottom: "1px solid #E8E0C8", color: COLORS.inkSoft };
// 末尾の「おすすめの本」（Amazonアソシエイト）。ASINは確かめたものだけを書き、ほかは検索リンクにする
const BOOKS = [
  {
    label: "安能務『封神演義』上（講談社文庫）",
    asin: "4061843206",
    note: "日本で『封神演義』を広めた翻案小説。藤崎竜の漫画のもとになった"
  },
  {
    label: "藤崎竜『封神演義』",
    search: "藤崎竜 封神演義",
    note: "週刊少年ジャンプで連載された漫画。完全版も出ている"
  },
  {
    label: "横山光輝『{{殷周|いんしゅう}}伝説』",
    search: "殷周伝説 横山光輝",
    note: "{{殷周|いんしゅう}}革命を人間どうしの戦争として描いた漫画"
  },
  {
    label: "『封神演義』の全訳",
    search: "封神演義 完訳",
    note: "翻案ではなく原作そのものを読みたい人に"
  }
];

const h2Style = { fontFamily: "var(--font-serif), serif", fontSize: 19, fontWeight: 900, color: COLORS.ink, marginTop: 36, marginBottom: 10, scrollMarginTop: 16 };
const pStyle = { fontSize: 13, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 12 };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };
const cardStyle = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "12px 14px" };
const tableWrap = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };

function Para({ text }) {
  return (
    <p style={pStyle}>
      <RubyText text={text} />
    </p>
  );
}

export default function HoushinEngiPage() {
  const muyeHref = eventHref("shang--5");
  const zhouHref = eventHref("shang--4");

  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <PageJsonLd path="/houshin-engi" title={title} description={description} breadcrumbName="封神演義とは" faq={FAQ} />
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>
          封神演義とは？
        </h1>
        <ArticleDates path="/houshin-engi" />
        <Para
          text={
            "『{{封神演義|ほうしんえんぎ}}』とは、明代に書かれた中国の長編小説。紀元前11世紀、{{殷|いん}}の{{紂王|ちゅうおう}}が{{妲己|だっき}}に{{溺|おぼ}}れて暴政を行い、{{周|しゅう}}の{{武王|ぶおう}}に{{滅|ほろ}}ぼされた「{{殷周|いんしゅう}}革命」を舞台に、{{太公望|たいこうぼう}}・{{哪吒|なた}}・{{楊戩|ようせん}}ら仙人とその弟子たちが、{{殷|いん}}と{{周|しゅう}}に分かれて不思議な術や武器で戦う物語である。" +
              "題名の「封神」は、戦いで死んだ者たちの魂を神に任じること。中国で今も信仰されている多くの神々の由来を語る物語でもあり、日本では藤崎竜の漫画で広く知られるようになった。"
          }
        />

        <InArticleAd />

        <div className="overflow-x-auto" style={{ ...tableWrap, marginBottom: 8 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
            <tbody>
              {FACTS.map(([k, v]) => (
                <tr key={k}>
                  <td style={{ ...tdStyle, fontWeight: 700, color: COLORS.ink, whiteSpace: "nowrap", width: 1 }}>{k}</td>
                  <td style={tdStyle}>
                    <RubyText text={v} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <nav className="flex gap-x-4 gap-y-1 flex-wrap" style={{ fontSize: 12, marginBottom: 8 }}>
          <a href="#story" style={linkStyle}>あらすじ</a>
          <a href="#people" style={linkStyle}>主な登場人物</a>
          <a href="#history" style={linkStyle}>史実との違い</a>
          <a href="#gods" style={linkStyle}>物語から生まれた神々</a>
          <a href="#japan" style={linkStyle}>日本の封神演義</a>
          <a href="#faq" style={linkStyle}>よくある疑問</a>
        </nav>

        <h2 id="story" style={h2Style}>あらすじ</h2>
        <div className="flex flex-col gap-2">
          {STORY.map((s, i) => (
            <div key={i} className="flex gap-3" style={cardStyle}>
              <div style={{ fontFamily: "var(--font-serif), serif", fontSize: 16, fontWeight: 900, color: COLORS.vermilion, minWidth: 18 }}>{i + 1}</div>
              <div>
                <h3 style={{ fontFamily: "var(--font-serif), serif", fontSize: 14.5, fontWeight: 700, color: COLORS.ink, marginBottom: 4 }}>
                  <RubyText text={s.head} />
                </h3>
                <p style={{ fontSize: 12.5, lineHeight: 1.85, color: COLORS.inkSoft }}>
                  <RubyText text={s.text} />
                </p>
              </div>
            </div>
          ))}
        </div>

        <h2 id="people" style={h2Style}>主な登場人物</h2>
        <Para text="{{周|しゅう}}の側の仙人は{{元始天尊|げんしてんそん}}の「{{闡教|せんきょう}}」、{{殷|いん}}の側の仙人は{{通天教主|つうてんきょうしゅ}}の「{{截教|せっきょう}}」に属する。人間の武将と仙人が入りまじって戦うのが『封神演義』の特徴である。" />
        <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
          {PEOPLE.map((p) => {
            const href = p.person ? personHref(p.person[0], p.person[1]) : null;
            return (
              <div key={p.name} style={cardStyle}>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 style={{ fontFamily: "var(--font-serif), serif", fontSize: 14.5, fontWeight: 700, color: COLORS.ink }}>
                    <RubyText text={p.name} />
                  </h3>
                  <span style={{ fontSize: 12, fontWeight: 700, color: p.side.startsWith("殷") ? COLORS.vermilion : COLORS.goldText, whiteSpace: "nowrap" }}>
                    <RubyText text={p.side.replace("殷", "{{殷|いん}}").replace("周", "{{周|しゅう}}")} />
                  </span>
                </div>
                <p style={{ fontSize: 12.5, lineHeight: 1.8, color: COLORS.inkSoft, marginTop: 4 }}>
                  <RubyText text={p.text} />
                </p>
                {href && (
                  <a href={href} style={{ ...linkStyle, fontSize: 12 }}>
                    <RubyText text={`史実の${p.label}（人物ページ）→`} />
                  </a>
                )}
              </div>
            );
          })}
        </div>

        <h2 id="history" style={h2Style}>封神演義と史実の違い</h2>
        <Para text="{{殷|いん}}が{{周|しゅう}}に{{滅|ほろ}}ぼされたことや、{{紂王|ちゅうおう}}・{{妲己|だっき}}・{{太公望|たいこうぼう}}・{{文王|ぶんおう}}・{{武王|ぶおう}}は史実がもとになっているが、仙人の戦いはもちろん、人物のエピソードの多くも後世の創作である。" />
        <div className="overflow-x-auto" style={tableWrap}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
            <thead>
              <tr style={{ backgroundColor: "#F3ECD9" }}>
                <th style={thStyle}></th>
                <th style={thStyle}>封神演義</th>
                <th style={thStyle}>史実</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((c) => (
                <tr key={c.item}>
                  <td style={{ ...tdStyle, fontWeight: 700, color: COLORS.ink, whiteSpace: "nowrap" }}>
                    <RubyText text={c.item} />
                  </td>
                  <td style={{ ...tdStyle, minWidth: 120 }}>
                    <RubyText text={c.novel} />
                  </td>
                  <td style={tdStyle}>
                    <RubyText text={c.history} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex gap-x-4 gap-y-1 flex-wrap" style={{ fontSize: 12, marginTop: 10 }}>
          {zhouHref && (
            <a href={zhouHref} style={linkStyle}>
              <RubyText text="{{紂王|ちゅうおう}}の暴政を年表で読む →" />
            </a>
          )}
          {muyeHref && (
            <a href={muyeHref} style={linkStyle}>
              <RubyText text="{{牧野|ぼくや}}の戦いを年表で読む →" />
            </a>
          )}
          <a href="/tyrants#zhouwang" style={linkStyle}>
            <RubyText text="暴君ランキングの{{紂王|ちゅうおう}} →" />
          </a>
        </div>

        <h2 id="gods" style={h2Style}>封神演義から生まれた中国の神々</h2>
        <Para text="物語の最後に{{姜子牙|きょうしが}}が神に任じた人物たちの多くは、中国の民間信仰でもともと祀られていた神々と結びつけられている。『封神演義』は、ばらばらだった神々に「前世の物語」を与え、一つの体系にまとめる役割も果たした。そのため、今も中国や台湾の{{廟|びょう}}では、この物語にもとづいた神々の像や絵を見ることができる。" />
        <div className="overflow-x-auto" style={tableWrap}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
            <thead>
              <tr style={{ backgroundColor: "#F3ECD9" }}>
                <th style={thStyle}>人物</th>
                <th style={thStyle}>封じられた神</th>
                <th style={thStyle}>説明</th>
              </tr>
            </thead>
            <tbody>
              {GODS.map(([who, god, note]) => (
                <tr key={who}>
                  <td style={{ ...tdStyle, fontWeight: 700, color: COLORS.ink, whiteSpace: "nowrap" }}>
                    <RubyText text={who} />
                  </td>
                  <td style={{ ...tdStyle, whiteSpace: "nowrap" }}>
                    <RubyText text={god} />
                  </td>
                  <td style={tdStyle}>
                    <RubyText text={note} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="japan" style={h2Style}>日本の『封神演義』：安能務の小説と藤崎竜の漫画</h2>
        <Para text="『封神演義』は長く日本ではあまり知られていなかったが、1980年代末の安能務による小説と、それをもとにした藤崎竜の漫画のヒットで一気に有名になった。ただし、どちらも原作をかなり自由にアレンジしているため、原作の全訳とは登場人物の性格や物語の展開が大きく違う。" />
        <div className="flex flex-col gap-2">
          {JAPAN.map((j) => (
            <div key={j.name} style={cardStyle}>
              <h3 style={{ fontFamily: "var(--font-serif), serif", fontSize: 14.5, fontWeight: 700, color: COLORS.ink, marginBottom: 4 }}>
                <RubyText text={j.name} />
              </h3>
              <p style={{ fontSize: 12.5, lineHeight: 1.85, color: COLORS.inkSoft }}>
                <RubyText text={j.text} />
              </p>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 12, marginTop: 10 }}>
          <a href="/novelists" style={linkStyle}>
            中国史を書いた日本人小説家一覧 →
          </a>
        </p>

        <h2 id="faq" style={h2Style}>封神演義についてよくある疑問</h2>
        <div className="flex flex-col gap-3">
          {FAQ.map((f, i) => (
            <div key={i} style={cardStyle}>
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
            <RubyText text="同じく仙人や{{妖怪|ようかい}}が活躍する『西遊記』や、中国の四大名著、{{紂王|ちゅうおう}}が{{滅|ほろ}}ぼした{{殷|いん}}の時代についても解説しています。" />
          </p>
          <div className="flex items-center gap-2.5 flex-wrap">
            <NavButton href="/saiyuki" variant="solid">西遊記とは</NavButton>
            <NavButton href="/four-great-novels" variant="outline">四大名著</NavButton>
            <NavButton href="/eras/shang" variant="outline">殷（商）の時代</NavButton>
            <NavButton href="/four-beauties" variant="outline">中国四大美女</NavButton>
          </div>
        </section>

        <AmazonBookShelf books={BOOKS} />

        <ArticleEndMatter path="/houshin-engi" />


        <ArticleEndAd />

        <RelatedEraGuides path="/houshin-engi" />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
