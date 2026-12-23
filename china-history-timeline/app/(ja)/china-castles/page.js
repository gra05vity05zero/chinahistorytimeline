import { ERAS, stripRuby, COLORS, SITE_NAME, buildOpenGraph, buildTwitter } from "@/lib/data";
import { BackToTopButton, NavButton, HeritageThumb, MiscLinksSection, A8AdBlock, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";
import { RelatedEraGuides } from "@/components/RelatedEraGuides";
import { bilingualAlternates } from "@/lib/en";
import { HeritageGallery } from "@/components/HeritageGallery";
import { CASTLE_GALLERY } from "@/lib/castleGallery";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";
import { ArticleJsonLd } from "@/components/JsonLd";

const title = "中国の城まとめ";
const fullTitle = `中国の城まとめ | ${SITE_NAME}`;
const description =
  "城子崖遺跡、万里の長城、紫禁城、山海関など、このサイトの年表に登場する中国の城郭・関所をまとめました。それぞれがどの時代に築かれ、どんな出来事の舞台になったのかとあわせて紹介します。";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/china-castles", "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: "/china-castles" }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

// 各城を、由来する王朝(era)・その中の該当イベントのタイトル(部分一致)・
// heritage配列内での表記名(部分一致)で特定する
// location: 所在地情報 / mapX,mapY: 下の地図(viewBox 0 0 500 366)上での位置。
// 実際の経緯度を/world-heritageと同じ図法（緯度補正付き正距円筒図法）で投影した座標を基準にしている。
const SITES = [
  { eraId: "neolithic", eventTitle: "竜山", heritageName: "城子崖", detail: "1928年に発見され、1930〜31年に中国の研究者の手で本格的に{{発掘|はっくつ}}された、中国考古学の出発点ともいえる遺跡。ここで出土した薄く光沢のある{{黒陶|こくとう}}にちなみ、{{竜山|りゅうざん}}文化は「黒陶文化」とも呼ばれる。1990年前後の再調査では、竜山文化期の城壁が{{版築|はんちく}}（土を突き固めて層を重ねる工法）で築かれていたことが確かめられ、王朝が生まれる前から、守りを固めた集落が現れていたことを示している。", location: "山東省{{章丘県|しょうきゅうけん}}", mapX: 348, mapY: 175 },
  { eraId: "shang", eventTitle: "殷の建国", heritageName: "鄭州商城", detail: "{{殷|いん}}（{{商|しょう}}）前期の都の跡で、城壁の周囲は約7キロメートルに及ぶ。{{版築|はんちく}}で築かれた城壁は今も鄭州市の市街地のなかに土手のように残っており、約3600年前の城壁を街中で見ることができる。{{湯王|とうおう}}が都とした「{{亳|はく}}」にあたるとする説と、のちの{{仲丁|ちゅうてい}}が移した「{{隞|ごう}}」にあたるとする説があり、議論が続いている。", location: "河南省{{鄭州市|ていしゅうし}}", mapX: 319, mapY: 193 },
  { eraId: "chunqiu", eventTitle: "覇者となる", heritageName: "斉国故城", detail: "春秋・戦国時代の強国・{{斉|せい}}の都、{{臨淄|りんし}}の跡。大きな大城と、その南西にある宮殿のための小城という二つの城壁都市からなり、あわせた周囲は約20キロメートルに達する。『{{戦国策|せんごくさく}}』は臨淄に7万戸が暮らし、人々の肩がふれあうほどにぎわったと伝える。戦国時代には{{稷下|しょっか}}の{{学宮|がくきゅう}}が置かれ、諸子百家の学者たちが集まった。周辺の王侯の墓からは、多くの馬を{{殉葬|じゅんそう}}した{{殉馬坑|じゅんばこう}}も見つかっている。", location: "山東省{{淄博市|しはくし}}{{臨淄区|りんしく}}", mapX: 354, mapY: 174 },
  { eraId: "qin", eventTitle: "万里の長城の修築", heritageName: "万里の長城", detail: "戦国時代の各国が築いた長城を、中国を統一した{{始皇帝|しこうてい}}がつなぎ合わせ、北方の{{匈奴|きょうど}}に備えたのが始まりとされる。ただし秦の長城の多くは土を突き固めたもので、今日よく知られるレンガ造りの長城は、モンゴル勢力の{{侵入|しんにゅう}}に備えて明代に築き直されたものだ。2012年に中国政府が公表した調査では、歴代の長城を合わせた総延長は約2万1千キロメートルとされている。", location: "北京市（{{八達嶺|はったつれい}}）ほか", mapX: 327, mapY: 132 },
  { eraId: "nanbei", eventTitle: "劉宋の建国", heritageName: "建康城遺跡", detail: "三国の{{呉|ご}}が「{{建業|けんぎょう}}」として都を置いて以来、東晋と南朝の宋・{{斉|せい}}・{{梁|りょう}}・{{陳|ちん}}が都とした「六朝の都」で、現在の南京にあたる。梁の時代には人口が百万を超えたともいわれ、{{唐|とう}}の詩人{{杜牧|とぼく}}が「南朝四百八十寺」と{{詠|よ}}んだように仏教寺院が立ち並んだ。589年に{{隋|ずい}}が陳を{{滅|ほろ}}ぼすと都は徹底的に壊され、その姿は地下に{{埋|う}}もれた。現在の南京に残る城壁は、のちの明代に築かれたものである。", location: "{{江蘇省|こうそしょう}}南京市", mapX: 358, mapY: 218 },
  { eraId: "ming", eventTitle: "北京遷都", heritageName: "紫禁城", detail: "明の{{永楽帝|えいらくてい}}が北京への{{遷都|せんと}}にあわせて築かせ、1420年に完成した{{宮城|きゅうじょう}}。以後、明と清の歴代皇帝がここに住み、政治を行った。高さ約10メートルの城壁と幅52メートルの{{堀|ほり}}に囲まれ、敷地は約72万平方メートルに及ぶ。1911年の辛亥革命で清が倒れたのちも、退位した{{溥儀|ふぎ}}がしばらく奥の宮殿に住み続け、1925年に{{故宮|こきゅう}}博物院として公開された。", location: "北京市", mapX: 340, mapY: 145 },
  { eraId: "ming", eventTitle: "土木の変", heritageName: "土木堡遺跡", detail: "北京の北西約100キロメートル、{{居庸関|きょようかん}}の外側にあった小さな{{城塞|じょうさい}}（{{堡|ほ}}）。1449年、{{宦官|かんがん}}{{王振|おうしん}}にすすめられてオイラト{{討伐|とうばつ}}に出た明の{{正統帝|せいとうてい}}は、退却の途中でこの地に追い詰められ、水の乏しい場所で包囲されて大敗し、皇帝自身が{{捕虜|ほりょ}}となった。この「土木の変」ののち、{{于謙|うけん}}らが新たな皇帝を立てて北京を守り抜いたが、明はこれ以後、北方の守りを固める方針に転じ、長城の大規模な修築へと向かっていく。", location: "河北省{{懐来県|かいらいけん}}", mapX: 333, mapY: 141 },
  { eraId: "qing", eventTitle: "清の北京入城", heritageName: "山海関", detail: "1381年、明の将軍{{徐達|じょたつ}}が築いた関所で、北の{{燕山|えんざん}}と南の{{渤海|ぼっかい}}にはさまれた狭い通り道をふさぐ{{要衝|ようしょう}}にある。東門の{{楼閣|ろうかく}}に掲げられた「天下第一関」の{{額|がく}}で知られ、近くには長城が海に突き出す「{{老龍頭|ろうりゅうとう}}」がある。1644年、{{李自成|りじせい}}の軍が北京を落とすと、山海関を守っていた{{呉三桂|ごさんけい}}は清軍に関を開いて手を結び、清が中国本土へ入る道が開かれた。", location: "河北省{{秦皇島市|しんこうとうし}}", mapX: 365, mapY: 144 },
];

