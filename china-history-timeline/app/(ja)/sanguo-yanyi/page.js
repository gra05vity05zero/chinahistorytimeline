import { ERAS, personSlug, getEraFigures, COLORS, SITE_NAME, buildOpenGraph, buildTwitter } from "@/lib/data";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { createPersonLinker } from "@/lib/autoLinkPeople";
import { RubyText } from "@/components/Ruby";
import { RelatedEraGuides } from "@/components/RelatedEraGuides";
import { bilingualAlternates } from "@/lib/en";
import { PageJsonLd } from "@/components/JsonLd";
import { AmazonBookShelf } from "@/components/AmazonBookShelf";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";

const title = "三国志演義と正史の違いとは？桃園の誓い・赤壁・空城の計はどこまで史実か";
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  "三国志演義と正史『三国志』の違いをわかりやすく解説。陳寿の歴史書と羅貫中の小説の成り立ち、桃園の誓い・貂蝉・草船借箭・東南の風・華容道・空城の計など有名な場面が創作か史実かの一覧、曹操・劉備・諸葛亮・周瑜・魯粛の人物像の違い、吉川英治や横山光輝の三国志がどちらにもとづくかまでまとめます。";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/sanguo-yanyi", "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: "/sanguo-yanyi" }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

// 人物ページがある人物ならそのURLを返す（後漢・三国の順に探す）
function personHref(name) {
  for (const eraId of ["sanguo", "easternhan"]) {
    const era = ERAS.find((e) => e.id === eraId);
    if (era && getEraFigures(era).some((p) => p.bio && personSlug(p.name) === name)) return `/people/${eraId}/${encodeURIComponent(name)}`;
  }
  return null;
}

const COMPARE = [
  ["正式な名前", "『{{三国志|さんごくし}}』", "『{{三国志演義|さんごくしえんぎ}}』（『{{三国志通俗演義|さんごくしつうぞくえんぎ}}』など）"],
  ["ジャンル", "歴史書（中国王朝の正史「二十四史」の一つ）", "歴史小説（{{章回|しょうかい}}小説、全120回）"],
  ["作者", "{{陳寿|ちんじゅ}}（233〜297年）。{{蜀|しょく}}の出身で、のちに{{晋|しん}}に仕えた", "{{羅貫中|らかんちゅう}}（元末〜明初）とされる。今よく読まれるのは清の{{毛宗崗|もうそうこう}}が手を入れた版"],
  ["成立", "3世紀末（{{西晋|せいしん}}）", "14世紀ごろ（元末〜明初）。現存最古の刊本は1522年"],
  ["正統とする国", "魏（{{晋|しん}}は魏から帝位を{{譲|ゆず}}られたため）", "{{蜀|しょく}}（漢の皇族の血を引く{{劉備|りゅうび}}の国）"],
  ["主役", "曹操と魏の皇帝が「{{本紀|ほんぎ}}」、{{劉備|りゅうび}}・{{孫権|そんけん}}は「伝」", "{{劉備|りゅうび}}・{{関羽|かんう}}・{{張飛|ちょうひ}}と{{諸葛亮|しょかつりょう}}"],
  ["書きぶり", "人物ごとの伝記を簡潔に記す。のちに{{裴松之|はいしょうし}}が多くの逸話を注として補った", "講談で語られてきた物語をもとに、正史の事実と創作を織りまぜた"],
];

