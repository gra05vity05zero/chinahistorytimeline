"use client";

// 年齢比べツール（/age-compare）。人物を選び、年を選ぶと、その年に各人物が何歳だったかを並べて表示する。
// 状態は URL（?p=時代ID/人物名,…&y=年）に書くので、結果をそのまま共有でき、人物ページからも ?p= つきでリンクできる。
import { useEffect, useMemo, useRef, useState } from "react";
import { COLORS } from "@/lib/constants";

const MAX_PEOPLE = 5;
const BAR_COLORS = [COLORS.vermilion, COLORS.jade, COLORS.goldText, "#4B5C8A", "#7A4E7A"];

function formatYear(y) {
  return y < 0 ? `前${-y}年` : `${y}年`;
}

// 生年からの年齢（西暦0年は無いので、紀元前→紀元後をまたぐときは1を引く）
function ageAt(born, year) {
  return year - born - (born < 0 && year > 0 ? 1 : 0);
}

// 年 year を n 年進める（0年を飛ばす）
function addYears(year, n) {
  const astro = (year < 0 ? year + 1 : year) + n;
  return astro <= 0 ? astro - 1 : astro;
}

function statusAt(p, year) {
  const about = p.bornApprox ? "約" : "";
  if (year < p.born) return { alive: false, text: `まだ生まれていない（${ageAt(year, p.born)}年後に誕生）` };
  if (year > p.died) {
    const gone = ageAt(p.died, year);
    if (p.diedUnknown) return { alive: false, text: `${gone}年前に行方不明` };
    return { alive: false, text: `${gone}年前に死去（享年${about}${p.age}歳）` };
  }
  const age = ageAt(p.born, year);
  const suffix = year === p.born ? "（この年に誕生）" : year === p.died ? (p.diedUnknown ? "（この年に行方不明）" : "（この年に死去）") : "";
  return { alive: true, age, text: `${about}${age}歳${suffix}` };
}

function ageDiffText(a, b) {
  if (a.born === b.born) return `${a.name}と${b.name}は同い年`;
  const [older, younger] = a.born < b.born ? [a, b] : [b, a];
  const about = older.bornApprox || younger.bornApprox ? "約" : "";
  return `${older.name}は${younger.name}より${about}${ageAt(older.born, younger.born)}歳年上`;
}

// 選んだ全員が生きている期間の中ほど。重ならなければ最初の人物の没年
function defaultYearFor(people) {
  if (!people.length) return 208;
  const from = Math.max(...people.map((p) => p.born));
  const to = Math.min(...people.map((p) => p.died));
  if (from <= to) return Math.round((from + to) / 2) || 1;
  return people[0].died;
}

// 1人だけ指定されたときに一緒に並べる人物：同じ時代で生涯が重なり、生年が近い順に3人
function companionsFor(person, all) {
  return all
    .filter((p) => p.id !== person.id && p.eraId === person.eraId && p.born <= person.died && p.died >= person.born)
    .sort((a, b) => Math.abs(a.born - person.born) - Math.abs(b.born - person.born))
    .slice(0, 3)
    .map((p) => p.id);
}

function readUrl(byId, all) {
  // 人物ページからのリンクは #p=（?p= だと人物の数だけ別URLができるため）、共有用のURLは ?p=
  const fromHash = new URLSearchParams(window.location.hash.slice(1));
  const params = fromHash.has("p") ? fromHash : new URLSearchParams(window.location.search);
  const ids = (params.get("p") || "")
    .split(",")
    .map((s) => s.trim())
    .filter((id) => byId.has(id));
  const unique = [...new Set(ids)].slice(0, MAX_PEOPLE);
  if (unique.length === 1) unique.push(...companionsFor(byId.get(unique[0]), all));
  const y = parseInt(params.get("y"), 10);
  return { ids: unique, year: Number.isFinite(y) && y !== 0 ? y : null };
}

