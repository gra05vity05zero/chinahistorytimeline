// 「春秋五覇と戦国七雄」（/five-hegemons-seven-states）のデータ。
// people は人物ページの「時代ID/人物名」、idioms は故事成語の slug、event は年表の出来事の slug。
// lists は五覇に数える書物（HEGEMON_LISTS のキー）。
export const HEGEMON_LISTS = {
  junshi: { label: "『{{荀子|じゅんし}}』", note: "王覇篇" },
  moshi: { label: "『{{孟子|もうし}}』の注", note: "後漢の{{趙岐|ちょうき}}" },
  kanjo: { label: "『{{漢書|かんじょ}}』の注", note: "{{唐|とう}}の{{顔師古|がんしこ}}" },
};

// 即位の早い順
export const HEGEMONS = [
  {
    id: "kanko", name: "{{桓公|かんこう}}", state: "{{斉|せい}}", reign: "前685〜前643年", lists: ["junshi", "moshi", "kanjo"],
    people: ["chunqiu/斉の桓公", "chunqiu/管仲"], idioms: ["kanpo-no-majiwari"], event: "chunqiu--1",
    text: "かつて自分の命をねらった{{管仲|かんちゅう}}を宰相に用いて国を豊かにした。「{{尊王攘夷|そんのうじょうい}}」をかかげて諸侯を集め、前651年の{{葵丘|ききゅう}}の会盟で盟主の地位を固めた。",
    point: "最初の覇者。どの数え方にも入る。",
  },
  {
    id: "bokuko", name: "{{穆公|ぼくこう}}", state: "{{秦|しん}}", reign: "前659〜前621年", lists: ["moshi", "kanjo"],
    people: ["chunqiu/晋の文公"], idioms: [], event: "chunqiu--2",
    text: "{{百里奚|ひゃくりけい}}ら他国の人材を用いて国力を高め、亡命中の{{重耳|ちょうじ}}（のちの文公）を晋に送り届けた。東への進出は晋にはばまれたが、西の{{戎|じゅう}}を従えた。",
    point: "中原の盟主ではなく「西方の覇者」。後に天下を統一する秦の土台をつくった。",
  },
  {
    id: "joko", name: "{{襄公|じょうこう}}", state: "{{宋|そう}}", reign: "前650〜前637年", lists: ["moshi", "kanjo"],
    people: ["chunqiu/斉の桓公"], idioms: ["sojo-no-jin"], event: null,
    text: "桓公の死後に諸侯をまとめようとしたが、前638年の{{泓水|おうすい}}の戦いで{{楚|そ}}に大敗し、翌年にそのときの傷がもとで亡くなった。",
    point: "敵の陣が整うのを待って敗れた「宋襄の仁」で有名。覇者と認めない見方も多い。",
  },
  {
    id: "bunko", name: "{{文公|ぶんこう}}（{{重耳|ちょうじ}}）", state: "{{晋|しん}}", reign: "前636〜前628年", lists: ["junshi", "moshi", "kanjo"],
    people: ["chunqiu/晋の文公"], idioms: ["sansha-wo-sakeru"], event: "chunqiu--2",
    text: "19年の亡命生活のすえに即位し、前632年の{{城濮|じょうぼく}}の戦いで楚を破って覇者となった。",
    point: "桓公とならぶ代表的な覇者で「{{斉桓晋文|せいかんしんぶん}}」と呼ばれる。どの数え方にも入る。",
  },
  {
    id: "soo", name: "{{荘王|そうおう}}", state: "{{楚|そ}}", reign: "前613〜前591年", lists: ["junshi", "moshi"],
    people: [], idioms: ["kanae-no-keicho-wo-tou"], event: null, page: { href: "/chunqiu-zhanguo-battles#cq-battle-3", label: "{{邲|ひつ}}の戦い" },
    text: "周の王の使者に、王権の象徴である{{鼎|かなえ}}の重さをたずねて野心を示した。前597年の{{邲|ひつ}}の戦いで晋を破り、覇者となった。",
    point: "「三年鳴かず飛ばず」の話でも知られる。南の大国の楚から出た覇者。",
  },
  {
    id: "koryo", name: "{{闔閭|こうりょ}}", state: "{{呉|ご}}", reign: "前514〜前496年", lists: ["junshi"],
    people: ["chunqiu/孫武"], idioms: [], event: "chunqiu--4",
    text: "{{孫武|そんぶ}}と{{伍子胥|ごししょ}}を用い、前506年に楚の都の{{郢|えい}}を攻め落とした。前496年に越との戦いで傷を負い、亡くなった。",
    point: "{{夫差|ふさ}}の父。呉の代表として、闔閭の代わりに夫差を数えることもある。",
  },
  {
    id: "kosen", name: "{{勾践|こうせん}}", state: "{{越|えつ}}", reign: "前496〜前465年ごろ", lists: ["junshi"],
    people: ["chunqiu/勾践", "chunqiu/西施"], idioms: ["gashin-shotan"], event: "chunqiu--4",
    text: "前494年に{{会稽|かいけい}}で呉に降伏したが、苦い{{胆|きも}}をなめて屈辱を忘れず、前473年に呉を滅ぼした。",
    point: "春秋時代の最後の覇者とされる。",
  },
  {
    id: "fusa", name: "{{夫差|ふさ}}", state: "{{呉|ご}}", reign: "前495〜前473年", lists: ["kanjo"],
    people: ["chunqiu/夫差"], idioms: ["gashin-shotan"], event: "chunqiu--4",
    text: "父の{{闔閭|こうりょ}}の仇である{{勾践|こうせん}}を降伏させ、前482年に{{黄池|こうち}}の会盟で晋と盟主の座を争った。その留守を越に突かれ、のちに国を滅ぼされた。",
    point: "勾践を許したことが、呉の滅亡につながった。",
  },
];

