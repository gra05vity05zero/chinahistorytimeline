"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { COLORS } from "@/lib/constants";
import { prepareIndex, searchIndex } from "@/lib/searchMatch";

const LIMIT = 50;

// 種類ごとのラベルと色（索引の type。lib/searchIndex.js・lib/en/searchIndex.js）
const TYPES = {
  person: { ja: "人物", en: "Person", color: COLORS.vermilion },
  era: { ja: "時代", en: "Era", color: "#7A5C17" },
  article: { ja: "記事", en: "Article", color: COLORS.jade },
  idiom: { ja: "故事成語", en: "Idiom", color: "#5B4A7A" },
  drama: { ja: "ドラマ", en: "Drama", color: "#8A3F63" },
  suikoden: { ja: "水滸伝", en: "Water Margin", color: "#2F5673" },
  event: { ja: "出来事", en: "Event", color: COLORS.inkSoft },
};

const TEXT = {
  ja: {
    label: "サイト内検索",
    placeholder: "人物・出来事・王朝・故事成語など（例: 諸葛亮、赤壁、矛盾）",
    none: (q) => `「${q}」に一致するページは見つかりませんでした。別の言葉や、ひらがなでもお試しください。`,
    count: (n) => (n > LIMIT ? `${n}件見つかりました（関連の強い${LIMIT}件を表示）` : `${n}件見つかりました`),
  },
  en: {
    label: "Search this site",
    placeholder: "Search people, events, dynasties or topics (e.g. Red Cliffs, Zhuge Liang)",
    none: (q) => `No pages match “${q}”.`,
    count: (n) => (n > LIMIT ? `${n} results (showing the ${LIMIT} most relevant)` : `${n} result${n === 1 ? "" : "s"}`),
  },
};

export default function SearchClient({ index, lang = "ja" }) {
  const T = TEXT[lang];
  const [query, setQuery] = useState("");

  // トップページの検索窓（<form action="/search">）から ?q=キーワード で来たときは、その語で検索した状態で開く。
  // 静的生成のページなので useSearchParams ではなく、表示後に location から読む
  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("q");
    if (initial) setQuery(initial);
  }, []);

  const rows = useMemo(() => prepareIndex(index), [index]);
  const results = useMemo(() => searchIndex(rows, query), [rows, query]);
  const q = query.trim();

  return (
    <div>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={T.placeholder}
        aria-label={T.label}
        className="w-full px-4 py-3"
        style={{ backgroundColor: "#fff", border: `1px solid ${COLORS.mist}`, fontSize: 16, color: COLORS.ink }}
        autoFocus
      />

      <div className="mt-6">
        <div role="status" style={{ fontSize: 12.5, color: COLORS.inkSoft, marginBottom: 10 }}>
          {q && (results.length > 0 ? T.count(results.length) : T.none(q))}
        </div>

        <ul className="flex flex-col gap-2">
          {results.slice(0, LIMIT).map((item) => {
            const type = TYPES[item.type];
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block px-4 py-3"
                  style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", borderLeft: `3px solid ${type.color}` }}
                >
                  <div className="flex items-center gap-2" style={{ fontSize: 12, color: COLORS.inkSoft }}>
                    <span className="shrink-0" style={{ fontSize: 12, color: "#fff", backgroundColor: type.color, padding: "1px 6px" }}>
                      {type[lang]}
                    </span>
                    <span className="truncate">{item.note}</span>
                  </div>
                  <div style={{ fontFamily: "var(--font-serif), serif", color: COLORS.ink, fontSize: 16, fontWeight: 700, marginTop: 4 }}>{item.title}</div>
                  {item.text && (
                    <p className="truncate" style={{ fontSize: 12.5, lineHeight: 1.6, color: COLORS.inkSoft, marginTop: 2 }}>
                      {item.text}
                    </p>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
