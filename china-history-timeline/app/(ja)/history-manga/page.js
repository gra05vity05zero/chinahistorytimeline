import { ERAS, stripRuby, personSlug, COLORS, SITE_NAME, AMAZON_ASSOCIATE_TAG, buildOpenGraph, buildTwitter, buildAmazonUrl } from "@/lib/data";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";
import { RelatedEraGuides } from "@/components/RelatedEraGuides";
import { bilingualAlternates } from "@/lib/en";
import { PageJsonLd } from "@/components/JsonLd";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";

const title = "中国史の歴史漫画おすすめ21選｜時代順に史実との違いを解説";
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  "『キングダム』『蒼天航路』横山光輝『三国志』から『封神演義』『薬屋のひとりごと』『虹色のトロツキー』まで、中国の歴史を題材にした漫画21作を描かれる時代の順に紹介。どの出来事が舞台か、どこまで史実でどこが創作かを、史実度の目安つきで解説します。";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/history-manga", "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: "/history-manga", image: { title: "中国史の歴史漫画おすすめ21選", subtitle: "時代順に史実との違いを解説" } }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

function findEventSlug(eraId, eventTitle) {
  const era = ERAS.find((e) => e.id === eraId);
  const event = era?.events.find((ev) => stripRuby(ev.title).includes(eventTitle));
  return event?.slug || null;
}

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