// 一覧のあとに置く解説。中国の「城」とは何か、どう築かれたかを補う
const GUIDE = [
  {
    "title": "中国の「城」は町を囲む城壁",
    "body": [
      "日本で「城」というと{{天守|てんしゅ}}のある大名の{{居城|きょじょう}}を思い浮かべますが、中国語の「城」はもともと町を囲む城壁、あるいは城壁に囲まれた町そのものを指します。都や地方の役所が置かれた町は四方を城壁で囲まれ、城門は夜になると閉ざされました。",
      "都市を意味する「城市」という言葉や、万里の長城の「城」も、この城壁のことです。城壁の内側に人々が暮らす町全体が守られていた点が、武士の{{拠点|きょてん}}として築かれた日本の城との大きなちがいです。"
    ]
  },
  {
    "title": "土を突き固めて築く「{{版築|はんちく}}」",
    "body": [
      "古代中国の城壁の多くは、板で枠を作り、その中に土を入れて突き棒で固め、層を重ねていく「{{版築|はんちく}}」という工法で築かれました。新石器時代の城子崖や{{殷|いん}}の鄭州商城の城壁もこの工法によるもので、断面には突き固めた土の薄い層が{{縞|しま}}模様のように残っています。",
      "外側をレンガで{{覆|おお}}った{{堅固|けんご}}な城壁が広く築かれるようになるのは、主に明代になってからです。今日わたしたちが目にする北京や南京の城壁、レンガ造りの万里の長城の多くは、この時代のものです。"
    ]
  },
  {
    "title": "都を守る城壁と、国境を守る長城",
    "body": [
      "中国の城塞は、大きく分けると、都や町を守る城壁と、国境や{{要衝|ようしょう}}を守る長城・関所の二つがあります。都の城壁は王朝の{{権威|けんい}}の象徴でもあり、{{隋|ずい}}が六朝の都・建康を壊したように、王朝が交代すると前の都が{{徹底的|てっていてき}}に壊されることもありました。",
      "一方、長城や関所は北方の遊牧民との{{攻防|こうぼう}}の最前線でした。明の皇帝が捕らえられた土木の変や、山海関を通った清軍の{{入関|にゅうかん}}のように、ときに王朝の運命を左右する出来事の舞台となっています。"
    ]
  }
];

