// 「中国時代劇ドラマ年表」（/dramas・/en/dramas の #timeline）のデータ。
// 史実解説ページのある作品は lib/dramas.js の DRAMAS から自動で入るので、ここには書かない。
// 解説ページを作った作品は、ここから消すこと（二重に並ぶ）。
//
// 邦題・原題・年・題材は Wikipedia（日本語版・中国語版）で照合した（2026-12-01 確認）。
// year は本国での初公開年。when は作中で描かれる年代の目安で、start は並べ替えにだけ使う。
// lead: "real" = 主役が実在の人物（またはその人物をもとにした役）、"fic" = 主役が架空の人物
// score: 史実度の目安（1〜5）。解説ページの historicity と同じ4基準（主要人物の実在／主要事件／時系列／人物像）で、
//   題材と主要人物からおおまかに付けたもの。解説ページを作るときに、そちらで改めて採点する。
// products: 作品そのものの商品（Amazon）。新品の正規盤で、BOXが分かれていれば1巻目を入れる。
//   レンタル落ち・並行輸入・出品者の中古だけのものは入れない。amazon.co.jp で確認したものだけ（2026-12-04 確認）。
//   見つからなかった作品（縦横・蘭陵王・皇貴妃の宮廷・水滸伝・フビライ・ハン）は products を書かない

import { ERAS } from "./data";
import { formatPeriod, getSortedDramas } from "./dramas";

