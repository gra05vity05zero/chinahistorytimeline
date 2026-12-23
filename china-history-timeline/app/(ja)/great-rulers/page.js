import { ERAS, personSlug, getEraFigures, COLORS, SITE_NAME, buildOpenGraph, buildTwitter } from "@/lib/data";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { createPersonLinker } from "@/lib/autoLinkPeople";
import { RubyText } from "@/components/Ruby";
import { RelatedEraGuides } from "@/components/RelatedEraGuides";
import { bilingualAlternates } from "@/lib/en";
import { PageJsonLd } from "@/components/JsonLd";
import { AmazonBookShelf } from "@/components/AmazonBookShelf";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";

const title = "中国の名君ランキングTOP10｜唐の太宗・康熙帝・漢の文帝から名君の条件まで解説";
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  "中国史の名君をランキング形式で紹介。貞観の治の唐の太宗（李世民）、61年在位の康熙帝、文景の治の漢の文帝、後漢を再興した光武帝、隋の文帝、宋の太祖、雍正帝、北魏の孝文帝、宋の仁宗、明の弘治帝まで、何をしたのかと名君にも残る影の部分、始皇帝・漢の武帝・武則天ら評価が分かれる皇帝もあわせて解説します。";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/great-rulers", "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: "/great-rulers" }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

function eventHref(slug) {
  return slug && ERAS.some((era) => era.events.some((ev) => ev.slug === slug)) ? `/events/${slug}` : null;
}

// 人物ページがある人物ならそのURLを返す
function personHref(eraId, name) {
  const era = ERAS.find((e) => e.id === eraId);
  const found = era && getEraFigures(era).some((p) => p.bio && personSlug(p.name) === name);
  return found ? `/people/${eraId}/${encodeURIComponent(name)}` : null;
}

