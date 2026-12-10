// 西遊記ページ（/saiyuki とその英語版）の「玄奘の旅」地図。カスピ海〜長安、中央アジア〜インドを描く。
// 見た目は components/HistoryRegionMap.jsx（/suikoden の地図）にそろえている。
// 海岸線（lib/worldOutline.js）は x = 6.2 × (経度 + 8) + 8、y = 271.19 − 7.3108 × (緯度 − 14) で投影済みなので、
// 同じ投影を S 倍して使う。地理データは lib/xuanzangMapGeo.js、文言は t（言語ごと）で受け取る。

import { COLORS } from "@/lib/constants";
import { WORLD_OUTLINE } from "@/lib/worldOutline";
import { OUTBOUND_ROUTE, RETURN_ROUTE, INLAND_WATERS, RIVERS, DESERTS, PLATEAUS } from "@/lib/xuanzangMapGeo";
import MapScroller from "./MapScroller";

const S = 2;
const BOUNDS = { lonMin: 50, lonMax: 111.9, latMin: 15, latMax: 49 };
const FOCUS_LON = 76;

const LAND_FILL = "#E8DFC6";
const SEA_FILL = "#CBD9D6";
const COAST = "#9FB3B0";
const WATER = "#6E98A6";
const DESERT_FILL = "#D9C38E";
const PLATEAU_FILL = "#CDBE9C";
const HALO = "#F3EEDF";

const serif = { fontFamily: "var(--font-serif), serif" };
const halo = { paintOrder: "stroke", stroke: HALO, strokeWidth: 3.2, strokeLinejoin: "round" };
const r1 = (v) => Math.round(v * 10) / 10;
const proj = ([lon, lat]) => [S * (6.2 * (lon + 8) + 8), S * (271.19 - 7.3108 * (lat - 14))];

const [X0, Y0] = proj([BOUNDS.lonMin, BOUNDS.latMax]);
const [X1, Y1] = proj([BOUNDS.lonMax, BOUNDS.latMin]);
const W = X1 - X0;
const H = Y1 - Y0;

