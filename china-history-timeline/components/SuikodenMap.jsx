// /suikoden・/en/suikoden の「水滸伝ゆかりの地」地図。
// 華北〜江南（経度105.5〜122.6度・緯度28.3〜41.2度）を、緯度35度付近で縦横比を合わせた正距円筒図法で描く。
// 海岸線・河川・国境はいずれも位置関係の目安として描いたもので、厳密な測量データではない。

import { COLORS } from "@/lib/constants";
import MapScroller from "./MapScroller";

const LON_MIN = 105.5;
const LON_MAX = 122.6;
const LAT_MIN = 28.3;
const LAT_MAX = 41.2;
const KX = 42.6; // 経度1度あたり（52 × cos35°）
const KY = 52; // 緯度1度あたり
const W = Math.round((LON_MAX - LON_MIN) * KX);
const H = Math.round((LAT_MAX - LAT_MIN) * KY);

const proj = ([lon, lat]) => [(lon - LON_MIN) * KX, (LAT_MAX - lat) * KY];
const r1 = (v) => Math.round(v * 10) / 10;

function linePath(pts, closed = false) {
  const d = pts.map((p, i) => `${i ? "L" : "M"}${proj(p).map(r1).join(",")}`).join("");
  return closed ? `${d}Z` : d;
}

// 河川はCatmull-Rom曲線でなめらかにつなぐ
function smoothPath(pts) {
  const p = pts.map(proj);
  let d = `M${r1(p[0][0])},${r1(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${r1(c1[0])},${r1(c1[1])} ${r1(c2[0])},${r1(c2[1])} ${r1(p2[0])},${r1(p2[1])}`;
  }
  return d;
}

// 陸地：地図の北西角から北東角へ進み、遼東半島・渤海・山東半島・江蘇・長江河口・杭州湾・浙江の海岸をたどって南端へ
const LAND = [
  [LON_MIN, LAT_MAX], [LON_MAX, LAT_MAX], [LON_MAX, 39.5],
  // 遼東半島
  [122.1, 39.2], [121.65, 38.95], [121.25, 38.75], [121.15, 38.85], [121.45, 39.25], [121.35, 39.55], [121.7, 39.95], [122.1, 40.35],
  [122.2, 40.7],
  // 渤海北岸〜西岸
  [121.8, 40.9], [121.2, 40.85], [120.85, 40.6], [120.4, 40.25], [119.9, 39.98], [119.55, 39.85], [119.25, 39.45], [118.9, 39.15],
  [118.4, 39.05], [117.75, 38.98], [117.6, 38.65], [117.85, 38.3], [118.1, 38.15], [118.6, 38.1], [118.9, 38.0], [119.2, 37.75],
  // 莱州湾・山東半島北岸
  [119.05, 37.35], [119.2, 37.15], [119.6, 37.1], [119.95, 37.25], [120.3, 37.6], [120.75, 37.82], [121.15, 37.6], [121.5, 37.5],
  [121.95, 37.48], [122.3, 37.45], [LON_MAX, 37.35], [LON_MAX, 36.95],
  // 山東半島南岸〜江蘇
  [122.3, 36.85], [121.75, 36.8], [121.3, 36.65], [120.85, 36.4], [120.65, 36.1], [120.3, 36.0], [120.05, 35.85], [119.75, 35.55],
  [119.4, 35.1], [119.25, 34.75], [119.6, 34.45], [120.25, 34.25], [120.55, 33.65], [120.85, 33.0], [121.05, 32.55], [121.4, 32.35],
  [121.75, 32.05], [121.95, 31.75],
  // 長江河口（中ほどに崇明島が浮かぶ）
  [121.6, 31.83], [121.3, 31.87], [121.0, 31.93], [121.1, 31.78], [121.25, 31.6], [121.5, 31.42], [121.75, 31.28], [121.95, 30.88],
  // 杭州湾
  [121.6, 30.82], [121.2, 30.62], [120.85, 30.42], [120.45, 30.33], [120.85, 30.18], [121.25, 30.3], [121.6, 30.12],
  // 浙江
  [121.85, 29.95], [122.05, 29.75], [121.95, 29.5], [121.75, 29.2], [121.6, 28.95], [121.65, 28.6], [121.45, LAT_MIN],
  [LON_MIN, LAT_MIN],
];

