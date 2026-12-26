import { COLORS, SITE_NAME, buildOpenGraph, buildTwitter } from "@/lib/data";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";
import { bilingualAlternates } from "@/lib/en";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";
import { PageJsonLd } from "@/components/JsonLd";

// 定期テスト・入試で問われる「〇〇したのは何という王朝？」形式の一問一答。
// Search Console で問題文そのままの検索（例: 八王の乱が起こった当時の統一王朝は何）が多かったため、
// 問いを見出しにして、答えを最初の一行に置く。

// a: 答え（一語〜一文）、note: 解説、href: 詳しく読めるページ
const SECTIONS = [
  {
    id: "kodai",
    heading: "古代（夏・殷・周・春秋戦国）",
    items: [
      { q: "中国最古の王朝とされるのは？", a: "夏（か）", note: "{{禹|う}}が開いたと伝わる王朝。ただし文字の記録で実在が確かめられる最古の王朝は、次の殷（{{商|しょう}}）です。", href: "/eras/xia" },
      { q: "甲骨文字を使っていた王朝は？", a: "殷（いん。{{商|しょう}}ともいう）", note: "{{亀|かめ}}の{{甲羅|こうら}}や牛の骨に占いの結果を刻んだ文字で、漢字のもとになりました。都の{{跡|あと}}は{{殷墟|いんきょ}}と呼ばれ、世界遺産です。", href: "/eras/shang" },
      { q: "殷を{{滅|ほろ}}ぼした王朝は？", a: "周（しゅう）", note: "紀元前1046年ごろ、周の武王が{{牧野|ぼくや}}の戦いで殷の{{紂王|ちゅうおう}}を破りました。武王を助けた軍師が{{太公望|たいこうぼう}}（{{呂尚|りょしょう}}）です。", href: "/eras/westernzhou" },
      { q: "{{孔子|こうし}}が活躍したのは何時代？", a: "春秋時代", note: "孔子（紀元前551年ごろ-前479年）は、周の力が弱まり諸侯が争った春秋時代の{{魯|ろ}}の人です。孟子・{{荀子|じゅんし}}は次の戦国時代に活躍しました。", href: "/hundred-schools" },
      { q: "春秋・戦国時代を終わらせ、中国を初めて統一したのは？", a: "秦（しん）の始皇帝", note: "紀元前221年、秦王の{{嬴政|えいせい}}が{{斉|せい}}を最後に六国を{{滅|ほろ}}ぼして統一し、初めて「{{皇帝|こうてい}}」を名乗りました。", href: "/people/qin/始皇帝" },
    ],
  },
  {
    id: "shinkan",
    heading: "秦・漢",
    items: [
      { q: "秦が{{滅亡|めつぼう}}したのは何世紀？", a: "紀元前3世紀（紀元前206年）", note: "始皇帝の死後、{{陳勝|ちんしょう}}・{{呉広|ごこう}}の乱をきっかけに各地で反乱が起き、統一からわずか15年で{{劉邦|りゅうほう}}に{{降伏|こうふく}}しました。同じ「しん」でも、清の{{滅亡|めつぼう}}は20世紀（1912年）です。", href: "/qin-fall" },
      { q: "漢を建てたのは誰？", a: "{{劉邦|りゅうほう}}（高祖）", note: "{{項羽|こうう}}との{{楚漢戦争|そかんせんそう}}に勝ち、紀元前202年に{{皇帝|こうてい}}となりました。都は{{長安|ちょうあん}}です。", href: "/chuhan-battles" },
      { q: "漢を一度中断させた王朝は？", a: "新（しん）", note: "外戚の{{王莽|おうもう}}が8年に漢の位を{{奪|うば}}って建てた王朝。理想を追った改革が混乱を招き、23年に{{滅|ほろ}}びました。", href: "/eras/xin" },
      { q: "後漢を建てたのは誰？", a: "{{劉秀|りゅうしゅう}}（光武帝）", note: "25年に漢を復興し、都を{{洛陽|らくよう}}に置きました。57年に倭の{{奴国|なこく}}の使いに金印を{{授|さず}}けた{{皇帝|こうてい}}でもあります。", href: "/eras/easternhan" },
      { q: "後漢の末に起きた、{{張角|ちょうかく}}が率いた農民の反乱は？", a: "黄巾の乱（184年）", note: "{{太平道|たいへいどう}}という宗教の信者が黄色い{{頭巾|ずきん}}を目印に一斉に立ち上がりました。この乱で後漢は{{衰|おとろ}}え、{{群雄|ぐんゆう}}が争う時代をへて三国時代へ向かいます。", href: "/han-fall" },
    ],
  },
  {
    id: "sangoku",
    heading: "三国・晋・南北朝",
    items: [
      { q: "中国の三国時代の三国のうち、{{曹丕|そうひ}}が建国したのは何？", a: "{{魏|ぎ}}（ぎ）", note: "220年、{{曹操|そうそう}}の子の{{曹丕|そうひ}}が後漢の{{献帝|けんてい}}から位を{{譲|ゆず}}られて建てました。都は{{洛陽|らくよう}}。三国の中で最も大きな国です。", href: "/sanguo-comparison" },
      { q: "中国の三国時代の三国のうち、{{劉備|りゅうび}}が建国したのは何？", a: "{{蜀|しょく}}（蜀漢）", note: "221年、{{劉備|りゅうび}}が{{成都|せいと}}で漢の後継ぎとして{{皇帝|こうてい}}になりました。軍師は{{諸葛亮|しょかつりょう}}（孔明）です。", href: "/sanguo-comparison" },
      { q: "中国の三国時代の三国のうち、{{孫権|そんけん}}が建国したのは何？", a: "{{呉|ご}}（ご）", note: "{{孫権|そんけん}}は222年に呉王として独自の年号を立て、229年に{{皇帝|こうてい}}になりました。都は{{建業|けんぎょう}}（今の南京）で、長江の南を治めました。", href: "/sanguo-comparison" },
      { q: "三国を統一した王朝は？", a: "{{西晋|せいしん}}（晋）", note: "{{司馬懿|しばい}}の孫の{{司馬炎|しばえん}}（武帝）が265年に{{魏|ぎ}}から位を{{譲|ゆず}}られて晋を建て、280年に呉を{{滅|ほろ}}ぼして中国を統一しました。", href: "/sanguo-fall" },
      { q: "晋が呉を{{滅|ほろ}}ぼし、中国を再統一したのは何年？", a: "280年", note: "{{西晋|せいしん}}の武帝（{{司馬炎|しばえん}}）が呉を{{滅|ほろ}}ぼし、後漢末から続いた分裂の時代が終わりました。", href: "/sanguo-fall" },
      { q: "八王の乱が起こった当時の中国の統一王朝は何？", a: "{{西晋|せいしん}}（晋）", note: "291年から306年にかけて、{{西晋|せいしん}}の皇族の8人の王が実権を争った内乱です。", href: "/jin-fall" },
      { q: "晋の武帝の没後に起きた、皇族どうしの内乱は？", a: "八王の乱", note: "武帝（{{司馬炎|しばえん}}）が290年に死ぬと、暗愚な{{恵帝|けいてい}}のもとで{{皇后|こうごう}}{{賈南風|かなんぷう}}と皇族の王たちが争いました。この乱で{{西晋|せいしん}}は弱まり、316年に{{滅|ほろ}}びます。", href: "/jin-fall" },
      { q: "311年、{{匈奴|きょうど}}が{{西晋|せいしん}}の都{{洛陽|らくよう}}を落とした事件は？", a: "永嘉の乱", note: "{{匈奴|きょうど}}の{{劉淵|りゅうえん}}が建てた漢（のちの{{前趙|ぜんちょう}}）の軍が{{洛陽|らくよう}}を落とし、{{懐帝|かいてい}}を捕らえました。5年後の316年に{{西晋|せいしん}}は{{滅亡|めつぼう}}します。", href: "/jin-fall" },
      { q: "華北統一を達成した{{北魏|ほくぎ}}の{{皇帝|こうてい}}は誰？", a: "太武帝（たいぶてい）", note: "{{鮮卑|せんぴ}}の{{拓跋|たくばつ}}氏が建てた{{北魏|ほくぎ}}の3代目で、439年に北涼を{{滅|ほろ}}ぼして華北を統一しました。この439年を南北朝時代の始まりとすることもあります。当サイトの年表では、南朝の{{宋|そう}}が建った420年からとしています。", href: "/eras/nanbei" },
      { q: "{{北魏|ほくぎ}}で{{漢化|かんか}}政策を進め、都を{{洛陽|らくよう}}に移した{{皇帝|こうてい}}は？", a: "孝文帝（こうぶんてい）", note: "494年に{{平城|へいじょう}}から{{洛陽|らくよう}}へ遷都し、{{鮮卑|せんぴ}}の服装や言葉をやめて漢人の制度を取り入れました。{{均田制|きんでんせい}}も孝文帝の時代に始まります。", href: "/eras/nanbei" },
      { q: "南北朝を統一した王朝は？", a: "{{隋|ずい}}（ずい）", note: "581年に{{楊堅|ようけん}}（文帝）が建て、589年に南朝の{{陳|ちん}}を{{滅|ほろ}}ぼして、{{西晋|せいしん}}の{{滅亡|めつぼう}}から約270年ぶりに中国を統一しました。", href: "/sui-fall" },
    ],
  },
  {
    id: "zuito",
    heading: "{{隋|ずい}}・{{唐|とう}}・五代",
    items: [
      { q: "科挙を始めた王朝は？", a: "{{隋|ずい}}", note: "家柄ではなく試験で役人を選ぶ制度です。{{隋|ずい}}の文帝の時代に始まり、{{煬帝|ようだい}}の時代に{{進士科|しんしか}}が設けられたとされます。清末の1905年に{{廃止|はいし}}されるまで約1300年続きました。", href: "/keju" },
      { q: "大運河を完成させた{{皇帝|こうてい}}は？", a: "{{隋|ずい}}の{{煬帝|ようだい}}", note: "605年から610年にかけて、黄河・{{淮河|わいが}}・長江を結ぶ運河を開きました。{{小野妹子|おののいもこ}}が国書を届けた相手も{{煬帝|ようだい}}です。", href: "/sui-fall" },
      { q: "{{唐|とう}}を建てたのは誰？", a: "{{李淵|りえん}}（高祖）", note: "618年、{{隋|ずい}}の{{滅亡|めつぼう}}とともに{{長安|ちょうあん}}で{{唐|とう}}を建てました。2代目の{{李世民|りせいみん}}（太宗）の時代は「{{貞観|じょうがん}}の治」と呼ばれます。", href: "/eras/tang" },
      { q: "中国史上ただ一人の女帝は？", a: "{{武則天|ぶそくてん}}（則天武后）", note: "{{唐|とう}}の高宗の{{皇后|こうごう}}で、690年に自ら{{皇帝|こうてい}}となり国号を「周」に改めました。705年に退位し、{{唐|とう}}が復活します。", href: "/women-rulers" },
      { q: "755年に{{唐|とう}}で起きた、{{安禄山|あんろくざん}}らの反乱は？", a: "{{安史|あんし}}の乱", note: "玄宗の時代、{{安禄山|あんろくざん}}と{{史思明|ししめい}}が起こした反乱で、763年まで続きました。{{楊貴妃|ようきひ}}が殺されたのもこの乱の最中です。", href: "/tang-fall" },
      { q: "{{唐|とう}}を{{滅|ほろ}}ぼしたのは誰？", a: "{{朱全忠|しゅぜんちゅう}}", note: "{{黄巣|こうそう}}の乱の部将から{{唐|とう}}に寝返って力をつけ、907年に{{唐|とう}}を{{滅|ほろ}}ぼして{{後梁|こうりょう}}を建てました。ここから五代十国時代が始まります。", href: "/tang-fall" },
    ],
  },
  {
    id: "so",
    heading: "{{宋|そう}}・金・元",
    items: [
      { q: "{{宋|そう}}を建てたのは誰？", a: "{{趙匡胤|ちょうきょういん}}（太祖）", note: "960年、部下に黄色い衣を着せられて{{皇帝|こうてい}}になりました（{{陳橋|ちんきょう}}の変）。都は{{開封|かいほう}}です。", href: "/eras/northernsong" },
      { q: "金を建国したのは誰？", a: "{{完顔阿骨打|わんやんあくだ}}", note: "中国東北部の{{女真|じょしん}}族の首長で、1115年に金を建て、{{遼|りょう}}を攻めました。", href: "/eras/northernsong" },
      { q: "金が北宋の都{{開封|かいほう}}を落とし、北宋が{{滅亡|めつぼう}}した事件は？", a: "{{靖康|せいこう}}の変（1126年-1127年）", note: "{{徽宗|きそう}}・{{欽宗|きんそう}}の2人の{{皇帝|こうてい}}が金に連れ去られました。{{欽宗|きんそう}}の弟の高宗が南へ{{逃|のが}}れて{{南宋|なんそう}}を建てます。", href: "/song-fall" },
      { q: "{{南宋|なんそう}}を{{滅|ほろ}}ぼした王朝は？", a: "元（モンゴル）", note: "フビライ（クビライ）の元が1276年に都の{{臨安|りんあん}}（今の{{杭州|こうしゅう}}）を落とし、1279年の{{崖山|がいざん}}の戦いで{{南宋|なんそう}}は完全に{{滅|ほろ}}びました。", href: "/song-fall" },
      { q: "元の末期、1351年に起きた白蓮教徒の反乱は？", a: "紅巾の乱", note: "赤い{{頭巾|ずきん}}を目印にした反乱で、この中から明を建てる{{朱元璋|しゅげんしょう}}が現れました。", href: "/yuan-fall" },
    ],
  },
  {
    id: "minshin",
    heading: "明・清",
    items: [
      { q: "明を建てたのは誰？", a: "{{朱元璋|しゅげんしょう}}（洪武帝）", note: "貧しい農民の出身で、紅巾の乱から身を起こし、1368年に南京で明を建てて元を北へ追いました。", href: "/eras/ming" },
      { q: "明の2代目から帝位を{{奪|うば}}った「{{靖難|せいなん}}の役（{{靖難|せいなん}}の変）」で{{皇帝|こうてい}}になったのは？", a: "永楽帝（{{朱棣|しゅてい}}）", note: "1399年から1402年、北京にいた{{燕王|えんおう}}{{朱棣|しゅてい}}がおいの{{建文帝|けんぶんてい}}を倒しました。永楽帝は都を北京に移し、{{鄭和|ていわ}}を南海へ{{遣|つか}}わしました。", href: "/eras/ming" },
      { q: "明が{{滅亡|めつぼう}}したのは何年？", a: "1644年", note: "{{李自成|りじせい}}の反乱軍が北京を落とし、{{崇禎帝|すうていてい}}が自ら命を絶ちました。その直後に清が北京に入ります。", href: "/ming-fall" },
      { q: "清を建てたのは何族？", a: "{{女真|じょしん}}族（のちの{{満洲|まんしゅう}}族）", note: "ヌルハチが1616年に後金を建て、子のホンタイジが1636年に国号を清に改めました。", href: "/eras/qing" },
      { q: "中国史上最後の王朝である清が{{滅亡|めつぼう}}したのは何世紀？", a: "20世紀（1912年）", note: "1911年に{{辛亥|しんがい}}革命が起こり、1912年1月に中華民国が成立、2月に最後の{{皇帝|こうてい}}{{溥儀|ふぎ}}が退位しました。同じ「しん」でも、秦の{{滅亡|めつぼう}}は紀元前3世紀（前206年）です。", href: "/qing-fall" },
      { q: "清を倒した革命は？", a: "{{辛亥|しんがい}}革命（1911年）", note: "1911年10月の{{武昌|ぶしょう}}での{{蜂起|ほうき}}から各地に広がり、1912年1月に{{孫文|そんぶん}}を臨時大総統とする中華民国が成立しました。", href: "/qing-fall" },
    ],
  },
  {
    id: "bunka",
    heading: "文化・小説",
    items: [
      { q: "中国で『水滸伝』『三国志演義』『西遊記』などの小説が成立したのは、何という王朝が治めていた時代のこと？", a: "明（みん）", note: "どれも{{宋|そう}}・元の時代の講談や芝居がもとになり、元末から明の時代に小説としてまとめられました。この3作に『{{金瓶梅|きんぺいばい}}』を加えて「四大奇書」、清の時代の『{{紅楼夢|こうろうむ}}』を加えて「四大名著」と呼びます。", href: "/four-great-novels" },
      { q: "『水滸伝』は何時代のお話？", a: "北宋の末（{{徽宗|きそう}}の時代）", note: "12世紀はじめの北宋で、{{宋江|そうこう}}ら108人の好漢が{{梁山泊|りょうざんぱく}}に集まる物語です。{{宋江|そうこう}}は実在した反乱の首領がモデルです。", href: "/suikoden" },
      { q: "紙を改良したのは誰？", a: "{{蔡倫|さいりん}}（後漢）", note: "105年に、木の皮や{{麻|あさ}}くずから書きやすい紙を作って{{皇帝|こうてい}}に献上しました。紙は火薬・{{羅針盤|らしんばん}}・印刷術とともに「四大発明」に数えられます。", href: "/four-inventions" },
      { q: "『史記』を書いたのは誰？", a: "{{司馬遷|しばせん}}（前漢）", note: "武帝の時代に、伝説の{{黄帝|こうてい}}から前漢までの歴史を人物中心にまとめました。中国の正史の第一とされます。", href: "/history-books" },
    ],
  },
];