// 作品は「作中で描かれる時代」の古い順。year は連載（刊行）開始年で、確かめられたものだけ入れる。
// score は史実度の目安（5: ほぼ史実どおり／1: 時代設定だけ借りた創作）。/history-movies と同じ基準。
// eventTitle は年表の出来事へのリンク、personName は人物ページへのリンクに使う（見つからなければ出さない）。
// products は第1巻の単行本。紙の本のASINはISBN-10と同じなので、国立国会図書館の書誌で確かめたISBN-10だけを入れる（推測で書かない）。
// products がない作品は search のキーワードでAmazon検索へリンクする。画像はAmazonの表紙画像だけを使い、セリフや絵は引用しない。
const GROUPS = [
  {
    id: "ancient",
    heading: "{{殷|いん}}・{{周|しゅう}}・春秋戦国を描いた漫画",
    works: [
      {
        id: "houshin",
        title: "{{封神演義|ほうしんえんぎ}}",
        author: "{{藤崎竜|ふじさきりゅう}}",
        magazine: "週刊少年ジャンプ",
        year: "1996",
        era: "{{殷|いん}}末〜{{周|しゅう}}初め",
        score: 1,
        setting: "{{殷周|いんしゅう}}革命（{{牧野|ぼくや}}の戦い）",
        search: "封神演義 藤崎竜",
        products: [{ label: "完全版 第1巻", asin: "4088737369" }],
        body:
          "仙人界の道士・{{太公望|たいこうぼう}}が、{{殷|いん}}の{{紂王|ちゅうおう}}をたぶらかす{{妲己|だっき}}を倒すため、人間界を乱す仙道を「{{封神|ほうしん}}」していく。{{明|みん}}代の小説『{{封神演義|ほうしんえんぎ}}』を、{{安能務|やすよしつとむ}}の翻訳版をもとに大胆にアレンジした作品で、少年漫画らしいバトルと、物語の裏に隠された「歴史の{{道標|みちしるべ}}」の謎が人気を集めた。",
        diff:
          "{{紂王|ちゅうおう}}・{{妲己|だっき}}・{{周|しゅう}}の{{武王|ぶおう}}・{{太公望|たいこうぼう}}（{{呂尚|りょしょう}}）は『史記』にも名が見える人物で、{{周|しゅう}}が{{牧野|ぼくや}}の戦いで{{殷|いん}}を{{滅|ほろ}}ぼしたことも史実とされる。仙人どうしの戦いや{{宝貝|パオペエ}}は小説と漫画の創作。",
        eraId: "shang",
        eventTitle: "牧野の戦い",
        personName: "妲己",
        personLabel: "{{妲己|だっき}}",
        extra: { href: "/houshin-engi", label: "『封神演義』と史実を詳しく →" },
      },
      {
        id: "bokko",
        title: "{{墨攻|ぼっこう}}",
        author: "{{森秀樹|もりひでき}}（原作：{{酒見賢一|さけみけんいち}}）",
        magazine: "ビッグコミック",
        year: "1992",
        era: "戦国時代",
        score: 2,
        setting: "{{墨家|ぼっか}}の守城術",
        search: "墨攻 森秀樹",
        products: [{ label: "第1巻", asin: "4091830412" }],
        body:
          "{{趙|ちょう}}の大軍に{{狙|ねら}}われた小国・{{梁|りょう}}に、{{墨家|ぼっか}}の{{革離|かくり}}がたった一人で{{駆|か}}けつけ、城を守る{{策|さく}}を授ける。原作小説の範囲を越えて{{革離|かくり}}の戦いを描き続けた長編で、{{攻城|こうじょう}}兵器と防御の工夫が細かく描かれ、戦国時代の戦争の{{雰囲気|ふんいき}}をつかみやすい。2006年には日中韓などの合作で映画化された。",
        diff:
          "{{梁|りょう}}の城と{{革離|かくり}}は架空。ただし「侵略戦争を認めず（{{非攻|ひこう}}）、攻められた側を守る」という{{墨家|ぼっか}}の思想と、城を守る技術に通じた集団だったことは史実で、『{{墨子|ぼくし}}』には守城の方法を記した{{篇|へん}}が残っている。",
        eraId: "zhanguo",
        eventTitle: "諸子百家",
        extra: { href: "/hundred-schools", label: "諸子百家とは →" },
      },
      {
        id: "tatsujinden",
        title: "{{達人伝|たつじんでん}} ～9万里を風に乗り～",
        author: "{{王欣太|きんぐごんた}}",
        magazine: "漫画アクション",
        year: "2013",
        era: "戦国時代末期",
        score: 2,
        setting: "{{秦|しん}}の天下統一に抵抗する人々",
        search: "達人伝 王欣太",
        products: [{ label: "第1巻", asin: "4575842923" }],
        body:
          "思想家{{荘子|そうし}}の孫・{{荘丹|そうたん}}が、各地の「達人」の血を引く仲間とともに、天下を飲みこもうとする{{秦|しん}}に立ち向かう。『{{蒼天航路|そうてんこうろ}}』の作者による戦国漫画で、終盤では{{趙|ちょう}}の{{龐煖|ほうけん}}を総司令官とする連合軍と{{秦|しん}}との大戦が描かれる。統一される側から戦国末期を見られるのが特徴。",
        diff:
          "{{荘丹|そうたん}}は架空の人物。料理の名人「{{庖丁|ほうてい}}」の話など、『{{荘子|そうし}}』に出てくる名人の{{寓話|ぐうわ}}が「達人」の発想のもとになっている。{{龐煖|ほうけん}}が前241年に{{趙|ちょう}}など5か国の兵を率いて{{秦|しん}}を攻めたことは『史記』に記録がある。",
        eraId: "zhanguo",
        eventTitle: "合従連衡",
      },
      {
        id: "kingdom",
        title: "キングダム",
        author: "{{原泰久|はらやすひさ}}",
        magazine: "週刊ヤングジャンプ",
        year: "2006",
        era: "戦国時代末期（{{秦|しん}}）",
        score: 3,
        setting: "{{秦王|しんおう}}{{政|せい}}の中華統一戦争",
        search: "キングダム 原泰久",
        products: [{ label: "第1巻", asin: "408877079X" }],
        body:
          "戦争孤児の少年{{信|しん}}が、のちの{{始皇帝|しこうてい}}・{{嬴政|えいせい}}と出会い、天下の大将軍を目指す。王弟{{成蟜|せいきょう}}の反乱、5か国の合従軍、{{嫪毐|ろうあい}}の乱を経て、{{秦|しん}}が6国を{{滅|ほろ}}ぼしていく統一戦争へと進む。2013年に手塚治虫文化賞マンガ大賞を受賞し、アニメと実写映画にもなった。",
        diff:
          "{{嬴政|えいせい}}、{{信|しん}}のモデルの{{李信|りしん}}、{{王翦|おうせん}}・{{李牧|りぼく}}・{{廉頗|れんぱ}}など主要人物の多くは『史記』に名がある。合従軍（前241年）や{{嫪毐|ろうあい}}の乱（前238年）も史実。一方で{{信|しん}}の生い立ちや戦場での細かな活躍、{{河了貂|かりょうてん}}などは創作で、史書に残る{{李信|りしん}}の記録はごくわずか。",
        eraId: "zhanguo",
        eventTitle: "戦国の終結",
        personName: "李信",
        personLabel: "{{李信|りしん}}",
        extra: { href: "/kingdom", label: "『キングダム』と史実を詳しく →" },
      },
      {
        id: "shiki",
        title: "史記",
        author: "{{横山光輝|よこやまみつてる}}",
        magazine: "小学館",
        era: "春秋時代〜前漢",
        score: 4,
        setting: "{{司馬遷|しばせん}}『史記』の名場面",
        search: "横山光輝 史記",
        products: [{ label: "第1巻", asin: "4098635925" }],
        body:
          "{{司馬遷|しばせん}}の歴史書『史記』から、{{管仲|かんちゅう}}と{{鮑叔|ほうしゅく}}、{{呉越|ごえつ}}の争い、{{商鞅|しょうおう}}の改革、{{始皇帝|しこうてい}}、{{項羽|こうう}}と{{劉邦|りゅうほう}}などの名場面を、一話ごとに漫画にしていく作品。『三国志』の作者が晩年に手がけたもので、故事成語の由来になった話も多く、春秋戦国から漢までの流れを人物でつかむのに向いている。",
        diff:
          "『史記』の記述にかなり忠実で、このページの中では史実度が高い。ただし『史記』そのものが、伝説や後世の言い伝えも取りこんで書かれた歴史書である点には注意。会話や表情などの細部は漫画としての演出。",
        eraId: "chunqiu",
        eventTitle: null,
        personName: "司馬遷",
        personLabel: "{{司馬遷|しばせん}}",
        extra: { href: "/history-books", label: "『史記』など中国の歴史書 →" },
      },
    ],
  },
  {
    id: "chuhan",
    heading: "{{楚漢|そかん}}戦争・漢を描いた漫画",
    works: [
      {
        id: "kouu-ryuuhou",
        title: "{{項羽|こうう}}と{{劉邦|りゅうほう}}",
        author: "{{横山光輝|よこやまみつてる}}",
        magazine: "潮出版社",
        era: "{{秦|しん}}末〜前漢初め",
        score: 3,
        setting: "{{楚漢|そかん}}戦争（前206〜前202年）",
        search: "横山光輝 項羽と劉邦",
        products: [{ label: "第1巻", asin: "4267907110" }],
        body:
          "{{始皇帝|しこうてい}}の死後、{{陳勝|ちんしょう}}・{{呉広|ごこう}}の乱をきっかけに各地で反乱が起こり、名門出身の{{項羽|こうう}}と農民出身の{{劉邦|りゅうほう}}が天下を争う。{{鴻門|こうもん}}の会、{{韓信|かんしん}}の{{背水|はいすい}}の陣、{{四面楚歌|しめんそか}}の{{垓下|がいか}}の戦いまでを描く。{{司馬遼太郎|しばりょうたろう}}の小説と同じ題名だが、漫画は横山光輝のオリジナル。",
        diff:
          "大きな流れと名場面の多くは『史記』{{項羽本紀|こううほんぎ}}・{{高祖本紀|こうそほんぎ}}に沿っている。ただし『史記』自体が{{劉邦|りゅうほう}}の{{漢|かん}}の側で書かれた歴史で、{{鴻門|こうもん}}の会の細かなやりとりなどは文学的な{{脚色|きゃくしょく}}が入っているとも考えられている。",
        eraId: "qin",
        eventTitle: "鴻門の会",
        personName: "項羽",
        personLabel: "{{項羽|こうう}}",
        extra: { href: "/chuhan-battles", label: "楚漢戦争 合戦マップ →" },
      },
      {
        id: "ryusui",
        title: "{{龍帥|りゅうすい}}の{{翼|つばさ}} 史記・{{留侯世家|りゅうこうせいか}}{{異伝|いでん}}",
        author: "{{川原正敏|かわはらまさとし}}",
        magazine: "月刊少年マガジン",
        era: "{{秦|しん}}末〜前漢初め",
        score: 3,
        setting: "軍師{{張良|ちょうりょう}}から見た{{楚漢|そかん}}戦争",
        search: "龍帥の翼 川原正敏",
        products: [{ label: "第1巻", asin: "4063925455" }],
        body:
          "{{韓|かん}}の名家に生まれ、国を{{滅|ほろ}}ぼした{{秦|しん}}への{{復讐|ふくしゅう}}を誓った{{張良|ちょうりょう}}が、{{劉邦|りゅうほう}}の軍師となって{{項羽|こうう}}と戦う。『{{修羅|しゅら}}の門』の作者による歴史漫画で、題名の「{{留侯世家|りゅうこうせいか}}」は『史記』の{{張良|ちょうりょう}}の伝記のこと。",
        diff:
          "{{張良|ちょうりょう}}が{{始皇帝|しこうてい}}の暗殺を{{企|くわだ}}てて{{博浪沙|はくろうさ}}で失敗したこと、{{黄石公|こうせきこう}}から兵法書を授かったという話、{{鴻門|こうもん}}の会で{{劉邦|りゅうほう}}を救ったことは『史記』{{留侯世家|りゅうこうせいか}}にある。{{張良|ちょうりょう}}の若いころの記録は少なく、その部分の人間関係は創作が多い。",
        eraId: "westernhan",
        eventTitle: "劉邦",
        personName: "張良",
        personLabel: "{{張良|ちょうりょう}}",
      },
    ],
  },
  {
    id: "sanguo",
    heading: "三国志を描いた漫画",
    works: [
      {
        id: "yokoyama-sangokushi",
        title: "三国志",
        author: "{{横山光輝|よこやまみつてる}}",
        magazine: "希望の友ほか",
        year: "1971",
        era: "後漢末・三国時代",
        score: 2,
        setting: "{{黄巾|こうきん}}の乱から{{蜀|しょく}}の{{滅亡|めつぼう}}まで",
        search: "横山光輝 三国志",
        products: [{ label: "第1巻", asin: "4267906815" }],
        body:
          "{{劉備|りゅうび}}・{{関羽|かんう}}・{{張飛|ちょうひ}}の{{桃園|とうえん}}の誓いから、{{赤壁|せきへき}}の戦い、{{諸葛亮|しょかつりょう}}の北伐、{{蜀|しょく}}の{{滅亡|めつぼう}}までを描く全60巻の大長編。15年かけて連載され、日本で「三国志」が広く知られるきっかけになった定番作品。{{吉川英治|よしかわえいじ}}の小説『三国志』をもとにしている。",
        diff:
          "もとになったのは正史『三国志』ではなく、{{明|みん}}代の小説『{{三国志演義|さんごくしえんぎ}}』の流れをくむ物語。{{桃園|とうえん}}の誓い、{{関羽|かんう}}の{{五関六将|ごかんろくしょう}}、{{諸葛亮|しょかつりょう}}が東南の風を呼ぶ話などは『演義』の創作で、{{劉備|りゅうび}}を善玉、{{曹操|そうそう}}を悪役とする見方も『演義』による。",
        eraId: "sanguo",
        eventTitle: "赤壁の戦い",
        personName: "劉備",
        personLabel: "{{劉備|りゅうび}}",
        extra: { href: "/sanguo-yanyi", label: "三国志演義と正史の違い →" },
      },
      {
        id: "soten-koro",
        title: "{{蒼天航路|そうてんこうろ}}",
        author: "{{王欣太|きんぐごんた}}（原作：{{李學仁|イ・ハギン}}）",
        magazine: "モーニング",
        year: "1994",
        era: "後漢末・三国時代",
        score: 2,
        setting: "{{曹操|そうそう}}の生涯",
        search: "蒼天航路",
        products: [{ label: "第1巻", asin: "4063284344" }],
        body:
          "それまで悪役として描かれることの多かった{{曹操|そうそう}}を主人公に、少年時代から魏王として死ぬまでを描く。{{官渡|かんと}}の戦い、{{赤壁|せきへき}}の戦い、詩人としての{{曹操|そうそう}}など、正史『三国志』を土台にした新しい{{曹操|そうそう}}像で人気を集め、のちの三国志作品にも大きな影響を与えた。",
        diff:
          "{{曹操|そうそう}}を中心に正史『三国志』の記録をよく使っており、『演義』ベースの作品より{{曹操|そうそう}}の実像に近い面がある。一方で、人物の性格や戦いの場面は大胆に誇張されており、{{劉備|りゅうび}}や{{関羽|かんう}}の描き方も独特。",
        eraId: "sanguo",
        eventTitle: "魏の建国",
        personName: "曹操",
        personLabel: "{{曹操|そうそう}}",
        extra: { href: "/sanguo-battles", label: "三国時代 合戦マップ →" },
      },
      {
        id: "tenchi",
        title: "天地を{{喰|く}}らう",
        author: "{{本宮|もとみや}}ひろ{{志|し}}",
        magazine: "週刊少年ジャンプ",
        year: "1983",
        era: "後漢末",
        score: 1,
        setting: "{{劉備|りゅうび}}の旗揚げ",
        search: "天地を喰らう 本宮ひろ志",
        products: [{ label: "文庫版 第1巻", asin: "4086170264" }],
        body:
          "天界の仙人や妖怪が登場する、ファンタジー色の強い三国志漫画。若き{{劉備|りゅうび}}が{{関羽|かんう}}・{{張飛|ちょうひ}}と出会い、乱世に乗り出していく。のちにカプコンのアクションゲームやRPGの原作となり、ゲームから三国志を知った人も多い。",
        diff:
          "仙人や天界の設定はすべて創作。{{劉備|りゅうび}}・{{関羽|かんう}}・{{張飛|ちょうひ}}や{{董卓|とうたく}}などは実在の人物で、{{黄巾|こうきん}}の乱をきっかけに義勇軍が立ち上がる流れは『演義』に沿っている。",
        eraId: "easternhan",
        eventTitle: "黄巾の乱",
        personName: "関羽",
        personLabel: "{{関羽|かんう}}",
      },
      {
        id: "haou",
        title: "{{覇|ロード}}-LORD-",
        author: "{{池上遼一|いけがみりょういち}}（原作：{{武論尊|ぶろんそん}}）",
        magazine: "ビッグコミックスペリオール",
        era: "後漢末・三国時代",
        score: 1,
        setting: "{{劉備|りゅうび}}の名を名乗る{{倭人|わじん}}の物語",
        search: "覇 LORD 池上遼一",
        products: [{ label: "第1巻", asin: "4091875114" }],
        body:
          "{{倭|わ}}の国から大陸へ渡った青年・{{燎宇|りょうう}}が、本物の{{劉備|りゅうび}}に代わって「{{劉備|りゅうび}}」を名乗り、{{曹操|そうそう}}や{{孫権|そんけん}}と天下を争う。『北斗の拳』の原作者と劇画の名手による、三国志を大胆に組みかえた{{異色作|いしょくさく}}。",
        diff:
          "主人公が日本人で、{{劉備|りゅうび}}が入れかわるという設定は完全な創作。後漢末の群雄や主な戦いは登場するが、物語は史実から大きく離れていく。三国志を知っている人ほど「どこを変えたか」を楽しめる作品。",
        eraId: "sanguo",
        eventTitle: null,
      },
      {
        id: "paripi",
        title: "パリピ{{孔明|こうめい}}",
        author: "{{小川亮|おがわりょう}}（原作：{{四葉夕卜|よつばゆうと}}）",
        magazine: "講談社",
        year: "2019",
        era: "現代（三国時代から転生）",
        score: 1,
        setting: "{{五丈原|ごじょうげん}}で死んだ{{諸葛亮|しょかつりょう}}が現代に転生",
        search: "パリピ孔明",
        products: [{ label: "第1巻", asin: "4065192196" }],
        body:
          "{{五丈原|ごじょうげん}}の陣中で死んだ{{諸葛亮|しょかつりょう}}が、なぜか現代の東京・渋谷に若い姿で転生し、歌手を目指す女性の軍師として音楽業界で計略をめぐらせるコメディ。アニメとテレビドラマにもなった。舞台は現代だが、作中の計略の多くに三国志の故事が下敷きとして使われている。",
        diff:
          "物語は完全な創作。{{諸葛亮|しょかつりょう}}が234年に{{五丈原|ごじょうげん}}で病死したことは史実で、作中で使われる「{{空城|くうじょう}}の計」などの計略は、多くが『{{三国志演義|さんごくしえんぎ}}』に由来する。",
        eraId: "sanguo",
        eventTitle: "五丈原の戦い",
        personName: "諸葛亮",
        personLabel: "{{諸葛亮|しょかつりょう}}",
      },
    ],
  },
  {
    id: "tang",
    heading: "{{隋|ずい}}・{{唐|とう}}を描いた漫画",
    works: [
      {
        id: "saiyu-youenden",
        title: "{{西遊妖猿伝|さいゆうようえんでん}}",
        author: "{{諸星大二郎|もろほしだいじろう}}",
        magazine: "双葉社・講談社",
        year: "1983",
        era: "{{隋|ずい}}末〜{{唐|とう}}初め",
        score: 2,
        setting: "{{隋|ずい}}末の動乱と{{玄奘|げんじょう}}の旅",
        search: "西遊妖猿伝 諸星大二郎",
        products: [{ label: "第1巻", asin: "4267903158" }],
        body:
          "{{隋|ずい}}末の中国で、{{花果山|かかざん}}のふもとに住む少年が妖怪に見こまれて「{{斉天大聖|せいてんたいせい}}」の称号を受け、戦乱の中を生きる孫悟空となる。大唐篇では{{長安|ちょうあん}}で帝位をめぐる{{陰謀|いんぼう}}に巻きこまれ、やがて{{玄奘|げんじょう}}の西への旅に加わる。2000年に手塚治虫文化賞マンガ大賞を受賞した。",
        diff:
          "『{{西遊記|さいゆうき}}』の妖怪たちを、{{隋|ずい}}末の反乱や{{唐|とう}}初めの宮廷の争いと結びつけて描いた創作。{{隋|ずい}}の{{滅亡|めつぼう}}、{{玄武門|げんぶもん}}の変（626年）、{{玄奘|げんじょう}}がインドへ向かった旅（629年出発）は史実。",
        eraId: "tang",
        eventTitle: "玄奘",
        personName: "玄奘三蔵",
        personLabel: "{{玄奘三蔵|げんじょうさんぞう}}",
        extra: { href: "/saiyuki", label: "『西遊記』と史実の玄奘 →" },
      },
      {
        id: "kusuriya",
        title: "{{薬屋|くすりや}}のひとりごと",
        author: "ねこクラゲ（作画）・{{七緒一綺|ななおいっき}}（構成）／{{倉田三ノ路|くらたみのじ}}（原作：{{日向夏|ひゅうがなつ}}）",
        magazine: "月刊ビッグガンガン／月刊サンデーGX",
        year: "2017",
        era: "架空の国（{{唐|とう}}などがモデル）",
        score: 1,
        setting: "{{後宮|こうきゅう}}で働く薬師の少女の謎解き",
        search: "薬屋のひとりごと 漫画",
        products: [{ label: "ビッグガンガン版 1巻", asin: "4757554893" }, { label: "サンデーGX版 1巻", asin: "4091575153" }],
        body:
          "花街育ちの薬師の少女・{{猫猫|マオマオ}}が{{後宮|こうきゅう}}に売られ、毒見役をしながら{{妃|きさき}}たちのまわりで起きる事件を薬と毒の知識で解いていく。小説を原作に2つの出版社で別々に漫画化されており、アニメも大ヒットした。",
        diff:
          "国も人物も架空。ただし{{後宮|こうきゅう}}の{{妃|きさき}}の位、{{宦官|かんがん}}、毒見役、科挙のような制度など、{{唐|とう}}をはじめ中国の歴代王朝の宮廷文化がモデルになっている。",
        eraId: "tang",
        eventTitle: null,
        extra: { href: "/kusuriya", label: "『薬屋のひとりごと』のモデルを詳しく →" },
      },
    ],
  },
  {
    id: "song-yuan",
    heading: "宋・元を描いた漫画",
    works: [
      {
        id: "suikoden",
        title: "{{水滸伝|すいこでん}}",
        author: "{{横山光輝|よこやまみつてる}}",
        magazine: "希望ライフ・希望の友",
        year: "1967",
        era: "{{北宋|ほくそう}}末",
        score: 1,
        setting: "{{梁山泊|りょうざんぱく}}に集う108人の{{好漢|こうかん}}",
        search: "横山光輝 水滸伝",
        products: [{ label: "第1巻", asin: "4267016216" }],
        body:
          "{{北宋|ほくそう}}の末、悪い役人に追われた{{好漢|こうかん}}たちが{{梁山泊|りょうざんぱく}}に集まり、{{宋江|そうこう}}を首領として朝廷の{{奸臣|かんしん}}と戦う。横山光輝が最初に手がけた中国歴史漫画で、日本で最も早い『{{水滸伝|すいこでん}}』の漫画とされる。少年誌向けに原作の{{残酷|ざんこく}}な場面はかなり{{抑|おさ}}えられている。",
        diff:
          "{{宋江|そうこう}}が仲間と反乱を起こし、のちに朝廷に{{降|くだ}}ったという記録は宋代の史料にあるが、108人の{{好漢|こうかん}}の多くは物語の創作。悪役の{{高俅|こうきゅう}}は{{徽宗|きそう}}に重用された実在の人物。",
        eraId: "northernsong",
        eventTitle: "靖康の変",
        personName: "宋江",
        personLabel: "{{宋江|そうこう}}",
        extra: { href: "/suikoden", label: "『水滸伝』と史実を詳しく →" },
      },
      {
        id: "angolmois",
        title: "アンゴルモア {{元寇|げんこう}}{{合戦記|かっせんき}}",
        author: "たかぎ{{七彦|ななひこ}}",
        magazine: "KADOKAWA",
        year: "2013",
        era: "{{元|げん}}（1274年）",
        score: 3,
        setting: "文永の役での対馬の戦い",
        search: "アンゴルモア 元寇合戦記",
        products: [{ label: "第1巻", asin: "4041027837" }],
        body:
          "{{鎌倉|かまくら}}幕府に流罪とされた元御家人・{{朽井迅三郎|くちいじんざぶろう}}が対馬に送られ、そこへ{{元|げん}}・{{高麗|こうらい}}の大軍が押し寄せる。わずかな兵で島を守る戦いを、{{元|げん}}軍の集団戦法や武器とともに描く。2018年にアニメ化され、続編の博多編では{{弘安|こうあん}}の役へと進む。",
        diff:
          "{{迅三郎|じんざぶろう}}は架空。1274年の文永の役で{{元|げん}}軍がまず対馬・{{壱岐|いき}}を襲い、対馬の守護代{{宗助国|そうすけくに}}が戦死したことは史実。中国史の側から見れば、クビライが{{南宋|なんそう}}攻めと並行して日本に兵を出した戦いにあたる。",
        eraId: "yuan",
        eventTitle: "文永の役",
        personName: "クビライ",
        personLabel: "クビライ",
        extra: { href: "/japan-china-relations", label: "日中交流の歴史 →" },
      },
    ],
  },
  {
    id: "modern",
    heading: "清末・中華民国を描いた漫画",
    works: [
      {
        id: "oudou",
        title: "{{王道|おうどう}}の{{狗|いぬ}}",
        author: "{{安彦良和|やすひこよしかず}}",
        magazine: "講談社",
        era: "{{清|しん}}末（明治中期）",
        score: 3,
        setting: "{{甲申|こうしん}}政変から日清戦争へ",
        search: "王道の狗 安彦良和",
        products: [{ label: "第1巻", asin: "4122060168" }],
        body:
          "自由民権運動に加わって北海道の監獄に送られた青年・{{加納周助|かのうしゅうすけ}}が脱獄し、朝鮮の改革派{{金玉均|きんぎょくきん}}の護衛となる。やがて{{勝海舟|かつかいしゅう}}の助けを受け、{{孫文|そんぶん}}らの協力者として「{{王道|おうどう}}」の道を探る。一方、ともに脱獄した仲間は{{陸奥宗光|むつむねみつ}}に近づき「{{覇道|はどう}}」を目指す。",
        diff:
          "主人公と仲間は架空。{{金玉均|きんぎょくきん}}が1884年の{{甲申|こうしん}}政変に失敗して日本に{{亡命|ぼうめい}}し、1894年に上海で暗殺されたこと、その年に朝鮮をめぐって日清戦争が始まったことは史実。{{孫文|そんぶん}}が日本の支援者を頼りに革命運動を進めたことも、作品の背景になっている。",
        eraId: "qing",
        eventTitle: "日清戦争",
        personName: "孫文",
        personLabel: "{{孫文|そんぶん}}",
      },
      {
        id: "ron",
        title: "{{龍|ロン}}-RON-",
        author: "{{村上|むらかみ}}もとか",
        magazine: "ビッグコミックオリジナル",
        year: "1991",
        era: "中華民国（昭和初期）",
        score: 2,
        setting: "京都・上海・満洲を渡り歩く剣士の半生",
        search: "龍 RON 村上もとか",
        products: [{ label: "第1巻", asin: "4091825915" }],
        body:
          "京都の男爵家の長男・{{押小路龍|おしこうじりゅう}}が、武道専門学校で剣の道に打ちこむうちに、母が中国人だったという出生の秘密を知る。やがて上海の{{娯楽|ごらく}}の殿堂「{{大世界|だいせかい}}」や満洲へと渡り、戦争へ向かう時代の日本と中国を生きていく。全42巻の大河漫画。",
        diff:
          "{{龍|りゅう}}とその家族は架空。上海の{{大世界|だいせかい}}、1937年に設立された国策映画会社の満洲映画協会（{{満映|まんえい}}）、1941年12月の太平洋戦争開戦時の上海など、背景となる場所や出来事は実在する。",
        eraId: "roc",
        eventTitle: "満洲事変",
      },
      {
        id: "trotsky",
        title: "{{虹色|にじいろ}}のトロツキー",
        author: "{{安彦良和|やすひこよしかず}}",
        magazine: "月刊コミックトム",
        year: "1990",
        era: "中華民国（満洲国）",
        score: 3,
        setting: "建国大学とノモンハン事件（1939年）",
        search: "虹色のトロツキー 安彦良和",
        products: [{ label: "第1巻", asin: "4122036240" }],
        body:
          "日本人とモンゴル人の間に生まれた青年ウムボルトが、満洲国の建国大学に入り、ソ連を追われた革命家トロツキーを満洲に招こうとする計画に巻きこまれていく。{{石原莞爾|いしはらかんじ}}や{{辻政信|つじまさのぶ}}ら実在の人物が数多く登場し、物語はノモンハン事件へと向かう。",
        diff:
          "ウムボルトは架空だが、建国大学（1938年開学）、{{石原莞爾|いしはらかんじ}}・{{辻政信|つじまさのぶ}}ら関東軍の人物、ノモンハンでの日本軍とソ連軍の戦いは史実。建国大学にトロツキーを招こうという構想があったという話も、実際に伝えられているものをもとにしている。",
        eraId: "roc",
        eventTitle: "日中戦争",
      },
      {
        id: "opium-squad",
        title: "{{満州|まんしゅう}}アヘンスクワッド",
        author: "{{鹿子|かのこ}}（原作：{{門馬司|もんまつかさ}}）",
        magazine: "週刊ヤングマガジン",
        year: "2020",
        era: "中華民国（満洲国）",
        score: 2,
        setting: "満洲国のアヘンと関東軍",
        search: "満州アヘンスクワッド",
        products: [{ label: "第1巻", asin: "4065204674" }],
        body:
          "戦場で右目を傷めて関東軍を離れた青年・{{日方勇|ひかたいさむ}}が、ペストに感染した母の治療費を得るためにアヘンの製造に手を出し、組んだ女性とともに満洲の裏社会でのし上がっていく。秘密結社や関東軍が入り乱れるクライム漫画。",
        diff:
          "主人公たちは架空。満洲国がアヘンを専売にして財源としていたこと、関東軍や特務機関がアヘンの取引に関わったことは研究でも指摘されている史実で、作品はそうした裏面史を下敷きにしている。",
        eraId: "roc",
        eventTitle: "満洲事変",
      },
    ],
  },
  {
    id: "prc",
    heading: "中華人民共和国を描いた漫画",
    works: [
      {
        id: "chinese-life",
        title: "チャイニーズ・ライフ",
        author: "{{李昆武|り・こんぶ}}、フィリップ・オティエ（訳：{{野嶋剛|のじまつよし}}）",
        magazine: "明石書店",
        year: "2009",
        era: "中華人民共和国（1950年代〜）",
        score: 4,
        setting: "大躍進・文化大革命・改革開放を生きた一人の半生",
        search: "チャイニーズ・ライフ 李昆武",
        products: [{ label: "上巻", asin: "4750339318" }, { label: "下巻", asin: "4750339326" }],
        body:
          "1955年に{{雲南|うんなん}}で生まれた漫画家・{{李昆武|り・こんぶ}}が、少年時代の大{{躍進|やくしん}}と文化大革命、人民解放軍での日々、改革開放後の急速な経済成長までを自らの体験として描く。フランスで出版されたバンド・デシネ（フランス語圏の漫画）で、日本語版は文化庁メディア芸術祭マンガ部門の優秀賞を受けた。",
        diff:
          "作者自身の半生を描いた自伝で、出来事の流れは史実に沿う。大{{躍進|やくしん}}の{{飢饉|ききん}}や文化大革命を、当時それを信じていた一人の中国人の目線から描いており、外からの視点で書かれた歴史書とは違う手ざわりがある。",
        eraId: "prc",
        eventTitle: "文化大革命",
        personName: "毛沢東",
        personLabel: "{{毛沢東|もうたくとう}}",
      },
    ],
  },
];