function resolveSite(spec) {
  const era = ERAS.find((e) => e.id === spec.eraId);
  if (!era) return null;
  const event = era.events.find((ev) => stripRuby(ev.title).includes(spec.eventTitle));
  const heritage = event?.heritage?.find((h) => stripRuby(h.name).includes(spec.heritageName));
  if (!heritage) return null;
  return { ...heritage, era, eventSlug: event.slug, location: spec.location, detail: spec.detail, gallery: CASTLE_GALLERY[spec.heritageName], mapX: spec.mapX, mapY: spec.mapY };
}

const RESOLVED = SITES.map(resolveSite).filter(Boolean);

// 中国本土＋海南島の輪郭。/world-heritageと同じ海岸線データ（Natural Earthベースの簡略化済み国境ポリゴン、
// 経緯度→緯度補正付き正距円筒図法で投影）を再利用している。
const CHINA_OUTLINE =
  "M294.9,341.64L288.42,346.09L282.27,343.22L282.06,335.26L285.75,331.07L293.94,328.48L298.25,328.7L299.93,332.23L296.64,336.3L294.9,341.64Z " +
  "M424.75,54.2L437.8,57.16L446.68,63.73L449.72,72.42L461.11,72.43L467.61,68.79L480,66.06L476.06,74.38L473.15,77.76L470.58,87.9L465.54,96.89L456.44,95.25L450,98.52L451.97,106.44L450.9,117.37L447.07,117.62L447.11,122.32L442.27,116.86L439.29,122.04L427.71,126.02L428.88,130.9L422.4,130.56L418.84,127.66L413.69,134.22L405.42,139.19L399.32,145.12L388.84,147.81L383.32,152.14L375.24,154.66L379.23,150.37L377.66,146.77L383.59,140.56L379.63,135.71L373.1,138.98L364.63,145.41L360.01,151.38L352.66,151.82L348.84,156.14L352.79,162.39L358.92,163.91L359.17,168.06L365.11,170.76L373.51,164.16L380.17,167.76L385.01,168L386.23,172.85L375.61,175.43L372.11,180.42L364.82,185.06L360.97,191.54L369.04,196.62L371.99,205.71L376.55,214.19L381.64,221.29L381.52,228.16L376.81,230.69L378.61,235.62L383.02,238.49L381.87,246.02L379.96,253.35L375.78,254.18L370.3,264.19L364.23,276.33L357.26,287.37L346.95,295.9L336.52,303.68L328.07,304.75L323.49,308.85L320.9,305.85L316.66,310.45L306.18,315.08L298.25,316.5L295.69,326.26L291.53,326.81L289.56,320.09L291.34,316.52L281.28,313.56L277.74,315.06L270.19,312.66L266.62,308.91L267.8,303.58L260.95,301.89L257.34,298.42L250.94,303.35L243.65,304.42L237.67,304.37L233.65,306.63L229.76,307.98L230.9,318.56L226.9,318.31L226.23,316.13L226,312.31L220.5,315L217.25,313.3L211.69,309.83L213.87,302.15L209.12,300.36L207.33,291.84L199.42,293.38L200.32,282.41L207.42,274.68L207.72,267.06L207.5,259.98L204.23,257.77L201.72,252.33L197.34,253.02L189.25,251.64L191.78,247.75L188.27,242L182.92,245.9L176.63,243.62L167.99,249.51L161.17,256.39L155.12,257.55L151.84,255.06L147.88,254.84L142.52,252.7L138.47,255.04L133.51,261.92L132.88,254.63L128.31,256.58L119.56,255.67L111.08,253.55L105,249.49L99.17,247.67L96.66,243.23L92.44,241.9L84.87,235.88L78.86,233.03L75.75,235.24L65.33,228.78L57.97,222.92L55.86,212.73L61.24,213.97L61.49,209.25L58.51,204.52L59.27,196.97L51.21,186.13L38.88,182.39L36.66,175.29L31.12,170.98L29.78,168.32L28.66,163.05L28.92,159.46L24.36,157.35L21.9,158.28L20,149.72L22.13,147.61L21.1,145.44L28.26,141.08L33.44,139.27L41.38,140.51L44.21,134.6L53.83,133.5L56.5,129.83L68.32,124.82L69.37,122.73L68.77,117.46L73.92,115.05L67.17,98.99L82.02,95.29L85.86,93.23L91.27,76.68L106.14,79.72L110.31,75.54L110.67,66.27L116.9,65.4L122.6,59.25L125.54,58.49L127.51,64.94L133.81,69.84L144.51,73.32L149.68,80.76L146.79,91.57L149.49,95.58L158.4,97.16L168.5,98.45L177.56,104.21L182.19,105.24L185.61,113.77L190.01,119.26L198.27,119.04L213.75,121.12L223.72,119.83L231.12,121.21L242.21,126.82L251.29,126.82L254.6,129.69L263.33,124.73L275.45,121.52L286.69,121.16L295.45,117.91L300.83,112.96L306.07,109.85L304.86,106.8L302.47,103.24L306.4,97.28L310.62,98.12L318.33,99.99L325.8,95.08L337.23,91.5L342.73,85.39L348,82.76L358.89,81.53L364.81,82.57L365.63,79.28L358.84,72.82L352.82,69.86L347.06,73.28L339.66,71.84L335.42,73.01L333.48,69.23L338.78,59.99L342.43,53.02L351.43,56.51L362,50.66L361.93,46.6L368.7,36.79L372.87,33.82L372.78,28.72L368.66,26.52L374.86,21.92L384.17,20.25L394.11,20L405.34,22.75L411.92,26.16L416.55,35.49L419.36,39.47L421.98,45.14L424.75,54.2Z";