// 順位は「民の暮らしの安定」「国の仕組みへの貢献」「後世の評価」をもとにした当サイトの目安。
// event は年表の出来事の slug、person は [時代ID, 人物名]（どちらも見つからなければリンクを出さない）
const RULERS = [
  {
    id: "taizong",
    name: "{{太宗|たいそう}}（{{李世民|りせいみん}}）",
    dynasty: "{{唐|とう}}",
    period: "在位626〜649年",
    era: "{{貞観|じょうがん}}の治",
    key: "臣下の{{諫言|かんげん}}に耳を傾けた、帝王学の手本",
    body:
      "{{唐|とう}}の2代皇帝。父{{李淵|りえん}}とともに{{隋|ずい}}末の乱世を勝ち抜き、建国の戦いの大半を指揮した。即位後は、かつて兄の側近として自分を殺すよう進言していた{{魏徴|ぎちょう}}をあえて重用し、200回以上にのぼる厳しい{{諫言|かんげん}}を受け入れた。{{魏徴|ぎちょう}}が死んだときには「人を鏡とすれば自分の{{得失|とくしつ}}がわかる。私は鏡を一つ失った」と嘆いたという。" +
      "税と労役を軽くし、刑罰を慎重にした結果、630年ごろには一年に死刑になった者がわずか29人だったと伝わる。対外的には{{東突厥|ひがしとっけつ}}を{{滅|ほろ}}ぼし、遊牧民の君主たちから「{{天可汗|てんかかん}}」の称号を{{贈|おく}}られた。臣下との問答をまとめた『{{貞観政要|じょうがんせいよう}}』は、日本でも北条政子や徳川家康が読んだ帝王学の教科書になった。",
    shadow: "皇帝の座は、626年の{{玄武門|げんぶもん}}の変で兄の皇太子{{李建成|りけんせい}}と弟の{{李元吉|りげんきつ}}を殺し、父を退位させて手に入れたもの。晩年には{{高句麗|こうくり}}遠征に失敗し、皇太子{{承乾|しょうけん}}の{{謀反|むほん}}未遂で後継者選びにも苦しんだ。",
    event: "tang--1",
    person: ["tang", "唐太宗"],
    personLabel: "{{太宗|たいそう}}",
  },
  {
    id: "kangxi",
    name: "{{康熙帝|こうきてい}}",
    dynasty: "{{清|しん}}",
    period: "在位1661〜1722年",
    era: "{{康乾|こうけん}}盛世",
    key: "中国史上最長61年の在位で清の黄金時代を開いた",
    body:
      "8歳で即位し、15歳で権力をふるっていた重臣オボイを自ら取りおさえて親政を始めた。南方の3人の漢人武将が起こした{{三藩|さんぱん}}の乱（1673〜1681年）を8年がかりで{{鎮|しず}}め、1683年には台湾の{{鄭|てい}}氏を降伏させて中国全土を統一。1689年にはロシアとネルチンスク条約を結んで国境を定め、モンゴルのジュンガルには自ら軍を率いて遠征した。" +
      "政治では{{倹約|けんやく}}を重んじ、1712年には「これから増える人口には永久に人頭税をかけない」と宣言した。学問を好み、宣教師から数学や天文学を学ぶ一方、『{{康熙字典|こうきじてん}}』の編さんを命じ、今も漢字辞典の部首配列の手本になっている。",
    shadow: "{{皇子|おうじ}}が多く、皇太子を2度も{{廃|はい}}したため、晩年は息子たちの激しい後継争い（{{九子奪嫡|きゅうしだってき}}）に悩まされた。また清を批判する文章を書いた者を厳しく罰する「文字の{{獄|ごく}}」も行っている。",
    event: "qing--1",
    person: ["qing", "康熙帝"],
    personLabel: "{{康熙帝|こうきてい}}",
  },
  {
    id: "wendi-han",
    name: "{{文帝|ぶんてい}}（{{劉恒|りゅうこう}}）",
    dynasty: "{{前漢|ぜんかん}}",
    period: "在位前180〜前157年",
    era: "{{文景|ぶんけい}}の治",
    key: "減税と{{倹約|けんやく}}で、民を休ませた皇帝",
    body:
      "{{劉邦|りゅうほう}}の子。{{呂后|りょこう}}の一族が滅ぼされたあと、地方の王から皇帝に迎えられた。農民の税（{{田租|でんそ}}）を収穫の30分の1に下げ、一時は{{免除|めんじょ}}までした。父を{{庇|かば}}って役所に手紙を書いた少女{{緹縈|ていえい}}の訴えを聞いて、鼻や足を切る残酷な「{{肉刑|にくけい}}」を{{廃止|はいし}}したことでも知られる。" +
      "自らも{{質素|しっそ}}で、高台を建てようとしたが、費用が中流の家10軒分の財産にあたると聞いてやめたという。遺言で自分の葬儀も簡素にするよう命じた。子の{{景帝|けいてい}}の時代と合わせた約40年は「{{文景|ぶんけい}}の治」と呼ばれ、国の倉には使いきれない穀物があふれ、銭を通すひもが{{腐|くさ}}るほどだったという。この{{蓄|たくわ}}えが、のちの{{武帝|ぶてい}}の大遠征を支えた。",
    shadow: "{{寵臣|ちょうしん}}の{{鄧通|とうつう}}に銅山を与えて銭を造らせるなど、身内には甘かった。勢力を強める地方の王たちへの対策も先送りにし、子の{{景帝|けいてい}}の代に{{呉楚|ごそ}}七国の乱が起きた。北の{{匈奴|きょうど}}には和親策をとり、たびたび侵入を許している。",
    event: "westernhan--1",
    person: null,
  },
  {
    id: "guangwu",
    name: "{{光武帝|こうぶてい}}（{{劉秀|りゅうしゅう}}）",
    dynasty: "{{後漢|ごかん}}",
    period: "在位25〜57年",
    era: "{{光武|こうぶ}}中興",
    key: "一度{{滅|ほろ}}んだ漢を再興し、功臣を一人も粛清しなかった",
    body:
      "漢の皇族の血を引くが、もとは南陽の農民だった。{{王莽|おうもう}}の新に対する反乱に加わり、23年の{{昆陽|こんよう}}の戦いでは数千の兵で40万と号する大軍を破った。25年に皇帝となり、36年までに中国を再統一した。" +
      "多くの王朝の創業者が天下統一のあと功臣を粛清したのに対し、{{光武帝|こうぶてい}}は功臣に高い地位と領地を与えつつ政治の実権からは外し、一人も殺さなかった。「天下を治めるのも柔の道で行いたい」と語り、兵を減らし、税を軽くし、戦乱で{{奴婢|ぬひ}}にされた人々を何度も解放した。57年に{{倭|わ}}の{{奴国|なこく}}の使者に金印を授けたのもこの皇帝である。",
    shadow: "予言書の「{{図讖|としん}}」を深く信じ、それを批判した学者を退けた。統一後も地方の豪族の力を抑えきれず、土地調査（{{度田|どでん}}）では反乱が起きて妥協した。この豪族の力が、のちの後漢の弱さにつながる。",
    event: "easternhan--0",
    person: ["easternhan", "光武帝"],
    personLabel: "{{光武帝|こうぶてい}}",
  },
  {
    id: "wendi-sui",
    name: "{{文帝|ぶんてい}}（{{楊堅|ようけん}}）",
    dynasty: "{{隋|ずい}}",
    period: "在位581〜604年",
    era: "{{開皇|かいこう}}の治",
    key: "約300年ぶりに中国を統一し、{{唐|とう}}につながる仕組みを作った",
    body:
      "北周の外戚から皇帝になり、589年に南朝の{{陳|ちん}}を{{滅|ほろ}}ぼして、西晋の{{滅亡|めつぼう}}以来およそ270年続いた分裂を終わらせた。法律（{{開皇律|かいこうりつ}}）を整えて残酷な刑罰を減らし、家柄ではなく試験で役人を選ぶ方式を始めて、のちの科挙の基礎を作った。" +
      "{{均田制|きんでんせい}}で農民に土地を配り、各地に穀物の倉を置いた。自身はきわめて{{質素|しっそ}}で、宮中の{{贅沢|ぜいたく}}を禁じたため、国の倉の蓄えは{{唐|とう}}の初めまで使われたほど豊かだったという。三省六部の中央官制も{{隋|ずい}}で整い、{{唐|とう}}にそのまま受け継がれた。",
    shadow: "{{猜疑心|さいぎしん}}が強く、晩年は功臣を次々と処刑した。そして後継者に、皇太子{{楊勇|ようゆう}}を{{廃|はい}}して次男の{{楊広|ようこう}}を選んだ。これがのちの{{煬帝|ようだい}}で、{{隋|ずい}}は統一からわずか29年で{{滅|ほろ}}ぶことになる。",
    event: "sui--1",
    person: ["sui", "隋文帝"],
    personLabel: "{{隋|ずい}}の{{文帝|ぶんてい}}",
  },
  {
    id: "songtaizu",
    name: "{{太祖|たいそ}}（{{趙匡胤|ちょうきょういん}}）",
    dynasty: "{{北宋|ほくそう}}",
    period: "在位960〜976年",
    era: "",
    key: "酒の席で将軍の兵権を取り上げ、武人の時代を終わらせた",
    body:
      "五代の後周の将軍だったが、960年、部下たちに皇帝の{{黄袍|こうほう}}を着せられて即位した（{{陳橋|ちんきょう}}の変）。五代の53年間で5つの王朝が軍人のクーデターで次々と倒れたことを教訓に、翌961年、功臣の将軍たちを宴に招いて「財産を与えるから兵権を返して楽に暮らしてはどうか」と持ちかけ、平和的に軍の指揮権を取り上げた（{{杯酒釈兵権|はいしゅしゃくへいけん}}）。" +
      "以後、科挙で選んだ文官が政治を担い、軍は皇帝の直属とする「文治主義」が宋の基本になった。{{後周|こうしゅう}}の皇族の柴氏を保護し、意見を述べた{{士大夫|したいふ}}を殺さないよう子孫に言い残したとも伝わる。",
    shadow: "軍を弱めたことで、宋は{{遼|りょう}}・西夏・金といった北方の国々にたびたび苦しめられた。976年の急死には、弟の{{太宗|たいそう}}（{{趙光義|ちょうこうぎ}}）による暗殺を疑う「{{燭影斧声|しょくえいふせい}}」の謎が残る。",
    event: "northernsong--1",
    person: ["northernsong", "宋太祖"],
    personLabel: "{{宋|そう}}の{{太祖|たいそ}}",
  },
  {
    id: "yongzheng",
    name: "{{雍正帝|ようせいてい}}",
    dynasty: "{{清|しん}}",
    period: "在位1722〜1735年",
    era: "{{康乾|こうけん}}盛世",
    key: "毎晩深夜まで報告書を読んだ、中国史上屈指の働き者",
    body:
      "{{康熙帝|こうきてい}}の4男。45歳で即位すると、父の晩年にゆるんだ政治の引きしめにかかった。地方の役人から直接届く報告書に、毎晩自ら朱筆で細かい指示を書きこみ（{{朱批|しゅひ}}）、その量は膨大で、いまも数万件が残っている。" +
      "人頭税を土地の税に組みこむ{{地丁銀|ちていぎん}}制を全国に広め、役人に十分な手当（{{養廉銀|ようれんぎん}}）を出して{{賄賂|わいろ}}をとる理由をなくした。軍事と機密を素早く処理する{{軍機処|ぐんきしょ}}を設け、後継者の名を書いた箱を玉座の上の「{{正大光明|せいだいこうめい}}」の{{額|がく}}の裏に隠しておく{{太子密建|たいしみっけん}}の制度を作って、後継争いを防いだ。在位13年でたくわえた国庫は、次の{{乾隆帝|けんりゅうてい}}の繁栄を支えた。",
    shadow: "即位をめぐって争った兄弟たちを{{幽閉|ゆうへい}}し、名前まで侮辱的なものに変えさせた。思想の取りしまりも厳しく、文字の{{獄|ごく}}が相次いだ。働きすぎがたたったのか、57歳で急死している。",
    event: null,
    person: ["qing", "雍正帝"],
    personLabel: "{{雍正帝|ようせいてい}}",
  },
  {
    id: "xiaowen",
    name: "{{孝文帝|こうぶんてい}}（{{元宏|げんこう}}）",
    dynasty: "{{北魏|ほくぎ}}",
    period: "在位471〜499年",
    era: "",
    key: "遊牧民の王朝を自ら中国風に改め、{{隋唐|ずいとう}}への道を開いた",
    body:
      "{{鮮卑|せんぴ}}族の王朝{{北魏|ほくぎ}}の7代皇帝。5歳で即位し、はじめは祖母の{{馮太后|ふうたいこう}}が政治を行った。この時期に、農民に土地を割り当てる{{均田制|きんでんせい}}（485年）と、村の組織を整える三長制が始まり、のちに{{隋|ずい}}・{{唐|とう}}へと受け継がれた。" +
      "親政を始めると、494年に都を北の{{平城|へいじょう}}（今の{{大同|だいどう}}）から中国の中心の{{洛陽|らくよう}}へ移し、宮廷での{{鮮卑|せんぴ}}語や遊牧民の服を禁じ、皇族の姓も「{{拓跋|たくばつ}}」から中国風の「元」に改めた。{{鮮卑|せんぴ}}と漢人の結婚もすすめ、北と南の文化を一つにする土台を作った。{{竜門石窟|りゅうもんせっくつ}}の造営が始まったのもこのころである。",
    shadow: "急激な改革は、北の国境に残された{{鮮卑|せんぴ}}の兵士たちの不満を生んだ。孝文帝の死から25年後に六鎮の乱が起き、{{北魏|ほくぎ}}は東西に分裂した。",
    event: "nanbei--2",
    person: ["nanbei", "孝文帝"],
    personLabel: "{{孝文帝|こうぶんてい}}",
  },
  {
    id: "renzong",
    name: "{{仁宗|じんそう}}（{{趙禎|ちょうてい}}）",
    dynasty: "{{北宋|ほくそう}}",
    period: "在位1022〜1063年",
    era: "{{慶暦|けいれき}}・{{嘉祐|かゆう}}の治",
    key: "名臣と文人がそろった、宋の文化の黄金期の皇帝",
    body:
      "{{北宋|ほくそう}}の4代皇帝。廟号の「仁」の字どおり、寛大でおだやかな人柄で知られる。その治世には、「{{先憂後楽|せんゆうこうらく}}」の{{范仲淹|はんちゅうえん}}、公正な裁きで「{{包青天|ほうせいてん}}」と呼ばれた{{包拯|ほうじょう}}、文章家の{{欧陽脩|おうようしゅう}}らが活躍し、1057年の科挙では{{蘇軾|そしょく}}・{{蘇轍|そてつ}}兄弟が合格した。王安石や{{司馬光|しばこう}}も、この時代に頭角をあらわしている。" +
      "世界で初めて政府が発行する紙幣「{{交子|こうし}}」が生まれたのもこの時代。{{仁宗|じんそう}}が亡くなったとき、敵国の{{遼|りょう}}の皇帝まで涙を流したと伝わる。近年は中国のドラマ『{{清平楽|せいへいらく}}』の主人公にもなった。",
    shadow: "{{遼|りょう}}や西夏に毎年多額の銀と絹（{{歳幣|さいへい}}）を贈って平和を保ち、役人と兵士の数がふくらんで財政は悪化した。{{范仲淹|はんちゅうえん}}の改革（{{慶暦|けいれき}}の新政）も反対にあって1年ほどで打ち切っており、決断力に欠けたともいわれる。",
    event: null,
    person: null,
  },
  {
    id: "hongzhi",
    name: "{{弘治帝|こうちてい}}（{{朱祐樘|しゅゆうとう}}）",
    dynasty: "{{明|みん}}",
    period: "在位1487〜1505年",
    era: "{{弘治|こうち}}中興",
    key: "{{皇后|こうごう}}ただ一人を愛した、{{明|みん}}の隠れた名君",
    body:
      "父の{{成化帝|せいかてい}}が{{寵愛|ちょうあい}}した{{万貴妃|ばんきひ}}を恐れ、生母と{{宦官|かんがん}}たちの手で宮中に隠されて育ったという。即位すると、父の時代に権勢をふるった{{宦官|かんがん}}や、道術・まじないで取り入った役人を追放し、有能な大臣を登用した。" +
      "毎日の朝の会議を欠かさず、昼にも大臣と政務を話し合う場を設けるなど勤勉で、{{明|みん}}の皇帝の中では珍しく政治に熱心だった。また{{張皇后|ちょうこうごう}}ただ一人を妻とし、{{側室|そくしつ}}を持たなかった中国史上ほとんど唯一の皇帝でもある。その治世は「{{弘治|こうち}}中興」と呼ばれる。",
    shadow: "{{張皇后|ちょうこうごう}}の兄弟たちの横暴を{{抑|おさ}}えられず、晩年には{{宦官|かんがん}}の重用も見られた。35歳で亡くなり、跡を継いだ一人息子の{{正徳帝|せいとくてい}}は、遊び好きで知られる暗君になってしまった。",
    event: null,
    person: null,
  },
];