// 有名な場面の判定。verdict: "fiction"=創作 / "embellished"=脚色 / "history"=ほぼ史実
const SCENES = [
  {
    scene: "{{桃園|とうえん}}の誓い",
    novel: "{{劉備|りゅうび}}・{{関羽|かんう}}・{{張飛|ちょうひ}}が{{桃|もも}}の花咲く園で義兄弟の{{契|ちぎ}}りを結ぶ。",
    history: "正史には「{{劉備|りゅうび}}は二人と寝床を共にし、恩愛は兄弟のようだった」とあるだけで、義兄弟の誓いの場面はない。",
    verdict: "fiction",
  },
  {
    scene: "{{張飛|ちょうひ}}が{{督郵|とくゆう}}を{{鞭打|むちう}}つ",
    novel: "{{賄賂|わいろ}}を求める{{督郵|とくゆう}}（監察官）に{{怒|おこ}}った{{張飛|ちょうひ}}が、木に{{縛|しば}}って{{鞭打|むちう}}つ。",
    history: "実際に{{督郵|とくゆう}}を{{縛|しば}}って200回も打ったのは{{劉備|りゅうび}}本人。演義は{{劉備|りゅうび}}を温厚な人物にするため、乱暴な役を{{張飛|ちょうひ}}に回した。",
    verdict: "embellished",
  },
  {
    scene: "{{関羽|かんう}}が{{華雄|かゆう}}を{{斬|き}}る",
    novel: "{{董卓|とうたく}}の猛将{{華雄|かゆう}}を、{{関羽|かんう}}が酒が冷めないうちに{{斬|き}}って戻る。",
    history: "{{華雄|かゆう}}を討ち取ったのは{{孫堅|そんけん}}の軍。{{関羽|かんう}}はこの戦いに登場しない。",
    verdict: "fiction",
  },
  {
    scene: "{{貂蝉|ちょうせん}}と連環の計",
    novel: "美女{{貂蝉|ちょうせん}}が{{董卓|とうたく}}と{{呂布|りょふ}}の仲を裂き、{{呂布|りょふ}}に{{董卓|とうたく}}を殺させる。",
    history: "{{貂蝉|ちょうせん}}は架空の人物。正史には{{呂布|りょふ}}が{{董卓|とうたく}}の{{侍女|じじょ}}とひそかに通じ、発覚を恐れていたという記述があり、これがふくらまされた。",
    verdict: "fiction",
  },
  {
    scene: "{{関羽|かんう}}の千里行・五関に六将を{{斬|き}}る",
    novel: "曹操のもとを去った{{関羽|かんう}}が、{{劉備|りゅうび}}の{{夫人|ふじん}}を守りながら5つの関所を破り6人の将を{{斬|き}}る。",
    history: "{{関羽|かんう}}が曹操に{{降|くだ}}り、{{顔良|がんりょう}}を{{斬|き}}る手柄を立ててから{{劉備|りゅうび}}のもとへ去ったのは史実。曹操は追っ手を出さなかった。関所破りの話は創作。",
    verdict: "embellished",
  },
  {
    scene: "三顧の礼",
    novel: "{{劉備|りゅうび}}が3度目の訪問でようやく{{諸葛亮|しょかつりょう}}に会い、「天下三分の計」を聞く。",
    history: "{{諸葛亮|しょかつりょう}}自身が『{{出師表|すいしのひょう}}』に「先帝は三たび臣を草の{{廬|いおり}}に{{顧|かえり}}みた」と書いており、ほぼ史実。ただし{{諸葛亮|しょかつりょう}}のほうから{{劉備|りゅうび}}を訪ねたとする異説もある。",
    verdict: "history",
  },
  {
    scene: "{{長坂|ちょうはん}}の{{趙雲|ちょううん}}と{{張飛|ちょうひ}}",
    novel: "{{趙雲|ちょううん}}が{{阿斗|あと}}（のちの{{劉禅|りゅうぜん}}）を{{懐|ふところ}}に曹操の大軍を単騎で突破。{{張飛|ちょうひ}}は橋の上の一喝で曹軍を退かせる。",
    history: "{{趙雲|ちょううん}}が{{阿斗|あと}}と{{甘夫人|かんふじん}}を守ったこと、{{張飛|ちょうひ}}が20騎ほどで{{殿|しんがり}}を務め、川を背に「{{張益徳|ちょうえきとく}}はここにいる」と叫んで敵を近づけなかったことは史実。大立ち回りの部分は脚色。",
    verdict: "embellished",
  },
  {
    scene: "草船借箭（{{諸葛亮|しょかつりょう}}が10万本の矢を集める）",
    novel: "霧の夜、わら人形を積んだ船で曹軍に近づき、射かけられた矢を持ち帰る。",
    history: "創作。元になったのは、213年に{{孫権|そんけん}}が船で曹軍を偵察した際、矢を受けて船が傾いたので向きを変えて反対側にも矢を受け、平らにして帰ったという別の逸話。",
    verdict: "fiction",
  },
  {
    scene: "苦肉の計",
    novel: "{{黄蓋|こうがい}}が{{周瑜|しゅうゆ}}にわざと{{鞭打|むちう}}たれ、恨んだふりをして曹操に{{偽|いつわ}}りの降伏を申し出る。",
    history: "{{黄蓋|こうがい}}が{{偽|いつわ}}りの降伏を申し出て、近づいた船から火を放ったのは史実。{{鞭打|むちう}}ちの芝居は創作。",
    verdict: "embellished",
  },
  {
    scene: "{{諸葛亮|しょかつりょう}}が東南の風を呼ぶ",
    novel: "{{諸葛亮|しょかつりょう}}が{{祭壇|さいだん}}で祈り、火攻めに必要な東南の風を吹かせる。",
    history: "創作。正史で{{赤壁|せきへき}}の戦いを指揮したのは{{周瑜|しゅうゆ}}で、{{諸葛亮|しょかつりょう}}は{{孫権|そんけん}}との同盟をまとめる使者の役だった。",
    verdict: "fiction",
  },
  {
    scene: "{{華容道|かようどう}}で{{関羽|かんう}}が曹操を見逃す",
    novel: "敗走する曹操を待ち伏せた{{関羽|かんう}}が、かつての恩を思って見逃す。",
    history: "曹操が{{華容道|かようどう}}のぬかるみを通って逃げたのは史実だが、{{関羽|かんう}}の待ち伏せはない。",
    verdict: "fiction",
  },
  {
    scene: "{{周瑜|しゅうゆ}}が{{諸葛亮|しょかつりょう}}に{{嫉妬|しっと}}して死ぬ",
    novel: "3度{{諸葛亮|しょかつりょう}}にしてやられた{{周瑜|しゅうゆ}}が「{{瑜|ゆ}}を生みながら、なぜ{{亮|りょう}}を生んだのか」と嘆いて死ぬ。",
    history: "創作。{{周瑜|しゅうゆ}}は{{益州|えきしゅう}}攻めの準備中に病死した。正史の{{周瑜|しゅうゆ}}は度量が広く、老将{{程普|ていふ}}に「{{周瑜|しゅうゆ}}と付き合うと、うまい酒を飲んだように酔ってしまう」と言わせた人物。",
    verdict: "fiction",
  },
  {
    scene: "{{単刀会|たんとうかい}}",
    novel: "{{関羽|かんう}}が刀一本で{{呉|ご}}の宴に乗りこみ、{{魯粛|ろしゅく}}を圧倒して悠々と帰る。",
    history: "立場が逆。正史では{{魯粛|ろしゅく}}が{{関羽|かんう}}と会見し、{{荊州|けいしゅう}}を返さない{{劉備|りゅうび}}側の非を責めて{{関羽|かんう}}を言い負かした。",
    verdict: "fiction",
  },
  {
    scene: "{{七縦七擒|しちしょうしちきん}}",
    novel: "{{諸葛亮|しょかつりょう}}が南方の王{{孟獲|もうかく}}を7度捕らえて7度放し、心から従わせる。",
    history: "正史の本文にはなく、{{裴松之|はいしょうし}}の注が引く『{{漢晋春秋|かんしんしゅんじゅう}}』に出てくる話。南方を平定したこと自体は史実だが、7度という回数は誇張とみられる。",
    verdict: "embellished",
  },
  {
    scene: "泣いて{{馬謖|ばしょく}}を{{斬|き}}る",
    novel: "{{街亭|がいてい}}で命令にそむいて大敗した{{馬謖|ばしょく}}を、{{諸葛亮|しょかつりょう}}が涙ながらに処刑する。",
    history: "ほぼ史実。{{諸葛亮|しょかつりょう}}は{{馬謖|ばしょく}}を処刑し、自らも位を3段下げた。{{馬謖|ばしょく}}は獄中で死んだとする記録もある。",
    verdict: "history",
  },
  {
    scene: "空城の計",
    novel: "大軍の{{司馬懿|しばい}}が迫るなか、{{諸葛亮|しょかつりょう}}が城門を開けて{{琴|こと}}を弾き、伏兵を恐れた{{司馬懿|しばい}}を退かせる。",
    history: "{{裴松之|はいしょうし}}の注に似た話が載るが、{{裴松之|はいしょうし}}自身が「そのころ{{司馬懿|しばい}}は{{荊州|けいしゅう}}にいた」として否定している。創作とみてよい。",
    verdict: "fiction",
  },
  {
    scene: "死せる{{孔明|こうめい}}、生ける{{仲達|ちゅうたつ}}を走らす",
    novel: "{{五丈原|ごじょうげん}}で{{諸葛亮|しょかつりょう}}が死んだあと、{{蜀|しょく}}軍が反撃の構えを見せると{{司馬懿|しばい}}があわてて退く。",
    history: "{{裴松之|はいしょうし}}の注が引く『{{漢晋春秋|かんしんしゅんじゅう}}』にある話で、当時の人々がこう言ってはやしたという。{{司馬懿|しばい}}は「生きている者のことは読めるが、死んだ者のことは読めない」と答えたと伝わる。演義の木像の話は創作。",
    verdict: "embellished",
  },
];