// 台湾。/world-heritageと同じ地物データ（同じ図法・同じ座標系で投影）
const TAIWAN_OUTLINE =
  "M380.66,288.78L376.15,303.61L372.94,311.2L368.99,303.39L368.13,296.53L372.54,287.45L378.54,280.45L381.97,283.2L380.66,288.78Z";

// 世界的に知られる主要都市（点＋ラベル）。座標は上の海岸線データと同じ図法で経緯度から算出。
const REFERENCE_CITIES = [
  { label: "上海", x: 378, y: 226, dx: 10, dy: -6, anchor: "start" },
  { label: "広州", x: 317, y: 300, dx: -10, dy: -6, anchor: "end" },
  { label: "香港", x: 324, y: 308, dx: 10, dy: 13, anchor: "start" },
  { label: "成都", x: 248, y: 231, dx: -10, dy: -6, anchor: "end" },
  { label: "ラサ", x: 151, y: 240, dx: 0, dy: 17, anchor: "middle" },
  { label: "ウルムチ", x: 124, y: 109, dx: 0, dy: 16, anchor: "middle" },
  { label: "フフホト", x: 305, y: 137, dx: 0, dy: -9, anchor: "middle" },
];

// 世界的に知られる地方・地域名（点なし、範囲を示すラベルのみ）
const REGION_LABELS = [
  { label: "北京", x: 340, y: 145, dx: 15, dy: 9, anchor: "start" },
  { label: "西安", x: 284, y: 197, dx: 0, dy: 33, anchor: "middle" },
  { label: "内モンゴル自治区", x: 420, y: 90, anchor: "middle" },
  { label: "{{新疆|しんきょう}}・シルクロード", x: 105, y: 165, anchor: "middle" },
  { label: "チベット", x: 195, y: 265, anchor: "middle" },
  { label: "{{台湾|たいわん}}", x: 375, y: 296, dx: 10, dy: 4, anchor: "start" },
  { label: "海南島", x: 290, y: 337, dx: 0, dy: 17, anchor: "middle" },
];