// 番外：功績も罪も大きく、評価が分かれる皇帝
const MIXED = [
  {
    id: "qinshihuang",
    name: "{{始皇帝|しこうてい}}（{{嬴政|えいせい}}）",
    dynasty: "{{秦|しん}}",
    period: "在位前247〜前210年",
    key: "初めて中国を統一した「千古一帝」か、{{焚書坑儒|ふんしょこうじゅ}}の暴君か",
    body: "前221年に中国を初めて統一し、文字・{{貨幣|かへい}}・度量衡をそろえ、郡県制で全国を直接治める仕組みを作った。この「一つの中国」の枠組みは、その後2000年以上続く。一方で、{{焚書坑儒|ふんしょこうじゅ}}や長城・陵墓の大工事で民を苦しめ、{{秦|しん}}は死後わずか4年で{{滅|ほろ}}んだ。",
    event: "qin--0",
    person: ["qin", "始皇帝"],
    personLabel: "{{始皇帝|しこうてい}}",
    more: { href: "/people/qin/始皇帝", label: "{{始皇帝|しこうてい}}とは" },
  },
  {
    id: "wudi",
    name: "{{武帝|ぶてい}}（{{劉徹|りゅうてつ}}）",
    dynasty: "{{前漢|ぜんかん}}",
    period: "在位前141〜前87年",
    key: "漢の最大版図を築いたが、晩年は国を疲れさせた",
    body: "{{衛青|えいせい}}・{{霍去病|かくきょへい}}を使って{{匈奴|きょうど}}を北に追い払い、{{張騫|ちょうけん}}を西域に送ってシルクロードを開き、{{儒教|じゅきょう}}を国の学問にした。しかし54年におよぶ戦争で、{{文景|ぶんけい}}の治の蓄えを使い果たし、塩や鉄を国の専売にして民の負担を重くした。晩年には「{{巫蠱|ふこ}}の{{禍|か}}」で皇太子を自殺に追いこんだが、死の2年前に「{{輪台|りんだい}}の{{詔|みことのり}}」を出して、これまでの政策を反省した。",
    event: "westernhan--3",
    person: ["westernhan", "武帝"],
    personLabel: "{{武帝|ぶてい}}",
  },
  {
    id: "wuzetian",
    name: "{{武則天|ぶそくてん}}",
    dynasty: "{{唐|とう}}（周）",
    period: "在位690〜705年",
    key: "中国史上ただ一人の女帝。恐怖政治と人材登用の二つの顔",
    body: "密告を奨励し、{{来俊臣|らいしゅんしん}}らの{{酷吏|こくり}}を使って反対派を容赦なく{{処刑|しょけい}}した。その一方で、家柄にとらわれず科挙で人材を選び、{{狄仁傑|てきじんけつ}}のような名臣を見いだした。在位中に大きな反乱は少なく人口も増えており、{{玄宗|げんそう}}の{{開元|かいげん}}の治の土台を作ったと評価する研究者もいる。",
    event: "tang--3",
    person: ["tang", "武則天"],
    personLabel: "{{武則天|ぶそくてん}}",
    more: { href: "/women-rulers", label: "女帝・権力を握った女性" },
  },
];