const resolved = GROUPS.map((g) => ({
  ...g,
  works: g.works.map((w) => {
    const eventSlug = w.eventTitle ? findEventSlug(w.eraId, w.eventTitle) : null;
    return {
      ...w,
      eventHref: eventSlug ? `/events/${eventSlug}` : ERAS.some((x) => x.id === w.eraId) ? `/eras/${w.eraId}` : null,
      hasEvent: Boolean(eventSlug),
      personLink: w.personName ? personHref(w.personName) : null,
    };
  }),
}));
const ALL_WORKS = resolved.flatMap((g) => g.works);

// 冒頭の「目的別」ボックス。すぐ答えがほしい人向け
const PICKS = [
  { label: "史実を学ぶなら", ids: ["shiki", "chinese-life", "kouu-ryuuhou", "trotsky"] },
  { label: "三国志の入門なら", ids: ["yokoyama-sangokushi", "soten-koro"] },
  { label: "{{始皇帝|しこうてい}}の時代なら", ids: ["kingdom", "tatsujinden", "bokko"] },
  { label: "ファンタジーとして楽しむなら", ids: ["houshin", "saiyu-youenden", "tenchi"] },
  { label: "近代の日本と中国なら", ids: ["oudou", "trotsky", "ron", "opium-squad"] },
];