function ChinaMap({ sites }) {
  return (
    <div style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: 16, marginBottom: 28 }}>
      <p style={{ fontSize: 12, color: COLORS.inkSoft, marginBottom: 10 }}>
        実際の海岸線をもとにした中国の位置関係図です。朱色の番号は下の一覧の城、白丸は主要都市の目安です。
      </p>
      <svg viewBox="0 0 500 366" style={{ width: "100%", maxHeight: 400, display: "block", margin: "0 auto" }}>
        <path d={CHINA_OUTLINE} fill="#DCD3B8" stroke={COLORS.mist} strokeWidth="1.2" strokeLinejoin="round" />
        <path d={TAIWAN_OUTLINE} fill="#DCD3B8" stroke={COLORS.mist} strokeWidth="1.2" strokeLinejoin="round" />

        {REGION_LABELS.map((r, i) => (
          <text
            key={`region-${i}`}
            x={r.x + (r.dx || 0)}
            y={r.y + (r.dy || 0)}
            textAnchor={r.anchor}
            style={{ fontFamily: "var(--font-serif), serif", fontSize: 10.5, fill: COLORS.inkSoft, opacity: 0.85 }}
          >
            {stripRuby(r.label)}
          </text>
        ))}

        {REFERENCE_CITIES.map((c, i) => (
          <g key={`city-${i}`}>
            <circle cx={c.x} cy={c.y} r="3.5" fill={COLORS.paper} stroke={COLORS.ink} strokeWidth="1.2" />
            <text
              x={c.x + c.dx}
              y={c.y + c.dy}
              textAnchor={c.anchor}
              style={{ fontFamily: "var(--font-serif), serif", fontSize: 10, fill: COLORS.inkSoft }}
            >
              {stripRuby(c.label)}
            </text>
          </g>
        ))}

        {sites.map((site, i) => (
          <g key={i}>
            <circle cx={site.mapX} cy={site.mapY} r="8" fill={COLORS.vermilion} stroke={COLORS.paper} strokeWidth="1.5" />
            <text
              x={site.mapX}
              y={site.mapY}
              textAnchor="middle"
              dominantBaseline="central"
              style={{ fontFamily: "var(--font-serif), serif", fontSize: 9, fontWeight: 700, fill: "#FBF8F0" }}
            >
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function ChinaCastlesPage() {
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>
          中国の城まとめ
        </h1>
        <ArticleDates path="/china-castles" />
        <ArticleJsonLd path="/china-castles" title={title} description={description} />
        <p style={{ fontSize: 13.5, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 28 }}>
          中国史には、都を守る城壁や国境を分かつ長城、<ruby>要衝<rt>ようしょう</rt></ruby>を<ruby>扼<rt>やく</rt></ruby>する関所など、数多くの「城」が登場します。
          ここでは、このサイトの年表に登場する<ruby>城郭<rt>じょうかく</rt></ruby>・関所を、由来となった時代とあわせて紹介します。
        </p>

        <InArticleAd />

        <div>
          <ChinaMap sites={RESOLVED} />

          <div className="flex flex-col gap-4">
            {RESOLVED.map((site, i) => (
              <div key={i} style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" }}>
                <div className="flex gap-3 p-3">
                  <div
                    className="flex items-center justify-center shrink-0 relative"
                    style={{ width: 96, height: 96, backgroundColor: "#EFE7D0", border: `1px solid ${COLORS.mist}`, overflow: "hidden" }}
                  >
                    <HeritageThumb imageUrl={site.imageUrl} name={site.name} type={site.type} />
                    <span
                      className="absolute flex items-center justify-center"
                      style={{
                        top: 4,
                        left: 4,
                        width: 18,
                        height: 18,
                        borderRadius: "50%",
                        backgroundColor: COLORS.vermilion,
                        color: "#FBF8F0",
                        fontFamily: "var(--font-serif), serif",
                        fontSize: 10,
                        fontWeight: 700,
                      }}
                    >
                      {i + 1}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2 flex-wrap">
                      <span style={{ fontFamily: "var(--font-serif), serif", fontSize: 15, fontWeight: 700, color: COLORS.ink }}>
                        <RubyText text={site.name} />
                      </span>
                      <span style={{ fontSize: 12, color: COLORS.goldText, fontFamily: "var(--font-serif), serif" }}><RubyText text={site.era.name} /></span>
                    </div>
                    {site.location && (
                      <div style={{ fontSize: 12, color: COLORS.vermilionSoft, marginTop: 2 }}>
                        <span aria-hidden>📍</span> <RubyText text={site.location} />
                      </div>
                    )}
                    <p style={{ fontSize: 12, lineHeight: 1.7, color: COLORS.inkSoft, marginTop: 4 }}>
                      <RubyText text={site.description} />
                    </p>
                    {site.credit && <div style={{ fontSize: 12, color: COLORS.note, marginTop: 4 }}><RubyText text={site.credit} /></div>}
                  </div>
                </div>
                {site.detail && (
                  <p className="px-3 pb-3" style={{ fontSize: 12.5, lineHeight: 1.85, color: COLORS.inkSoft }}>
                    <RubyText text={site.detail} />
                  </p>
                )}
                <HeritageGallery photos={site.gallery} name={stripRuby(site.name)} />
                <div className="px-3 pb-3">
                  <a
                    href={`/events/${site.eventSlug}`}
                    style={{ fontSize: 12, color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}
                  >
                    関連する出来事を年表で読む →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {GUIDE.map((g) => (
          <section key={g.title} style={{ marginTop: 32 }}>
            <h2 style={{ fontFamily: "var(--font-serif), serif", fontSize: 17, fontWeight: 700, color: COLORS.ink, marginBottom: 10 }}>
              <RubyText text={g.title} />
            </h2>
            {g.body.map((t, i) => (
              <p key={i} style={{ fontSize: 13, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 10 }}>
                <RubyText text={t} />
              </p>
            ))}
          </section>
        ))}

        <section style={{ marginTop: 32 }}>
          <p style={{ fontSize: 13, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 16 }}>
            歴代王朝の都の移り変わりや、中国の世界遺産も別ページで紹介しています。
          </p>
          <div className="flex items-center gap-2.5 flex-wrap">
            <NavButton href="/china-capitals" variant="solid">歴代王朝の都一覧を見る</NavButton>
            <NavButton href="/ancient-towns" variant="outline">中国の古城めぐり</NavButton>
            <NavButton href="/world-heritage" variant="outline">中国の世界遺産まとめを見る</NavButton>
          </div>
        </section>

        <A8AdBlock ad="agoda" className="mt-10" />

        <ArticleEndMatter path="/china-castles" />


        <ArticleEndAd />

        <RelatedEraGuides path="/china-castles" />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