export function AgeCompare({ people, events, presets, defaultIds, defaultYear }) {
  const byId = useMemo(() => new Map(people.map((p) => [p.id, p])), [people]);
  const [ids, setIds] = useState(defaultIds);
  const [year, setYear] = useState(defaultYear);
  const [yearInput, setYearInput] = useState(String(defaultYear));
  const [adding, setAdding] = useState("");
  const [ready, setReady] = useState(false);

  // 初回だけ URL から状態を読む（静的に書き出した HTML には既定の組み合わせが入っている）
  useEffect(() => {
    const fromUrl = readUrl(byId, people);
    if (fromUrl.ids.length) {
      setIds(fromUrl.ids);
      const y = fromUrl.year ?? defaultYearFor(fromUrl.ids.map((id) => byId.get(id)));
      setYear(y);
      setYearInput(String(y));
    } else if (fromUrl.year) {
      setYear(fromUrl.year);
      setYearInput(String(fromUrl.year));
    }
    setReady(true);
  }, [byId, people]);

  // URL は操作したときだけ書き換える（開いただけのときは書き換えない）
  const touched = useRef(false);
  useEffect(() => {
    if (!ready) return;
    if (!touched.current) {
      touched.current = true;
      return;
    }
    const url = `${window.location.pathname}?p=${ids.map(encodeURIComponent).join(",")}&y=${year}`;
    window.history.replaceState(null, "", url);
  }, [ids, year, ready]);

  const selected = ids.map((id) => byId.get(id)).filter(Boolean);
  const minYear = selected.length ? Math.min(...selected.map((p) => p.born)) : -600;
  const maxYear = selected.length ? Math.max(...selected.map((p) => p.died)) : 2000;
  const span = Math.max(maxYear - minYear, 1);
  const nearbyEvents = events.filter((ev) => ev.year >= minYear && ev.year <= maxYear);

  function changeYear(y) {
    setYear(y);
    setYearInput(String(y));
  }

  function onYearInput(value) {
    setYearInput(value);
    const y = parseInt(value, 10);
    if (Number.isFinite(y) && y !== 0 && Math.abs(y) <= 3000) setYear(y);
  }

  function addPerson(id) {
    if (!id || ids.includes(id) || ids.length >= MAX_PEOPLE) return;
    const next = [...ids, id];
    setIds(next);
    setAdding("");
    // 今の年が新しい人物の生涯から大きく外れていたら、全員が生きている年に寄せる
    const p = byId.get(id);
    if (year < p.born || year > p.died) {
      const people2 = next.map((x) => byId.get(x));
      const from = Math.max(...people2.map((x) => x.born));
      const to = Math.min(...people2.map((x) => x.died));
      if (from <= to) changeYear(Math.round((from + to) / 2) || 1);
    }
  }

  function applyPreset(preset) {
    setIds(preset.ids);
    changeYear(preset.year);
  }

  // 時代ごとのグループ（人物の並びは生まれた順のまま）
  const groups = useMemo(() => {
    const map = new Map();
    people.forEach((p) => {
      if (!map.has(p.eraName)) map.set(p.eraName, []);
      map.get(p.eraName).push(p);
    });
    return [...map.entries()];
  }, [people]);

  const pairs = [];
  for (let i = 0; i < selected.length; i++) for (let j = i + 1; j < selected.length; j++) pairs.push([selected[i], selected[j]]);

  const box = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "16px 18px" };
  const label = { fontSize: 12.5, fontWeight: 700, color: COLORS.ink };
  const control = { padding: "6px 8px", fontSize: 15, border: `1px solid ${COLORS.mist}`, backgroundColor: "#fff", color: COLORS.ink, maxWidth: "100%" };

  const yearPos = ((year - minYear) / span) * 100;

  return (
    <div style={box}>
      <div style={label}>よく比べられる組み合わせ</div>
      <div className="flex flex-wrap gap-2" style={{ marginTop: 8 }}>
        {presets.map((pr) => (
          <button
            key={pr.label}
            type="button"
            onClick={() => applyPreset(pr)}
            style={{ fontSize: 12, padding: "4px 10px", border: `1px solid ${COLORS.mist}`, backgroundColor: "#fff", color: COLORS.ink, cursor: "pointer" }}
          >
            {pr.label}
          </button>
        ))}
      </div>

      <div style={{ ...label, marginTop: 16 }}>比べる人物（{MAX_PEOPLE}人まで）</div>
      <div className="flex flex-wrap gap-2" style={{ marginTop: 8 }}>
        {selected.map((p, i) => (
          <span
            key={p.id}
            className="inline-flex items-center gap-1"
            style={{ fontSize: 13, padding: "3px 4px 3px 10px", backgroundColor: "#fff", border: `1px solid ${BAR_COLORS[i]}`, color: COLORS.ink }}
          >
            <span style={{ width: 8, height: 8, backgroundColor: BAR_COLORS[i], display: "inline-block" }} aria-hidden="true" />
            {p.name}
            <button
              type="button"
              onClick={() => setIds(ids.filter((x) => x !== p.id))}
              aria-label={`${p.name}を外す`}
              style={{ fontSize: 14, lineHeight: 1, padding: "0 6px", color: COLORS.inkSoft, cursor: "pointer", background: "none", border: "none" }}
            >
              ×
            </button>
          </span>
        ))}
      </div>
      {ids.length < MAX_PEOPLE && (
        <div style={{ marginTop: 8 }}>
          <label htmlFor="age-add" className="sr-only">
            人物を追加
          </label>
          <select id="age-add" value={adding} onChange={(e) => addPerson(e.target.value)} style={control}>
            <option value="">＋ 人物を追加する</option>
            {groups.map(([era, list]) => (
              <optgroup key={era} label={era}>
                {list.map((p) => (
                  <option key={p.id} value={p.id} disabled={ids.includes(p.id)}>
                    {p.name}（{formatYear(p.born)}{p.bornApprox ? "頃" : ""}〜{formatYear(p.died)}）
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      )}

      <div style={{ ...label, marginTop: 16 }}>
        <label htmlFor="age-year">比べる年</label>
        <span style={{ fontWeight: 400, fontSize: 12, color: COLORS.inkSoft, marginLeft: 8 }}>紀元前はマイナスで入力（例：-210）</span>
      </div>
      <div className="flex flex-wrap items-center gap-2" style={{ marginTop: 8 }}>
        <input id="age-year" type="number" inputMode="numeric" value={yearInput} onChange={(e) => onYearInput(e.target.value)} style={{ ...control, width: 110 }} />
        <span style={{ fontSize: 13, color: COLORS.inkSoft }}>年</span>
        {nearbyEvents.length > 0 && (
          <>
            <label htmlFor="age-event" className="sr-only">
              出来事の年を選ぶ
            </label>
            <select
              id="age-event"
              value=""
              onChange={(e) => e.target.value && changeYear(parseInt(e.target.value, 10))}
              style={{ ...control, fontSize: 13, flex: "1 1 200px" }}
            >
              <option value="">出来事の年を選ぶ</option>
              {nearbyEvents.map((ev) => (
                <option key={ev.slug} value={ev.year}>
                  {formatYear(ev.year)} {ev.title}
                </option>
              ))}
            </select>
          </>
        )}
      </div>
      {selected.length > 0 && (
        <input
          type="range"
          aria-label="年をスライダーで選ぶ"
          min={minYear}
          max={maxYear}
          value={Math.min(Math.max(year, minYear), maxYear)}
          onChange={(e) => {
            const y = parseInt(e.target.value, 10);
            changeYear(y === 0 ? 1 : y);
          }}
          style={{ width: "100%", marginTop: 10, accentColor: COLORS.vermilion }}
        />
      )}

      <div aria-live="polite" style={{ marginTop: 14 }}>
        <div style={{ fontFamily: "var(--font-serif), serif", fontSize: 20, fontWeight: 900, color: COLORS.vermilion }}>{formatYear(year)}のとき</div>
        {selected.length === 0 ? (
          <p style={{ fontSize: 12.5, color: COLORS.inkSoft, marginTop: 8 }}>人物を選んでください。</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 8, fontSize: 13.5 }}>
            <tbody>
              {selected.map((p, i) => {
                const s = statusAt(p, year);
                return (
                  <tr key={p.id} style={{ borderTop: "1px solid #DCD3B8" }}>
                    <th scope="row" style={{ textAlign: "left", padding: "8px 6px", whiteSpace: "nowrap", verticalAlign: "top" }}>
                      <span style={{ width: 8, height: 8, backgroundColor: BAR_COLORS[i], display: "inline-block", marginRight: 6 }} aria-hidden="true" />
                      <a href={p.href} style={{ color: COLORS.ink, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                        {p.name}
                      </a>
                    </th>
                    <td style={{ padding: "8px 6px", fontWeight: s.alive ? 900 : 400, fontSize: s.alive ? 17 : 12.5, color: s.alive ? COLORS.ink : COLORS.inkSoft, fontFamily: s.alive ? "var(--font-serif), serif" : undefined }}>
                      {s.text}
                    </td>
                    <td style={{ padding: "8px 6px", fontSize: 12, color: COLORS.inkSoft, whiteSpace: "nowrap", textAlign: "right", verticalAlign: "top" }}>
                      {formatYear(p.born)}
                      {p.bornApprox ? "頃" : ""}〜{formatYear(p.died)}
                      {p.diedApprox ? "頃" : ""}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {selected.length > 0 && (
        <div style={{ marginTop: 16 }} aria-hidden="true">
          <div style={{ position: "relative", paddingTop: 4 }}>
            {selected.map((p, i) => {
              const left = ((p.born - minYear) / span) * 100;
              const width = Math.max(((p.died - p.born) / span) * 100, 0.8);
              return (
                <div key={p.id} style={{ position: "relative", height: 20, marginBottom: 4 }}>
                  <div
                    style={{ position: "absolute", left: `${left}%`, width: `${width}%`, top: 3, height: 14, backgroundColor: BAR_COLORS[i], opacity: 0.85 }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      left: `${Math.min(left, 80)}%`,
                      top: 2,
                      paddingLeft: 4,
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#fff",
                      whiteSpace: "nowrap",
                      textShadow: "0 0 2px rgba(0,0,0,.6)",
                    }}
                  >
                    {p.name}
                  </span>
                </div>
              );
            })}
            {year >= minYear && year <= maxYear && (
              <div style={{ position: "absolute", left: `${yearPos}%`, top: 0, bottom: 0, width: 2, backgroundColor: COLORS.ink }} />
            )}
          </div>
          <div className="flex justify-between" style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 2 }}>
            <span>{formatYear(minYear)}</span>
            <span>{formatYear(maxYear)}</span>
          </div>
        </div>
      )}

      {pairs.length > 0 && (
        <ul style={{ marginTop: 14, fontSize: 12.5, color: COLORS.inkSoft, lineHeight: 1.9, listStyle: "disc", paddingLeft: 20 }}>
          {pairs.map(([a, b]) => (
            <li key={`${a.id}-${b.id}`}>{ageDiffText(a, b)}</li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap gap-2" style={{ marginTop: 10 }}>
        {selected.length > 0 && (
          <>
            <button type="button" onClick={() => changeYear(addYears(year, -10))} style={stepBtn}>
              −10年
            </button>
            <button type="button" onClick={() => changeYear(addYears(year, -1))} style={stepBtn}>
              −1年
            </button>
            <button type="button" onClick={() => changeYear(addYears(year, 1))} style={stepBtn}>
              ＋1年
            </button>
            <button type="button" onClick={() => changeYear(addYears(year, 10))} style={stepBtn}>
              ＋10年
            </button>
          </>
        )}
      </div>

      <p style={{ fontSize: 12, color: COLORS.note, marginTop: 10, lineHeight: 1.7 }}>
        ※ 年齢は「その年 − 生まれた年」で出した満年齢の目安です（誕生日は考えていません）。当時の数え年はこれより1歳多くなります。「約」は生年に諸説ある人物です。
      </p>
    </div>
  );
}

const stepBtn = { fontSize: 12, padding: "3px 10px", border: `1px solid ${COLORS.mist}`, backgroundColor: "#fff", color: COLORS.ink, cursor: "pointer" };