const ISLANDS = [
  // 崇明島
  [[121.25, 31.76], [121.55, 31.73], [121.9, 31.62], [121.85, 31.54], [121.5, 31.57], [121.3, 31.66]],
  // 舟山島
  [[121.95, 30.08], [122.2, 30.12], [122.3, 29.98], [122.1, 29.92], [121.95, 29.98]],
];

const RIVERS = {
  // 上流〜開封付近までは現在とほぼ同じ流路
  yellowUpper: [
    [LON_MIN, 37.45], [106.0, 37.55], [106.25, 38.0], [106.4, 38.5], [106.75, 39.2], [106.85, 39.7], [107.1, 40.3], [107.6, 40.8],
    [108.3, 41.05], [109.0, 40.85], [109.8, 40.6], [110.5, 40.5], [111.1, 40.3], [111.2, 39.95], [111.05, 39.5], [110.85, 39.05],
    [110.6, 38.5], [110.5, 37.8], [110.45, 37.2], [110.5, 36.6], [110.45, 36.0], [110.55, 35.6], [110.35, 35.1], [110.25, 34.65],
    [110.6, 34.65], [111.2, 34.8], [111.8, 34.95], [112.4, 34.85], [113.0, 34.9], [113.6, 34.95],
  ],
  // 北宋末の黄河（北流）。大名府の近くを北東へ流れ、今の天津付近で海に注いでいた
  yellowSong: [
    [113.6, 34.95], [114.2, 35.1], [114.6, 35.5], [115.0, 35.8], [115.35, 36.25], [115.8, 36.9], [116.2, 37.5], [116.6, 38.1],
    [116.9, 38.55], [117.4, 38.88], [117.72, 38.98],
  ],
  // 現在の黄河下流（1855年以降の流路）。梁山のすぐ北を通る
  yellowModern: [
    [113.6, 34.95], [114.4, 34.92], [114.85, 34.88], [115.2, 35.25], [115.6, 35.6], [115.9, 35.85], [116.3, 36.1], [116.6, 36.4],
    [117.0, 36.72], [117.5, 37.0], [118.0, 37.3], [118.5, 37.55], [119.15, 37.75],
  ],
  yangtze: [
    [LON_MIN, 28.9], [106.0, 29.2], [106.55, 29.55], [107.4, 29.72], [108.0, 30.3], [108.4, 30.8], [109.0, 30.95], [109.5, 31.05],
    [110.4, 31.0], [111.0, 30.85], [111.3, 30.7], [111.8, 30.35], [112.2, 30.3], [112.6, 30.0], [112.95, 29.7], [113.1, 29.45],
    [113.6, 29.8], [114.0, 30.25], [114.3, 30.6], [114.8, 30.45], [115.1, 30.2], [115.6, 29.85], [116.0, 29.75], [116.6, 30.05],
    [117.05, 30.5], [117.7, 30.95], [118.4, 31.35], [118.6, 31.75], [118.8, 32.1], [119.45, 32.2], [119.9, 32.1], [120.3, 31.95],
    [120.7, 31.97], [121.0, 31.92],
  ],
  huai: [
    [113.3, 32.45], [114.1, 32.35], [115.0, 32.45], [115.6, 32.45], [116.2, 32.5], [116.8, 32.75], [117.4, 32.95], [118.0, 33.0],
    [118.5, 33.2], [119.0, 33.45], [119.4, 33.7], [119.8, 33.95], [120.25, 34.22],
  ],
  han: [
    [106.4, 33.1], [107.0, 33.07], [107.8, 33.0], [108.6, 32.85], [109.0, 32.7], [109.9, 32.8], [110.8, 32.65], [111.5, 32.55],
    [112.15, 32.05], [112.4, 31.6], [112.6, 31.2], [113.2, 30.75], [113.7, 30.6], [114.25, 30.57],
  ],
  wei: [[LON_MIN, 34.6], [106.3, 34.55], [107.15, 34.35], [108.0, 34.3], [108.95, 34.42], [109.6, 34.5], [110.25, 34.62]],
  fen: [[112.0, 38.8], [112.5, 38.0], [112.0, 37.2], [111.7, 36.6], [111.5, 36.0], [110.9, 35.6], [110.55, 35.6]],
  qiantang: [[118.2, 29.75], [118.7, 29.6], [119.0, 29.6], [119.3, 29.5], [119.65, 29.8], [119.95, 30.05], [120.2, 30.22], [120.45, 30.33]],
};

