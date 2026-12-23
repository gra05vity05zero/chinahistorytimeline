"use client";

// 歴史上の地名と今の地名（/place-names）の検索つき一覧と地図。
// 昔の名前・別名・読みがな・今の地名・省のどれでも絞り込める。行か地図の点を押すと、その地名を地図で強調する。
import { useMemo, useState } from "react";
import Link from "next/link";
import { COLORS } from "@/lib/constants";
import { RubyText } from "@/components/Ruby";
import { CHINA_OUTLINE, TAIWAN_OUTLINE } from "@/lib/chinaOutline";
import { PLACE_KINDS } from "@/lib/placeNames";

// 他の地図ページと同じ図法（viewBox 0 0 500 366）
function project(lon, lat) {
  return [340 + 7.495 * (lon - 116.4), 145 - 9.343 * (lat - 39.9)];
}

const KIND_COLOR = { city: COLORS.vermilion, battle: COLORS.jade, region: COLORS.goldText };

const plain = (t) => String(t).replace(/\{\{(.+?)\|(.+?)\}\}/g, "$1");
const readings = (t) => [...String(t).matchAll(/\{\{.+?\|(.+?)\}\}/g)].map((m) => m[1]);
// カタカナ→ひらがな、空白除去、小文字化して比べる
function norm(s) {
  return String(s)
    .toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/\s+/g, "");
}