const KEY_POINTS = [
  { label: "名君とは", text: "民の暮らしを安定させ、国をよく治めた優れた君主。「{{明君|めいくん}}」とも書く" },
  { label: "共通点", text: "税や労役を軽くする、臣下の{{諫言|かんげん}}を聞く、家柄より能力で人を選ぶ、自らは{{質素|しっそ}}" },
  { label: "反対語", text: "暴君・暗君（{{殷|いん}}の{{紂王|ちゅうおう}}、{{隋|ずい}}の{{煬帝|ようだい}}など）" },
  { label: "落とし穴", text: "名君でも後継者選びに失敗すると、次の代で王朝が傾く" },
];

const FAQ = [
  {
    q: "中国史で一番の名君は誰？",
    a: "最もよく名前が挙がるのは、{{唐|とう}}の{{太宗|たいそう}}（{{李世民|りせいみん}}）。臣下の厳しい意見を受け入れて「{{貞観|じょうがん}}の治」を実現し、その言行録『{{貞観政要|じょうがんせいよう}}』は中国だけでなく日本や朝鮮でも帝王学の手本とされた。中国では、清の{{康熙帝|こうきてい}}を「千古一帝」と呼んで最高の皇帝とする人も多い。",
  },
  {
    q: "『{{貞観政要|じょうがんせいよう}}』とは？",
    a: "{{唐|とう}}の{{太宗|たいそう}}と{{魏徴|ぎちょう}}・{{房玄齢|ぼうげんれい}}ら臣下の問答を、8世紀初めに歴史家の{{呉兢|ごきょう}}がまとめた本。君主の心がまえ、人材の選び方、{{諫言|かんげん}}の受け入れ方などが具体的な会話で書かれている。日本には平安時代に伝わり、鎌倉時代の北条政子が和訳させたほか、徳川家康も愛読して出版させた。現代でもリーダー論の古典として読まれている。",
  },
  {
    q: "前半は名君、後半は暗君になった皇帝は？",
    a: "代表的なのは{{唐|とう}}の{{玄宗|げんそう}}。即位直後は「{{開元|かいげん}}の治」と呼ばれる{{唐|とう}}の最盛期を築いたが、晩年は{{楊貴妃|ようきひ}}を{{寵愛|ちょうあい}}して政治を{{李林甫|りりんぽ}}・{{楊国忠|ようこくちゅう}}に任せ、安史の乱を招いた。南朝{{梁|りょう}}の{{武帝|ぶてい}}（{{蕭衍|しょうえん}}）や、清の{{乾隆帝|けんりゅうてい}}（晩年に{{和珅|わしん}}の汚職を許した）も、長い在位の前と後で評価が大きく変わる皇帝である。",
  },
  {
    q: "名君がいたのに、なぜ王朝は{{滅|ほろ}}んだの？",
    a: "最大の理由は後継者の問題。皇帝の位は原則として子が継ぐため、名君の次に能力の低い皇帝が立つと、一代で国が傾くことがあった。{{隋|ずい}}の{{文帝|ぶんてい}}の次の{{煬帝|ようだい}}、明の{{弘治帝|こうちてい}}の次の{{正徳帝|せいとくてい}}がその例である。清の{{雍正帝|ようせいてい}}が{{太子密建|たいしみっけん}}の制度を作ったのは、この問題への答えの一つだった。",
  },
  {
    q: "暴君・暗君にはどんな皇帝がいる？",
    a: "「酒池肉林」の{{殷|いん}}の{{紂王|ちゅうおう}}、大運河と{{高句麗|こうくり}}遠征で民を疲れさせた{{隋|ずい}}の{{煬帝|ようだい}}、官位を売った後漢の{{霊帝|れいてい}}、約30年政治を放り出した{{明|みん}}の{{万暦帝|ばんれきてい}}などがよく知られている。くわしくは「中国の暴君・暗君ランキング」で解説している。",
  },
];