const FAQ = [
  {
    q: "中国史を学ぶのに向いている漫画は？",
    a: "史実にもっとも近いのは、{{司馬遷|しばせん}}の歴史書を一話ずつ漫画にした横山光輝『史記』と、作者自身の半生を描いた『チャイニーズ・ライフ』。{{楚漢|そかん}}戦争なら横山光輝『{{項羽|こうう}}と{{劉邦|りゅうほう}}』、満洲国なら安彦良和『{{虹色|にじいろ}}のトロツキー』も、史料に沿った部分が多い。漫画で流れをつかんだら、年表や人物ページで史実を確かめるのがおすすめ。",
  },
  {
    q: "三国志の漫画はどれから読めばいい？",
    a: "定番は横山光輝『三国志』。{{劉備|りゅうび}}を主人公に、{{黄巾|こうきん}}の乱から{{蜀|しょく}}の{{滅亡|めつぼう}}までを順に追えるので、三国志の全体像をつかむのに向いている。ただし内容は小説『{{三国志演義|さんごくしえんぎ}}』の流れで、正史とは違う場面が多い。{{曹操|そうそう}}を主人公にした『{{蒼天航路|そうてんこうろ}}』は正史の記録を多く使っており、読み比べると見方の違いがよくわかる。",
  },
  {
    q: "漫画『キングダム』はどこまで史実？",
    a: "{{嬴政|えいせい}}（のちの{{始皇帝|しこうてい}}）や{{李信|りしん}}・{{王翦|おうせん}}・{{李牧|りぼく}}などは実在の人物で、合従軍や{{嫪毐|ろうあい}}の乱、{{秦|しん}}が6国を{{滅|ほろ}}ぼしていく流れも史実。一方、主人公{{信|しん}}の生い立ちや戦場での細かな活躍はほとんどが創作で、『史記』に残る{{李信|りしん}}の記録はごくわずかしかない。",
  },
  {
    q: "横山光輝の中国歴史漫画にはどんな作品がある？",
    a: "最初に手がけた『{{水滸伝|すいこでん}}』（1967年連載開始）のあと、全60巻の『三国志』で人気を決定づけ、『{{項羽|こうう}}と{{劉邦|りゅうほう}}』『史記』のほか、『{{殷周伝説|いんしゅうでんせつ}}』『チンギス・ハーン』など、古代から元までの中国史を幅広く漫画にしている。",
  },
  {
    q: "『封神演義』や『西遊妖猿伝』は史実？",
    a: "どちらも、{{明|みん}}代の小説（『{{封神演義|ほうしんえんぎ}}』『{{西遊記|さいゆうき}}』）をもとにしたファンタジー。ただし背景には、{{周|しゅう}}が{{殷|いん}}を{{滅|ほろ}}ぼした{{殷周|いんしゅう}}革命や、{{玄奘|げんじょう}}がインドへ仏典を求めて旅した史実がある。物語を楽しんだあとに、元になった史実を調べてみると面白い。",
  },
];