const WORKS = [
  { eraId: "chunqiu", start: -551, when: "前551〜前479年", whenEn: "551–479 BC", title: "{{恕|じょ}}の人 -{{孔子|こうし}}伝-", original: "孔子", year: 2011, en: "Confucius", lead: "real", person: "chunqiu/孔子", who: "{{孔子|こうし}}の生涯", whoEn: "The life of Confucius", score: 4, products: [{ label: "DVD-BOX1", asin: "B006U6UZ1W", image: "81w9+es84nL" }] },
  { eraId: "chunqiu", start: -520, when: "前6世紀末頃", whenEn: "c. late 6th century BC", title: "{{孫子|そんし}}兵法", original: "兵聖", year: 2009, en: "Bing Sheng (The Ultimate Master of War)", lead: "real", who: "兵法書『{{孫子|そんし}}』の{{孫武|そんぶ}}", whoEn: "Sun Wu (Sunzi), author of The Art of War", score: 3, products: [{ label: "DVD-BOX1", asin: "B00451BL0S", image: "51O-dxNQnAL" }] },
  { eraId: "chunqiu", start: -496, when: "前5世紀前半", whenEn: "early 5th century BC", title: "{{復讐|ふくしゅう}}の春秋 -{{臥薪嘗胆|がしんしょうたん}}-", original: "臥薪嘗胆", year: 2007, en: "The Great Revival", lead: "real", href: "/chunqiu-zhanguo-battles", who: "{{越|えつ}}王{{勾践|こうせん}}と{{呉|ご}}王{{夫差|ふさ}}の戦い", whoEn: "King Goujian of Yue against King Fuchai of Wu", score: 4, products: [{ label: "DVD-BOX I", asin: "B0026ROGR8", image: "81fCfhU57kL" }] },

  { eraId: "zhanguo", start: -361, when: "前4世紀中頃", whenEn: "mid-4th century BC", title: "大{{秦|しん}}帝国", original: "大秦帝国之裂変", year: 2008, en: "The Qin Empire", lead: "real", who: "{{商鞅|しょうおう}}と{{秦|しん}}の{{孝公|こうこう}}による改革", whoEn: "The reforms of Shang Yang and Duke Xiao of Qin", score: 4, products: [{ label: "DVD-BOX", asin: "B001VCBZR8", image: "516IURS7xTL" }] },
  { eraId: "zhanguo", start: -338, when: "前4世紀後半", whenEn: "late 4th century BC", title: "大{{秦|しん}}帝国 {{縦横|じゅうおう}} ＝強国への道＝", original: "大秦帝国之縦横", year: 2012, en: "The Qin Empire II: Alliance", lead: "real", who: "{{恵文王|けいぶんおう}}と{{張儀|ちょうぎ}}", whoEn: "King Huiwen of Qin and Zhang Yi", score: 4 },
  { eraId: "zhanguo", start: -306, when: "前4世紀末〜前3世紀", whenEn: "late 4th–3rd century BC", title: "{{昭王|しょうおう}}〜大{{秦|しん}}帝国の夜明け〜", original: "大秦帝国之崛起", year: 2017, en: "The Qin Empire III", lead: "real", who: "始皇帝の{{曽祖父|そうそふ}}・{{昭襄王|しょうじょうおう}}と名将{{白起|はくき}}", whoEn: "King Zhaoxiang, the First Emperor’s great-grandfather, and the general Bai Qi", score: 4, products: [{ label: "DVD-BOX1", asin: "B07D2K4Q6F", image: "810uMv22YmL" }] },
  { eraId: "zhanguo", start: -262, when: "前3世紀中頃", whenEn: "mid-3rd century BC", title: "コウラン伝 {{始皇帝|しこうてい}}の母", original: "皓鑭伝", year: 2019, en: "The Legend of Hao Lan", lead: "real", who: "{{始皇帝|しこうてい}}の母と{{呂不韋|りょふい}}", whoEn: "The First Emperor’s mother and Lü Buwei", score: 2, products: [{ label: "DVD-BOX1", asin: "B08TJP7NV9", image: "91are3veTeL" }] },
  { eraId: "zhanguo", start: -235, when: "前3世紀後半", whenEn: "late 3rd century BC", title: "{{麗姫|れいき}}と{{始皇帝|しこうてい}}〜月下の誓い〜", original: "秦時麗人明月心", year: 2017, en: "The King’s Woman", lead: "fic", who: "若き日の{{始皇帝|しこうてい}}と刺客{{荊軻|けいか}}", whoEn: "The young First Emperor and the assassin Jing Ke", score: 1, products: [{ label: "DVD-BOX1", asin: "B07DFHST17", image: "61nYOQ6CxsL" }] },

  { eraId: "qin", start: -210, when: "前3世紀末〜前2世紀初め", whenEn: "turn of the 2nd century BC", title: "{{項羽|こうう}}と{{劉邦|りゅうほう}} King's War", original: "楚漢伝奇", year: 2012, en: "King’s War", lead: "real", href: "/chuhan-battles", who: "{{項羽|こうう}}と{{劉邦|りゅうほう}}の天下争い", whoEn: "The struggle between Xiang Yu and Liu Bang", score: 3, products: [{ label: "DVD コンパクトBOX", asin: "B00W6T9SQK", image: "619V2c3AKkL" }] },

  { eraId: "westernhan", start: -190, when: "前2世紀前半", whenEn: "early 2nd century BC", title: "美人心計〜一人の妃と二人の皇帝〜", original: "美人心計", year: 2010, en: "Beauty’s Rival in Palace", lead: "real", who: "{{文帝|ぶんてい}}の皇后となる{{竇猗房|とういぼう}}", whoEn: "Dou Yifang, future empress of Emperor Wen", score: 2, products: [{ label: "Blu-ray", asin: "B08H1RZXWK", image: "81k+3ruMGiL" }] },
  { eraId: "westernhan", start: -157, when: "前2世紀中頃〜前87年", whenEn: "mid-2nd century–87 BC", title: "{{漢武大帝|かんぶたいてい}}", original: "漢武大帝", year: 2005, en: "The Emperor in Han Dynasty", lead: "real", person: "westernhan/武帝", who: "{{武帝|ぶてい}}の生涯と{{匈奴|きょうど}}との戦い", whoEn: "Emperor Wu and the wars with the Xiongnu", score: 4, products: [{ label: "DVD-BOX1", asin: "B002L22FQW", image: "61eQQxEZb0L" }] },
  { eraId: "westernhan", start: -139, when: "前2世紀後半〜前91年", whenEn: "late 2nd century–91 BC", title: "{{賢后|けんごう}} {{衛子夫|えいしふ}}", original: "衛子夫", year: 2014, en: "The Virtuous Queen of Han", lead: "real", who: "歌い手から{{武帝|ぶてい}}の皇后になった{{衛子夫|えいしふ}}", whoEn: "Wei Zifu, the singer who became Emperor Wu’s empress", score: 3, products: [{ label: "DVD-BOX1", asin: "B00QEUMX0K", image: "51sIeDXnl3L" }] },
  { eraId: "westernhan", start: -91, when: "前1世紀前半", whenEn: "early 1st century BC", title: "{{雲中歌|うんちゅうか}} 〜愛を{{奏|かな}}でる〜", original: "大漢情縁之雲中歌", year: 2015, en: "Love Yunge from the Desert", lead: "fic", who: "{{昭帝|しょうてい}}とのちの{{宣帝|せんてい}}、大臣{{霍光|かくこう}}", whoEn: "Emperor Zhao, the future Emperor Xuan and the regent Huo Guang", score: 2, products: [{ label: "DVD-BOX1", asin: "B01CCQOYKG", image: "511IV3Eaj0L" }] },

  { eraId: "easternhan", start: 8, when: "1世紀前半", whenEn: "early 1st century", title: "{{秀麗伝|しゅうれいでん}}〜美しき{{賢后|けんごう}}と{{帝|みかど}}の{{紡|つむ}}ぐ愛〜", original: "秀麗江山之長歌行", year: 2016, en: "Singing All Along", lead: "real", person: "easternhan/光武帝", who: "{{光武帝|こうぶてい}}と{{陰麗華|いんれいか}}", whoEn: "Emperor Guangwu and Yin Lihua", score: 2, products: [{ label: "DVD-BOX1", asin: "B07D4GP8QT", image: "81kue4coPwL" }] },
  { eraId: "easternhan", start: 199, when: "199年〜", whenEn: "from 199", title: "三国志 Secret of Three Kingdoms", original: "三国機密之潜龍在淵", year: 2018, en: "Secret of the Three Kingdoms", lead: "fic", who: "{{献帝|けんてい}}に{{双子|ふたご}}の兄弟がいたという設定", whoEn: "Imagines that Emperor Xian had a secret twin", score: 1, products: [{ label: "DVD-BOX1", asin: "B08RDZHQ25", image: "71NJA9tLqwL" }] },

  { eraId: "sanguo", start: 184, when: "2世紀末〜3世紀", whenEn: "late 2nd–3rd century", title: "三国志{{演義|えんぎ}}", original: "三国演義", year: 1994, en: "Romance of the Three Kingdoms", lead: "real", href: "/sanguo-battles", who: "小説『三国志{{演義|えんぎ}}』の全編", whoEn: "The whole of the classic novel", score: 3, products: [{ label: "DVD-BOX", asin: "B00KJ3HEKM", image: "51dnhzw88iL" }] },
  { eraId: "sanguo", start: 190, when: "2世紀末〜3世紀", whenEn: "late 2nd–3rd century", title: "三国志 Three Kingdoms", original: "三国", year: 2010, en: "Three Kingdoms", lead: "real", href: "/sanguo-battles", who: "{{曹操|そうそう}}・{{劉備|りゅうび}}・{{孫権|そんけん}}の三国の争い", whoEn: "Cao Cao, Liu Bei and Sun Quan", score: 3, products: [{ label: "前篇 DVD-BOX", asin: "B0041MOSQ0", image: "61ZzrIhO4LL" }] },
  { eraId: "sanguo", start: 208, when: "3世紀前半", whenEn: "early 3rd century", title: "三国志〜{{司馬懿|しばい}} 軍師連盟〜", original: "大軍師司馬懿", year: 2017, en: "The Advisors Alliance", lead: "real", person: "sanguo/司馬懿", who: "{{諸葛亮|しょかつりょう}}の宿敵・{{司馬懿|しばい}}", whoEn: "Sima Yi, rival of Zhuge Liang", score: 3, products: [{ label: "DVD-BOX1", asin: "B07RNJZ6FN", image: "81v+euu5u4L" }] },

  { eraId: "nanbei", start: 450, when: "5世紀中頃", whenEn: "mid-5th century", title: "王女{{未央|びおう}}-BIOU-", original: "錦繡未央", year: 2016, en: "The Princess Weiyoung", lead: "real", who: "{{北魏|ほくぎ}}の皇后{{馮氏|ふうし}}らがモデルの復讐劇", whoEn: "A revenge story partly modeled on Empress Feng of Northern Wei", score: 1, products: [{ label: "DVD-BOX1", asin: "B07SDF33CD", image: "51Xv6GiKaRL" }] },
  { eraId: "nanbei", start: 464, when: "5世紀後半", whenEn: "late 5th century", title: "{{鳳囚凰|ほうしゅうおう}} 〜{{陰謀|いんぼう}}と{{裏切|うらぎ}}りの後宮〜", original: "鳳囚凰", year: 2018, en: "Untouchable Lovers", lead: "fic", who: "南朝の{{宋|そう}}の{{暴君|ぼうくん}}と、その姉になりすます女性", whoEn: "A woman impersonates the sister of a tyrant of the Liu Song", score: 1, products: [{ label: "DVD-BOX1", asin: "B09B7KY1PB", image: "81RmO+-a6oL" }] },
  { eraId: "nanbei", start: 558, when: "6世紀中頃", whenEn: "mid-6th century", title: "後宮の{{涙|なみだ}}", original: "陸貞伝奇", year: 2013, en: "Legend of Lu Zhen", lead: "real", who: "{{北斉|ほくせい}}の{{女官|じょかん}}{{陸令萱|りくれいけん}}がモデル", whoEn: "Loosely modeled on Lu Lingxuan, a woman official of Northern Qi", score: 1, products: [{ label: "DVD-BOX1", asin: "B00DO03SM0", image: "71ddT3yW3XL" }] },
  { eraId: "nanbei", start: 557, when: "6世紀後半", whenEn: "late 6th century", title: "{{独孤伽羅|どっこから}}〜皇后の願い〜", original: "独孤天下", year: 2018, en: "The Legend of Dugu", lead: "real", person: "sui/隋文帝", who: "{{隋|ずい}}の皇后となる{{独孤伽羅|どっこから}}と2人の姉", whoEn: "Dugu Qieluo, future empress of Sui, and her two sisters", score: 2, products: [{ label: "DVD-BOX1", asin: "B086F457FH", image: "51a2OuaJklL" }] },
  { eraId: "nanbei", start: 559, when: "6世紀後半", whenEn: "late 6th century", title: "{{独孤|どっこ}}皇后〜乱世に{{咲|さ}}く花〜", original: "独孤皇后", year: 2019, en: "Queen Dugu", lead: "real", person: "sui/隋文帝", who: "{{独孤伽羅|どっこから}}と{{楊堅|ようけん}}の夫婦", whoEn: "Dugu Qieluo and her husband Yang Jian", score: 3, products: [{ label: "DVD-BOX1", asin: "B08L7HRYVK", image: "81A6KlzI6lL" }] },
  { eraId: "nanbei", start: 560, when: "〜573年", whenEn: "to 573", title: "{{蘭陵王|らんりょうおう}}", original: "蘭陵王", year: 2013, en: "Lan Ling Wang", lead: "real", who: "{{北斉|ほくせい}}の美しき名将{{高長恭|こうちょうきょう}}", whoEn: "Gao Changgong, the handsome general of Northern Qi", score: 2 },

  { eraId: "sui", start: 581, when: "6世紀末〜7世紀初め", whenEn: "turn of the 7th century", title: "{{隋唐演義|ずいとうえんぎ}} 〜集いし46人の英雄と{{滅|ほろ}}びゆく帝国〜", original: "隋唐演義", year: 2013, en: "Heroes in Sui and Tang Dynasties", lead: "real", href: "/suitang-battles", who: "{{秦瓊|しんけい}}ら{{隋|ずい}}末の英雄たち", whoEn: "Qin Qiong and the heroes of the late Sui", score: 2, products: [{ label: "DVD-BOX1", asin: "B0CJJTLGS6", image: "71BcW7kN-rL" }] },

  { eraId: "tang", start: 636, when: "7世紀前半", whenEn: "early 7th century", title: "{{大唐流流|だいとうりゅうりゅう}}〜宮廷を支えた若き女官〜", original: "驪歌行", year: 2021, en: "Court Lady", lead: "fic", who: "唐の初めに宮廷で働く女性", whoEn: "A young woman at the early Tang court", score: 1, products: [{ label: "DVD-BOX I", asin: "B09WY7WNKS", image: "91MUijw2+CL" }] },
  { eraId: "tang", start: 648, when: "7世紀中頃", whenEn: "mid-7th century", title: "{{風起花抄|ふうきかしょう}}〜宮廷に{{咲|さ}}く{{琉璃色|るりいろ}}の恋〜", original: "風起霓裳", year: 2021, en: "Weaving a Tale of Love", lead: "real", who: "名将{{裴行倹|はいこうけん}}とその妻", whoEn: "The general Pei Xingjian and his wife", score: 2, products: [{ label: "DVD-SET1", asin: "B0B1DNKQN2", image: "81ncZwU73PL" }] },
  { eraId: "tang", start: 744, when: "744年", whenEn: "744", title: "長安二十四時", original: "長安十二時辰", year: 2019, en: "The Longest Day in Chang’an", lead: "fic", who: "{{玄宗|げんそう}}の都を{{狙|ねら}}う{{陰謀|いんぼう}}を追う1日", whoEn: "One day to stop an attack on Xuanzong’s capital", score: 2, products: [{ label: "Blu-ray BOX1", asin: "B08TJDS74Y", image: "81h45G4zScL" }] },
  { eraId: "tang", start: 750, when: "8世紀中頃", whenEn: "mid-8th century", title: "{{麗王別姫|れいおうべっき}}〜花散る永遠の愛〜", original: "大唐栄耀", year: 2017, en: "The Glory of Tang Dynasty", lead: "real", href: "/tang-fall", who: "{{安史|あんし}}の乱の中の{{代宗|だいそう}}と{{沈氏|しんし}}", whoEn: "The future Emperor Daizong and Lady Shen in the An Lushan Rebellion", score: 2, products: [{ label: "DVD-BOX1", asin: "B07QL6L7MT", image: "714dJi0YgkL" }] },

  { eraId: "northernsong", start: 969, when: "10世紀後半（{{遼|りょう}}）", whenEn: "late 10th century (Liao)", title: "{{燕雲台|えんうんだい}}-The Legend of Empress-", original: "燕雲台", year: 2020, en: "The Legend of Xiao Chuo", lead: "real", who: "{{遼|りょう}}の国政を担った皇后{{蕭綽|しょうしゃく}}", whoEn: "Xiao Chuo, the empress who governed the Liao", score: 3, products: [{ label: "DVD-BOX1", asin: "B0BQ36NW26", image: "71qk3AFHypL" }] },
  { eraId: "northernsong", start: 990, when: "10世紀末〜11世紀前半", whenEn: "late 10th–early 11th century", title: "{{大宋宮詞|だいそうきゅうし}} 〜愛と{{策謀|さくぼう}}の宮廷絵巻〜", original: "大宋宮詞", year: 2021, en: "Palace of Devotion", lead: "real", href: "/women-rulers", who: "{{真宗|しんそう}}の皇后{{劉氏|りゅうし}}", whoEn: "Empress Liu, consort of Emperor Zhenzong", score: 2, products: [{ label: "DVD-BOX I", asin: "B0B58S4T2T", image: "910MtSrIuQL" }] },
  { eraId: "northernsong", start: 1000, when: "11世紀初め頃", whenEn: "c. early 11th century", title: "{{夢華録|むかろく}}", original: "夢華録", year: 2022, en: "A Dream of Splendor", lead: "fic", who: "都で茶店を開く女性たち。{{元|げん}}の劇が原作", whoEn: "Women who open a teahouse in the capital, from a Yuan play", score: 1, products: [{ label: "DVD-BOX1", asin: "B0DD6S54P6", image: "71E-nBPCjBL" }] },
  { eraId: "northernsong", start: 1010, when: "11世紀前半", whenEn: "early 11th century", title: "{{開封府|かいほうふ}}〜{{北宋|ほくそう}}を包む青い天〜", original: "開封府", year: 2017, en: "Legend of Kaifeng", lead: "real", who: "名{{裁判|さいばん}}官{{包拯|ほうじょう}}", whoEn: "The upright judge Bao Zheng", score: 2, products: [{ label: "DVD-BOX1", asin: "B07DJJ553P", image: "91dFMbjZ6uL" }] },
  { eraId: "northernsong", start: 1022, when: "11世紀前半〜中頃", whenEn: "early–mid-11th century", title: "{{孤城閉|こじょうへい}}〜{{仁宗|じんそう}}、その愛と大義〜", original: "清平楽", year: 2020, en: "Serenade of Peaceful Joy", lead: "real", who: "{{仁宗|じんそう}}の治世と家族", whoEn: "The reign and family of Emperor Renzong", score: 4, products: [{ label: "DVD-BOX1", asin: "B0B42365ZG", image: "81qxzyqnhNL" }] },
  { eraId: "northernsong", start: 1050, when: "宋の頃", whenEn: "Song dynasty", title: "{{明蘭|めいらん}}〜{{才媛|さいえん}}の春〜", original: "知否？知否？応是緑肥紅痩", year: 2018, en: "The Story of Minglan", lead: "fic", who: "役人の家に生まれた{{娘|むすめ}}の成長", whoEn: "The coming of age of an official’s daughter", score: 1, products: [{ label: "DVD-BOX1", asin: "B091DBFTYM", image: "71mgnetYr3S" }] },
  { eraId: "northernsong", start: 1110, when: "12世紀初め", whenEn: "early 12th century", title: "{{水滸伝|すいこでん}} All Men Are Brothers", original: "水滸伝", year: 2011, en: "All Men Are Brothers", lead: "fic", href: "/suikoden", who: "{{梁山泊|りょうざんぱく}}の108人の{{豪傑|ごうけつ}}", whoEn: "The 108 outlaws of Liangshan", score: 1 },

  { eraId: "southernsong", start: 1103, when: "1103〜1142年", whenEn: "1103–1142", title: "{{岳飛|がくひ}}伝 THE LAST HERO", original: "精忠岳飛", year: 2013, en: "The Patriot Yue Fei", lead: "real", person: "southernsong/岳飛", who: "{{金|きん}}と戦った名将{{岳飛|がくひ}}", whoEn: "Yue Fei, the general who fought the Jin", score: 3, products: [{ label: "DVD-BOX1", asin: "B07911W2TB", image: "81buHM2f0rL" }] },
  { eraId: "southernsong", start: 1200, when: "13世紀初め頃", whenEn: "c. early 13th century", title: "{{射鵰英雄伝|しゃちょうえいゆうでん}} レジェンド・オブ・ヒーロー", original: "射鵰英雄伝", year: 2017, en: "The Legend of the Condor Heroes", lead: "fic", who: "{{金庸|きんよう}}の{{武侠|ぶきょう}}小説。チンギス・カンも登場", whoEn: "Jin Yong’s martial-arts novel, with Chinggis Khan", score: 1, products: [{ label: "DVD-BOX1", asin: "B074X1HR6G", image: "61MMJMDUhYL" }] },

  { eraId: "yuan", start: 1215, when: "13世紀", whenEn: "13th century", title: "フビライ・ハン", original: "忽必烈伝奇", year: 2013, en: "The Legend of Kublai Khan", lead: "real", person: "yuan/クビライ", who: "{{元|げん}}を建てたクビライ", whoEn: "Khubilai, founder of the Yuan", score: 3 },

  { eraId: "ming", start: 1402, when: "1402年〜15世紀中頃", whenEn: "1402–mid-15th century", title: "{{大明皇妃|だいみんこうひ}} -Empress of the Ming-", original: "大明風華", year: 2019, en: "Ming Dynasty", lead: "real", who: "{{宣徳帝|せんとくてい}}の皇后{{孫氏|そんし}}", whoEn: "Empress Sun, consort of the Xuande Emperor", score: 2, products: [{ label: "DVD-BOX1", asin: "B09QKZY1VW", image: "71Ojq+33CLL" }] },
  { eraId: "ming", start: 1440, when: "15世紀中頃", whenEn: "mid-15th century", title: "女医{{明妃伝|めいひでん}}〜雪の日の誓い〜", original: "女医・明妃伝", year: 2016, en: "The Imperial Doctress", lead: "real", who: "明の女医がモデルの主人公と{{英宗|えいそう}}", whoEn: "A heroine modeled on a Ming woman physician, and Emperor Yingzong", score: 2, products: [{ label: "Blu-ray", asin: "B08JG6R73T", image: "81U9Gy0ve8L" }] },
  { eraId: "ming", start: 1478, when: "1478年頃", whenEn: "c. 1478", title: "{{成化|せいか}}十四年〜都に{{咲|さ}}く秘密〜", original: "成化十四年", year: 2020, en: "The Sleuth of the Ming Dynasty", lead: "fic", who: "{{成化帝|せいかてい}}の時代の{{謎解|なぞと}}き", whoEn: "Mysteries in the Chenghua era", score: 1, products: [{ label: "DVD-BOX1", asin: "B0BDLRTHL5", image: "71fBVQIl68L" }] },

  { eraId: "qing", start: 1655, when: "17世紀中頃", whenEn: "mid-17th century", title: "{{皇貴妃|こうきひ}}の宮廷", original: "多情江山", year: 2015, en: "Royal Romance", lead: "real", who: "{{順治帝|じゅんちてい}}と{{董鄂妃|とうがくひ}}", whoEn: "The Shunzhi Emperor and Consort Donggo", score: 2 },
  { eraId: "qing", start: 1660, when: "17世紀後半〜1722年", whenEn: "late 17th century–1722", title: "{{康熙|こうき}}王朝", original: "康熙王朝", year: 2001, en: "Kangxi Dynasty", lead: "real", person: "qing/康熙帝", who: "{{康熙帝|こうきてい}}の生涯", whoEn: "The life of the Kangxi Emperor", score: 3, products: [{ label: "DVD-BOX", asin: "B0000E6YV3", image: "81mR7E4+OrL" }] },
  { eraId: "qing", start: 1665, when: "17世紀後半", whenEn: "late 17th century", title: "{{龍珠|りゅうじゅ}}伝 ラストプリンセス", original: "龍珠伝奇", year: 2017, en: "Legend of Dragon Pearl", lead: "fic", href: "/ming-fall", who: "明の{{姫|ひめ}}と若き{{康熙帝|こうきてい}}", whoEn: "A Ming princess and the young Kangxi Emperor", score: 1, products: [{ label: "DVD-BOX1", asin: "B08P3SBMLH", image: "81qcwGdw6sL" }] },
  { eraId: "qing", start: 1700, when: "18世紀初め", whenEn: "early 18th century", title: "{{宮|パレス}} 〜時をかける宮女〜", original: "宮鎖心玉", year: 2011, en: "Palace", lead: "fic", who: "現代から{{康熙帝|こうきてい}}の時代へ。皇子たちの{{跡継|あとつ}}ぎ争い", whoEn: "Time travel to the succession struggle of Kangxi’s sons", score: 1, products: [{ label: "DVD-BOX1", asin: "B00KXX7OYE", image: "712RBnsp+mL" }] },
  { eraId: "qing", start: 1701, when: "18世紀初め", whenEn: "early 18th century", title: "宮廷女官 {{若曦|じゃくぎ}}", original: "歩歩驚心", year: 2011, en: "Scarlet Heart", lead: "fic", who: "現代の会社員が{{康熙帝|こうきてい}}の時代の宮女に", whoEn: "A modern office worker among Kangxi’s sons", score: 1, products: [{ label: "DVD-BOX", asin: "B01HEC86KC", image: "71cjqaaisxL" }] },
  { eraId: "qing", start: 1702, when: "18世紀初め", whenEn: "early 18th century", title: "宮廷の{{茗薇|めいび}} 〜時をかける恋〜", original: "夢回", year: 2019, en: "Dreaming Back to the Qing Dynasty", lead: "fic", who: "現代から来た女性と、{{康熙帝|こうきてい}}の十三皇子", whoEn: "A time traveler and Kangxi’s thirteenth son", score: 1, products: [{ label: "DVD-BOX1", asin: "B08NW6JFJR", image: "71I39jCtBRL" }] },
  { eraId: "qing", start: 1880, when: "19世紀末", whenEn: "late 19th century", title: "月に{{咲|さ}}く花の{{如|ごと}}く", original: "那年花開月正圓", year: 2017, en: "Nothing Gold Can Stay", lead: "real", who: "実在の女性商人{{周瑩|しゅうえい}}", whoEn: "Zhou Ying, a real woman merchant", score: 2, products: [{ label: "DVD-BOX1", asin: "B07YDZQL3R", image: "618Z-AvtOIL" }] },
  { eraId: "qing", start: 1886, when: "1886〜1899年", whenEn: "1886–1899", title: "{{蒼穹|そうきゅう}}の{{昴|すばる}}", original: "蒼穹之昴", year: 2010, en: "The Firmament of the Pleiades", lead: "fic", href: "/qing-fall", who: "{{西太后|せいたいこう}}に{{仕|つか}}える{{宦官|かんがん}}。浅田次郎の小説が原作", whoEn: "A eunuch in Empress Dowager Cixi’s service, from Jirō Asada’s novel", score: 2, products: [{ label: "DVD-BOX1", asin: "B0042XAH4A", image: "81gJW5ybBTL" }] },
];

// 解説ページのある作品も合わせて、時代ごと・年代順にまとめる。drama があるものは解説ページへリンクする
export function getDramaTimeline() {
  const detailed = getSortedDramas().map((d) => ({
    eraId: d.eraIds[0],
    start: d.period.start,
    when: formatPeriod(d.period),
    title: d.titleShort,
    original: d.titleOriginal,
    year: d.year,
    lead: d.characters[0].type === "fictional" ? "fic" : "real",
    score: d.historicity.score,
    products: d.products,
    drama: d,
  }));
  const all = [...WORKS, ...detailed];
  const groups = ERAS.map((era) => ({
    era,
    works: all.filter((w) => w.eraId === era.id).sort((a, b) => a.start - b.start),
  })).filter((g) => g.works.length > 0);
  // 存在しない時代IDを書くと年表から消えてしまうので、ビルド時に見つける
  const total = groups.reduce((n, g) => n + g.works.length, 0);
  if (total !== all.length) throw new Error("ドラマ年表に、存在しない時代IDの作品があります");
  const noScore = all.find((w) => !(w.score >= 1 && w.score <= 5));
  if (noScore) throw new Error(`ドラマ年表に、史実度（score）のない作品があります: ${noScore.original}`);
  return { groups, total };
}