// 末尾の「おすすめの本」（Amazonアソシエイト）。ASINは確かめたものだけを書き、ほかは検索リンクにする
const BOOKS = [
  {
    label: "『{{貞観政要|じょうがんせいよう}}』",
    search: "貞観政要 現代語訳",
    note: "{{唐|とう}}の{{太宗|たいそう}}と臣下の問答集。リーダー論の古典として現代語訳が多く出ている"
  },
  {
    label: "宮崎市定『{{雍正帝|ようせいてい}}』（中公文庫）",
    search: "宮崎市定 雍正帝",
    note: "東洋史の大家が、毎晩報告書に朱筆を入れた{{雍正帝|ようせいてい}}の政治を描いた名著"
  },
  {
    label: "ブーヴェ『{{康熙帝|こうきてい}}伝』（東洋文庫）",
    search: "康熙帝伝 ブーヴェ",
    note: "{{康熙帝|こうきてい}}に仕えたフランス人宣教師が、ルイ14世に報告した皇帝の素顔"
  }
];

const h2Style = { fontFamily: "var(--font-serif), serif", fontSize: 19, fontWeight: 900, color: COLORS.ink, marginTop: 36, marginBottom: 10, scrollMarginTop: 16 };
const pStyle = { fontSize: 13, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 12 };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };
const smallLinkStyle = { ...linkStyle, fontSize: 12 };
const cardStyle = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };

function Links({ e }) {
  const ev = eventHref(e.event);
  const person = e.person ? personHref(e.person[0], e.person[1]) : null;
  if (!ev && !person && !e.more) return null;
  return (
    <div className="flex gap-x-4 gap-y-1 flex-wrap" style={{ marginTop: 10 }}>
      {ev && (
        <a href={ev} style={smallLinkStyle}>
          関連する出来事を年表で読む →
        </a>
      )}
      {person && (
        <a href={person} style={smallLinkStyle}>
          <RubyText text={`${e.personLabel}の人物ページ →`} />
        </a>
      )}
      {e.more && (
        <a href={e.more.href} style={smallLinkStyle}>
          <RubyText text={`${e.more.label} →`} />
        </a>
      )}
    </div>
  );
}

// カードの本文は親（ページ本体）で L を通して渡す（子コンポーネントは親より後に描画されるため、ここで L を呼ぶと「最初の1か所」の順序が崩れる）
function RankCard({ e, rank }) {
  return (
    <div id={e.id} style={{ ...cardStyle, padding: "14px 16px", scrollMarginTop: 16 }}>
      <div className="flex items-baseline justify-between gap-3 flex-wrap">
        <h3 style={{ fontFamily: "var(--font-serif), serif", fontSize: 17, fontWeight: 700, color: COLORS.ink }}>
          {rank && <span style={{ color: rank === 1 ? COLORS.vermilion : COLORS.goldText, fontSize: 13, marginRight: 8 }}>第{rank}位</span>}
          <RubyText text={e.name} />
        </h3>
        <span style={{ fontSize: 12, color: COLORS.goldText, fontFamily: "var(--font-serif), serif" }}>
          <RubyText text={`${e.dynasty}・${e.period}${e.era ? `・${e.era}` : ""}`} />
        </span>
      </div>
      <p style={{ fontSize: 12.5, fontWeight: 700, color: COLORS.vermilion, marginTop: 6 }}>
        <RubyText text={e.key} />
      </p>
      <p style={{ fontSize: 12.5, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 6 }}>
        <RubyText text={e.body} />
      </p>
      {e.shadow && (
        <div style={{ marginTop: 10, padding: "8px 10px", backgroundColor: "#F3ECD9", fontSize: 12, lineHeight: 1.8, color: COLORS.inkSoft }}>
          <span style={{ fontWeight: 700, color: COLORS.goldText, marginRight: 6 }}>名君の影</span>
          <RubyText text={e.shadow} />
        </div>
      )}
      <Links e={e} />
    </div>
  );
}