const VERDICT = {
  fiction: { label: "創作", color: COLORS.vermilion },
  embellished: { label: "脚色", color: COLORS.goldText },
  history: { label: "ほぼ史実", color: "#4F7A5A" },
};

const PEOPLE = [
  { name: "曹操", label: "曹操", novel: "{{漢|かん}}の皇帝をないがしろにする{{奸雄|かんゆう}}。疑い深く残酷な悪役。", history: "{{屯田制|とんでんせい}}で国を立て直し、身分を問わず人材を集めた改革者で、詩人としても一流。{{陳寿|ちんじゅ}}は「非常の人、超世の傑（並外れた人物で、時代を超えた英雄）」と評した。" },
  { name: "劉備", label: "{{劉備|りゅうび}}", novel: "仁徳にあふれ、民と義兄弟を何より大事にする{{聖人君子|せいじんくんし}}。", history: "仁徳で人を引きつけたのは事実だが、各地の群雄のもとを渡り歩いて機会をうかがった、したたかで戦い慣れた武人でもある。" },
  { name: "諸葛亮", label: "{{諸葛亮|しょかつりょう}}", novel: "風を呼び未来を見通す、ほとんど魔法使いのような天才軍師。", history: "{{陳寿|ちんじゅ}}は、法を公平に運用し国をよく治めた政治家として高く評価する一方、「臨機応変の軍略は得意ではなかった」とも書いている。" },
  { name: "周瑜", label: "{{周瑜|しゅうゆ}}", novel: "才能はあるが器が小さく、{{諸葛亮|しょかつりょう}}に{{嫉妬|しっと}}して身を滅ぼす。", history: "{{赤壁|せきへき}}の戦いを勝利に導いた総司令官。音楽にも通じ「曲に誤りがあれば{{周郎|しゅうろう}}が振り返る」とうたわれた。" },
  { name: "魯粛", label: "{{魯粛|ろしゅく}}", novel: "{{諸葛亮|しょかつりょう}}と{{周瑜|しゅうゆ}}のあいだでおろおろする、人のよい調整役。", history: "{{孫権|そんけん}}に早くから「天下を{{呉|ご}}と曹操で二分せよ」と説いた戦略家。{{劉備|りゅうび}}と組む同盟を主導した。" },
  { name: "関羽", label: "{{関羽|かんう}}", novel: "青龍{{偃月刀|えんげつとう}}を振るう忠義の神のような武将。", history: "勇猛で義理堅かったのは史実だが、プライドが高く、それが{{呉|ご}}との関係を悪くして最期を招いた。青龍{{偃月刀|えんげつとう}}は宋代以降の武器で、正史に武器の記述はない。" },
];