// 運河：開封から淮水へ下る汴河と、長江から杭州へ向かう江南河
const CANALS = [
  [[114.35, 34.8], [115.0, 34.55], [115.65, 34.42], [116.4, 34.0], [116.98, 33.64], [117.8, 33.45], [118.5, 33.25]],
  [[119.45, 32.2], [119.95, 31.78], [120.3, 31.55], [120.6, 31.3], [120.65, 30.8], [120.3, 30.45], [120.17, 30.28]],
];

// 1120年ごろの北宋と遼・西夏の境界の目安
const BORDERS = [
  // 宋と遼
  [[110.9, 39.85], [111.8, 39.45], [112.8, 39.4], [113.6, 39.5], [114.5, 39.3], [115.3, 39.05], [116.0, 38.95], [116.7, 38.85], [117.3, 38.9], [117.75, 38.98]],
  // 宋と西夏
  [[110.9, 39.85], [110.3, 39.0], [109.6, 38.3], [108.6, 37.5], [107.6, 37.0], [106.7, 36.5], [106.0, 36.2], [LON_MIN, 36.05]],
  // 遼と西夏
  [[110.9, 39.85], [111.0, 40.3], [110.8, LAT_MAX]],
];

// [中心経度, 中心緯度, 横半径(経度), 縦半径(緯度), 回転角]
const LAKES = [
  [120.2, 31.2, 0.33, 0.28, 0], // 太湖
  [116.25, 29.05, 0.22, 0.4, -20], // 鄱陽湖
  [112.85, 29.3, 0.38, 0.2, 10], // 洞庭湖
  [117.55, 31.6, 0.24, 0.12, 0], // 巣湖
];

const LIANGSHAN = [116.15, 35.85];
const KAIFENG = [114.35, 34.8];
const TAISHAN = [117.1, 36.25];

const LAND_FILL = "#E8DFC6";
const SEA_FILL = "#CBD9D6";
const WATER = "#6E98A6";
const BORDER = "#8A7A5C";
const HALO = "#F3EEDF";

const serif = { fontFamily: "var(--font-serif), serif" };
const halo = { paintOrder: "stroke", stroke: HALO, strokeWidth: 3.2, strokeLinejoin: "round" };

// pos は "right" | "left" | "above" | "below" | "upright"、または { dx, dy, anchor } で個別に指定する
function labelProps(x, y, pos = "right", gap = 12) {
  if (typeof pos === "object") return { x: x + pos.dx, y: y + pos.dy, textAnchor: pos.anchor || "start" };
  switch (pos) {
    case "left":
      return { x: x - gap, y: y + 5, textAnchor: "end" };
    case "above":
      return { x, y: y - gap - 2, textAnchor: "middle" };
    case "below":
      return { x, y: y + gap + 13, textAnchor: "middle" };
    case "upright":
      return { x: x + gap - 4, y: y - gap + 2, textAnchor: "start" };
    default:
      return { x: x + gap, y: y + 5, textAnchor: "start" };
  }
}

/**
 * places: [{ no, label, lon, lat, labelPos }]
 * t: 表示文言（言語ごと）
 *   { ariaLabel, scrollHint, kaifeng, liangshan, taishan, cities: [{ label, lon, lat, labelPos }],
 *     regions: [{ label, lon, lat, size, spacing }], seas: [{ label, lon, lat }], riverLabels: [{ label, lon, lat, rotate, vertical, small }],
 *     legend: { place, capital, city, songRiver, modernRiver, canal, border, marsh } }
 */