const h2Style = { fontFamily: "var(--font-serif), serif", fontSize: 19, fontWeight: 900, color: COLORS.ink, marginTop: 36, marginBottom: 10, scrollMarginTop: 16 };
const pStyle = { fontSize: 13, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 12 };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };
const smallLinkStyle = { ...linkStyle, fontSize: 12 };
const cardStyle = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };

function amazonSearchUrl(keyword) {
  return `https://www.amazon.co.jp/s?k=${encodeURIComponent(keyword)}&i=stripbooks&tag=${AMAZON_ASSOCIATE_TAG}`;
}

function Stars({ score }) {
  return (
    <span aria-label={`史実度 5段階中${score}`} style={{ color: COLORS.vermilion, letterSpacing: 1 }}>
      {"★".repeat(score)}
      <span style={{ color: COLORS.mist }}>{"★".repeat(5 - score)}</span>
    </span>
  );
}

// 表紙画像（ASIN=ISBN-10から引く）と、画像・ボタンの両方にアソシエイトリンクを付ける
function ProductImages({ title, products }) {
  const w = products.length > 1 ? 112 : 128;
  return (
    <div className="flex gap-3 justify-center sm:justify-start shrink-0">
      {products.map((p) => (
        <a
          key={p.asin}
          href={buildAmazonUrl(p.asin)}
          target="_blank"
          rel="nofollow noreferrer sponsored"
          className="flex flex-col items-center gap-2 hover:opacity-90"
          style={{ width: w }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://images-na.ssl-images-amazon.com/images/P/${p.asin}.09.MZZZZZZZ.jpg`}
            alt={`『${stripRuby(title)}』${p.label}の表紙画像`}
            loading="lazy"
            decoding="async"
            style={{ width: w, height: Math.round(w * 1.42), objectFit: "contain", border: `1px solid ${COLORS.mist}`, backgroundColor: "#FFFDF7" }}
          />
          <span
            className="px-2 py-1 text-center"
            style={{ width: "100%", fontSize: 12, fontWeight: 700, lineHeight: 1.4, color: COLORS.vermilion, border: `1px solid ${COLORS.vermilion}`, backgroundColor: "#FFFDF7" }}
          >
            {p.label}をAmazonで見る →
          </span>
        </a>
      ))}
    </div>
  );
}

function WorkCard({ w }) {
  const hasProducts = w.products?.length > 0;
  return (
    <div id={w.id} style={{ ...cardStyle, padding: "14px 16px", scrollMarginTop: 16 }}>
      <div className="flex flex-col sm:flex-row gap-4">
      {hasProducts && <ProductImages title={w.title} products={w.products} />}
      <div className="flex-1 min-w-0">
      <div className="flex items-baseline justify-between gap-x-3 flex-wrap">
        <h3 style={{ fontFamily: "var(--font-serif), serif", fontSize: 17, fontWeight: 700, color: COLORS.ink }}>
          『<RubyText text={w.title} />』
        </h3>
        {w.year && <span style={{ fontSize: 12, color: COLORS.goldText, fontFamily: "var(--font-serif), serif" }}>{w.year}年〜</span>}
      </div>
      <div style={{ fontSize: 12, lineHeight: 1.7, color: COLORS.inkSoft, marginTop: 4 }}>
        作者：<RubyText text={w.author} />　掲載：<RubyText text={w.magazine} />
      </div>
      <div className="flex gap-x-4 gap-y-1 flex-wrap" style={{ fontSize: 12, marginTop: 6 }}>
        <span>
          <span style={{ color: COLORS.goldText, fontWeight: 700, marginRight: 4 }}>時代</span>
          <RubyText text={w.era} />
        </span>
        <span>
          <span style={{ color: COLORS.goldText, fontWeight: 700, marginRight: 4 }}>史実度</span>
          <Stars score={w.score} />
        </span>
      </div>
      </div>
      </div>
      <p style={{ fontSize: 12.5, fontWeight: 700, color: COLORS.vermilion, marginTop: 6 }}>
        <RubyText text={`舞台：${w.setting}`} />
      </p>
      <p style={{ fontSize: 12.5, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 6 }}>
        <RubyText text={w.body} />
      </p>
      <div style={{ marginTop: 10, padding: "8px 10px", backgroundColor: "#F3ECD9", fontSize: 12, lineHeight: 1.8, color: COLORS.inkSoft }}>
        <span style={{ fontWeight: 700, color: COLORS.goldText, marginRight: 6 }}>史実との違い</span>
        <RubyText text={w.diff} />
      </div>
      <div className="flex gap-x-4 gap-y-1 flex-wrap items-center" style={{ marginTop: 10 }}>
        {w.eventHref && (
          <a href={w.eventHref} style={smallLinkStyle}>
            {w.hasEvent ? "舞台の出来事を年表で読む →" : "この時代を年表で読む →"}
          </a>
        )}
        {w.personLink && (
          <a href={w.personLink} style={smallLinkStyle}>
            <RubyText text={`${w.personLabel}の人物ページ →`} />
          </a>
        )}
        {w.extra && (
          <a href={w.extra.href} style={smallLinkStyle}>
            <RubyText text={w.extra.label} />
          </a>
        )}
        {!hasProducts && (
        <a
          href={amazonSearchUrl(w.search)}
          target="_blank"
          rel="nofollow noreferrer sponsored"
          className="px-2 py-0.5 hover:opacity-90"
          style={{ fontSize: 12, fontWeight: 700, color: COLORS.vermilion, border: `1px solid ${COLORS.vermilion}`, backgroundColor: "#FFFDF7" }}
        >
          Amazonで探す →
        </a>
        )}
      </div>
    </div>
  );
}

export default function HistoryMangaPage() {
  const byId = new Map(ALL_WORKS.map((w) => [w.id, w]));
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <PageJsonLd path="/history-manga" title={title} description={description} breadcrumbName="中国史の歴史漫画おすすめ" faq={FAQ} />
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>
          中国史の歴史漫画おすすめ21選
        </h1>
        <ArticleDates path="/history-manga" />
        <p style={pStyle}>
          <RubyText
            text={
              "中国の歴史を題材にした漫画で、史実を学ぶのに向いているのは横山光輝『史記』や『{{項羽|こうう}}と{{劉邦|りゅうほう}}』のように歴史書に沿って描いた作品。『キングダム』や『{{蒼天航路|そうてんこうろ}}』は実在の人物と大きな流れを土台にしながら、人物像や戦いの場面を大胆に描いている。『{{封神演義|ほうしんえんぎ}}』や『{{薬屋|くすりや}}のひとりごと』は、歴史の舞台を借りたファンタジーやミステリーとして楽しむ作品だ。" +
              "このページでは、{{殷|いん}}・{{周|しゅう}}から中華人民共和国まで、中国史を舞台にした漫画21作を描かれる時代の順に並べ、どの出来事が舞台なのか、どこまでが史実でどこが創作なのかを紹介する。"
            }
          />
        </p>

        <InArticleAd />

        <div style={{ ...cardStyle, padding: "12px 14px", marginBottom: 12 }}>
          <div style={{ fontFamily: "var(--font-serif), serif", fontSize: 13, fontWeight: 700, color: COLORS.vermilion, marginBottom: 6 }}>
            目的別のおすすめ
          </div>
          <dl style={{ display: "grid", gridTemplateColumns: "auto 1fr", columnGap: 12, rowGap: 4, fontSize: 12.5, lineHeight: 1.75 }}>
            {PICKS.map((p) => (
              <div key={p.label} style={{ display: "contents" }}>
                <dt style={{ color: COLORS.goldText, fontWeight: 700, whiteSpace: "nowrap" }}>
                  <RubyText text={p.label} />
                </dt>
                <dd style={{ color: COLORS.inkSoft }}>
                  {p.ids.map((id, i) => (
                    <span key={id}>
                      {i > 0 && "・"}
                      <a href={`#${id}`} style={linkStyle}>
                        『<RubyText text={byId.get(id).title} />』
                      </a>
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <p style={{ fontSize: 12, lineHeight: 1.8, color: COLORS.inkSoft, marginBottom: 14 }}>
          ※史実度（★5段階）は、主要人物が実在するか、主要な事件が史実か、時代の流れが記録に沿っているかをもとにした当サイトの目安です。年は連載（刊行）が始まった年です。
          <br />※ 一部のリンクはAmazonアソシエイトによるアフィリエイト広告を含みます。価格・在庫はリンク先でご確認ください。
        </p>

        <h2 id="list" style={h2Style}>時代順の作品一覧</h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, lineHeight: 1.6 }}>
            <thead>
              <tr style={{ color: COLORS.goldText, textAlign: "left", borderBottom: `1px solid ${COLORS.mist}` }}>
                <th style={{ padding: "6px 6px 6px 0", fontWeight: 700 }}>作品</th>
                <th style={{ padding: 6, fontWeight: 700 }}>舞台</th>
                <th style={{ padding: 6, fontWeight: 700, whiteSpace: "nowrap" }}>史実度</th>
              </tr>
            </thead>
            <tbody>
              {ALL_WORKS.map((w) => (
                <tr key={w.id} style={{ borderBottom: `1px solid ${COLORS.mist}`, color: COLORS.inkSoft }}>
                  <td style={{ padding: "6px 6px 6px 0" }}>
                    <a href={`#${w.id}`} style={linkStyle}>
                      『<RubyText text={w.title} />』
                    </a>
                  </td>
                  <td style={{ padding: 6 }}>
                    <RubyText text={w.setting} />
                  </td>
                  <td style={{ padding: 6, whiteSpace: "nowrap" }}>
                    <Stars score={w.score} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {resolved.map((g) => (
          <section key={g.id}>
            <h2 id={g.id} style={h2Style}>
              <RubyText text={g.heading} />
            </h2>
            <div className="flex flex-col gap-4">
              {g.works.map((w) => (
                <WorkCard key={w.id} w={w} />
              ))}
            </div>
          </section>
        ))}

        <h2 id="faq" style={h2Style}>中国史の漫画についてよくある疑問</h2>
        <div className="flex flex-col gap-3">
          {FAQ.map((f, i) => (
            <div key={i} style={{ ...cardStyle, padding: "12px 14px" }}>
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
            <RubyText text="映画やドラマ、小説で描かれた中国史もあわせてどうぞ。" />
          </p>
          <div className="flex items-center gap-2.5 flex-wrap">
            <NavButton href="/kingdom" variant="solid">『キングダム』と史実</NavButton>
            <NavButton href="/history-movies" variant="outline">中国歴史映画おすすめ</NavButton>
            <NavButton href="/dramas" variant="outline">中国歴史ドラマの史実</NavButton>
            <NavButton href="/novelists" variant="outline">中国歴史小説の作家</NavButton>
          </div>
        </section>

        <ArticleEndMatter path="/history-manga" />

        <ArticleEndAd />

        <RelatedEraGuides path="/history-manga" />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