const FAQ = [
  {
    q: "三国志演義は何割が史実？",
    a: "清の学者{{章学誠|しょうがくせい}}は「七分は事実、三分は虚構」と評した。人物や戦いの大きな流れ、勝ち負けはほぼ正史どおりで、名場面の細かい展開やセリフ、人物の性格づけに創作が多い。ただ、その三分の創作が{{桃園|とうえん}}の誓いや{{赤壁|せきへき}}の{{諸葛亮|しょかつりょう}}のような一番有名な場面に集中しているため、印象としては「かなり違う」と感じやすい。",
  },
  {
    q: "なぜ演義では{{劉備|りゅうび}}が主人公なの？",
    a: "正史を書いた{{陳寿|ちんじゅ}}は魏を受け継いだ{{晋|しん}}の役人だったので魏を正統とした。一方、北方を異民族に奪われた{{南宋|なんそう}}の時代には、中原を失った漢の皇族{{劉備|りゅうび}}の立場に自分たちを重ねる見方が強まり、{{朱熹|しゅき}}らが{{蜀|しょく}}を正統とした。{{北宋|ほくそう}}の{{蘇軾|そしょく}}も、講談で三国の話を聞く子どもたちが、{{劉備|りゅうび}}が負けると涙を流し、曹操が負けると手をたたいて喜んだという話を書き残している。演義はこの流れの上に成立した。",
  },
  {
    q: "吉川英治や横山光輝の『三国志』はどちらにもとづく？",
    a: "どちらも基本は演義。吉川英治の小説『三国志』（1939年から新聞連載）は演義を下じきに日本人向けに書き直したもので、横山光輝の漫画『三国志』は吉川版を下じきにしている。一方、漫画『{{蒼天航路|そうてんこうろ}}』は曹操を主人公に正史の要素を多く取り入れている。コーエーテクモの『三國志』シリーズは、演義の名場面と正史の人物像の両方を取り入れている。",
  },
  {
    q: "正史『三国志』を読むならどれがいい？",
    a: "全文の日本語訳は、ちくま学芸文庫の『正史 三国志』全8巻が定番で、{{裴松之|はいしょうし}}の注も訳されている。正史の本文はかなり簡潔で、演義の元ネタになった面白い逸話の多くは{{裴松之|はいしょうし}}の注のほうに入っているので、注も合わせて読むのがおすすめ。",
  },
];