const linePath = (pts, closed = false) => {
  const d = pts.map((p, i) => `${i ? "L" : "M"}${proj(p).map(r1).join(",")}`).join("");
  return closed ? `${d}Z` : d;
};
// 河川・砂漠はCatmull-Rom曲線でなめらかにつなぐ
const smoothPath = (pts, closed = false) => {
  const p = pts.map(proj);
  const n = p.length;
  const at = (i) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${r1(p[0][0])},${r1(p[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${r1(c1[0])},${r1(c1[1])} ${r1(c2[0])},${r1(c2[1])} ${r1(p2[0])},${r1(p2[1])}`;
  }
  return closed ? `${d}Z` : d;
};

// pos は "right" | "left" | "above" | "below"、または { dx, dy, anchor }
function labelProps(x, y, pos = "right", gap = 12) {
  if (typeof pos === "object") return { x: x + pos.dx, y: y + pos.dy, textAnchor: pos.anchor || "start" };
  switch (pos) {
    case "left":
      return { x: x - gap, y: y + 5, textAnchor: "end" };
    case "above":
      return { x, y: y - gap - 2, textAnchor: "middle" };
    case "below":
      return { x, y: y + gap + 13, textAnchor: "middle" };
    default:
      return { x: x + gap, y: y + 5, textAnchor: "start" };
  }
}

const RIVER_WIDTH = { ganges: 2.4, indus: 2.4, amuDarya: 2.2, syrDarya: 2, tarim: 1.8, yellow: 2.4, brahmaputra: 1.8, yamuna: 1.4, wei: 1.4 };

function RotText({ x, y, rotate, style, children }) {
  return (
    <text x={x} y={y} textAnchor="middle" transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined} style={style}>
      {children}
    </text>
  );
}

function LegendSwatch({ k }) {
  switch (k) {
    case "outbound":
      return <path d="M1,7 L21,7" stroke={COLORS.vermilion} strokeWidth="2.6" />;
    case "return":
      return <path d="M1,7 L21,7" stroke={COLORS.jade} strokeWidth="2.4" strokeDasharray="5 3" />;
    case "place":
      return <circle cx="11" cy="7" r="6" fill={COLORS.vermilion} stroke={HALO} strokeWidth="1.2" />;
    case "city":
      return <circle cx="11" cy="7" r="3" fill={COLORS.inkSoft} />;
    case "desert":
      return <rect x="2" y="1" width="18" height="12" fill={DESERT_FILL} fillOpacity="0.55" />;
    case "plateau":
      return <rect x="2" y="1" width="18" height="12" fill={PLATEAU_FILL} fillOpacity="0.6" />;
    case "river":
      return <path d="M1,7 L21,7" stroke={WATER} strokeWidth="2.4" />;
    default:
      return null;
  }
}

const LEGEND_ORDER = ["outbound", "return", "place", "city", "river", "desert", "plateau"];

/**
 * places: [{ no, label, lon, lat, labelPos }]（朱色の番号。クリックで #place-番号 へ）
 * t: { ariaLabel, scrollHint, regions, seas, lakes, riverLabels, deserts, mountains, cities, legend }
 */
export default function XuanzangRouteMap({ places, t }) {
  const [fx] = proj([FOCUS_LON, 30]);
  const legendKeys = LEGEND_ORDER.filter((k) => t.legend?.[k]);

  return (
    <div>
      {t.scrollHint && (
        <p className="sm:hidden" style={{ fontSize: 11, color: COLORS.inkSoft, marginBottom: 6 }}>
          {t.scrollHint}
        </p>
      )}
      <MapScroller focusX={(fx - X0) / W}>
        <svg
          viewBox={`${r1(X0)} ${r1(Y0)} ${r1(W)} ${r1(H)}`}
          style={{ width: "100%", minWidth: 600, display: "block", margin: "0 auto", borderRadius: 2 }}
          role="img"
          aria-label={t.ariaLabel}
        >
          <defs>
            <clipPath id="xuanzang-clip">
              <rect x={X0} y={Y0} width={W} height={H} />
            </clipPath>
          </defs>

          <g clipPath="url(#xuanzang-clip)">
            <rect x={X0} y={Y0} width={W} height={H} fill={SEA_FILL} />
            <path d={WORLD_OUTLINE} transform={`scale(${S})`} fill={LAND_FILL} stroke={COAST} strokeWidth={1 / S} strokeLinejoin="round" />

            {/* 高原・砂漠 */}
            {Object.entries(PLATEAUS).map(([id, pts]) => (
              <path key={id} d={smoothPath(pts, true)} fill={PLATEAU_FILL} fillOpacity="0.55" />
            ))}
            {Object.entries(DESERTS).map(([id, pts]) => (
              <path key={id} d={smoothPath(pts, true)} fill={DESERT_FILL} fillOpacity="0.5" />
            ))}

            {/* 国・地域の名前 */}
            {t.regions?.map((r) => {
              const [x, y] = proj([r.lon, r.lat]);
              return (
                <text
                  key={r.label}
                  x={x}
                  y={y}
                  textAnchor="middle"
                  style={{ ...serif, fontSize: r.size || 22, fontWeight: 700, letterSpacing: r.spacing ?? 6, fill: "#8A7A5C", fillOpacity: 0.55 }}
                >
                  {r.label}
                </text>
              );
            })}
            {t.deserts?.map((d) => {
              const [x, y] = proj([d.lon, d.lat]);
              return (
                <RotText key={d.label} x={x} y={y} rotate={d.rotate} style={{ ...serif, fontSize: d.small ? 11 : 12.5, letterSpacing: 2, fill: "#8C6E2E" }}>
                  {d.label}
                </RotText>
              );
            })}

            {/* 内陸の海・湖 */}
            {Object.entries(INLAND_WATERS).map(([id, pts]) => (
              <path key={id} d={smoothPath(pts, true)} fill={SEA_FILL} stroke={WATER} strokeWidth="0.9" />
            ))}
            {t.seas?.map((s) => {
              const [x, y] = proj([s.lon, s.lat]);
              return (
                <RotText key={s.label} x={x} y={y} rotate={s.rotate} style={{ ...serif, fontSize: s.size || 16, letterSpacing: 4, fill: "#5F8792", fontStyle: "italic" }}>
                  {s.label}
                </RotText>
              );
            })}

            {/* 河川 */}
            {Object.entries(RIVERS).map(([id, pts]) => (
              <path key={id} d={smoothPath(pts)} fill="none" stroke={WATER} strokeWidth={RIVER_WIDTH[id] || 1.6} strokeLinecap="round" strokeLinejoin="round" />
            ))}
            {[...(t.riverLabels || []), ...(t.lakes || [])].map((r) => {
              const [x, y] = proj([r.lon, r.lat]);
              return (
                <RotText key={r.label} x={x} y={y} rotate={r.rotate} style={{ ...serif, ...halo, fontSize: 11.5, fill: "#3F6F7E", fontStyle: "italic" }}>
                  {r.label}
                </RotText>
              );
            })}

            {/* 山脈 */}
            {t.mountains?.map((m) => {
              const [x, y] = proj([m.lon, m.lat]);
              return (
                <RotText key={m.label} x={x} y={y} rotate={m.rotate} style={{ ...serif, ...halo, fontSize: 12, letterSpacing: m.spacing ?? 3, fill: "#7A6A4C" }}>
                  {m.label}
                </RotText>
              );
            })}

            {/* 経路 */}
            <path d={linePath(RETURN_ROUTE)} fill="none" stroke={COLORS.jade} strokeWidth="2.4" strokeDasharray="6 4" strokeLinejoin="round" />
            <path d={linePath(OUTBOUND_ROUTE)} fill="none" stroke={COLORS.vermilion} strokeWidth="2.6" strokeLinejoin="round" strokeOpacity="0.85" />

            {/* 主な都市 */}
            {t.cities?.map((c) => {
              const [x, y] = proj([c.lon, c.lat]);
              return (
                <g key={c.label}>
                  <circle cx={x} cy={y} r="3.2" fill={COLORS.inkSoft} stroke={HALO} strokeWidth="1" />
                  <text {...labelProps(x, y, c.labelPos, 7)} style={{ ...serif, ...halo, fontSize: 12, fill: COLORS.inkSoft }}>
                    {c.label}
                  </text>
                </g>
              );
            })}

            {/* 朱色の番号の地点 */}
            {places.map((p) => {
              const [x, y] = proj([p.lon, p.lat]);
              return (
                <a key={p.no} href={`#place-${p.no}`}>
                  <circle cx={x} cy={y} r="9" fill={COLORS.vermilion} stroke={HALO} strokeWidth="1.6" />
                  <text x={x} y={y + 0.5} textAnchor="middle" dominantBaseline="central" style={{ ...serif, fontSize: 11.5, fontWeight: 700, fill: "#FBF8F0" }}>
                    {p.no}
                  </text>
                  <text {...labelProps(x, y, p.labelPos)} style={{ ...serif, ...halo, fontSize: 14.5, fontWeight: 700, fill: COLORS.ink }}>
                    {p.label}
                  </text>
                </a>
              );
            })}
          </g>
        </svg>
      </MapScroller>

      <div className="flex flex-wrap" style={{ gap: "6px 16px", marginTop: 10 }}>
        {legendKeys.map((k) => (
          <span key={k} className="inline-flex items-center" style={{ gap: 6, fontSize: 11.5, color: COLORS.inkSoft }}>
            <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true" style={{ flexShrink: 0 }}>
              <LegendSwatch k={k} />
            </svg>
            {t.legend[k]}
          </span>
        ))}
      </div>
    </div>
  );
}