// 位置の説明にあわせ、西の秦から並べる。order は秦に滅ぼされた順
export const SEVEN_STATES = [
  {
    id: "shin", name: "{{秦|しん}}", place: "西", now: "{{陝西省|せんせいしょう}}・{{甘粛省|かんしゅくしょう}}", capital: "{{雍|よう}}→{{咸陽|かんよう}}など", fell: "前221年に統一", order: null,
    people: ["zhanguo/商鞅", "zhanguo/白起", "qin/始皇帝"], idioms: [], event: "zhanguo--1",
    text: "{{商鞅|しょうおう}}の{{変法|へんぽう}}で、軍功をあげれば身分に関係なく出世できるしくみをつくり、最強の国になった。",
    point: "{{函谷関|かんこくかん}}に守られ、攻められにくい土地にあった。",
  },
  {
    id: "so", name: "{{楚|そ}}", place: "南", now: "{{湖北省|こほくしょう}}・{{湖南省|こなんしょう}}・{{安徽省|あんきしょう}}など", capital: "{{郢|えい}}→{{陳|ちん}}→{{寿春|じゅしゅん}}", fell: "前223年", order: 4,
    people: ["zhanguo/屈原", "zhanguo/昌平君"], idioms: ["mujun", "dasoku"], event: null, page: { href: "/chunqiu-zhanguo-battles", label: "春秋・戦国時代の合戦マップ" },
    text: "長江の中流を中心とする、七雄で最も広い国。前278年に秦の{{白起|はくき}}に都の郢を落とされ、東へ移った。",
    point: "春秋時代から「王」を名乗った。滅ぼすために、秦は60万の大軍を出したという。",
  },
  {
    id: "sei", name: "{{斉|せい}}", place: "東", now: "{{山東省|さんとうしょう}}", capital: "{{臨淄|りんし}}", fell: "前221年", order: 6,
    people: ["zhanguo/孟嘗君"], idioms: ["keimei-kuto"], event: "zhanguo--2",
    text: "塩と鉄で栄えた豊かな国。都の臨淄に学者を集め、{{諸子百家|しょしひゃっか}}の議論の中心になった（{{稷下|しょくか}}の学）。",
    point: "前386年に家臣の田氏が君主の座についた。春秋時代の桓公の斉とは君主の家が違う。",
  },
  {
    id: "en", name: "{{燕|えん}}", place: "北", now: "北京市・{{河北省|かほくしょう}}・{{遼寧省|りょうねいしょう}}", capital: "{{薊|けい}}（今の北京）", fell: "前222年", order: 5,
    people: ["zhanguo/荊軻"], idioms: ["kai-yori-hajimeyo", "gyofu-no-ri"], event: null, page: { href: "/eras/zhanguo", label: "戦国時代の解説" },
    text: "北東の国。{{昭王|しょうおう}}が人材を集め、前284年に{{楽毅|がっき}}の率いる連合軍で斉を滅亡寸前まで追いつめた。",
    point: "{{太子丹|たいしたん}}が{{荊軻|けいか}}を送り、秦王政（のちの始皇帝）の暗殺をはかって失敗した。",
  },
  {
    id: "kan", name: "{{韓|かん}}", place: "中央", now: "{{河南省|かなんしょう}}の中部など", capital: "{{新鄭|しんてい}}など", fell: "前230年", order: 1,
    people: ["zhanguo/韓非"], idioms: ["keiko-gyugo"], event: "zhanguo--0",
    text: "{{晋|しん}}が分かれてできた三国の一つ。七雄で最も小さく、秦と国境を接していたため、たえず圧迫を受けた。",
    point: "法家の思想を大成した{{韓非|かんぴ}}は、この国の公子。",
  },
  {
    id: "gi", name: "{{魏|ぎ}}", place: "中央", now: "河南省の北部・{{山西省|さんせいしょう}}の南部", capital: "{{安邑|あんゆう}}→{{大梁|たいりょう}}", fell: "前225年", order: 3,
    people: ["zhanguo/王賁"], idioms: ["gojippo-hyappo"], event: "zhanguo--0",
    text: "晋が分かれてできた三国の一つ。{{文侯|ぶんこう}}が{{李悝|りかい}}や{{呉起|ごき}}を用いて改革し、戦国時代の初めに最も強い国になった。",
    point: "前341年の{{馬陵|ばりょう}}の戦いで斉に敗れて衰えた。三国志の魏とは別の国。",
  },
  {
    id: "cho", name: "{{趙|ちょう}}", place: "中央の北寄り", now: "河北省の南部・山西省の北部", capital: "{{晋陽|しんよう}}→{{邯鄲|かんたん}}など", fell: "前228年", order: 2,
    people: ["zhanguo/廉頗", "zhanguo/李牧"], idioms: ["kanpeki", "funkei-no-majiwari"], event: "zhanguo--4",
    text: "晋が分かれてできた三国の一つ。{{武霊王|ぶれいおう}}が騎馬民族の服装と戦い方を取り入れ（{{胡服騎射|こふくきしゃ}}）、秦に対抗できる強国になった。",
    point: "前260年の{{長平|ちょうへい}}の戦いで秦に大敗した。前228年の都の陥落後も、王族が北の{{代|だい}}で前222年まで抵抗した。",
  },
];