const thStyle = { padding: "8px 10px", textAlign: "left", fontWeight: 700, color: COLORS.ink, borderBottom: "1px solid #DCD3B8", whiteSpace: "nowrap" };
const tdStyle = { padding: "8px 10px", verticalAlign: "top", borderBottom: "1px solid #E8E0C8", color: COLORS.inkSoft };
// 末尾の「おすすめの本」（Amazonアソシエイト）。ASINは確かめたものだけを書き、ほかは検索リンクにする
const BOOKS = [
  {
    label: "『正史 三国志』（ちくま学芸文庫）",
    search: "正史 三国志 ちくま学芸文庫",
    note: "{{陳寿|ちんじゅ}}の本文と{{裴松之|はいしょうし}}の注の全訳（全8巻）。演義との違いを自分で確かめたい人に"
  },
  {
    label: "『三国志演義』井波律子訳（講談社学術文庫）",
    search: "三国志演義 井波律子",
    note: "小説『{{三国志演義|さんごくしえんぎ}}』の全訳。日本の小説版にはない原作の味わいがわかる"
  },
  {
    label: "吉川英治『三国志』1巻（新潮文庫）",
    asin: "4101154511",
    note: "演義をもとにした日本の三国志の原点"
  },
  {
    label: "横山光輝『三国志』",
    search: "横山光輝 三国志",
    note: "吉川英治版をもとにした漫画。全60巻"
  }
];

