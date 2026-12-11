// 『水滸伝』の好漢（架空の人物）の個別ページ /suikoden/[slug] と /en/suikoden/[slug] のデータ。
// 史実の人物（宋江・徽宗・高俅・張叔夜・方臘）は /people/northernsong/ の人物ページに置き、ここには入れない。
// image: 清代刊本『第五才子書水滸傳』の挿絵のファイル名（Wikimedia Commons）
// related: 関わりの深い人物の日本語名（ここの好漢なら物語人物ページ、北宋の人物なら人物ページへリンクする）

export const SUIKODEN_PUBLISHED = { publishedAt: "2026-12-11", updatedAt: "2026-12-11" };

export const SUIKODEN_CHARACTERS = [
  {
    slug: "wu-yong",
    image: "吳用",
    rank: 3,
    related: ["宋江", "林冲", "李逵", "楊志", "燕青"],
    ja: {
      plain: "呉用",
      name: "{{呉用|ごよう}}",
      nickname: "{{智多星|ちたせい}}",
      seoTitle: "呉用とは？『水滸伝』梁山泊の軍師「智多星」の計略と最期",
      description: "『水滸伝』の好漢・呉用（ごよう）を解説。百八星の第3位・天機星で、あだ名は「智多星」。村の塾の先生から梁山泊の軍師となり、生辰綱の強奪や盧俊義の勧誘など数々の計略を立てた。宋江の墓前で迎えた最期まで紹介します。",
      lead: "{{呉用|ごよう}}は、小説『水滸伝』に登場する{{梁山泊|りょうざんぱく}}の軍師です。百八星の第3位・{{天機星|てんきせい}}にあたり、知恵が星の数ほどあるという意味の「{{智多星|ちたせい}}」をあだ名とします。村の{{塾|じゅく}}の先生から身を起こし、{{生辰綱|せいしんこう}}の強奪をはじめとする数々の計略で{{梁山泊|りょうざんぱく}}を大きくしました。",
      profile: [
        ["席次", "第3位（{{天罡星|てんこうせい}}）"],
        ["星", "{{天機星|てんきせい}}"],
        ["あだ名", "{{智多星|ちたせい}}（知恵の多い星）"],
        ["別名", "{{呉学究|ごがっきゅう}}、{{加亮|かりょう}}先生"],
        ["出身", "{{済州|さいしゅう}}{{鄆城|うんじょう}}県"],
        ["もとの身分", "村の私塾の先生"],
        ["武器", "2本の{{銅鏈|どうれん}}（銅の鎖）"],
        ["最期", "{{宋江|そうこう}}の墓前で{{花栄|かえい}}とともに自ら命を絶つ"],
      ],
      sections: [
        {
          title: "人物像とあだ名",
          paras: [
            "{{呉用|ごよう}}は{{鄆城|うんじょう}}県で子どもたちに読み書きを教えていた書生で、{{学究|がっきゅう}}（学者先生）と呼ばれていました。もう一つの呼び名「{{加亮|かりょう}}先生」は、三国志の名軍師{{諸葛亮|しょかつりょう}}を上回る（加える）という意味で、その知略への評価を表しています。腕っぷしの強い豪傑ぞろいの{{梁山泊|りょうざんぱく}}のなかで、{{呉用|ごよう}}は武力ではなく、人の心を読み、相手の弱みを突く計略で仲間を導く存在です。",
          ],
        },
        {
          title: "物語での主な活躍",
          paras: [
            "{{呉用|ごよう}}の名を高めたのが「{{生辰綱|せいしんこう}}」の強奪です。{{北京|ほっけい}}大名府の{{梁中書|りょうちゅうしょ}}が、義父である宰相{{蔡京|さいけい}}の誕生祝いとして都へ送る財宝を、親しい{{晁蓋|ちょうがい}}らと奪う計画を立てました。{{呉用|ごよう}}は漁師の{{阮|げん}}三兄弟を仲間に引き入れ、なつめ売りの商人に化けて{{黄泥岡|こうでいこう}}で護送隊を待ち受けます。真夏の峠道で疲れきった一行に、しびれ薬を混ぜた酒を飲ませて財宝を奪い取りました。護送の責任者だった{{楊志|ようし}}はこの失敗で行き場を失い、のちに好漢の仲間入りをします。",
            "事件が発覚して{{梁山泊|りょうざんぱく}}へ逃げ込むと、{{呉用|ごよう}}は新参者を嫌う首領{{王倫|おうりん}}の心の狭さを見抜き、{{林冲|りんちゅう}}を焚きつけて{{王倫|おうりん}}を討たせ、{{晁蓋|ちょうがい}}を新たな首領に立てました。その後も、{{江州|こうしゅう}}で捕らわれた{{宋江|そうこう}}を救うための策や、大名府の名士{{盧俊義|ろしゅんぎ}}を仲間にする策を次々と考えます。{{盧俊義|ろしゅんぎ}}の勧誘では自ら{{占|うらな}}い師に化け、「災いが近い」と思い込ませたうえで、各行の頭の字を続けて読むと「盧俊義反（盧俊義が謀反する）」となる詩を壁に書かせました。この詩が証拠とされて{{盧俊義|ろしゅんぎ}}は役所に追われ、ついに{{梁山泊|りょうざんぱく}}に加わることになります。",
            "ただし、{{呉用|ごよう}}の策がいつも成功するわけではありません。{{江州|こうしゅう}}では、書の名人{{蕭譲|しょうじょう}}と印章作りの名人{{金大堅|きんたいけん}}に宰相{{蔡京|さいけい}}の手紙を偽造させましたが、父が息子に宛てた手紙に自分の名を刻んだ正式な印を押すという手落ちがあり、偽物と見破られてしまいます。{{宋江|そうこう}}は結局、刑場に{{梁山泊|りょうざんぱく}}の仲間たちが斬り込んで救い出すことになりました。",
          ],
        },
        {
          title: "最期",
          paras: [
            "{{梁山泊|りょうざんぱく}}が朝廷に帰順（招安）し、{{方臘|ほうろう}}の討伐を終えると、{{呉用|ごよう}}は地方の武官に任じられました。しかし{{宋江|そうこう}}が奸臣から毒酒を賜って死ぬと、その霊が夢に現れます。{{呉用|ごよう}}は{{宋江|そうこう}}が葬られた{{楚州|そしゅう}}の{{蓼児洼|りょうじあ}}へ向かい、同じく夢を見て駆けつけた弓の名手{{花栄|かえい}}とともに、墓前の木で首をくくって{{宋江|そうこう}}の後を追いました（100回本・120回本）。",
          ],
        },
        {
          title: "物語の成り立ちと人気",
          paras: [
            "{{呉用|ごよう}}は、南宋末の画家{{龔開|きょうかい}}が{{宋江|そうこう}}ら36人を詠んだ『{{宋江三十六人賛|そうこうさんじゅうろくにんさん}}』にすでに「{{智多星|ちたせい}}{{呉学究|ごがっきゅう}}」として名が見え、元代の『{{大宋宣和遺事|だいそうせんないじ}}』でも{{晁蓋|ちょうがい}}らとともに財宝を奪う一味に数えられています。物語が育つなかで、{{呉用|ごよう}}は「{{梁山泊|りょうざんぱく}}の頭脳」という役割を与えられていきました。",
          ],
        },
      ],
    },
    en: {
      name: "Wu Yong",
      nickname: "Resourceful Star",
      seoTitle: "Wu Yong in Water Margin: the Strategist of Mount Liang",
      description: "Wu Yong, the Resourceful Star of Water Margin: the village schoolteacher who became Mount Liang’s strategist, ranked 3rd of the 108. His schemes — the seizure of the birthday gifts, the forged letter, the recruitment of Lu Junyi — and his death at Song Jiang’s grave.",
      lead: "Wu Yong is the strategist of Mount Liang in the novel Water Margin. He holds third place among the 108 heroes as the Star of Heavenly Intelligence, and his nickname, “Resourceful Star” (Zhiduoxing), means a star with as many schemes as there are stars in the sky. A village schoolteacher by profession, he built Mount Liang into a great power through one stratagem after another, starting with the seizure of the birthday gifts.",
      profile: [
        ["Rank", "3rd (one of the 36 Heavenly Spirits)"],
        ["Star", "Star of Heavenly Intelligence (天機星)"],
        ["Nickname", "Resourceful Star (智多星)"],
        ["Other names", "Wu the Scholar; Master Jialiang"],
        ["From", "Yuncheng county, Jizhou"],
        ["Former life", "Village schoolteacher"],
        ["Weapon", "A pair of copper chains"],
        ["Fate", "Hangs himself at Song Jiang’s grave together with Hua Rong"],
      ],
      sections: [
        {
          title: "Character and nickname",
          paras: [
            "Wu Yong is a scholar who teaches village children to read and write in Yuncheng county, and is known as “Wu the Scholar.” His other name, “Master Jialiang,” means “one who surpasses (Zhuge) Liang,” the great strategist of the Three Kingdoms — a measure of his reputation for cunning. Among the brawny heroes of Mount Liang, Wu Yong leads not by strength of arms but by reading people’s minds and finding their weak points.",
          ],
        },
        {
          title: "Main exploits",
          paras: [
            "Wu Yong makes his name with the seizure of the “birthday gifts.” Liang Shijie, governor of Daming, is sending a fortune in treasure to the capital for the birthday of his father-in-law, the chief minister Cai Jing, and Wu Yong plans to rob it with his close friend Chao Gai and others. He brings the three fishermen brothers Ruan into the plot, and the band, disguised as date merchants, waits for the convoy on Yellow Mud Ridge. On the midsummer mountain road they give the exhausted escort drugged wine and carry off the treasure. Yang Zhi, who commanded the convoy, is ruined by the failure and later joins the heroes himself.",
            "When the crime is discovered and the band flees to Mount Liang, Wu Yong sees through the jealousy of its chief, Wang Lun, who resents newcomers; he goads Lin Chong into killing Wang Lun and makes Chao Gai the new leader. Later he devises plans to rescue Song Jiang, imprisoned in Jiangzhou, and to bring the eminent Lu Junyi of Daming over to Mount Liang. To recruit Lu Junyi he disguises himself as a fortune-teller, convinces Lu that disaster is near, and has him write a poem on the wall whose lines begin with characters that read “Lu Junyi rebels.” The poem is used as evidence against Lu, who is hounded by the authorities until at last he joins Mount Liang.",
            "Wu Yong’s schemes do not always work, however. In Jiangzhou he has the calligrapher Xiao Rang and the seal-carver Jin Dajian forge a letter from the chief minister Cai Jing, but the forgery bears Cai Jing’s formal name seal — something no father would use in a letter to his own son — and it is exposed. In the end Song Jiang has to be rescued by the Mount Liang band storming the execution ground.",
          ],
        },
        {
          title: "Death",
          paras: [
            "After Mount Liang accepts the amnesty and the campaign against Fang La is over, Wu Yong is given a military post in the provinces. But when Song Jiang dies of the poisoned wine sent by treacherous ministers, his spirit appears to Wu Yong in a dream. Wu Yong travels to Liao’erwa in Chuzhou, where Song Jiang is buried, and there, together with the archer Hua Rong, who has had the same dream, he hangs himself from a tree by the grave to follow Song Jiang in death (100- and 120-chapter versions).",
          ],
        },
        {
          title: "Origins and popularity",
          paras: [
            "Wu Yong already appears as “Resourceful Star Wu the Scholar” in the Eulogies of Song Jiang’s Thirty-Six written by the late Southern Song painter Gong Kai, and in the Yuan-era Old Incidents of the Xuanhe Era he is one of Chao Gai’s band that seizes the treasure. As the story grew, he came to play the part of “the brains of Mount Liang.”",
          ],
        },
      ],
    },
  },
  {
    slug: "lin-chong",
    image: "林冲",
    rank: 6,
    related: ["高俅", "魯智深", "楊志", "呉用", "武松"],
    ja: {
      plain: "林冲",
      name: "{{林冲|りんちゅう}}",
      nickname: "{{豹子頭|ひょうしとう}}",
      seoTitle: "林冲とは？『水滸伝』豹子頭の悲劇と「風雪山神廟」をわかりやすく",
      description: "『水滸伝』の好漢・林冲（りんちゅう）を解説。百八星の第6位・天雄星で、あだ名は「豹子頭」。80万禁軍の槍棒師範だったが、高俅の養子に妻を狙われて罠にかけられ、流罪の果てに梁山泊へ。名場面「風雪山神廟」から最期まで紹介します。",
      lead: "{{林冲|りんちゅう}}は、小説『水滸伝』に登場する{{梁山泊|りょうざんぱく}}の好漢です。百八星の第6位・{{天雄星|てんゆうせい}}にあたり、あだ名は「{{豹子頭|ひょうしとう}}」。都の禁軍で武術を教える師範でしたが、権力者{{高俅|こうきゅう}}の罠にかけられてすべてを失い、{{梁山泊|りょうざんぱく}}へ落ちのびました。善良な役人が理不尽に追い詰められていく前半の物語は、『水滸伝』屈指の名場面として知られます。",
      profile: [
        ["席次", "第6位（{{天罡星|てんこうせい}}）"],
        ["星", "{{天雄星|てんゆうせい}}"],
        ["あだ名", "{{豹子頭|ひょうしとう}}（豹のような頭）"],
        ["出身", "{{東京|とうけい}}{{開封府|かいほうふ}}（北宋の都）"],
        ["もとの身分", "80万禁軍の{{槍棒|そうぼう}}{{教頭|きょうとう}}（武術師範）"],
        ["武器", "{{蛇矛|だぼう}}"],
        ["最期", "{{杭州|こうしゅう}}の{{六和寺|りくわじ}}で病死"],
      ],
      sections: [
        {
          title: "人物像とあだ名",
          paras: [
            "「{{豹子頭|ひょうしとう}}」は、豹のような頭、丸く見開いた目、虎のようなひげという{{林冲|りんちゅう}}の顔つきから来たあだ名です。この風貌は『三国志演義』の{{張飛|ちょうひ}}を思わせ、作中でも「{{小張飛|しょうちょうひ}}」と呼ばれ、張飛と同じ{{蛇矛|だぼう}}を振るいます。もっとも人柄は張飛とは対照的で、腕は立つものの役人として分をわきまえ、理不尽な目にあっても長く耐え続ける、慎重で{{実直|じっちょく}}な人物として描かれます。",
          ],
        },
        {
          title: "罠にかけられ、梁山泊へ",
          paras: [
            "{{林冲|りんちゅう}}の転落は、妻が{{岳廟|がくびょう}}に参詣した際に、殿帥府太尉{{高俅|こうきゅう}}の養子{{高衙内|こうがない}}に目をつけられたことから始まります。友人の{{陸謙|りくけん}}にまで裏切られて妻が危うく襲われかけたのち、{{林冲|りんちゅう}}は町で名刀を買ったところを利用され、「刀を見せよ」と呼び出されて、武器を持ち込んではならない軍の役所「{{白虎節堂|びゃっこせつどう}}」に知らずに足を踏み入れてしまいます。太尉を暗殺しに来たという罪を着せられた{{林冲|りんちゅう}}は、顔に入れ墨をされて{{滄州|そうしゅう}}へ流されることになりました。旅立つ前、彼は妻の将来を案じて離縁状を書いています。",
            "護送役人は{{高俅|こうきゅう}}側に買収されており、{{野猪林|やちょりん}}という森で{{林冲|りんちゅう}}を殺そうとしますが、ひそかに後をつけていた{{魯智深|ろちしん}}が現れて命を救いました。{{滄州|そうしゅう}}では軍の{{秣|まぐさ}}置き場の番を任されますが、雪の夜、大雪で小屋がつぶれたため近くの{{山神廟|さんじんびょう}}に身を寄せていると、追ってきた{{陸謙|りくけん}}らが秣置き場に火を放ち、焼け跡から自分の骨を拾って手柄にしようと話すのが聞こえてきます。ここに至って{{林冲|りんちゅう}}はついに怒りを爆発させ、{{陸謙|りくけん}}らを討ち取りました。この「風雪{{山神廟|さんじんびょう}}」の場面は、京劇などでも繰り返し演じられてきた名場面です。",
            "追われる身となった{{林冲|りんちゅう}}は、名士{{柴進|さいしん}}の紹介で{{梁山泊|りょうざんぱく}}に向かいますが、首領の{{王倫|おうりん}}は腕の立つ新参者を警戒し、仲間入りの条件として3日以内に人を殺して首を持ってくる「{{投名状|とうめいじょう}}」を求めました。そこで出会ったのが{{楊志|ようし}}で、2人は互角の勝負を演じます。のちに{{晁蓋|ちょうがい}}・{{呉用|ごよう}}らが逃げ込んでくると、{{林冲|りんちゅう}}は{{呉用|ごよう}}の言葉に背中を押されて{{王倫|おうりん}}を斬り、{{晁蓋|ちょうがい}}を首領に立てました。都に残した妻は、{{高衙内|こうがない}}に結婚を迫られて自ら命を絶っていたことを、{{林冲|りんちゅう}}は{{梁山泊|りょうざんぱく}}で知ることになります。",
          ],
        },
        {
          title: "最期",
          paras: [
            "{{林冲|りんちゅう}}はその後、{{梁山泊|りょうざんぱく}}の五虎将の一人として官軍との戦いで活躍します。仇の{{高俅|こうきゅう}}が{{梁山泊|りょうざんぱく}}に捕らえられたときには、招安を望む{{宋江|そうこう}}が{{高俅|こうきゅう}}を許して都へ帰したため、{{林冲|りんちゅう}}は恨みを晴らせませんでした。{{方臘|ほうろう}}の討伐を終えたのち、{{林冲|りんちゅう}}は体が{{麻痺|まひ}}する病にかかって{{杭州|こうしゅう}}の{{六和寺|りくわじ}}に残り、{{武松|ぶしょう}}の看病を受けながら、半年ほどで世を去りました（100回本・120回本）。",
          ],
        },
        {
          title: "物語の成り立ちと人気",
          paras: [
            "{{林冲|りんちゅう}}の名は、南宋末の{{龔開|きょうかい}}『{{宋江三十六人賛|そうこうさんじゅうろくにんさん}}』に「{{豹子頭|ひょうしとう}}{{林冲|りんちゅう}}」として見えます。明代には{{李開先|りかいせん}}が{{林冲|りんちゅう}}を主人公にした戯曲『{{宝剣記|ほうけんき}}』を書き、権力者に追い詰められる忠実な武人の物語は、現在でも崑劇・京劇の「{{林冲夜奔|りんちゅうやほん}}」などとして演じられています。",
          ],
        },
      ],
    },
    en: {
      name: "Lin Chong",
      nickname: "Panther Head",
      seoTitle: "Lin Chong in Water Margin: the Tragedy of the Panther Head",
      description: "Lin Chong, the Panther Head of Water Margin: an arms instructor of the imperial guard, ranked 6th of the 108, who is framed by Gao Qiu, exiled and driven to Mount Liang. From the snowy night at the Mountain Spirit Temple to his death in Hangzhou.",
      lead: "Lin Chong is one of the heroes of Mount Liang in the novel Water Margin. He holds sixth place among the 108 as the Star of Heavenly Valor, and his nickname is “Panther Head” (Baozitou). An instructor of arms in the imperial guard at the capital, he loses everything when he is framed by the powerful Gao Qiu, and flees at last to Mount Liang. The early part of the novel, in which this honest officer is driven step by step into outlawry, is among its most celebrated passages.",
      profile: [
        ["Rank", "6th (one of the 36 Heavenly Spirits)"],
        ["Star", "Star of Heavenly Valor (天雄星)"],
        ["Nickname", "Panther Head (豹子頭)"],
        ["From", "Kaifeng, the Northern Song capital"],
        ["Former life", "Arms instructor to the 800,000-strong imperial guard"],
        ["Weapon", "Serpent spear"],
        ["Fate", "Dies of illness at the Liuhe Temple in Hangzhou"],
      ],
      sections: [
        {
          title: "Character and nickname",
          paras: [
            "“Panther Head” comes from Lin Chong’s looks: a head like a panther’s, round staring eyes and a tiger’s whiskers. The description recalls Zhang Fei of the Romance of the Three Kingdoms; in the novel he is even called “Little Zhang Fei,” and he wields the same serpent spear. In temperament, though, he is Zhang Fei’s opposite: for all his skill at arms he knows his place as an officer, and he is portrayed as a careful, upright man who endures injustice for a long time before he breaks.",
          ],
        },
        {
          title: "Framed and driven to Mount Liang",
          paras: [
            "Lin Chong’s fall begins when his wife, on a visit to a shrine, catches the eye of Gao Yanei, the adopted son of Grand Marshal Gao Qiu. Even his friend Lu Qian betrays him, and his wife narrowly escapes assault. Then, after Lin Chong buys a fine sword in the street, he is summoned to show it and unwittingly walks into the White Tiger Hall, a military office where no one may bring a weapon. Charged with coming to assassinate the Grand Marshal, he is tattooed on the face and sentenced to exile in Cangzhou. Before he leaves, fearing for his wife’s future, he writes her a letter of divorce.",
            "The guards escorting him have been bribed by Gao Qiu’s men and try to kill him in Wild Boar Forest, but Lu Zhishen, who has been secretly following, appears and saves his life. In Cangzhou Lin Chong is put in charge of an army fodder depot. One snowy night, when his hut collapses under the snow and he takes shelter in a nearby Mountain Spirit Temple, he overhears Lu Qian and his accomplices, who have set the depot on fire, talking of picking his bones from the ashes to claim their reward. At last Lin Chong’s anger breaks out, and he kills them. This scene, “Wind and Snow at the Mountain Spirit Temple,” has been performed again and again in Peking opera and other forms.",
            "Now a fugitive, Lin Chong goes to Mount Liang on the recommendation of the nobleman Chai Jin, but its chief, Wang Lun, is wary of a skilled newcomer and demands a “certificate of loyalty”: to kill a man and bring back his head within three days. The man he meets is Yang Zhi, and the two fight to a draw. Later, when Chao Gai, Wu Yong and their band take refuge there, Lin Chong, spurred on by Wu Yong, kills Wang Lun and makes Chao Gai leader. Only at Mount Liang does he learn that the wife he left behind in the capital took her own life when Gao Yanei pressed her to marry him.",
          ],
        },
        {
          title: "Death",
          paras: [
            "Lin Chong goes on to distinguish himself as one of Mount Liang’s Five Tiger Generals in battle against the government armies. When his enemy Gao Qiu is captured by Mount Liang, Song Jiang, who hopes for an amnesty, pardons him and sends him back to the capital, and Lin Chong never gets his revenge. After the campaign against Fang La, he is struck by a paralyzing illness and stays behind at the Liuhe Temple in Hangzhou, where he dies about half a year later, nursed by Wu Song (100- and 120-chapter versions).",
          ],
        },
        {
          title: "Origins and popularity",
          paras: [
            "Lin Chong appears as “Panther Head Lin Chong” in the Eulogies of Song Jiang’s Thirty-Six by the late Southern Song painter Gong Kai. In the Ming, Li Kaixian wrote a play about him, The Precious Sword, and his story — the loyal soldier hounded by the powerful — is still performed today, for example in the Kunqu and Peking opera piece “Lin Chong Flees by Night.”",
          ],
        },
      ],
    },
  },
  {
    slug: "lu-zhishen",
    image: "魯智深",
    rank: 13,
    related: ["林冲", "楊志", "武松", "宋江", "方臘"],
    ja: {
      plain: "魯智深",
      name: "{{魯智深|ろちしん}}",
      nickname: "{{花和尚|かおしょう}}",
      seoTitle: "魯智深とは？『水滸伝』花和尚の名場面と大往生をわかりやすく",
      description: "『水滸伝』の好漢・魯智深（ろちしん）を解説。百八星の第13位・天孤星で、あだ名は「花和尚」。弱い者を救うために人を殺めて出家した豪傑僧で、林冲の命の恩人。拳三発で悪人を倒す場面から、方臘を捕らえ六和寺で迎えた最期まで紹介します。",
      lead: "{{魯智深|ろちしん}}は、小説『水滸伝』に登場する{{梁山泊|りょうざんぱく}}の好漢です。百八星の第13位・{{天孤星|てんこせい}}にあたり、あだ名は「{{花和尚|かおしょう}}」。もとは{{魯達|ろたつ}}という軍官でしたが、弱い者を助けるために人を殺めて出家し、酒も肉も断てない破天荒な僧として各地で暴れ回ります。乱暴でありながら義理に厚いその姿は、『水滸伝』でも屈指の人気を誇ります。",
      profile: [
        ["席次", "第13位（{{天罡星|てんこうせい}}）"],
        ["星", "{{天孤星|てんこせい}}"],
        ["あだ名", "{{花和尚|かおしょう}}（入れ墨のある坊さん）"],
        ["本名", "{{魯達|ろたつ}}"],
        ["もとの身分", "{{渭州|いしゅう}}の{{経略府|けいりゃくふ}}の{{提轄|ていかつ}}（軍官）"],
        ["武器", "鉄の{{禅杖|ぜんじょう}}、{{戒刀|かいとう}}"],
        ["最期", "{{杭州|こうしゅう}}の{{六和寺|りくわじ}}で{{坐禅|ざぜん}}を組んだまま往生する"],
      ],
      sections: [
        {
          title: "人物像とあだ名",
          paras: [
            "「{{花和尚|かおしょう}}」の「花」は、背中一面に彫られた花の入れ墨を指します。体が大きく力は人並み外れ、怒ると手がつけられない一方、困っている者を見ると放っておけず、見返りも求めずに助ける情の深さを持っています。僧になってからも酒と肉を好み、寺の決まりをことごとく破りますが、物語の終わりには最も深い悟りに至る人物として描かれるのが、{{魯智深|ろちしん}}という人物の面白さです。",
          ],
        },
        {
          title: "物語での主な活躍",
          paras: [
            "{{渭州|いしゅう}}で軍官をしていた{{魯達|ろたつ}}は、酒場で泣いていた旅芸人の娘とその父が、「{{鎮関西|ちんかんせい}}」と名乗る肉屋の{{鄭|てい}}に金をむしり取られていると知り、親子を逃がしたうえで肉屋に乗り込みます。わざと無理な注文を重ねて相手を怒らせ、拳三発を見舞ったところ、{{鄭|てい}}は死んでしまいました。追われる身となった{{魯達|ろたつ}}は、知人の世話で{{五台山|ごだいさん}}の寺に入って出家し、{{智深|ちしん}}の名を授かります。しかし酒に酔って二度も寺で大暴れしたため、寺を出されて都{{開封|かいほう}}の{{大相国寺|だいしょうこくじ}}に移されました。",
            "{{大相国寺|だいしょうこくじ}}で{{菜園|さいえん}}の番を任された{{魯智深|ろちしん}}は、嫌がらせに来たごろつきたちの前で、しだれ柳を根こそぎ引き抜いて見せ、彼らを心服させます。このとき知り合ったのが禁軍師範の{{林冲|りんちゅう}}でした。のちに{{林冲|りんちゅう}}が無実の罪で流罪になると、{{魯智深|ろちしん}}はひそかに後を追い、{{野猪林|やちょりん}}で{{林冲|りんちゅう}}を殺そうとした護送役人の前に{{禅杖|ぜんじょう}}を手に現れて命を救いました。その後は{{楊志|ようし}}・{{武松|ぶしょう}}とともに{{二竜山|にりゅうざん}}に立てこもり、やがて{{梁山泊|りょうざんぱく}}に合流します。",
          ],
        },
        {
          title: "最期",
          paras: [
            "招安を受けた{{梁山泊|りょうざんぱく}}軍が{{方臘|ほうろう}}を討伐した戦いで、山中に逃れた{{方臘|ほうろう}}を捕らえたのは{{魯智深|ろちしん}}でした。かつて{{五台山|ごだいさん}}の師{{智真長老|ちしんちょうろう}}は、彼に「夏に{{逢|あ}}いて{{擒|とら}}え、{{臘|ろう}}に遇いて執え、潮を聴きて{{円|えん}}し、信を見て{{寂|じゃく}}す」という言葉を与えていました。凱旋の途中、{{杭州|こうしゅう}}の{{六和寺|りくわじ}}に泊まった夜、{{銭塘江|せんとうこう}}の大逆流（{{潮信|ちょうしん}}）の音を聞いた{{魯智深|ろちしん}}は、この言葉の意味を悟ります。官職も望まなかった彼は、身を清めて{{坐禅|ざぜん}}を組み、そのまま静かに往生しました（100回本・120回本）。",
          ],
        },
        {
          title: "物語の成り立ちと人気",
          paras: [
            "{{魯智深|ろちしん}}は南宋末の{{龔開|きょうかい}}『{{宋江三十六人賛|そうこうさんじゅうろくにんさん}}』に「{{花和尚|かおしょう}}{{魯智深|ろちしん}}」として見え、元雑劇でも主人公を務めました。日本では、江戸時代の浮世絵師{{歌川国芳|うたがわくによし}}の「{{通俗水滸伝豪傑百八人之一個|つうぞくすいこでんごうけつひゃくはちにんのひとり}}」の連作でも、入れ墨の豪傑として迫力ある姿に描かれています。",
          ],
        },
      ],
    },
    en: {
      name: "Lu Zhishen",
      nickname: "Tattooed Monk",
      seoTitle: "Lu Zhishen in Water Margin: the Tattooed Monk",
      description: "Lu Zhishen, the Tattooed Monk of Water Margin, ranked 13th of the 108: an army officer who becomes a monk after killing a bully with three punches, saves Lin Chong in Wild Boar Forest, captures Fang La, and dies in meditation at the Liuhe Temple.",
      lead: "Lu Zhishen is one of the heroes of Mount Liang in the novel Water Margin. He holds thirteenth place among the 108 as the Star of Heavenly Solitude, and his nickname is “Tattooed Monk” (Hua Heshang). Once an army officer named Lu Da, he kills a man to save the weak and takes refuge as a monk, then storms about the country as a wild priest who cannot give up wine or meat. Rough yet fiercely loyal, he is one of the best-loved characters in the novel.",
      profile: [
        ["Rank", "13th (one of the 36 Heavenly Spirits)"],
        ["Star", "Star of Heavenly Solitude (天孤星)"],
        ["Nickname", "Tattooed Monk (花和尚)"],
        ["Original name", "Lu Da"],
        ["Former life", "Army officer (tixia) in the military commission at Weizhou"],
        ["Weapons", "Iron monk’s staff, priest’s sword"],
        ["Fate", "Dies seated in meditation at the Liuhe Temple in Hangzhou"],
      ],
      sections: [
        {
          title: "Character and nickname",
          paras: [
            "The hua (“flower”) in “Tattooed Monk” refers to the flowers tattooed all over his back. He is huge and enormously strong, and impossible to stop when angry; yet he cannot bear to see anyone in trouble and helps them without thought of reward. Even as a monk he loves wine and meat and breaks every rule of the monastery, and yet at the end of the novel he is the one who reaches the deepest enlightenment — that is what makes him such an appealing character.",
          ],
        },
        {
          title: "Main exploits",
          paras: [
            "Serving as an officer at Weizhou, Lu Da learns that a young street singer and her father, whom he finds weeping in a tavern, are being bled of money by a butcher named Zheng who calls himself “Lord of the West.” He helps the pair escape, then goes to the butcher’s shop, provokes Zheng with absurd orders, and strikes him three times with his fist — and Zheng dies. A wanted man, Lu Da is helped by an acquaintance to enter a monastery on Mount Wutai, where he becomes a monk and receives the name Zhishen. But after twice getting drunk and running riot in the monastery, he is sent away to the Great Xiangguo Temple in the capital, Kaifeng.",
            "Put in charge of the temple’s vegetable garden, he wins over a gang of hooligans who come to make trouble by pulling a weeping willow out of the ground, roots and all. It is here that he becomes friends with Lin Chong, the imperial guard instructor. When Lin Chong is later exiled on a false charge, Lu Zhishen secretly follows, and in Wild Boar Forest he appears, staff in hand, before the guards about to kill Lin Chong, and saves his life. Later he holds Twin Dragon Mountain with Yang Zhi and Wu Song, and in time they join Mount Liang.",
          ],
        },
        {
          title: "Death",
          paras: [
            "In the campaign against Fang La, fought by the Liangshan army after its amnesty, it is Lu Zhishen who captures Fang La when he flees into the mountains. Long before, his master on Mount Wutai, the abbot Zhizhen, had given him a riddle: “Meeting Xia, seize; meeting La, capture; hearing the tide, be complete; seeing the sign, be still.” On the way home, staying a night at the Liuhe Temple in Hangzhou, Lu Zhishen hears the roar of the Qiantang River’s tidal bore and understands the meaning of these words. Wanting no office, he bathes, sits down in meditation and quietly passes away (100- and 120-chapter versions).",
          ],
        },
        {
          title: "Origins and popularity",
          paras: [
            "Lu Zhishen appears as “Tattooed Monk Lu Zhishen” in the Eulogies of Song Jiang’s Thirty-Six by the late Southern Song painter Gong Kai, and he was the hero of Yuan-dynasty plays. In Japan, the Edo-period print artist Utagawa Kuniyoshi portrayed him as a tattooed giant in his celebrated series of prints of the 108 heroes of Water Margin.",
          ],
        },
      ],
    },
  },
  {
    slug: "wu-song",
    image: "武松",
    rank: 14,
    related: ["宋江", "魯智深", "楊志", "林冲", "李逵"],
    ja: {
      plain: "武松",
      name: "{{武松|ぶしょう}}",
      nickname: "{{行者|ぎょうじゃ}}",
      seoTitle: "武松とは？『水滸伝』虎退治の英雄と兄の仇討ちをわかりやすく",
      description: "『水滸伝』の好漢・武松（ぶしょう）を解説。百八星の第14位・天傷星で、あだ名は「行者」。景陽岡で素手で虎を打ち殺し、兄を毒殺した潘金蓮と西門慶に仇討ちを果たした。『金瓶梅』を生んだ物語から、六和寺で迎えた最期まで紹介します。",
      lead: "{{武松|ぶしょう}}は、小説『水滸伝』に登場する{{梁山泊|りょうざんぱく}}の好漢です。百八星の第14位・{{天傷星|てんしょうせい}}にあたり、あだ名は「{{行者|ぎょうじゃ}}」。{{景陽岡|けいようこう}}で人食い虎を素手で打ち殺した英雄として知られ、兄の仇討ちから始まる波乱の物語は、「武十回」と呼ばれるほど長く{{詳|くわ}}しく語られます。",
      profile: [
        ["席次", "第14位（{{天罡星|てんこうせい}}）"],
        ["星", "{{天傷星|てんしょうせい}}"],
        ["あだ名", "{{行者|ぎょうじゃ}}（修行者の姿から）"],
        ["出身", "{{清河|せいが}}県"],
        ["もとの身分", "{{陽穀|ようこく}}県の{{都頭|ととう}}（捕り手の長）"],
        ["武器", "2本の{{戒刀|かいとう}}"],
        ["最期", "左腕を失って{{六和寺|りくわじ}}で出家し、80歳で天寿を全うする"],
      ],
      sections: [
        {
          title: "人物像とあだ名",
          paras: [
            "{{武松|ぶしょう}}は大柄で力が強く、酒を飲めば飲むほど力が出るという豪傑です。兄思いで筋の通らないことを嫌い、恩を受ければ命がけで返す一方、敵と見なした相手には容赦がありません。あだ名の「{{行者|ぎょうじゃ}}」は、髪を下ろさずに仏道の修行をする者のことで、のちに追われる身となった{{武松|ぶしょう}}が、修行者に変装して逃げたことから付けられました。",
          ],
        },
        {
          title: "虎退治と兄の仇討ち",
          paras: [
            "故郷の兄を訪ねる旅の途中、{{武松|ぶしょう}}は{{景陽岡|けいようこう}}のふもとの酒屋で、「三杯飲んだら峠を越えられない」と言われる強い酒を18杯も飲み干し、人食い虎が出るという忠告も聞かずに峠へ向かいます。現れた虎の一撃をかわし、とうとう拳で殴り殺してしまったこの話は、中国で最もよく知られた英雄の逸話の一つです。手柄を認められた{{武松|ぶしょう}}は{{陽穀|ようこく}}県の{{都頭|ととう}}に取り立てられ、そこで背の低い兄{{武大|ぶだい}}と再会しました。",
            "ところが、兄の妻{{潘金蓮|はんきんれん}}は{{武松|ぶしょう}}に言い寄って拒まれ、{{武松|ぶしょう}}が役目で都へ出ている間に、金持ちの{{西門慶|せいもんけい}}と通じてしまいます。二人は茶店の{{王婆|おうば}}の入れ知恵で{{武大|ぶだい}}を毒殺しました。帰ってきた{{武松|ぶしょう}}は証拠を集めて役所に訴えますが取り上げられず、近所の人々を証人に立てて{{潘金蓮|はんきんれん}}を討ち、さらに酒楼にいた{{西門慶|せいもんけい}}も討ち取って自首します。この仇討ちの部分をふくらませて書かれたのが、明代の長編小説『{{金瓶梅|きんぺいばい}}』です。",
            "流罪となった{{武松|ぶしょう}}は、{{孟州|もうしゅう}}で世話になった{{施恩|しおん}}のために、酒場「{{快活林|かいかつりん}}」を奪った{{蒋門神|しょうもんしん}}を酔ったまま打ちのめします。しかしその報復として役人の{{張都監|ちょうとかん}}に盗みの罪を着せられ、護送の途中で殺されそうになると、引き返して{{張都監|ちょうとかん}}の屋敷の{{鴛鴦楼|えんおうろう}}に乗り込み、一家もろとも斬り殺しました。壁には血で「人を殺したのは虎を打った{{武松|ぶしょう}}なり」と書き残したといいます。その後、修行者に変装して逃れ、{{魯智深|ろちしん}}・{{楊志|ようし}}の{{二竜山|にりゅうざん}}を経て{{梁山泊|りょうざんぱく}}に加わりました。",
          ],
        },
        {
          title: "最期",
          paras: [
            "{{武松|ぶしょう}}は朝廷への帰順（招安）に強く反対した一人でしたが、{{宋江|そうこう}}に従って{{方臘|ほうろう}}の討伐に加わります。その戦いで敵の妖術使いに斬りつけられて左腕を失い、戦が終わると都へは戻らず、{{杭州|こうしゅう}}の{{六和寺|りくわじ}}で出家しました。病に倒れた{{林冲|りんちゅう}}を最期まで看取り、自身は80歳まで生きて天寿を全うします（100回本・120回本）。好漢たちの多くが非業の死を遂げるなかで、穏やかな最期を迎えた数少ない一人です。",
          ],
        },
        {
          title: "物語の成り立ちと人気",
          paras: [
            "{{武松|ぶしょう}}は南宋末の{{龔開|きょうかい}}『{{宋江三十六人賛|そうこうさんじゅうろくにんさん}}』に「{{行者|ぎょうじゃ}}{{武松|ぶしょう}}」として見えます。虎退治の物語は講談の人気演目で、現在も中国の講談（{{評話|ひょうわ}}）や京劇でよく演じられます。{{杭州|こうしゅう}}の{{西湖|せいこ}}のほとりには「{{武松|ぶしょう}}の墓」とされるものも残っています。",
          ],
        },
      ],
    },
    en: {
      name: "Wu Song",
      nickname: "The Pilgrim",
      seoTitle: "Wu Song in Water Margin: the Tiger Slayer and His Revenge",
      description: "Wu Song, the Pilgrim of Water Margin, ranked 14th of the 108: the hero who kills a tiger with his bare hands on Jingyang Ridge and avenges his brother, poisoned by Pan Jinlian and Ximen Qing — the story that gave rise to The Plum in the Golden Vase.",
      lead: "Wu Song is one of the heroes of Mount Liang in the novel Water Margin. He holds fourteenth place among the 108 as the Star of Heavenly Injury, and his nickname is “The Pilgrim” (Xingzhe). Famous as the man who killed a man-eating tiger with his bare hands on Jingyang Ridge, he has a long and eventful story, beginning with the revenge for his brother, told at such length that it is known as “Wu Song’s ten chapters.”",
      profile: [
        ["Rank", "14th (one of the 36 Heavenly Spirits)"],
        ["Star", "Star of Heavenly Injury (天傷星)"],
        ["Nickname", "The Pilgrim (行者)"],
        ["From", "Qinghe county"],
        ["Former life", "Chief constable of Yanggu county"],
        ["Weapons", "A pair of priest’s swords"],
        ["Fate", "Loses his left arm, becomes a monk at the Liuhe Temple and lives to eighty"],
      ],
      sections: [
        {
          title: "Character and nickname",
          paras: [
            "Wu Song is a big, powerful man who grows stronger the more wine he drinks. Devoted to his brother and intolerant of injustice, he repays any kindness at the risk of his life — and shows no mercy to anyone he counts as an enemy. His nickname, “The Pilgrim,” refers to a Buddhist ascetic who practises without being fully ordained: as a fugitive, Wu Song escapes disguised as one.",
          ],
        },
        {
          title: "The tiger and the revenge for his brother",
          paras: [
            "On his way home to visit his brother, Wu Song stops at a tavern at the foot of Jingyang Ridge and drinks eighteen bowls of a wine so strong that “after three bowls you cannot cross the ridge,” then sets off over the pass, ignoring warnings of a man-eating tiger. He dodges the tiger’s attack and at last beats it to death with his fists — one of the best-known heroic tales in China. In reward he is made chief constable of Yanggu county, where he is reunited with his short elder brother, Wu Dalang.",
            "But his brother’s wife, Pan Jinlian, makes advances to Wu Song and is rebuffed, and while he is away in the capital on official business she begins an affair with the rich Ximen Qing. On the advice of the teahouse keeper Granny Wang, the two poison Wu Dalang. Wu Song returns, gathers evidence and goes to the magistrate, but is turned away; so he calls the neighbors as witnesses, kills Pan Jinlian, then kills Ximen Qing in a tavern and gives himself up. This part of the story was expanded into the Ming novel The Plum in the Golden Vase (Jin Ping Mei).",
            "Exiled to Mengzhou, Wu Song repays the kindness of his protector Shi En by drunkenly thrashing Jiang the Door God, who has seized Shi En’s tavern at Kuaihuolin. In revenge the official Zhang Mengfang frames him for theft, and when the guards try to kill him on the road, Wu Song turns back, storms the Mandarin Duck Tower in Zhang’s mansion, and kills him and his household. On the wall he writes in blood: “The killer is Wu Song, who beat the tiger.” Escaping in the disguise of a pilgrim, he joins Lu Zhishen and Yang Zhi on Twin Dragon Mountain and then Mount Liang.",
          ],
        },
        {
          title: "Death",
          paras: [
            "Wu Song is one of those who fiercely oppose submitting to the court, but he follows Song Jiang on the campaign against Fang La. In the fighting he loses his left arm to an enemy sorcerer’s blade, and when the war is over he does not return to the capital but becomes a monk at the Liuhe Temple in Hangzhou. He nurses the stricken Lin Chong to the end, and lives himself to the age of eighty (100- and 120-chapter versions) — one of the few heroes to die a peaceful death when so many meet violent ends.",
          ],
        },
        {
          title: "Origins and popularity",
          paras: [
            "Wu Song appears as “Pilgrim Wu Song” in the Eulogies of Song Jiang’s Thirty-Six by the late Southern Song painter Gong Kai. The tiger story was a favorite of the storytellers and is still often performed in Chinese storytelling and Peking opera, and a “Tomb of Wu Song” stands beside West Lake in Hangzhou.",
          ],
        },
      ],
    },
  },
  {
    slug: "yang-zhi",
    image: "楊志",
    rank: 17,
    related: ["呉用", "林冲", "魯智深", "武松", "高俅"],
    ja: {
      plain: "楊志",
      name: "{{楊志|ようし}}",
      nickname: "{{青面獣|せいめんじゅう}}",
      seoTitle: "楊志とは？『水滸伝』青面獣と楊家将の関係・生辰綱の悲劇",
      description: "『水滸伝』の好漢・楊志（ようし）を解説。百八星の第17位・天暗星で、あだ名は「青面獣」。楊家将の楊業の子孫という名門の武官が、宝刀を売る羽目になり、生辰綱の護送に失敗して梁山泊に加わるまでの不運続きの物語と最期を紹介します。",
      lead: "{{楊志|ようし}}は、小説『水滸伝』に登場する{{梁山泊|りょうざんぱく}}の好漢です。百八星の第17位・{{天暗星|てんあんせい}}にあたり、あだ名は「{{青面獣|せいめんじゅう}}」。{{楊家将|ようかしょう}}で知られる名将{{楊業|ようぎょう}}の子孫という名門の武官で、家名を立て直そうと努めながら、不運が重なって{{盗賊|とうぞく}}の仲間入りをすることになります。",
      profile: [
        ["席次", "第17位（{{天罡星|てんこうせい}}）"],
        ["星", "{{天暗星|てんあんせい}}"],
        ["あだ名", "{{青面獣|せいめんじゅう}}（顔の青あざから）"],
        ["家柄", "{{楊家将|ようかしょう}}の{{楊業|ようぎょう}}（{{楊令公|ようれいこう}}）の子孫とされる"],
        ["もとの身分", "{{殿司制使|でんしせいし}}（武官）、のち大名府の{{提轄|ていかつ}}"],
        ["得意", "{{槍|やり}}・刀・弓馬"],
        ["最期", "{{方臘|ほうろう}}討伐の途中、{{丹徒|たんと}}県で病死"],
      ],
      sections: [
        {
          title: "人物像とあだ名",
          paras: [
            "「{{青面獣|せいめんじゅう}}」は、顔に大きな青あざがあることから付いたあだ名です。{{楊志|ようし}}は「三代続いた武門の家に生まれ、{{楊令公|ようれいこう}}（{{楊業|ようぎょう}}）の孫にあたる」と名乗っており、{{北宋|ほくそう}}を守った名将の家の{{末裔|まつえい}}が、{{没落|ぼつらく}}して{{盗賊|とうぞく}}になるという点に物語の皮肉があります。武芸は一流で、{{林冲|りんちゅう}}とも互角に戦うほどですが、家名へのこだわりと気位の高さが、かえって彼を追い詰めていきます。",
          ],
        },
        {
          title: "不運続きの前半生",
          paras: [
            "{{楊志|ようし}}は、{{徽宗|きそう}}の庭園のための石を運ぶ「{{花石綱|かせきこう}}」の護送を命じられますが、{{黄河|こうが}}で船が転覆して石を失い、逃亡します。のちに許されて、財産をはたいて元の官職に戻ろうとしますが、太尉{{高俅|こうきゅう}}に門前払いされてしまいました。途中で{{梁山泊|りょうざんぱく}}の近くを通ったときには{{林冲|りんちゅう}}と一騎打ちを演じ、首領{{王倫|おうりん}}に仲間入りを誘われましたが、官職への望みを捨てられずに断っています。",
            "路銀も尽きた{{楊志|ようし}}は、先祖伝来の宝刀を都の橋のたもとで売りに出しますが、からんできたごろつきの{{牛二|ぎゅうじ}}を斬ってしまい、流罪となって{{北京|ほっけい}}大名府に送られました。そこで{{梁中書|りょうちゅうしょ}}に武芸を認められて取り立てられますが、任されたのが、宰相{{蔡京|さいけい}}への誕生祝いの財宝「{{生辰綱|せいしんこう}}」の護送です。{{楊志|ようし}}は盗賊を警戒して人夫たちを厳しく急がせますが、かえって一行の不満を招き、{{黄泥岡|こうでいこう}}で{{呉用|ごよう}}・{{晁蓋|ちょうがい}}らの策略にかかって、しびれ薬入りの酒で財宝を奪われてしまいます。",
            "二度も任務に失敗して帰る場所を失った{{楊志|ようし}}は、{{林冲|りんちゅう}}の弟子{{曹正|そうせい}}の助けで{{魯智深|ろちしん}}と知り合い、二人で{{二竜山|にりゅうざん}}を奪って立てこもります。のちに{{武松|ぶしょう}}も加わり、三人はそろって{{梁山泊|りょうざんぱく}}に合流しました。",
          ],
        },
        {
          title: "最期",
          paras: [
            "招安後、{{楊志|ようし}}は{{梁山泊|りょうざんぱく}}軍の騎兵の将として{{遼|りょう}}との戦いなどに加わりますが、{{方臘|ほうろう}}の討伐に向かう途中で病にかかり、{{丹徒|たんと}}県（現在の江蘇省鎮江市）に残されて、そのまま世を去りました（100回本・120回本）。",
          ],
        },
        {
          title: "物語の成り立ちと人気",
          paras: [
            "{{楊志|ようし}}は南宋末の{{龔開|きょうかい}}『{{宋江三十六人賛|そうこうさんじゅうろくにんさん}}』に「{{青面獣|せいめんじゅう}}{{楊志|ようし}}」として見え、元代の『{{大宋宣和遺事|だいそうせんないじ}}』にも、花石綱の護送役だった{{楊志|ようし}}が、宝刀を売ろうとして人を殺める話がすでに書かれています。{{楊志|ようし}}の物語は、{{水滸伝|すいこでん}}のなかでも特に古い形を残した部分の一つと考えられています。",
          ],
        },
      ],
    },
    en: {
      name: "Yang Zhi",
      nickname: "Blue-Faced Beast",
      seoTitle: "Yang Zhi in Water Margin: the Blue-Faced Beast of the Yang Family",
      description: "Yang Zhi, the Blue-Faced Beast of Water Margin, ranked 17th of the 108: a descendant of the Yang family generals whose run of bad luck — the lost rock convoy, the sale of his ancestral sword, the stolen birthday gifts — drives him to join Mount Liang.",
      lead: "Yang Zhi is one of the heroes of Mount Liang in the novel Water Margin. He holds seventeenth place among the 108 as the Star of Heavenly Darkness, and his nickname is “Blue-Faced Beast” (Qingmianshou). An officer of a distinguished line said to descend from Yang Ye, the famous general of the Yang family, he struggles to restore his family’s name, only to be driven by one misfortune after another into the ranks of the outlaws.",
      profile: [
        ["Rank", "17th (one of the 36 Heavenly Spirits)"],
        ["Star", "Star of Heavenly Darkness (天暗星)"],
        ["Nickname", "Blue-Faced Beast (青面獣)"],
        ["Family", "Said to descend from Yang Ye (Lord Yang) of the Yang family generals"],
        ["Former life", "Palace commissioner (a military officer), later an officer at Daming"],
        ["Skills", "Spear, sword, archery and horsemanship"],
        ["Fate", "Dies of illness at Dantu county during the campaign against Fang La"],
      ],
      sections: [
        {
          title: "Character and nickname",
          paras: [
            "“Blue-Faced Beast” comes from a large blue birthmark on his face. Yang Zhi introduces himself as “born of three generations of a military family, a grandson of Lord Yang (Yang Ye),” and there is irony in the novel’s picture of a descendant of the great general who defended the Northern Song sinking into banditry. His skill at arms is first-rate — he fights Lin Chong to a draw — but his pride in his family name and his haughty temper only drive him further into trouble.",
          ],
        },
        {
          title: "A run of bad luck",
          paras: [
            "Yang Zhi is ordered to escort a convoy of the Flower and Rock Network, carrying stones for Huizong’s gardens, but his boat capsizes on the Yellow River, the stone is lost, and he flees. Later pardoned, he spends all he has trying to buy back his old office, only to be turned away by Grand Marshal Gao Qiu. Passing near Mount Liang on his way, he fights Lin Chong in single combat and is invited to join by the chief, Wang Lun, but refuses, unable to give up hope of office.",
            "With his money gone, Yang Zhi offers his ancestral sword for sale at a bridge in the capital, but kills Niu Er, a thug who picks a quarrel with him, and is exiled to Daming. There the governor, Liang Shijie, recognizes his skill and promotes him, and gives him the task of escorting the “birthday gifts,” a fortune in treasure for the birthday of the chief minister Cai Jing. Wary of bandits, Yang Zhi drives the porters hard, which only breeds resentment, and on Yellow Mud Ridge he falls for the stratagem of Wu Yong and Chao Gai, who rob the convoy with drugged wine.",
            "Having failed in his duty twice and with nowhere left to go, Yang Zhi is introduced to Lu Zhishen through Cao Zheng, a pupil of Lin Chong, and the two seize Twin Dragon Mountain and hold it. Wu Song joins them later, and in time all three join Mount Liang.",
          ],
        },
        {
          title: "Death",
          paras: [
            "After the amnesty Yang Zhi serves as a cavalry commander in the Liangshan army in the war against the Liao and other campaigns, but on the way to fight Fang La he falls ill, is left behind at Dantu county (in present-day Zhenjiang, Jiangsu), and dies there (100- and 120-chapter versions).",
          ],
        },
        {
          title: "Origins and popularity",
          paras: [
            "Yang Zhi appears as “Blue-Faced Beast Yang Zhi” in the Eulogies of Song Jiang’s Thirty-Six by the late Southern Song painter Gong Kai, and the Yuan-era Old Incidents of the Xuanhe Era already tells how Yang Zhi, an escort of the rock convoys, killed a man while trying to sell his sword. His story is thought to be one of the parts of Water Margin that preserve an especially old form.",
          ],
        },
      ],
    },
  },
  {
    slug: "li-kui",
    image: "李逵",
    rank: 22,
    related: ["宋江", "呉用", "燕青", "武松", "林冲"],
    ja: {
      plain: "李逵",
      name: "{{李逵|りき}}",
      nickname: "{{黒旋風|こくせんぷう}}",
      seoTitle: "李逵とは？『水滸伝』黒旋風の暴れぶりと宋江との最期",
      description: "『水滸伝』の好漢・李逵（りき）を解説。百八星の第22位・天殺星で、あだ名は「黒旋風」。二丁の板斧をふるう乱暴者だが、宋江を兄と慕い続けた物語随一の人気者。母を虎に殺された話や偽李逵の話から、宋江とともに迎えた最期まで紹介します。",
      lead: "{{李逵|りき}}は、小説『水滸伝』に登場する{{梁山泊|りょうざんぱく}}の好漢です。百八星の第22位・{{天殺星|てんさつせい}}にあたり、あだ名は「{{黒旋風|こくせんぷう}}」。二丁の{{板斧|はんぷ}}（大きな斧）を振り回して敵味方の区別なく暴れ回る乱暴者ですが、{{宋江|そうこう}}を兄と慕って一途に従い続け、その裏表のない性格で物語随一の人気を集めています。",
      profile: [
        ["席次", "第22位（{{天罡星|てんこうせい}}）"],
        ["星", "{{天殺星|てんさつせい}}"],
        ["あだ名", "{{黒旋風|こくせんぷう}}（黒いつむじ風）"],
        ["幼名", "{{鉄牛|てつぎゅう}}"],
        ["出身", "{{沂州|ぎしゅう}}{{沂水|ぎすい}}県"],
        ["もとの身分", "{{江州|こうしゅう}}の牢役人"],
        ["武器", "2丁の{{板斧|はんぷ}}"],
        ["最期", "{{宋江|そうこう}}に毒酒を飲まされ、その墓のそばに葬られる"],
      ],
      sections: [
        {
          title: "人物像とあだ名",
          paras: [
            "{{李逵|りき}}は色黒でいかつい体つきの大男で、つむじ風のように敵陣へ突っ込んでいく暴れぶりから「{{黒旋風|こくせんぷう}}」と呼ばれます。気が短く、酒と{{博打|ばくち}}が好きで、考えるより先に体が動く子どものような人物です。一方で、心から慕う{{宋江|そうこう}}の言うことだけはよく聞き、母親を背負って山を越えようとするなど、情の深い一面も持っています。",
          ],
        },
        {
          title: "物語での主な活躍",
          paras: [
            "故郷で人を殺めて逃げた{{李逵|りき}}は、{{江州|こうしゅう}}で牢役人をしていたときに、流罪となって来た{{宋江|そうこう}}と出会い、その気前のよさにすっかり心酔します。のちに{{宋江|そうこう}}が反逆の詩を書いた罪で処刑されそうになると、{{李逵|りき}}は刑場を見下ろす建物の屋根から裸で飛び降り、二丁の斧で役人や兵士を次々と斬り倒して、{{梁山泊|りょうざんぱく}}の仲間とともに{{宋江|そうこう}}を救い出しました。",
            "{{梁山泊|りょうざんぱく}}に入った{{李逵|りき}}は、故郷の母を迎えに行きます。その途中、自分の名をかたって追いはぎをしていた偽者「{{李鬼|りき}}」に出くわし、いったんは命乞いを聞き入れて許してやりますが、だまされていたと知って結局斬ってしまいます。そして目の見えない母を背負って{{沂嶺|ぎれい}}を越える途中、水をくみに行ったわずかな間に、母は虎に食い殺されてしまいました。怒り狂った{{李逵|りき}}は、虎の親子4頭を次々と仕留めます。",
            "また、{{宋江|そうこう}}が村の娘をさらったという話を信じ込んだ{{李逵|りき}}は、{{梁山泊|りょうざんぱく}}の「{{替天行道|たいてんこうどう}}」の旗を切り倒して{{宋江|そうこう}}に詰め寄りますが、実は{{宋江|そうこう}}の名をかたる偽者の仕業でした。{{李逵|りき}}は{{荊|いばら}}を背負って詫び、自分の手で犯人を討ち取ります。朝廷の使者が招安の詔書を読み上げたときには、内容に怒って詔書を破り捨て、使者を殴りつけたこともありました。",
          ],
        },
        {
          title: "最期",
          paras: [
            "{{方臘|ほうろう}}の討伐を終えたのち、{{宋江|そうこう}}は奸臣から毒入りの酒を賜ります。死を覚悟した{{宋江|そうこう}}は、自分の死後に{{李逵|りき}}が反乱を起こして{{梁山泊|りょうざんぱく}}の忠義の名を汚すことを恐れ、{{李逵|りき}}を呼び寄せて同じ毒酒を飲ませました。わけを打ち明けられた{{李逵|りき}}は、「生きているときは兄貴に仕え、死んでも兄貴の部下の小鬼でいい」と涙を流して受け入れ、遺言どおり{{宋江|そうこう}}の墓のそばに葬られました（100回本・120回本）。",
          ],
        },
        {
          title: "物語の成り立ちと人気",
          paras: [
            "{{李逵|りき}}は南宋末の{{龔開|きょうかい}}『{{宋江三十六人賛|そうこうさんじゅうろくにんさん}}』に「{{黒旋風|こくせんぷう}}{{李逵|りき}}」として見え、元雑劇では最も多くの作品で主役を務めた好漢でした。旗を切り倒して{{荊|いばら}}を背負って詫びる話は、元の{{康進之|こうしんし}}の雑劇『{{李逵負荊|りきふけい}}』としてすでに知られており、のちに小説に取り込まれたと考えられています。",
          ],
        },
      ],
    },
    en: {
      name: "Li Kui",
      nickname: "Black Whirlwind",
      seoTitle: "Li Kui in Water Margin: the Black Whirlwind",
      description: "Li Kui, the Black Whirlwind of Water Margin, ranked 22nd of the 108: the wild axe-wielding hero devoted to Song Jiang. The rescue at the Jiangzhou execution ground, the fake Li Kui, the tigers that killed his mother, and his death beside Song Jiang.",
      lead: "Li Kui is one of the heroes of Mount Liang in the novel Water Margin. He holds twenty-second place among the 108 as the Star of Heavenly Killer, and his nickname is “Black Whirlwind” (Heixuanfeng). Swinging a pair of great axes, he rampages through friend and foe alike — yet he follows Song Jiang with single-minded devotion as his elder brother, and his utter lack of guile has made him the best-loved character in the novel.",
      profile: [
        ["Rank", "22nd (one of the 36 Heavenly Spirits)"],
        ["Star", "Star of Heavenly Killer (天殺星)"],
        ["Nickname", "Black Whirlwind (黒旋風)"],
        ["Childhood name", "Iron Ox"],
        ["From", "Yishui county, Yizhou"],
        ["Former life", "Jailer at Jiangzhou"],
        ["Weapons", "A pair of broad axes"],
        ["Fate", "Given poisoned wine by Song Jiang, he is buried beside his grave"],
      ],
      sections: [
        {
          title: "Character and nickname",
          paras: [
            "Li Kui is a dark-skinned, hulking giant, called “Black Whirlwind” for the way he storms into the enemy ranks like a whirlwind. Short-tempered and fond of wine and gambling, he acts before he thinks, like a child. Yet he listens to Song Jiang, whom he loves with all his heart, and he has a tender side too — as when he tries to carry his mother on his back across the mountains.",
          ],
        },
        {
          title: "Main exploits",
          paras: [
            "Having fled his home after killing a man, Li Kui is working as a jailer in Jiangzhou when he meets Song Jiang, newly exiled there, and is won over completely by his generosity. When Song Jiang is about to be executed for writing a seditious poem, Li Kui leaps naked from a rooftop overlooking the execution ground, cuts down officials and soldiers one after another with his two axes, and rescues Song Jiang together with the Mount Liang band.",
            "After joining Mount Liang, Li Kui goes home to fetch his mother. On the way he runs into Li Gui, an impostor robbing travelers in his name; at first he spares the man’s life when he begs for mercy, but on learning that he has been tricked he kills him after all. Then, while he is carrying his blind mother over the Yi Ridge, she is devoured by tigers in the few moments he is away fetching water. Mad with rage, Li Kui kills four tigers — the whole family — one after another.",
            "On another occasion, convinced by a story that Song Jiang has abducted a village girl, Li Kui chops down Mount Liang’s banner of “Carry out the Way on Heaven’s behalf” and confronts him — but it turns out to be the work of impostors using Song Jiang’s name. Li Kui begs forgiveness with a bundle of thorns on his back, and kills the culprits with his own hands. And when an imperial envoy reads out the edict of amnesty, Li Kui, enraged by its wording, tears it up and beats the envoy.",
          ],
        },
        {
          title: "Death",
          paras: [
            "After the campaign against Fang La, Song Jiang is sent poisoned wine by treacherous ministers. Knowing he will die, and afraid that Li Kui will rebel after his death and stain Mount Liang’s name for loyalty, Song Jiang summons Li Kui and gives him the same poisoned wine. When Song Jiang tells him why, Li Kui weeps and accepts it: “In life I served you, brother, and in death I’ll gladly be a little ghost under your command.” As he asks, he is buried beside Song Jiang’s grave (100- and 120-chapter versions).",
          ],
        },
        {
          title: "Origins and popularity",
          paras: [
            "Li Kui appears as “Black Whirlwind Li Kui” in the Eulogies of Song Jiang’s Thirty-Six by the late Southern Song painter Gong Kai, and he was the hero of more Yuan plays than any other Water Margin character. The story of the felled banner and the bundle of thorns was already known in the Yuan as Kang Jinzhi’s play Li Kui Carries Thorns, and is thought to have been taken into the novel later.",
          ],
        },
      ],
    },
  },
  {
    slug: "yan-qing",
    image: "燕青",
    rank: 36,
    related: ["宋江", "李逵", "呉用", "徽宗"],
    ja: {
      plain: "燕青",
      name: "{{燕青|えんせい}}",
      nickname: "{{浪子|ろうし}}",
      seoTitle: "燕青とは？『水滸伝』浪子燕青の多芸と李師師・招安での活躍",
      description: "『水滸伝』の好漢・燕青（えんせい）を解説。百八星の第36位・天巧星で、あだ名は「浪子」。盧俊義に仕える美青年で、弩・相撲・歌舞音曲に通じた多芸の人。泰山での相撲や李師師を通じた招安の工作、戦いの後に姿を消した最期まで紹介します。",
      lead: "{{燕青|えんせい}}は、小説『水滸伝』に登場する{{梁山泊|りょうざんぱく}}の好漢です。百八星の第36位・{{天巧星|てんこうせい}}にあたり、天罡星36人の最後の一人です。あだ名は「{{浪子|ろうし}}」。主人{{盧俊義|ろしゅんぎ}}に忠実に仕える美青年で、武芸だけでなく歌や楽器、各地の言葉にまで通じた多芸の人として描かれます。",
      profile: [
        ["席次", "第36位（{{天罡星|てんこうせい}}）"],
        ["星", "{{天巧星|てんこうせい}}"],
        ["あだ名", "{{浪子|ろうし}}（粋な遊び人）"],
        ["出身", "{{北京|ほっけい}}{{大名府|たいめいふ}}"],
        ["もとの身分", "{{盧俊義|ろしゅんぎ}}の家に育てられた孤児で、その家僕"],
        ["得意", "{{弩|いしゆみ}}、相撲、歌・楽器、各地の方言"],
        ["最期", "戦いの後、ひとり姿を消して行方知れずとなる"],
      ],
      sections: [
        {
          title: "人物像とあだ名",
          paras: [
            "{{燕青|えんせい}}は幼くして両親を亡くし、大名府の富豪{{盧俊義|ろしゅんぎ}}の家で育てられました。色白の体には名人が彫った見事な入れ墨があり、笛や歌、踊りにすぐれ、各地の方言や商人の隠語まで使いこなします。「{{浪子|ろうし}}」は、遊び慣れた粋な若者という意味です。腕っぷしも強く、相撲の名手であるうえ、短い矢を放つ{{弩|いしゆみ}}を撃てば必ず当たるといわれました。何より主人への忠義が厚く、華やかな見た目の内に芯の強さを秘めた人物です。",
          ],
        },
        {
          title: "物語での主な活躍",
          paras: [
            "{{呉用|ごよう}}の計略で{{盧俊義|ろしゅんぎ}}が謀反の疑いをかけられると、番頭の{{李固|りこ}}と{{盧俊義|ろしゅんぎ}}の妻は主人を役所に売り渡し、{{燕青|えんせい}}は屋敷を追い出されます。それでも{{燕青|えんせい}}は主人を見捨てず、流罪となった{{盧俊義|ろしゅんぎ}}を護送役人が森の中で殺そうとしたとき、木の上から{{弩|いしゆみ}}で役人を射倒して主人を救いました。",
            "{{梁山泊|りょうざんぱく}}に入ってからは、その多芸さで独特の活躍を見せます。{{泰山|たいざん}}の祭りで行われた相撲大会では、無敗を誇る大男{{任原|じんげん}}を身軽な技で投げ飛ばして優勝しました。さらに、{{徽宗|きそう}}の寵愛を受けていた都の名妓{{李師師|りしし}}に近づき、その取り持ちで{{徽宗|きそう}}に直接会って、{{梁山泊|りょうざんぱく}}の好漢たちが忠義の者であることを訴えます。この働きが、朝廷による招安の実現につながりました。",
          ],
        },
        {
          title: "最期",
          paras: [
            "{{方臘|ほうろう}}の討伐を終えて都へ凱旋する途中、{{燕青|えんせい}}は、手柄を立てた者がやがて{{疎|うと}}まれて殺される世の常を説き、{{盧俊義|ろしゅんぎ}}に身を引くよう勧めました。しかし{{盧俊義|ろしゅんぎ}}が聞き入れなかったため、{{宋江|そうこう}}に宛てた手紙を残して、ひとり姿を消します。その後の行方は誰も知りませんでした（100回本・120回本）。都に戻った{{盧俊義|ろしゅんぎ}}が奸臣に毒を盛られて死んだことを思えば、{{燕青|えんせい}}は好漢のなかで最も先を見通していた一人だったといえます。",
          ],
        },
        {
          title: "物語の成り立ちと人気",
          paras: [
            "{{燕青|えんせい}}は南宋末の{{龔開|きょうかい}}『{{宋江三十六人賛|そうこうさんじゅうろくにんさん}}』に「{{浪子|ろうし}}{{燕青|えんせい}}」として見え、元雑劇にも『{{燕青博魚|えんせいはくぎょ}}』などの主役を務めた作品があります。日本でも、入れ墨の美青年という姿が江戸時代の浮世絵師に好んで描かれ、{{水滸伝|すいこでん}}を下敷きにした小説や漫画でも人気の高い人物です。",
          ],
        },
      ],
    },
    en: {
      name: "Yan Qing",
      nickname: "The Prodigy",
      seoTitle: "Yan Qing in Water Margin: the Prodigy of Many Talents",
      description: "Yan Qing, the Prodigy of Water Margin, ranked 36th of the 108: Lu Junyi’s loyal and handsome young servant, a master of the crossbow, wrestling and music, who wins the wrestling contest at Mount Tai, reaches the emperor through Li Shishi, and vanishes after the war.",
      lead: "Yan Qing is one of the heroes of Mount Liang in the novel Water Margin. He holds thirty-sixth place among the 108 as the Star of Heavenly Cleverness — the last of the 36 Heavenly Spirits — and his nickname is “The Prodigy” (Langzi, literally “the playboy”). A handsome young man who serves his master Lu Junyi with unswerving loyalty, he is portrayed as a man of many talents, at home not only with arms but with song, music and the dialects of every region.",
      profile: [
        ["Rank", "36th (the last of the 36 Heavenly Spirits)"],
        ["Star", "Star of Heavenly Cleverness (天巧星)"],
        ["Nickname", "The Prodigy (浪子)"],
        ["From", "Daming, the Northern Capital"],
        ["Former life", "An orphan raised in Lu Junyi’s household, and his servant"],
        ["Skills", "Crossbow, wrestling, song and music, regional dialects"],
        ["Fate", "Vanishes alone after the war; his whereabouts are never known"],
      ],
      sections: [
        {
          title: "Character and nickname",
          paras: [
            "Yan Qing lost his parents as a child and was raised in the household of Lu Junyi, a rich man of Daming. His fair skin is covered with superb tattoos by a master hand; he excels at the flute, singing and dancing, and he can speak the dialects of every region and even the secret slang of merchants. Langzi means a stylish young man about town. He is strong too — a master wrestler, and a crossbowman who is said never to miss with his short bolts. Above all he is utterly loyal to his master, a man of firm character behind his elegant looks.",
          ],
        },
        {
          title: "Main exploits",
          paras: [
            "When Wu Yong’s scheme brings Lu Junyi under suspicion of treason, Lu’s steward Li Gu and Lu’s wife betray their master to the authorities, and Yan Qing is driven from the house. Even so he does not abandon his master: when Lu Junyi is exiled and the guards try to kill him in a forest, Yan Qing shoots them down with his crossbow from a tree and saves him.",
            "At Mount Liang his many talents give him a part all his own. At the wrestling contest held at the festival on Mount Tai, he throws the undefeated giant Ren Yuan with nimble technique and wins the prize. He also gets close to Li Shishi, the famous courtesan favored by Emperor Huizong, and through her meets the emperor in person and pleads that the heroes of Mount Liang are loyal men. His efforts help bring about the court’s offer of amnesty.",
          ],
        },
        {
          title: "Death",
          paras: [
            "On the triumphal march back to the capital after the campaign against Fang La, Yan Qing warns Lu Junyi that men who win great merit are sooner or later resented and killed, and urges him to retire. When Lu will not listen, Yan Qing leaves a letter for Song Jiang and disappears alone, and no one ever learns where he went (100- and 120-chapter versions). Given that Lu Junyi, back in the capital, is poisoned by treacherous ministers, Yan Qing may well have been the most far-sighted of all the heroes.",
          ],
        },
        {
          title: "Origins and popularity",
          paras: [
            "Yan Qing appears as “Prodigy Yan Qing” in the Eulogies of Song Jiang’s Thirty-Six by the late Southern Song painter Gong Kai, and he was the hero of Yuan plays such as Yan Qing Gambles for Fish. In Japan, too, Edo-period print artists loved to portray him as a tattooed young beauty, and he remains a favorite in novels and manga based on Water Margin.",
          ],
        },
      ],
    },
  },
];

export function getSuikodenCharacter(slug) {
  return SUIKODEN_CHARACTERS.find((c) => c.slug === slug) || null;
}

// 日本語名（ルビなし）から好漢を引く
export function findSuikodenCharacterByJa(plain) {
  return SUIKODEN_CHARACTERS.find((c) => c.ja.plain === plain) || null;
}

export const suikodenCharacterPath = (slug, lang = "ja") => `${lang === "en" ? "/en" : ""}/suikoden/${slug}`;

export const SUIKODEN_IMAGE_CREDIT = {
  ja: "清代（1883年）刊本『第五才子書{{水滸伝|すいこでん}}』{{挿絵|さしえ}} / Wikimedia Commons（パブリックドメイン）",
  en: "Illustration from the 1883 Qing edition of The Fifth Book of Genius: Water Margin / Wikimedia Commons (public domain)",
};

export const suikodenImageUrl = (c) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(`${c.image}（第五才子書水滸傳）.jpg`)}`;
