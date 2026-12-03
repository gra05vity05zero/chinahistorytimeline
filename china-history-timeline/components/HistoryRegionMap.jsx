// 華北〜江南の歴史地図（/suikoden・/yangjiajiang とその英語版で共用）。
// 緯度35度付近で縦横比を合わせた正距円筒図法で、spec.bounds の範囲を切り出して描く。
// 地理データは lib/mapGeo.js。spec（言語共通の描画内容）と t（言語ごとの文言と注記の位置）を受け取る。

import { COLORS } from "@/lib/constants";
import { LAND, ISLANDS, RIVERS, CANALS, BORDERS, LAKES } from "@/lib/mapGeo";
import MapScroller from "./MapScroller";

const KX = 42.6; // 経度1度あたり（52 × cos35°）
const KY = 52; // 緯度1度あたり

const LAND_FILL = "#E8DFC6";
const SEA_FILL = "#CBD9D6";
const COAST = "#9FB3B0";
const WATER = "#6E98A6";
const BORDER = "#8A7A5C";
const HALO = "#F3EEDF";

const serif = { fontFamily: "var(--font-serif), serif" };
const halo = { paintOrder: "stroke", stroke: HALO, strokeWidth: 3.2, strokeLinejoin: "round" };
const r1 = (v) => Math.round(v * 10) / 10;

// 河川の描き方：major = 大河（太線）、minor = 支流など（細線）、dotted = 現在の流路など参考の流れ（点線）
const RIVER_STYLE = {
  major: { strokeWidth: 2.6 },
  minor: { strokeWidth: 1.5 },
  dotted: { strokeWidth: 1.6, strokeDasharray: "1.5 3", strokeOpacity: 0.85 },
};
const BORDER_STYLE = { stroke: BORDER, strokeWidth: 1.4, strokeDasharray: "6 3 1.5 3" };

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

function legendSwatch(key, areaColor, hatchId) {
  switch (key) {
    case "place":
      return <circle cx="9" cy="7" r="6" fill={COLORS.vermilion} stroke={HALO} strokeWidth="1.2" />;
    case "capital":
      return <circle cx="9" cy="7" r="5" fill={COLORS.gold} stroke={HALO} strokeWidth="1.2" />;
    case "city":
      return <circle cx="9" cy="7" r="3" fill={COLORS.inkSoft} />;
    case "marsh":
      return <ellipse cx="9" cy="7" rx="8" ry="5" fill={WATER} fillOpacity="0.35" stroke={WATER} strokeDasharray="2 1.5" />;
    case "area":
      return <rect x="1" y="1" width="16" height="12" fill={`url(#${hatchId}-legend)`} stroke={areaColor} strokeDasharray="2 1.5" />;
    case "mountain":
      return <path d="M9,2L15,12L3,12Z" fill={BORDER} />;
    case "river":
      return <path d="M1,7 L17,7" stroke={WATER} strokeWidth="2.6" />;
    case "dottedRiver":
      return <path d="M1,7 L17,7" stroke={WATER} strokeWidth="1.6" strokeDasharray="1.5 2.5" strokeLinecap="round" />;
    case "canal":
      return <path d="M1,7 L17,7" stroke={WATER} strokeWidth="1.6" strokeDasharray="5 3" />;
    case "border":
      return <path d="M1,7 L17,7" {...BORDER_STYLE} />;
    default:
      return null;
  }
}

const LEGEND_ORDER = ["place", "capital", "city", "mountain", "area", "marsh", "river", "dottedRiver", "canal", "border"];

/**
 * spec: {
 *   id, bounds: { lonMin, lonMax, latMin, latMax }, focus: [経度, 緯度]（狭い画面で最初に見せる位置）,
 *   rivers: [{ id, kind }], canals: [id], borders: [id], lakes: [id],
 *   areas: [{ points, color }]（斜線で塗る範囲）, marshes: [{ lon, lat, rx, ry }]（rx・ryは表示上のpx）
 * }
 * places: [{ no, label, lon, lat, labelPos, href }]（朱色の番号。href を省くと #place-番号）
 * t: { ariaLabel, scrollHint, capital: { label, lon, lat, labelPos }, cities, mountains, regions, seas, riverLabels,
 *      areaLabels, legend: { place, capital, ... } }（legend にあるキーだけ凡例に出す）
 */