const ALL = SECTIONS.flatMap((s) => s.items);
const FAQ = ALL.map((it) => ({ q: it.q, a: `${it.a}。${it.note}` }));

const PATH = "/ichimon-itto";
const title = `中国史 一問一答｜テストによく出る王朝の問題と答え${ALL.length}`;
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  `「八王の乱が起こった当時の統一王朝は？」「孫権が建国したのは？」「清が滅亡したのは何世紀？」など、中学・高校の歴史や世界史のテストによく出る中国史の問題${ALL.length}問を、答えと短い解説つきで時代順にまとめました。`;

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates(PATH, "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: PATH, type: "article" }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

const serif = "var(--font-serif), serif";

export default function IchimonIttoPage() {
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: serif, fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>
          中国史 一問一答
          <span style={{ display: "block", fontSize: 15, fontWeight: 700, color: COLORS.inkSoft, marginTop: 6 }}>テストによく出る王朝の問題と答え{ALL.length}</span>
        </h1>
        <ArticleDates path={PATH} />
        <PageJsonLd path={PATH} title={title} description={description} breadcrumbName="中国史 一問一答" faq={FAQ} />
        <p style={{ fontSize: 13.5, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 14 }}>
          中学・高校の歴史や世界史のテストでは、「〇〇を建てたのは誰？」「〇〇が起きたときの王朝は？」という形で中国史が出題されます。
          よく出る{ALL.length}問を時代の順に並べ、答えと短い解説をつけました。答えを手でかくして、自分で言えるか試してみてください。
        </p>

        <nav aria-label="目次" style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "12px 16px", marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.ink, marginBottom: 6 }}>目次</div>
          <ol style={{ fontSize: 12.5, lineHeight: 1.9, paddingLeft: 18, listStyle: "decimal" }}>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                  <RubyText text={s.heading} />
                </a>
                <span style={{ color: COLORS.inkSoft }}>（{s.items.length}問）</span>
              </li>
            ))}
          </ol>
        </nav>

        <InArticleAd />

        {(() => {
          let n = 0;
          return SECTIONS.map((s) => (
            <section key={s.id} id={s.id} style={{ marginTop: 28, scrollMarginTop: 16 }}>
              <h2 style={{ fontFamily: serif, fontSize: 19, fontWeight: 900, color: COLORS.ink, marginBottom: 12 }}>
                <RubyText text={s.heading} />
              </h2>
              <div className="flex flex-col gap-3">
                {s.items.map((it) => {
                  n += 1;
                  return (
                    <div key={it.q} style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "14px 16px" }}>
                      <h3 style={{ fontFamily: serif, fontSize: 14.5, fontWeight: 700, color: COLORS.ink, lineHeight: 1.7 }}>
                        <span style={{ color: COLORS.goldText, marginRight: 6 }}>Q{n}.</span>
                        <RubyText text={it.q} />
                      </h3>
                      <p style={{ fontFamily: serif, fontSize: 17, fontWeight: 700, color: COLORS.vermilion, marginTop: 6 }}>
                        <span style={{ fontSize: 12, color: COLORS.inkSoft, marginRight: 6 }}>答え</span>
                        <RubyText text={it.a} />
                      </p>
                      <p style={{ fontSize: 12.5, lineHeight: 1.8, color: COLORS.inkSoft, marginTop: 6 }}>
                        <RubyText text={it.note} />
                      </p>
                      {it.href && (
                        <a href={it.href} style={{ display: "inline-block", marginTop: 6, fontSize: 12, color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                          くわしく読む →
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ));
        })()}

        <section style={{ marginTop: 32 }}>
          <div className="flex items-center gap-2.5 flex-wrap">
            <NavButton href="/quiz" variant="solid">クイズに挑戦する</NavButton>
            <NavButton href="/mnemonics" variant="outline">王朝の覚え方を見る</NavButton>
            <NavButton href="/year-mnemonics" variant="outline">年号ゴロ合わせ</NavButton>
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
