"use client";

import { usePathname } from "next/navigation";
import { COLORS, AMAZON_ASSOCIATE_TAG } from "@/lib/constants";

// 全ページ共通のAmazonアソシエイトリンク（特定商品ではなく、ページの内容に合わせたキーワード検索）。
// 大きなデータ（ERAS）をクライアントに読み込まないよう、キーワードはパスから小さな表で決める。

const DEFAULT_KEYWORD = "中国史";

const ERA_KEYWORDS = {
  neolithic: "中国 古代文明",
  xia: "夏王朝",
  shang: "殷 商 王朝",
  westernzhou: "西周",
  chunqiu: "春秋時代",
  zhanguo: "戦国時代 中国",
  qin: "秦 始皇帝",
  westernhan: "前漢",
  xin: "王莽",
  easternhan: "後漢",
  sanguo: "三国志",
  westernjin: "西晋",
  sixteenkingdoms: "五胡十六国",
  nanbei: "南北朝 中国",
  sui: "隋",
  tang: "唐 中国史",
  wudai: "五代十国",
  northernsong: "北宋",
  southernsong: "南宋",
  yuan: "元朝 モンゴル帝国",
  ming: "明朝",
  qing: "清朝",
  roc: "中華民国 歴史",
  prc: "中華人民共和国 歴史",
};

const PAGE_KEYWORDS = {
  "ancient-capitals": "中国 古都",
  "ancient-towns": "中国 古鎮",
  "china-capitals": "中国 都 歴史",
  "china-castles": "中国 城郭",
  "china-japan-eras": "日中 歴史",
  "chinese-food": "中華料理 歴史",
  "chuhan-battles": "項羽と劉邦",
  "chunqiu-zhanguo-battles": "春秋戦国",
  "drama-ranking": "中国時代劇 DVD",
  dramas: "中国時代劇 DVD",
  "dynasty-territory-map": "中国史 地図",
  emperors: "中国 皇帝",
  eto: "干支",
  eunuchs: "宦官",
  "europe-china-timeline": "世界史 年表",
  "four-beauties": "中国 四大美女",
  "four-great-novels": "中国 四大奇書",
  "four-inventions": "中国 四大発明",
  "funny-episodes": "中国史 エピソード",
  "japan-china-relations": "遣唐使",
  "sanguo-yanyi": "正史 三国志",
  "great-rulers": "貞観政要",
  "houshin-engi": "封神演義",
  glossary: "中国史 用語",
  "great-wall": "万里の長城",
  "harem-ranks": "後宮 中国",
  "history-books": "史記",
  "history-movies": "中国 歴史映画",
  "history-manga": "中国史 漫画",
  "hundred-schools": "諸子百家",
  "ichimon-itto": "世界史 一問一答",
  idioms: "故事成語",
  "japan-china-timeline": "日中関係史",
  "jin-fall": "五胡十六国",
  keju: "科挙",
  kingdom: "キングダム",
  "koei-sangokushi": "三國志 コーエー",
  kusuriya: "薬屋のひとりごと",
  "han-fall": "後漢 滅亡",
  "ming-fall": "明 滅亡",
  mnemonics: "世界史 語呂合わせ",
  musou: "真・三國無双",
  novelists: "中国歴史小説",
  "printable-timeline": "中国史 年表",
  "qin-fall": "秦 滅亡",
  "qing-fall": "清 滅亡",
  qinshihuang: "始皇帝",
  quiz: "中国史 クイズ",
  saiyuki: "西遊記",
  "sanguo-battles": "三国志 戦い",
  "sanguo-comparison": "三国志 正史 演義",
  "sanguo-fall": "三国志",
  shunsetsu: "春節 中国",
  "silk-road": "シルクロード",
  "song-fall": "南宋 滅亡",
  "song-yuan-battles": "宋 元 歴史",
  suikoden: "水滸伝",
  "sui-fall": "隋 煬帝",
  "suitang-battles": "隋唐演義",
  "tang-fall": "唐 滅亡",
  "terracotta-army": "兵馬俑",
  timeline: "中国史 年表",
  tyrants: "中国 暴君",
  "women-rulers": "則天武后 西太后",
  "world-china-timeline": "世界史 年表",
  "world-heritage": "中国 世界遺産",
  "wuxia-games": "武侠",
  yangjiajiang: "楊家将",
  "year-mnemonics": "世界史 語呂合わせ",
  "yuan-fall": "元朝 モンゴル帝国",
};

function keywordFor(pathname) {
  const parts = (pathname || "/").split("/").filter(Boolean).map((p) => {
    try { return decodeURIComponent(p); } catch { return p; }
  });
  const [first, second, third] = parts;
  if (first === "people" && third) return third;
  if ((first === "people" || first === "eras") && second && ERA_KEYWORDS[second]) return ERA_KEYWORDS[second];
  return PAGE_KEYWORDS[first] || DEFAULT_KEYWORD;
}

export default function AmazonSearchLink() {
  const pathname = usePathname();
  const keyword = keywordFor(pathname);
  const url = `https://www.amazon.co.jp/s?k=${encodeURIComponent(keyword)}&tag=${AMAZON_ASSOCIATE_TAG}`;
  return (
    <div style={{ width: "100%", textAlign: "center", marginBottom: 4 }}>
      <a
        href={url}
        target="_blank"
        rel="sponsored noopener"
        style={{
          display: "inline-block",
          padding: "8px 16px",
          border: `1px solid ${COLORS.mist}`,
          borderRadius: 4,
          backgroundColor: COLORS.paper,
          color: COLORS.ink,
          textDecoration: "none",
          fontSize: 13,
        }}
      >
        <span style={{ fontSize: 10.5, color: COLORS.inkSoft, marginRight: 8 }}>PR</span>
        「{keyword}」の本・作品をAmazonで探す →
      </a>
    </div>
  );
}
