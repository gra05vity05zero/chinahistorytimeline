// 比較年表シリーズ（中国・ヨーロッパ／中国・世界）の本文。日英ページで共有する
import Link from "next/link";
import { COLORS, stripRuby } from "@/lib/constants";
import { RubyText } from "@/components/Ruby";
import { buildTimeline, buildTable, buildJumps, pick } from "@/lib/comparison/build";

const serif = { fontFamily: "var(--font-serif), serif" };
const LINK = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };
const card = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };
const cell = { padding: "6px 6px", verticalAlign: "top" };
const BAND = {
  cn: ["rgba(166, 51, 42, 0.06)", "rgba(166, 51, 42, 0.13)"],
  ot: ["rgba(62, 92, 78, 0.07)", "rgba(62, 92, 78, 0.15)"],
};

const UI = {
  table: ["王朝ごとの早見表", "Quick reference by dynasty"],
  dynasty: ["中国の王朝", "Chinese dynasty"],
  jump: ["時代を選んでジャンプ", "JUMP TO A PERIOD"],
  china: ["中国", "China"],
  chinaSide: ["中国側：", "China: "],
  timeline: ["年代順の対照年表", "Timeline in date order"],
  same: ["同じ年・近い年に起きた出来事", "In the same year"],
  faq: ["よくある疑問", "Frequently asked questions"],
  again: ["↑ 時代を選び直す", "↑ Choose another period"],
  scroll: ["表は横にスクロールできます →", "Scroll the table sideways →"],
};

// FAQPage の構造化データ用
export function comparisonFaq(data, lang) {
  return data.FAQ.map(([q, a]) => ({ q: stripRuby(pick(q, lang)), a: stripRuby(pick(a, lang)) }));
}

function bandStyle(side, row) {
  const i = row.band[side];
  if (i < 0) return {};
  const boundary = row.starts && row.entry.side === side && i > 0;
  return { backgroundColor: BAND[side][i % 2], borderTop: boundary ? `1px dashed ${COLORS.mist}` : undefined };
}

function H2({ children, id }) {
  return (
    <h2 id={id} style={{ ...serif, fontSize: 18, fontWeight: 700, color: COLORS.ink, marginTop: 32, marginBottom: 10, scrollMarginTop: 16 }}>
      {children}
    </h2>
  );
}

function Entry({ entry, lang }) {
  const cn = entry.side === "cn";
  return (
    <div>
      <div style={{ ...serif, fontSize: 13.5, fontWeight: 700, color: COLORS.goldText }}>{entry.label}</div>
      {cn ? (
        <Link href={entry.href} style={{ ...serif, fontSize: 13.5, fontWeight: 700, ...LINK }}>
          <RubyText text={entry.event} />
        </Link>
      ) : (
        <div style={{ ...serif, fontSize: 13.5, fontWeight: 700, color: COLORS.ink }}>
          <RubyText text={entry.event} />
        </div>
      )}
      <div style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 2 }}>
        {cn ? <Link href={entry.eraHref} style={LINK}><RubyText text={entry.era} /></Link> : <RubyText text={entry.era} />}
      </div>
      {entry.china && (
        <Link href={entry.china.href} className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5" style={{ fontSize: 12, color: COLORS.vermilion, ...card }}>
          <span aria-hidden>←</span>
          <span>{pick(UI.chinaSide, lang)}<RubyText text={entry.china.label} /></span>
        </Link>
      )}
    </div>
  );
}

function Chips({ heading, jumps, color }) {
  return (
    <div className="flex items-baseline gap-2">
      <div className="shrink-0" style={{ fontSize: 12, fontWeight: 700, color, width: 62 }}>{heading}</div>
      <div className="flex flex-wrap gap-1.5">
        {jumps.map((j) => (
          <a key={j.href} href={j.href} className="px-2 py-0.5 hover:underline" style={{ fontSize: 12, color, backgroundColor: "#fff", border: `1px solid ${COLORS.mist}` }}>
            <RubyText text={j.label} />
          </a>
        ))}
      </div>
    </div>
  );
}