const h2Style = { fontFamily: "var(--font-serif), serif", fontSize: 19, fontWeight: 900, color: COLORS.ink, marginTop: 36, marginBottom: 10, scrollMarginTop: 16 };
const pStyle = { fontSize: 13, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 12 };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };
const cardStyle = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "12px 14px" };
const labelStyle = { fontSize: 12, fontWeight: 700, color: COLORS.goldText, marginRight: 6, whiteSpace: "nowrap" };

// text は親（ページ本体）で L を通して渡す（子コンポーネントは親より後に描画されるため）
function Para({ text }) {
  return (
    <p style={pStyle}>
      <RubyText text={text} />
    </p>
  );
}

function Badge({ verdict }) {
  const v = VERDICT[verdict];
  return (
    <span style={{ display: "inline-block", fontSize: 12, fontWeight: 700, color: "#fff", backgroundColor: v.color, padding: "1px 8px", marginRight: 8, verticalAlign: "middle" }}>
      {v.label}
    </span>
  );
}

export default function SanguoYanyiPage() {
  // 本文の人名を、最初に出てきた1か所だけ人物ページへのリンクにする（lib/autoLinkPeople.js。表示の順に L を通す）。
  // 三国時代の記事として、あいまいな名前は三国の人物だけリンクする
  const L = createPersonLinker({ eraId: "sanguo" }).link;
  const counts = Object.fromEntries(Object.keys(VERDICT).map((k) => [k, SCENES.filter((s) => s.verdict === k).length]));
  const chibiHref = ERAS.find((e) => e.id === "sanguo")?.events.some((ev) => ev.slug === "sanguo--0") ? "/events/sanguo--0" : null;

  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <PageJsonLd path="/sanguo-yanyi" title={title} description={description} breadcrumbName="三国志演義と正史の違い" faq={FAQ} />
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>
          三国志演義と正史の違い
        </h1>
        <ArticleDates path="/sanguo-yanyi" />
        <Para
          text={L(
            "「三国志」と呼ばれるものには、大きく分けて2つある。3世紀に{{陳寿|ちんじゅ}}が書いた歴史書の正史『{{三国志|さんごくし}}』と、それから1000年ほどのちの元末〜明初に{{羅貫中|らかんちゅう}}がまとめた小説『{{三国志演義|さんごくしえんぎ}}』である。" +
            "日本で親しまれている小説・漫画・ゲームの三国志はほとんどが演義をもとにしているため、{{桃園|とうえん}}の誓いや{{諸葛亮|しょかつりょう}}が東南の風を呼ぶ場面を史実だと思っている人も多い。ここでは、両者の成り立ちの違いと、有名な場面がどこまで史実なのかを一覧にして紹介する。"
          )}
        />

        <InArticleAd />

        <div style={{ ...cardStyle, marginBottom: 8 }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", color: COLORS.goldText, marginBottom: 6 }}>結論</div>
          <div style={{ fontFamily: "var(--font-serif), serif", fontSize: 15, fontWeight: 700, color: COLORS.ink, lineHeight: 1.9 }}>
            <RubyText text={L("正史＝魏を正統とする歴史書、演義＝{{蜀|しょく}}の{{劉備|りゅうび}}を主人公にした小説")} />
          </div>
          <div style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 4 }}>
            <RubyText text={L("演義は「七分の事実に三分の虚構」。大筋は史実どおりだが、名場面とキャラクターに創作が多い。")} />
          </div>
        </div>
        <nav className="flex gap-x-4 gap-y-1 flex-wrap" style={{ fontSize: 12, marginBottom: 8 }}>
          <a href="#compare" style={linkStyle}>正史と演義の比較表</a>
          <a href="#scenes" style={linkStyle}>名場面は史実？創作？</a>
          <a href="#people" style={linkStyle}>人物像の違い</a>
          <a href="#peisongzhi" style={linkStyle}>{"裴松之の注"}</a>
          <a href="#faq" style={linkStyle}>よくある疑問</a>
        </nav>

        <h2 id="compare" style={h2Style}>正史『三国志』と『三国志演義』の比較表</h2>
        <div className="overflow-x-auto" style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
            <thead>
              <tr style={{ backgroundColor: "#F3ECD9" }}>
                <th style={thStyle}></th>
                <th style={thStyle}>正史『三国志』</th>
                <th style={thStyle}>『三国志演義』</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([k, a, b]) => (
                <tr key={k}>
                  <td style={{ ...tdStyle, fontWeight: 700, color: COLORS.ink, whiteSpace: "nowrap" }}>{k}</td>
                  <td style={tdStyle}>
                    <RubyText text={L(a)} />
                  </td>
                  <td style={tdStyle}>
                    <RubyText text={L(b)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="scenes" style={h2Style}>有名な場面は史実？創作？{SCENES.length}の名場面を判定</h2>
        <Para
          text={L(`物語の順に、演義の名場面が正史ではどう書かれているかを比べた。判定は「創作」（正史に元の話がない）${counts.fiction}件、「脚色」（元になる事実はあるが大きく話をふくらませた）${counts.embellished}件、「ほぼ史実」${counts.history}件。`)}
        />
        <div className="flex flex-col gap-2">
          {SCENES.map((s) => (
            <div key={s.scene} style={cardStyle}>
              <h3 style={{ fontFamily: "var(--font-serif), serif", fontSize: 15, fontWeight: 700, color: COLORS.ink, marginBottom: 6 }}>
                <Badge verdict={s.verdict} />
                <RubyText text={s.scene} />
              </h3>
              <p style={{ fontSize: 12.5, lineHeight: 1.85, color: COLORS.inkSoft, marginBottom: 4 }}>
                <span style={labelStyle}>演義</span>
                <RubyText text={L(s.novel)} />
              </p>
              <p style={{ fontSize: 12.5, lineHeight: 1.85, color: COLORS.inkSoft }}>
                <span style={labelStyle}>正史</span>
                <RubyText text={L(s.history)} />
              </p>
            </div>
          ))}
        </div>
        {chibiHref && (
          <p style={{ fontSize: 12, marginTop: 10 }}>
            <a href={chibiHref} style={linkStyle}>
              <RubyText text="{{赤壁|せきへき}}の戦いを年表で読む →" />
            </a>{" "}
            <a href="/sanguo-battles" style={{ ...linkStyle, marginLeft: 12 }}>
              三国時代の合戦マップ →
            </a>
          </p>
        )}

        <h2 id="people" style={h2Style}>演義と正史で人物像はこんなに違う</h2>
        <Para text={L("演義は{{劉備|りゅうび}}の側を善、曹操の側を悪として描くため、人物の性格づけが正史とはかなり変わっている。とくに{{蜀|しょく}}と争った{{呉|ご}}の人物は、引き立て役として損な描かれ方をしている。")} />
        <div className="flex flex-col gap-2">
          {PEOPLE.map((p) => {
            const href = personHref(p.name);
            return (
              <div key={p.name} style={cardStyle}>
                <h3 style={{ fontFamily: "var(--font-serif), serif", fontSize: 15, fontWeight: 700, color: COLORS.ink, marginBottom: 6 }}>
                  <RubyText text={p.label} />
                </h3>
                <p style={{ fontSize: 12.5, lineHeight: 1.85, color: COLORS.inkSoft, marginBottom: 4 }}>
                  <span style={labelStyle}>演義</span>
                  <RubyText text={L(p.novel)} />
                </p>
                <p style={{ fontSize: 12.5, lineHeight: 1.85, color: COLORS.inkSoft }}>
                  <span style={labelStyle}>正史</span>
                  <RubyText text={L(p.history)} />
                </p>
                {href && (
                  <a href={href} style={{ ...linkStyle, fontSize: 12 }}>
                    <RubyText text={`${p.label}の人物ページ →`} />
                  </a>
                )}
              </div>
            );
          })}
        </div>

        <h2 id="peisongzhi" style={h2Style}>
          <RubyText text="正史と演義をつなぐ「{{裴松之|はいしょうし}}の注」" />
        </h2>
        <Para text={L("{{陳寿|ちんじゅ}}の正史は信頼できる記録だけを選んで簡潔に書かれているため、面白い逸話はあまり入っていない。そこで約130年後の429年、南朝{{宋|そう}}の{{裴松之|はいしょうし}}が、200種ほどの書物から本文に{{漏|も}}れた記録を集めて注として書き加えた。注の分量は本文に{{匹敵|ひってき}}するほどある。")} />
        <Para text={L("「死せる{{孔明|こうめい}}、生ける{{仲達|ちゅうたつ}}を走らす」「{{七縦七擒|しちしょうしちきん}}」、曹操を評した「治世の能臣、乱世の{{奸雄|かんゆう}}」など、演義の名場面の元ネタの多くはこの注のほうにある。{{裴松之|はいしょうし}}は疑わしい話には「これは信じがたい」と自分の意見も添えており、空城の計の元になった話もその一つだった。演義はこうした注の逸話と、宋・元の講談や芝居で育った物語を組み合わせて作られている。")} />

        <h2 id="faq" style={h2Style}>三国志演義と正史についてよくある疑問</h2>
        <div className="flex flex-col gap-3">
          {FAQ.map((f, i) => (
            <div key={i} style={cardStyle}>
              <h3 style={{ fontFamily: "var(--font-serif), serif", fontSize: 14.5, fontWeight: 700, color: COLORS.ink, marginBottom: 6 }}>
                Q. <RubyText text={f.q} />
              </h3>
              <p style={{ fontSize: 12.5, lineHeight: 1.85, color: COLORS.inkSoft }}>
                <RubyText text={L(f.a)} />
              </p>
            </div>
          ))}
        </div>

        <section style={{ marginTop: 32 }}>
          <p style={{ fontSize: 13, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 16 }}>
            <RubyText text={L("魏・{{呉|ご}}・{{蜀|しょく}}の国力の違いや、三国がどう{{滅|ほろ}}んで{{晋|しん}}に統一されたのか、ゲームの三国志が史実とどう違うのかも解説しています。")} />
          </p>
          <div className="flex items-center gap-2.5 flex-wrap">
            <NavButton href="/sanguo-comparison" variant="solid">魏・呉・蜀の違い</NavButton>
            <NavButton href="/sanguo-fall" variant="outline">三国はなぜ滅亡した？</NavButton>
            <NavButton href="/koei-sangokushi" variant="outline">ゲーム『三國志』シリーズ</NavButton>
            <NavButton href="/musou" variant="outline">真・三國無双</NavButton>
            <NavButton href="/four-great-novels" variant="outline">四大名著</NavButton>
          </div>
        </section>

        <AmazonBookShelf books={BOOKS} />

        <ArticleEndMatter path="/sanguo-yanyi" />


        <ArticleEndAd />

        <RelatedEraGuides path="/sanguo-yanyi" />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