export default function GreatRulersPage() {
  // 本文の人名を、最初に出てきた1か所だけ人物ページへのリンクにする（lib/autoLinkPeople.js。表示の順に L を通す）。
  // 複数の時代を扱うページなので、あいまいな名前と1文字の名前はリンクしない（eraId: null）
  const L = createPersonLinker({ eraId: null }).link;
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <PageJsonLd path="/great-rulers" title={title} description={description} breadcrumbName="中国の名君ランキング" faq={FAQ} />
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>
          中国の名君ランキングTOP10
        </h1>
        <ArticleDates path="/great-rulers" />
        <p style={pStyle}>
          <RubyText text={L("中国史で名君の代表とされるのは、臣下の{{諫言|かんげん}}を受け入れて「{{貞観|じょうがん}}の治」を築いた{{唐|とう}}の{{太宗|たいそう}}（{{李世民|りせいみん}}）と、61年にわたって清を治め最盛期を開いた{{康熙帝|こうきてい}}である。" +
                "このページでは、民の暮らしを安定させ、後の時代に残る仕組みを作った皇帝を10人選んでランキング形式で紹介する。あわせて、名君と呼ばれる皇帝にも残る「影」の部分と、功績も罪も大きく評価が分かれる皇帝も取り上げる。")} />
        </p>

        <InArticleAd />

        <div style={{ ...cardStyle, padding: "12px 14px", marginBottom: 12 }}>
          <div style={{ fontFamily: "var(--font-serif), serif", fontSize: 13, fontWeight: 700, color: COLORS.vermilion, marginBottom: 6 }}>名君の条件</div>
          <dl style={{ display: "grid", gridTemplateColumns: "auto 1fr", columnGap: 12, rowGap: 4, fontSize: 12.5, lineHeight: 1.75 }}>
            {KEY_POINTS.map((k) => (
              <div key={k.label} style={{ display: "contents" }}>
                <dt style={{ color: COLORS.goldText, fontWeight: 700, whiteSpace: "nowrap" }}>{k.label}</dt>
                <dd style={{ color: COLORS.inkSoft }}>
                  <RubyText text={L(k.text)} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <p style={{ fontSize: 12, lineHeight: 1.8, color: COLORS.inkSoft, marginBottom: 14 }}>
          ※順位は、民の暮らしの安定、後の時代に受け継がれた制度への貢献、史書や後世の評価をもとにした当サイトの目安です。
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2" style={{ marginBottom: 10 }}>
          {RULERS.map((e, i) => (
            <a key={e.id} href={`#${e.id}`} className="text-center hover:opacity-90" style={{ ...cardStyle, padding: "8px 6px" }}>
              <div style={{ fontSize: 12, color: COLORS.goldText }}>第{i + 1}位</div>
              <div style={{ fontFamily: "var(--font-serif), serif", fontSize: 14, fontWeight: 700, color: COLORS.ink, marginTop: 2 }}>
                <RubyText text={e.name.replace(/（.*$/, "")} />
              </div>
              <div style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 2 }}>
                <RubyText text={e.dynasty} />
              </div>
            </a>
          ))}
        </div>
        <nav className="flex gap-x-4 gap-y-1 flex-wrap" style={{ fontSize: 12, marginBottom: 8 }}>
          <a href="#ranking" style={linkStyle}>名君ランキングTOP10</a>
          <a href="#mixed" style={linkStyle}>番外：評価が分かれる皇帝</a>
          <a href="#faq" style={linkStyle}>よくある疑問</a>
        </nav>

        <h2 id="ranking" style={h2Style}>名君ランキングTOP10</h2>
        <div className="flex flex-col gap-4">
          {RULERS.map((e, i) => (
            <RankCard key={e.id} e={{ ...e, key: L(e.key), body: L(e.body), shadow: L(e.shadow) }} rank={i + 1} />
          ))}
        </div>

        <h2 id="mixed" style={h2Style}>番外：名君か暴君か、評価が分かれる皇帝</h2>
        <p style={pStyle}>
          <RubyText text={L("歴史を大きく動かした功績がある一方で、民に重い負担を強いたり恐怖で国を治めたりしたため、「名君」とも「暴君」とも言い切れない皇帝たち。")} />
        </p>
        <div className="flex flex-col gap-4">
          {MIXED.map((e) => (
            <RankCard key={e.id} e={{ ...e, key: L(e.key), body: L(e.body), shadow: L(e.shadow) }} />
          ))}
        </div>

        <h2 id="faq" style={h2Style}>名君についてよくある疑問</h2>
        <div className="flex flex-col gap-3">
          {FAQ.map((f, i) => (
            <div key={i} style={{ ...cardStyle, padding: "12px 14px" }}>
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
            <RubyText text={L("名君の反対、国を傾けた暴君・暗君のランキングや、歴代皇帝の一覧もあわせてどうぞ。")} />
          </p>
          <div className="flex items-center gap-2.5 flex-wrap">
            <NavButton href="/tyrants" variant="solid">暴君・暗君ランキング</NavButton>
            <NavButton href="/emperors" variant="outline">歴代皇帝一覧</NavButton>
            <NavButton href="/women-rulers" variant="outline">女帝・権力を握った女性</NavButton>
          </div>
        </section>

        <AmazonBookShelf books={BOOKS} />

        <ArticleEndMatter path="/great-rulers" />


        <ArticleEndAd />

        <RelatedEraGuides path="/great-rulers" />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
