"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { COLORS } from "@/lib/constants";
import { RubyText } from "@/components/Ruby";

// 故事成語の目次（/idioms）。五十音・時代・テーマ・難易度の切り替えと、キーワード検索。
// データはサーバーで作ってページに埋め込み、ここでは絞り込むだけ（サーバーへの問い合わせはしない）。
// 最初の表示（五十音順・全語）はサーバーでも描画されるので、全語へのリンクが HTML に含まれる

const serif = { fontFamily: "var(--font-serif), serif" };

const TABS = [
  { id: "gojuon", label: "五十音順" },
  { id: "era", label: "時代別" },
  { id: "theme", label: "意味・テーマ別" },
  { id: "difficulty", label: "難易度別" },
];

function normalize(s) {
  // カタカナはひらがなに寄せて、読みでも引けるようにする
  return String(s)
    .toLowerCase()
    .replace(/[ァ-ン]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
}

function IdiomRow({ item }) {
  return (
    <>
      <Link href={`/idioms/${item.slug}`} className="block hover:opacity-90" style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "10px 14px" }}>
        <div className="flex items-baseline justify-between gap-2 flex-wrap">
          <span style={{ ...serif, fontSize: 17, fontWeight: 700, color: COLORS.vermilion }}>
            <RubyText text={item.phrase} />
          </span>
          <span style={{ ...serif, fontSize: 10.5, color: COLORS.gold }}>
            {item.eraName ? <RubyText text={item.eraName} /> : "寓話・思想"}
          </span>
        </div>
        <div style={{ fontSize: 12.5, color: COLORS.inkSoft, marginTop: 3, lineHeight: 1.7 }}>
          <RubyText text={item.meaning} />
        </div>
      </Link>
    </>
  );
}

export default function IdiomIndex({ items, rows, eras, themes, difficulties }) {
  const [tab, setTab] = useState("gojuon");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return items;
    return items.filter((i) => normalize(i.keywords).includes(q));
  }, [items, query]);

  const groups = useMemo(() => {
    if (tab === "gojuon") {
      return rows.map((r) => ({ key: r, label: r, items: filtered.filter((i) => i.row === r) }));
    }
    if (tab === "era") {
      const byEra = eras.map((e) => ({ key: e.id, label: e.name, items: filtered.filter((i) => i.eraId === e.id) }));
      const noEra = filtered.filter((i) => !i.eraId);
      return [
        ...byEra,
        { key: "none", label: "寓話・思想書から生まれた言葉", note: "物語の舞台となる時代がない言葉です。出典の書物が書かれた時期を添えています。", items: noEra, showSource: true },
      ];
    }
    if (tab === "theme") {
      return Object.entries(themes).map(([id, label]) => ({ key: id, label, items: filtered.filter((i) => i.themes.includes(id)) }));
    }
    return Object.entries(difficulties).map(([lv, d]) => ({ key: lv, label: `${d.label}（${d.note}）`, items: filtered.filter((i) => String(i.difficulty) === lv) }));
  }, [tab, filtered, rows, eras, themes, difficulties]);

  const visible = groups.filter((g) => g.items.length > 0);

  return (
    <div>
      <div className="flex flex-col gap-3" style={{ marginBottom: 18 }}>
        <label className="block">
          <span className="sr-only">故事成語をキーワードで探す</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="熟語・読み・意味・人物名・書名で探す（例：項羽、努力、史記）"
            className="w-full"
            style={{ fontSize: 14, padding: "10px 12px", border: `1.5px solid ${COLORS.mist}`, backgroundColor: "#fff", color: COLORS.ink }}
          />
        </label>
        <div role="tablist" aria-label="並べ方" className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              style={{
                ...serif,
                fontSize: 12.5,
                fontWeight: 700,
                padding: "6px 12px",
                border: `1.5px solid ${COLORS.vermilion}`,
                color: tab === t.id ? "#fff" : COLORS.vermilion,
                backgroundColor: tab === t.id ? COLORS.vermilion : "transparent",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
        <p style={{ fontSize: 12, color: COLORS.inkSoft }} aria-live="polite">
          {query ? `「${query}」に当てはまる故事成語：${filtered.length}語` : `全${items.length}語`}
        </p>
      </div>

      {visible.length === 0 && <p style={{ fontSize: 13, color: COLORS.inkSoft }}>当てはまる故事成語はありません。別の言葉で探してみてください。</p>}

      <div className="flex flex-col gap-6">
        {visible.map((g) => (
          <section key={g.key}>
            <h3 style={{ ...serif, fontSize: 15, fontWeight: 700, color: COLORS.ink, marginBottom: 6, borderLeft: `3px solid ${COLORS.vermilion}`, paddingLeft: 8 }}>
              <RubyText text={g.label} />
              <span style={{ fontSize: 11, color: COLORS.inkSoft, fontWeight: 400, marginLeft: 6 }}>{g.items.length}語</span>
            </h3>
            {g.note && <p style={{ fontSize: 11.5, color: COLORS.inkSoft, marginBottom: 6 }}>{g.note}</p>}
            <ul className="flex flex-col gap-2">
              {g.items.map((item) => (
                <li key={item.slug}>
                  <IdiomRow item={item} />
                  {g.showSource && (
                    <div style={{ fontSize: 11, color: COLORS.inkSoft, padding: "2px 14px 0" }}>
                      出典：<RubyText text={item.sourceLabel} />
                      {item.sourceDateLabel && <>（<RubyText text={item.sourceDateLabel} />）</>}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