export default function SuikodenMap({ places, t }) {
  const [kx, ky] = proj(KAIFENG);
  const [lx, ly] = proj(LIANGSHAN);
  const [tx, ty] = proj(TAISHAN);

  const legendItems = [
    { key: "place", swatch: <circle cx="9" cy="7" r="6" fill={COLORS.vermilion} stroke={HALO} strokeWidth="1.2" /> },
    { key: "capital", swatch: <circle cx="9" cy="7" r="5" fill={COLORS.gold} stroke={HALO} strokeWidth="1.2" /> },
    { key: "city", swatch: <circle cx="9" cy="7" r="3" fill={COLORS.inkSoft} /> },
    { key: "marsh", swatch: <ellipse cx="9" cy="7" rx="8" ry="5" fill={WATER} fillOpacity="0.35" stroke={WATER} strokeDasharray="2 1.5" /> },
    { key: "songRiver", swatch: <path d="M1,7 L17,7" stroke={WATER} strokeWidth="2.6" /> },
    { key: "modernRiver", swatch: <path d="M1,7 L17,7" stroke={WATER} strokeWidth="1.6" strokeDasharray="1.5 2.5" strokeLinecap="round" /> },
    { key: "canal", swatch: <path d="M1,7 L17,7" stroke={WATER} strokeWidth="1.6" strokeDasharray="5 3" /> },
    { key: "border", swatch: <path d="M1,7 L17,7" stroke={BORDER} strokeWidth="1.4" strokeDasharray="6 3 1.5 3" /> },
  ];

  return (
    <div>
      {t.scrollHint && (
        <p className="sm:hidden" style={{ fontSize: 11, color: COLORS.inkSoft, marginBottom: 6 }}>
          {t.scrollHint}
        </p>
      )}
      <MapScroller focusX={lx / W}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ width: "100%", minWidth: 560, display: "block", margin: "0 auto", borderRadius: 2 }}
          role="img"
          aria-label={t.ariaLabel}
        >
          <rect x="0" y="0" width={W} height={H} fill={SEA_FILL} />
          <path d={linePath(LAND, true)} fill={LAND_FILL} stroke="#9FB3B0" strokeWidth="1" strokeLinejoin="round" />
          {ISLANDS.map((isl, i) => (
            <path key={i} d={linePath(isl, true)} fill={LAND_FILL} stroke="#9FB3B0" strokeWidth="0.8" />
          ))}

          {/* 国境の目安 */}
          {BORDERS.map((b, i) => (
            <path key={i} d={linePath(b)} fill="none" stroke={BORDER} strokeWidth="1.4" strokeDasharray="6 3 1.5 3" strokeOpacity="0.75" />
          ))}

          {/* 国名 */}
          {t.regions.map((r) => {
            const [x, y] = proj([r.lon, r.lat]);
            return (
              <text key={r.label} x={x} y={y} textAnchor="middle" style={{ ...serif, fontSize: r.size || 24, fontWeight: 700, letterSpacing: r.spacing ?? 6, fill: "#8A7A5C", fillOpacity: 0.55 }}>
                {r.label}
              </text>
            );
          })}
          {t.seas.map((s) => {
            const [x, y] = proj([s.lon, s.lat]);
            return (
              <text key={s.label} x={x} y={y} textAnchor="middle" style={{ ...serif, fontSize: 16, letterSpacing: 4, fill: "#5F8792", fontStyle: "italic" }}>
                {s.label}
              </text>
            );
          })}

          {/* 湖 */}
          {LAKES.map(([lon, lat, rx, ry, rot], i) => {
            const [x, y] = proj([lon, lat]);
            return <ellipse key={i} cx={x} cy={y} rx={rx * KX} ry={ry * KY} transform={`rotate(${rot} ${x} ${y})`} fill={SEA_FILL} stroke={WATER} strokeWidth="0.8" />;
          })}

          {/* 河川・運河 */}
          <path d={smoothPath(RIVERS.yellowModern)} fill="none" stroke={WATER} strokeWidth="1.6" strokeDasharray="1.5 3" strokeLinecap="round" strokeOpacity="0.85" />
          {CANALS.map((c, i) => (
            <path key={i} d={linePath(c)} fill="none" stroke={WATER} strokeWidth="1.6" strokeDasharray="5 3" strokeLinejoin="round" />
          ))}
          {["wei", "fen", "han", "huai", "qiantang"].map((k) => (
            <path key={k} d={smoothPath(RIVERS[k])} fill="none" stroke={WATER} strokeWidth="1.5" strokeLinecap="round" />
          ))}
          <path d={smoothPath(RIVERS.yangtze)} fill="none" stroke={WATER} strokeWidth="2.6" strokeLinecap="round" />
          <path d={smoothPath(RIVERS.yellowUpper)} fill="none" stroke={WATER} strokeWidth="2.6" strokeLinecap="round" />
          <path d={smoothPath(RIVERS.yellowSong)} fill="none" stroke={WATER} strokeWidth="2.6" strokeLinecap="round" />
          {t.riverLabels.map((r) => {
            const [x, y] = proj([r.lon, r.lat]);
            return (
              <text
                key={r.label}
                x={x}
                y={y}
                textAnchor="middle"
                transform={r.rotate ? `rotate(${r.rotate} ${x} ${y})` : undefined}
                style={{
                  ...serif,
                  ...halo,
                  fontSize: r.small ? 11.5 : 13,
                  fill: "#3F6F7E",
                  fontStyle: r.vertical ? "normal" : "italic",
                  ...(r.vertical ? { writingMode: "vertical-rl", letterSpacing: 2 } : {}),
                }}
              >
                {r.label}
              </text>
            );
          })}

          {/* 梁山泊（推定範囲） */}
          <ellipse cx={lx} cy={ly} rx="22" ry="16" fill={WATER} fillOpacity="0.35" stroke={WATER} strokeWidth="1.2" strokeDasharray="3 2" />

          {/* 泰山 */}
          <path d={`M${tx},${ty - 6}L${tx + 6},${ty + 4}L${tx - 6},${ty + 4}Z`} fill="#8A7A5C" />
          <text x={tx + 9} y={ty + 4} style={{ ...serif, ...halo, fontSize: 12.5, fill: COLORS.inkSoft }}>
            {t.taishan}
          </text>

          {/* 主要都市 */}
          {t.cities.map((c) => {
            const [x, y] = proj([c.lon, c.lat]);
            return (
              <g key={c.label}>
                <circle cx={x} cy={y} r="3.2" fill={COLORS.inkSoft} stroke={HALO} strokeWidth="1" />
                <text {...labelProps(x, y, c.labelPos, 7)} style={{ ...serif, ...halo, fontSize: 12.5, fill: COLORS.inkSoft }}>
                  {c.label}
                </text>
              </g>
            );
          })}

          {/* 都・開封 */}
          <circle cx={kx} cy={ky} r="6.5" fill={COLORS.gold} stroke={HALO} strokeWidth="1.6" />
          <text x={kx + 10} y={ky + 5} style={{ ...serif, ...halo, fontSize: 14, fontWeight: 700, fill: "#7A5C1E" }}>
            {t.kaifeng}
          </text>

          {/* 物語の舞台 */}
          {places.map((p) => {
            const [x, y] = proj([p.lon, p.lat]);
            return (
              <a key={p.no} href={`#place-${p.no}`}>
                <circle cx={x} cy={y} r="9" fill={COLORS.vermilion} stroke={HALO} strokeWidth="1.6" />
                <text x={x} y={y + 0.5} textAnchor="middle" dominantBaseline="central" style={{ ...serif, fontSize: 11.5, fontWeight: 700, fill: "#FBF8F0" }}>
                  {p.no}
                </text>
                <text {...labelProps(x, y, p.labelPos)} style={{ ...serif, ...halo, fontSize: 15, fontWeight: 700, fill: COLORS.ink }}>
                  {p.label}
                </text>
              </a>
            );
          })}
        </svg>
      </MapScroller>

      <div className="flex flex-wrap" style={{ gap: "6px 16px", marginTop: 10 }}>
        {legendItems.map((item) => (
          <span key={item.key} className="inline-flex items-center" style={{ gap: 6, fontSize: 11.5, color: COLORS.inkSoft }}>
            <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true" style={{ flexShrink: 0 }}>
              {item.swatch}
            </svg>
            {t.legend[item.key]}
          </span>
        ))}
      </div>
    </div>
  );
}