function SimpleTable({ head, rows }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5, lineHeight: 1.7, color: COLORS.inkSoft }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${COLORS.mist}`, textAlign: "left" }}>
            {head.map((h, i) => <th key={i} scope="col" style={cell}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} style={{ borderBottom: "1px solid #E6DEC6" }}>
              {r.map((c, j) => <td key={j} style={{ ...cell, fontWeight: j === 0 ? 700 : 400 }}><RubyText text={c} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// from: 年表に載せる中国側の最初の年。banded: 相手側も時代順に区切れる（地域別でない）とき true
export function ComparisonTimeline({ data, lang = "ja", from, banded = false, otherName }) {
  const p = (t) => pick(t, lang);
  const timeline = buildTimeline({ others: data.EVENTS, groups: data.GROUPS, from, banded, lang });
  const table = buildTable(data.TABLE, timeline, lang);
  const wide = data.COLUMNS.length > 1;
  const sticky = wide ? { position: "sticky", left: 0, backgroundColor: COLORS.paper, zIndex: 1 } : {};
  const other = p(otherName);

  return (
    <>
      <H2 id="table">{p(UI.table)}</H2>
      {wide && <p className="md:hidden" style={{ fontSize: 12, color: COLORS.inkSoft, marginBottom: 6 }}>{p(UI.scroll)}</p>}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", minWidth: wide ? 620 : undefined, borderCollapse: "collapse", fontSize: 12.5, lineHeight: 1.65, color: COLORS.inkSoft }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${COLORS.mist}`, textAlign: "left" }}>
              <th scope="col" style={{ ...cell, ...sticky }}>{p(UI.dynasty)}</th>
              {data.COLUMNS.map((c, i) => <th key={i} scope="col" style={cell}><RubyText text={p(c)} /></th>)}
            </tr>
          </thead>
          <tbody>
            {table.map((row) => (
              <tr key={row.id} style={{ borderBottom: "1px solid #E6DEC6" }}>
                <th scope="row" style={{ ...cell, ...sticky, textAlign: "left", width: wide ? 108 : 130 }}>
                  <Link href={row.href} style={LINK}><RubyText text={row.name} /></Link>
                  <div style={{ fontSize: 12, fontWeight: 400, marginTop: 1 }}><RubyText text={row.period} /></div>
                </th>
                {row.cells.map((c, i) => (
                  <td key={i} style={cell}>
                    {!wide && row.anchor ? <a href={row.anchor} style={{ color: COLORS.ink }}><RubyText text={c} /></a> : <RubyText text={c} />}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H2 id="same">{p(UI.same)}</H2>
      <SimpleTable head={data.SAME_HEAD.map(p)} rows={data.SAME.map(([yj, ye, cj, ce, oj, oe]) => (lang === "en" ? [ye, ce, oe] : [yj, cj, oj]))} />

      {data.PAIRS && (
        <>
          <H2 id="people">{p(data.PAIRS_TITLE)}</H2>
          <SimpleTable head={data.PAIRS_HEAD.map(p)} rows={data.PAIRS.map((r) => r.map(p))} />
        </>
      )}

      <H2 id="timeline">{p(UI.timeline)}</H2>
      <nav id="era-jump" aria-label={p(UI.jump)} className="px-3 py-3 mb-6 flex flex-col gap-2" style={{ ...card, scrollMarginTop: 16 }}>
        <div style={{ ...serif, fontSize: 12, fontWeight: 700, color: COLORS.goldText, letterSpacing: "0.1em" }}>{p(UI.jump)}</div>
        <Chips heading={p(UI.china)} jumps={buildJumps(timeline, "cn")} color={COLORS.vermilion} />
        {banded && <Chips heading={other} jumps={buildJumps(timeline, "ot")} color={COLORS.ink} />}
      </nav>

      <div className="flex items-center justify-center gap-4 mb-3" style={{ fontSize: 12, color: COLORS.inkSoft }}>
        <span style={{ color: COLORS.vermilion, fontWeight: 700 }}>← {p(UI.china)}</span>
        <span style={{ color: COLORS.note }}>|</span>
        <span style={{ color: COLORS.ink, fontWeight: 700 }}>{other} →</span>
      </div>
      <div className="relative">
        <div className="absolute top-0 bottom-0 left-1/2" style={{ width: 2, backgroundColor: COLORS.mist, transform: "translateX(-50%)" }} />
        <div className="flex flex-col relative">
          {timeline.map((row, i) => (
            <div key={i} id={row.anchorId || undefined} className="flex items-stretch" style={{ scrollMarginTop: 16 }}>
              <div className="flex-1 min-w-0 text-right pr-4 pl-2 py-2.5" style={bandStyle("cn", row)}>
                {row.entry.side === "cn" && <Entry entry={row.entry} lang={lang} />}
              </div>
              <div className="shrink-0" style={{ width: 16 }} />
              <div className="flex-1 min-w-0 text-left pl-4 pr-2 py-2.5" style={bandStyle("ot", row)}>
                {row.entry.side === "ot" && <Entry entry={row.entry} lang={lang} />}
              </div>
            </div>
          ))}
        </div>
      </div>
      <p style={{ marginTop: 16, fontSize: 12.5 }}><a href="#era-jump" style={LINK}>{p(UI.again)}</a></p>

      <H2 id="faq">{p(UI.faq)}</H2>
      <div className="flex flex-col gap-3">
        {data.FAQ.map(([q, a], i) => (
          <div key={i} style={{ ...card, padding: "12px 14px" }}>
            <h3 style={{ ...serif, fontSize: 14.5, fontWeight: 700, color: COLORS.ink, marginBottom: 6 }}>Q. <RubyText text={p(q)} /></h3>
            <p style={{ fontSize: 13, lineHeight: 1.85, color: COLORS.inkSoft }}><RubyText text={p(a)} /></p>
          </div>
        ))}
      </div>
    </>
  );
}
