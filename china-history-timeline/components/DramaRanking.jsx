"use client";

import { useState } from "react";
import Link from "next/link";
import { COLORS } from "@/lib/constants";
import { RubyText } from "@/components/Ruby";
import { StarRating } from "@/components/DramaBlocks";

// 中国時代劇ドラマ人気ランキング（/drama-ranking）。
// items: lib/dramaRanking.js の getDramaRanking() を、ページ側でリンク・商品URLを付けて渡したもの
//   { key, title, original, year, eraName, when, who, lead, score, rating, votes, doubanUrl, detailHref?, product?: { href, image, label, alt } }
// 並べ替え（評価数＝人気／評点）はクライアント側で行う。上位3作は大きなカードにする
const serif = { fontFamily: "var(--font-serif), serif" };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };

const SORTS = [
  { id: "votes", label: "人気順（評価した人の数）" },
  { id: "rating", label: "評点順（10点満点）" },
];

function sortItems(items, sort) {
  return [...items].sort((a, b) => (sort === "rating" ? b.rating - a.rating || b.votes - a.votes : b.votes - a.votes));
}

function formatVotes(n) {
  return n >= 10000 ? `${(n / 10000).toFixed(n >= 100000 ? 0 : 1)}万人` : `${n.toLocaleString("ja-JP")}人`;
}

function RankMark({ rank }) {
  const medal = ["#946B08", "#6E6E6E", "#A0522D"][rank - 1];
  return (
    <div
      className="shrink-0 flex items-center justify-center"
      style={{ ...serif, width: 44, height: 44, fontSize: rank < 10 ? 20 : 17, fontWeight: 900, color: "#fff", backgroundColor: medal || COLORS.vermilion, borderRadius: "50%" }}
      aria-label={`${rank}位`}
    >
      {rank}
    </div>
  );
}

function Product({ product, size }) {
  return (
    <a href={product.href} target="_blank" rel="nofollow noopener noreferrer sponsored" className="shrink-0 flex flex-col items-center gap-1 hover:opacity-90" style={{ width: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://m.media-amazon.com/images/I/${product.image}._SL300_.jpg`}
        alt={product.alt}
        width={size}
        height={Math.round(size * 1.33)}
        loading="lazy"
        decoding="async"
        style={{ width: size, height: Math.round(size * 1.33), objectFit: "contain", border: `1px solid ${COLORS.mist}`, backgroundColor: "#fff" }}
      />
      <span style={{ fontSize: 12, color: COLORS.vermilion, textAlign: "center", lineHeight: 1.4 }}>{product.label}</span>
    </a>
  );
}

function Item({ item, rank, sort }) {
  const top = rank <= 3;
  return (
    <li
      id={`rank-${item.key}`}
      style={{
        backgroundColor: top ? "#FFFDF7" : "#FBF8F0",
        border: "1px solid #DCD3B8",
        borderTop: top ? `3px solid ${COLORS.vermilion}` : "1px solid #DCD3B8",
        padding: top ? "16px 18px" : "12px 14px", minWidth: 0, overflowWrap: "anywhere",
      }}
    >
      <div className="flex gap-3 sm:gap-4">
        <RankMark rank={rank} />
        <div className="min-w-0 flex-1">
          <div style={{ fontSize: 12, color: COLORS.goldText, fontWeight: 700 }}>
            <RubyText text={item.eraName} />｜<RubyText text={item.when} />
          </div>
          <h3 style={{ ...serif, fontSize: top ? 20 : 16.5, fontWeight: 900, lineHeight: 1.5, color: COLORS.ink, marginTop: 2 }}>
            {item.detailHref ? (
              <Link href={item.detailHref} style={{ color: COLORS.ink }}>
                <RubyText text={item.title} />
              </Link>
            ) : (
              <RubyText text={item.title} />
            )}
          </h3>
          <div style={{ fontSize: 12, color: COLORS.inkSoft }}>
            {item.year}年・原題「{item.original}」
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1" style={{ fontSize: 12.5, marginTop: 6 }}>
            <span style={{ fontWeight: sort === "votes" ? 700 : 400, color: COLORS.ink }}>評価 {formatVotes(item.votes)}</span>
            <span style={{ fontWeight: sort === "rating" ? 700 : 400, color: COLORS.ink }}>評点 {item.rating.toFixed(1)}</span>
            <span style={{ color: COLORS.inkSoft }}>
              史実度 <StarRating score={item.score} size={12.5} />
            </span>
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.8, color: COLORS.inkSoft, marginTop: 6 }}>
            <RubyText text={item.who} />
            <span style={{ fontSize: 12, marginLeft: 6, color: item.lead === "real" ? COLORS.vermilion : COLORS.goldText }}>
              （{item.lead === "real" ? "実在・モデルあり" : "架空の主人公"}）
            </span>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1" style={{ fontSize: 12, marginTop: 6 }}>
            {item.detailHref && (
              <Link href={item.detailHref} style={{ ...linkStyle, fontWeight: 700 }}>
                史実との違いを読む →
              </Link>
            )}
            <a href={item.doubanUrl} target="_blank" rel="noopener noreferrer" style={linkStyle}>
              豆瓣のページ →
            </a>
          </div>
        </div>
        {item.product && <Product product={item.product} size={top ? 96 : 72} />}
      </div>
    </li>
  );
}

export function DramaRanking({ items }) {
  const [sort, setSort] = useState("votes");
  const sorted = sortItems(items, sort);
  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="並べ替え" style={{ marginBottom: 14 }}>
        {SORTS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSort(s.id)}
            aria-pressed={sort === s.id}
            style={{
              ...serif,
              fontSize: 13,
              minHeight: 36,
              padding: "0 14px",
              color: sort === s.id ? "#fff" : COLORS.vermilion,
              backgroundColor: sort === s.id ? COLORS.vermilion : "transparent",
              border: `1px solid ${COLORS.vermilion}`,
            }}
          >
            {s.label}
          </button>
        ))}
      </div>
      <ol className="grid gap-2" style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {sorted.map((item, i) => (
          <Item key={item.key} item={item} rank={i + 1} sort={sort} />
        ))}
      </ol>
    </>
  );
}