export function PlaceNameFinder({ places }) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("all");
  const [selected, setSelected] = useState(null);

  const indexed = useMemo(
    () =>
      places.map((p) => ({
        ...p,
        key: norm([plain(p.name), ...readings(p.name), ...p.aliases, p.modern, p.province].join(" ")),
      })),
    [places]
  );

  const q = norm(query);
  const shown = indexed.filter((p) => (kind === "all" || p.kind === kind) && (!q || p.key.includes(q)));
  const onMap = shown.filter((p) => p.lon !== undefined);
  // 同じ場所（例：建康と天京はどちらも南京）の点は1つにまとめ、名前を並べて出す
  const groups = [];
  const byPos = new Map();
  onMap.forEach((p) => {
    const k = `${p.lon},${p.lat}`;
    if (!byPos.has(k)) {
      byPos.set(k, []);
      groups.push(byPos.get(k));
    }
    byPos.get(k).push(p);
  });
  const showAllLabels = groups.length <= 12;
  const sel = shown.find((p) => p.id === selected) || null;

  function pick(id) {
    setSelected(id === selected ? null : id);
  }

  const chip = (active) => ({
    fontSize: 12,
    padding: "4px 10px",
    border: `1px solid ${active ? COLORS.ink : COLORS.mist}`,
    backgroundColor: active ? COLORS.ink : "#fff",
    color: active ? "#FBF8F0" : COLORS.ink,
    cursor: "pointer",
  });

  return (
    <div>
      <div style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "14px 16px" }}>
        <label htmlFor="place-q" style={{ fontSize: 12.5, fontWeight: 700, color: COLORS.ink }}>
          地名で探す（昔の名前・今の名前・読みがなのどれでも）
        </label>
        <input
          id="place-q"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="例：長安、けんこう、南京、汴京"
          style={{ display: "block", width: "100%", marginTop: 8, padding: "7px 10px", fontSize: 16, border: `1px solid ${COLORS.mist}`, backgroundColor: "#fff", color: COLORS.ink }}
        />
        <div className="flex flex-wrap gap-2" style={{ marginTop: 10 }} role="group" aria-label="種類で絞り込む">
          <button type="button" onClick={() => setKind("all")} style={chip(kind === "all")} aria-pressed={kind === "all"}>
            すべて
          </button>
          {PLACE_KINDS.map((k) => (
            <button key={k.id} type="button" onClick={() => setKind(k.id)} style={chip(kind === k.id)} aria-pressed={kind === k.id}>
              {k.label}
            </button>
          ))}
        </div>
        <div aria-live="polite" style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 8 }}>
          {shown.length}件の地名
        </div>
      </div>

      <div style={{ marginTop: 14, backgroundColor: "#F4EFE2", border: "1px solid #DCD3B8" }}>
        <svg viewBox="40 20 450 330" style={{ width: "100%", display: "block" }} role="img" aria-label="地名の今の位置を示した中国の地図">
          <path d={CHINA_OUTLINE} fill="#E4DBC4" stroke={COLORS.mist} strokeWidth="1" strokeLinejoin="round" />
          <path d={TAIWAN_OUTLINE} fill="#E4DBC4" stroke={COLORS.mist} strokeWidth="1" />
          {groups.map((g) => {
            const [x, y] = project(g[0].lon, g[0].lat);
            const isSel = g.some((p) => p.id === sel?.id);
            const names = g.map((p) => plain(p.name)).join("・");
            return (
              <g key={g[0].id} onClick={() => pick(isSel ? sel.id : g[0].id)} style={{ cursor: "pointer" }}>
                <title>{`${names} → ${g[0].modern}`}</title>
                <circle cx={x} cy={y} r={isSel ? 6 : 3.6} fill={KIND_COLOR[g[0].kind]} stroke="#fff" strokeWidth={isSel ? 2 : 1} opacity={sel && !isSel ? 0.45 : 1} />
                {(isSel || showAllLabels) && (
                  <text x={x + 7} y={y + 4} fontSize={isSel ? 13 : 10.5} fontWeight="700" fill={COLORS.ink} stroke="#F4EFE2" strokeWidth="3" paintOrder="stroke">
                    {names}
                    {isSel ? `（今の${g[0].modern.replace(/（.*?）/g, "")}）` : ""}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <div className="flex flex-wrap gap-3" style={{ fontSize: 12, color: COLORS.inkSoft, padding: "0 12px 8px" }}>
          {PLACE_KINDS.filter((k) => k.id !== "region").map((k) => (
            <span key={k.id} className="inline-flex items-center gap-1">
              <span style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: KIND_COLOR[k.id], display: "inline-block" }} aria-hidden="true" />
              {k.label}
            </span>
          ))}
          <span>点を押すと名前が出ます（地方・州の名前は地図に載せていません）</span>
        </div>
      </div>

      <ul style={{ marginTop: 14 }}>
        {shown.map((p) => {
          const isSel = sel?.id === p.id;
          return (
            <li
              key={p.id}
              id={`place-${p.id}`}
              style={{
                backgroundColor: isSel ? "#FFF8E8" : "#FBF8F0",
                border: `1px solid ${isSel ? COLORS.gold : "#DCD3B8"}`,
                borderLeft: `4px solid ${KIND_COLOR[p.kind]}`,
                padding: "10px 14px",
                marginBottom: 8,
              }}
            >
              <button
                type="button"
                onClick={() => pick(p.id)}
                disabled={p.lon === undefined}
                style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", padding: 0, cursor: p.lon === undefined ? "default" : "pointer" }}
                aria-label={p.lon === undefined ? undefined : `${plain(p.name)}を地図で示す`}
              >
                <span style={{ fontFamily: "var(--font-serif), serif", fontSize: 17, fontWeight: 900, color: COLORS.ink }}>
                  <RubyText text={p.name} />
                </span>
                <span style={{ fontSize: 13, color: COLORS.inkSoft, margin: "0 6px" }}>→</span>
                <span style={{ fontSize: 15, fontWeight: 700, color: COLORS.vermilion }}>{p.modern}</span>
                {p.province !== p.modern && <span style={{ fontSize: 12, color: COLORS.inkSoft, marginLeft: 6 }}>（{p.province}）</span>}
              </button>
              <div style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 4 }}>
                {PLACE_KINDS.find((k) => k.id === p.kind).label}・{p.era}
                {p.aliases.length > 0 && <>　別名：{p.aliases.join("、")}</>}
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.8, color: COLORS.inkSoft, marginTop: 6 }}>
                <RubyText text={p.note} />
              </p>
              {p.links.length > 0 && (
                <div className="flex flex-wrap gap-x-4 gap-y-1" style={{ fontSize: 12, marginTop: 4 }}>
                  {p.links.map((l) => (
                    <Link key={l.href} href={l.href} style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                      {l.label} →
                    </Link>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {shown.length === 0 && <p style={{ fontSize: 13, color: COLORS.inkSoft, marginTop: 12 }}>見つかりませんでした。別の書き方や、今の地名でも探してみてください。</p>}
    </div>
  );
}