export default function HistoryRegionMap({ spec, places, t }) {
  const { lonMin, lonMax, latMin, latMax } = spec.bounds;
  const W = Math.round((lonMax - lonMin) * KX);
  const H = Math.round((latMax - latMin) * KY);
  const proj = ([lon, lat]) => [(lon - lonMin) * KX, (latMax - lat) * KY];

  const linePath = (pts, closed = false) => {
    const d = pts.map((p, i) => `${i ? "L" : "M"}${proj(p).map(r1).join(",")}`).join("");
    return closed ? `${d}Z` : d;
  };
  // 河川はCatmull-Rom曲線でなめらかにつなぐ
  const smoothPath = (pts) => {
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
  };

  const hatchId = `hatch-${spec.id}`;
  const areaColor = spec.areas?.[0]?.color || BORDER;
  const [fx] = proj(spec.focus);
  const riverOrder = { dotted: 0, minor: 1, major: 2 };
  const rivers = [...(spec.rivers || [])].sort((a, b) => riverOrder[a.kind] - riverOrder[b.kind]);
  const legendKeys = LEGEND_ORDER.filter((k) => t.legend?.[k]);

  return (
    <div>
      {t.scrollHint && (
        <p className="sm:hidden" style={{ fontSize: 11, color: COLORS.inkSoft, marginBottom: 6 }}>
          {t.scrollHint}
        </p>
      )}
      <MapScroller focusX={fx / W}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ width: "100%", minWidth: 560, display: "block", margin: "0 auto", borderRadius: 2 }}
          role="img"
          aria-label={t.ariaLabel}
        >
          <defs>
            <clipPath id={`${hatchId}-clip`}>
              <rect x="0" y="0" width={W} height={H} />
            </clipPath>
            {spec.areas?.map((a, i) => (
              <pattern key={i} id={`${hatchId}-${i}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="7" stroke={a.color} strokeWidth="1.6" strokeOpacity="0.4" />
              </pattern>
            ))}
          </defs>

          <g clipPath={`url(#${hatchId}-clip)`}>
            <rect x="0" y="0" width={W} height={H} fill={SEA_FILL} />
            <path d={linePath(LAND, true)} fill={LAND_FILL} stroke={COAST} strokeWidth="1" strokeLinejoin="round" />
            {ISLANDS.map((isl, i) => (
              <path key={i} d={linePath(isl, true)} fill={LAND_FILL} stroke={COAST} strokeWidth="0.8" />
            ))}

            {/* 斜線で示す範囲（燕雲十六州など） */}
            {spec.areas?.map((a, i) => (
              <path key={i} d={linePath(a.points, true)} fill={`url(#${hatchId}-${i})`} stroke={a.color} strokeWidth="1.3" strokeDasharray="4 3" />
            ))}

            {/* 国境の目安 */}
            {spec.borders?.map((id) => (
              <path key={id} d={linePath(BORDERS[id])} fill="none" {...BORDER_STYLE} strokeOpacity="0.75" />
            ))}

            {/* 国名 */}
            {t.regions?.map((r) => {
              const [x, y] = proj([r.lon, r.lat]);
              return (
                <text
                  key={r.label}
                  x={x}
                  y={y}
                  textAnchor="middle"
                  style={{ ...serif, fontSize: r.size || 24, fontWeight: 700, letterSpacing: r.spacing ?? 6, fill: r.color || BORDER, fillOpacity: 0.55 }}
                >
                  {r.label}
                </text>
              );
            })}
            {t.seas?.map((s) => {
              const [x, y] = proj([s.lon, s.lat]);
              return (
                <text key={s.label} x={x} y={y} textAnchor="middle" style={{ ...serif, fontSize: 16, letterSpacing: 4, fill: "#5F8792", fontStyle: "italic" }}>
                  {s.label}
                </text>
              );
            })}

            {/* 湖 */}
            {spec.lakes?.map((id) => {
              const [lon, lat, rx, ry, rot] = LAKES[id];
              const [x, y] = proj([lon, lat]);
              return <ellipse key={id} cx={x} cy={y} rx={rx * KX} ry={ry * KY} transform={`rotate(${rot} ${x} ${y})`} fill={SEA_FILL} stroke={WATER} strokeWidth="0.8" />;
            })}

            {/* 河川・運河 */}
            {spec.canals?.map((id) => (
              <path key={id} d={linePath(CANALS[id])} fill="none" stroke={WATER} strokeWidth="1.6" strokeDasharray="5 3" strokeLinejoin="round" />
            ))}
            {rivers.map((r) => (
              <path key={r.id} d={smoothPath(RIVERS[r.id])} fill="none" stroke={WATER} strokeLinecap="round" {...RIVER_STYLE[r.kind]} />
            ))}
            {t.riverLabels?.map((r) => {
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

            {/* 湖沼の推定範囲（梁山泊など） */}
            {spec.marshes?.map((m, i) => {
              const [x, y] = proj([m.lon, m.lat]);
              return <ellipse key={i} cx={x} cy={y} rx={m.rx} ry={m.ry} fill={WATER} fillOpacity="0.35" stroke={WATER} strokeWidth="1.2" strokeDasharray="3 2" />;
            })}

            {/* 範囲の名前 */}
            {t.areaLabels?.map((a) => {
              const [x, y] = proj([a.lon, a.lat]);
              return (
                <text key={a.label} x={x} y={y} textAnchor="middle" style={{ ...serif, ...halo, fontSize: 14, fontWeight: 700, fill: a.color || areaColor }}>
                  {a.label}
                </text>
              );
            })}

            {/* 山・山脈 */}
            {t.mountains?.map((m) => {
              const [x, y] = proj([m.lon, m.lat]);
              if (m.range) {
                return (
                  <text
                    key={m.label}
                    x={x}
                    y={y}
                    textAnchor="middle"
                    transform={m.rotate ? `rotate(${m.rotate} ${x} ${y})` : undefined}
                    style={{ ...serif, ...halo, fontSize: 12, letterSpacing: 3, fill: "#7A6A4C" }}
                  >
                    {m.label}
                  </text>
                );
              }
              return (
                <g key={m.label}>
                  <path d={`M${x},${y - 6}L${x + 6},${y + 4}L${x - 6},${y + 4}Z`} fill={BORDER} />
                  <text {...labelProps(x, y, m.labelPos, 9)} style={{ ...serif, ...halo, fontSize: 12.5, fill: COLORS.inkSoft }}>
                    {m.label}
                  </text>
                </g>
              );
            })}

            {/* 主要都市 */}
            {t.cities?.map((c) => {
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

            {/* 都 */}
            {t.capital &&
              (() => {
                const [x, y] = proj([t.capital.lon, t.capital.lat]);
                return (
                  <g>
                    <circle cx={x} cy={y} r="6.5" fill={COLORS.gold} stroke={HALO} strokeWidth="1.6" />
                    <text {...labelProps(x, y, t.capital.labelPos, 10)} style={{ ...serif, ...halo, fontSize: 14, fontWeight: 700, fill: "#7A5C1E" }}>
                      {t.capital.label}
                    </text>
                  </g>
                );
              })()}

            {/* 朱色の番号の地点 */}
            {places.map((p) => {
              const [x, y] = proj([p.lon, p.lat]);
              return (
                <a key={p.no} href={p.href || `#place-${p.no}`}>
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
          </g>
        </svg>
      </MapScroller>

      <div className="flex flex-wrap" style={{ gap: "6px 16px", marginTop: 10 }}>
        {legendKeys.map((key) => (
          <span key={key} className="inline-flex items-center" style={{ gap: 6, fontSize: 11.5, color: COLORS.inkSoft }}>
            <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true" style={{ flexShrink: 0 }}>
              {key === "area" && (
                <defs>
                  <pattern id={`${hatchId}-legend`} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1="0" y1="0" x2="0" y2="4" stroke={areaColor} strokeWidth="1.2" strokeOpacity="0.5" />
                  </pattern>
                </defs>
              )}
              {legendSwatch(key, areaColor, hatchId)}
            </svg>
            {t.legend[key]}
          </span>
        ))}
      </div>
    </div>
  );
}
