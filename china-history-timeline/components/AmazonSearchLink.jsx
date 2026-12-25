"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { COLORS, AMAZON_ASSOCIATE_TAG } from "@/lib/constants";
import { amazonKeywordFor } from "@/lib/amazonKeywords";

// 全ページ共通のAmazonアソシエイトリンク（特定商品ではなく、ページの内容に合わせたキーワード検索）。
// Footer に1回置くだけで、最下段（フッターの直前）と本文の中段の両方に出る。

// 本文の無い案内ページなど、中段には出さないページ
const NO_MIDDLE = new Set(["about", "contact", "editorial-policy", "privacy", "search", "sources"]);
const MIN_GAP_FROM_EDGE = 500; // 本文の先頭・末尾からこれより近い見出しの前には入れない
const MIN_GAP_FROM_AD = 150; // ほかの広告からは必ずこれだけ離す
const GOOD_GAP_FROM_AD = 350; // できればこれだけ離す（真ん中から大きく外れるなら、離すことより真ん中を優先する）

// 記事の本文（max-w-2xl px-6）と同じ幅。本文がこれより広いページでも、中段と最下段の帯の長さをそろえる
const CARD_MAX_WIDTH = "min(624px, calc(100vw - 48px))"; // 後半はスマホ用（左右24pxずつ空ける）

function AmazonSearchCard({ keyword }) {
  const url = `https://www.amazon.co.jp/s?k=${encodeURIComponent(keyword)}&tag=${AMAZON_ASSOCIATE_TAG}`;
  return (
    <aside
      aria-label="Amazonの検索リンク（広告）"
      style={{ maxWidth: CARD_MAX_WIDTH, margin: "0 auto", backgroundColor: "#FFF8E1", border: "2px solid #E8A317", borderRadius: 8, padding: "16px 16px 18px", textAlign: "center" }}
    >
      <div style={{ fontSize: 14, lineHeight: 1.6, color: COLORS.ink, marginBottom: 10 }}>
        <span style={{ fontSize: 12, color: COLORS.inkSoft, border: `1px solid ${COLORS.inkSoft}`, borderRadius: 3, padding: "0 5px", marginRight: 8 }}>PR</span>
        もっと知りたい・楽しみたい人へ
      </div>
      <a
        href={url}
        target="_blank"
        rel="sponsored noopener"
        className="hover:opacity-90"
        style={{
          display: "block",
          maxWidth: 480,
          margin: "0 auto",
          padding: "14px 16px",
          borderRadius: 8,
          backgroundColor: "#FFB52E",
          boxShadow: "0 2px 0 #C47F00",
          color: "#1F1A14",
          textDecoration: "none",
          fontSize: 16,
          fontWeight: 700,
          lineHeight: 1.5,
        }}
      >
        「{keyword}」の本・作品を
        <span style={{ display: "inline-block" }}>Amazonで探す →</span>
      </a>
    </aside>
  );
}

const isStacked = (el) => {
  const { display, flexDirection, gridTemplateColumns } = getComputedStyle(el);
  if (display === "grid") return !gridTemplateColumns.trim().includes(" "); // 1列のグリッド
  return display === "block" || (display === "flex" && flexDirection === "column");
};

// 枠線で囲まれたカードや、横並びの1マスの中かどうか（中に入れると、そのカードの一部に見えてしまう）
const isInsideCard = (el, main) => {
  for (let e = el; e && e !== main; e = e.parentElement) {
    const { borderLeftWidth, borderRightWidth } = getComputedStyle(e);
    if (parseFloat(borderLeftWidth) > 0 && parseFloat(borderRightWidth) > 0) return true;
    if (!isStacked(e.parentElement)) return true;
  }
  return false;
};

// 本文の真ん中に最も近い見出しの、手前に入れる位置を探す。ページごとに構成が違うので、表示後のDOMから決める
// （components/Shared.jsx の MidArticleAd と同じ考え方）
function findMiddleAnchor() {
  const main = document.querySelector("main");
  if (!main) return null;
  const y = (el) => el.getBoundingClientRect().top + window.scrollY;
  const end = main.querySelector('[data-ad-anchor="end"]');
  const top = y(main);
  const bottom = end ? y(end) : top + main.offsetHeight;
  const middle = (top + bottom) / 2;
  // 記事中央の広告は、この時点では中身がまだ無く高さ0のことがある
  const ads = [...main.querySelectorAll(".in-article-ad")]
    .filter((ad) => getComputedStyle(ad).display !== "none")
    .map((ad) => [y(ad), y(ad) + ad.offsetHeight]);

  let best = null;
  const consider = (anchor, penalty) => {
    if (anchor.parentElement === main) return;
    const at = y(anchor);
    if (at - top < MIN_GAP_FROM_EDGE || bottom - at < MIN_GAP_FROM_EDGE) return;
    if (anchor.previousElementSibling?.matches(".in-article-ad")) return;
    const isNearAd = (gap) => ads.some(([from, to]) => at > from - gap && at < to + gap);
    if (isNearAd(MIN_GAP_FROM_AD)) return;
    const distance = Math.abs(at - middle);
    const score = distance + (isNearAd(GOOD_GAP_FROM_AD) ? (bottom - top) * 0.15 : 0) + penalty;
    if (!best || score < best.score) best = { anchor, distance, score };
  };

  for (const heading of main.querySelectorAll("h2, h3")) {
    if (heading.offsetHeight === 0 || heading.closest("a, button, table, details, ul, ol, nav, aside")) continue;
    // 見出しから始まる入れ物（section など）は入れ物ごと押し下げる。横並びの中には入れない
    let anchor = heading;
    while (anchor.parentElement !== main) {
      const parent = anchor.parentElement;
      if (isStacked(parent) && y(anchor) - y(parent) > 60 && !isInsideCard(parent, main)) break;
      anchor = parent;
    }
    // h2 の区切りを優先し、h3 は近くに h2 が無いときだけ使う
    consider(anchor, heading.tagName === "H3" ? 800 : 0);
  }
  if (best && best.distance < (bottom - top) * 0.2) return best.anchor;

  // 真ん中の近くに使える見出しが無いページ（一覧など）では、縦に並んだ大きなまとまりや一覧の項目の間に入れる
  for (const block of main.querySelectorAll("div, section, article, a, ul, li")) {
    const prev = block.previousElementSibling;
    if (!prev || block.offsetHeight < 80 || prev.offsetHeight < 80) continue;
    const outer = block.tagName === "LI" ? block.parentElement.parentElement : block.parentElement;
    if (outer.closest("a, button, table, details, ul, ol, nav, aside, figure, svg")) continue;
    // 複数列のグリッドでは行の先頭の手前だけ（前の項目が同じ行にあれば、下の位置の比較で外れる）
    const parent = block.parentElement;
    if (!isStacked(parent) && getComputedStyle(parent).display !== "grid") continue;
    if (y(prev) + prev.offsetHeight > y(block) + 1 || isInsideCard(parent, main)) continue;
    consider(block, 400);
  }
  return best?.anchor ?? null;
}

function MiddleLink({ keyword }) {
  const [host, setHost] = useState(null);

  useEffect(() => {
    let slot = null;
    // 記事中央の広告（MidArticleAd）の位置が決まってから探す
    const timer = setTimeout(() => {
      const anchor = findMiddleAnchor();
      if (!anchor) return;
      slot = document.createElement(anchor.tagName === "LI" ? "li" : "div");
      slot.style.listStyle = "none";
      slot.style.gridColumn = "1 / -1";
      slot.className = "no-print my-10";
      slot.dataset.amazonLink = "middle";
      anchor.parentElement.insertBefore(slot, anchor);
      setHost(slot);
    }, 0);
    return () => {
      clearTimeout(timer);
      slot?.remove();
    };
  }, []);

  return host && createPortal(<AmazonSearchCard keyword={keyword} />, host);
}

export default function AmazonSearchLink() {
  const pathname = usePathname() || "/";
  const keyword = amazonKeywordFor(pathname);
  return (
    <>
      <div className="no-print max-w-2xl mx-auto px-6 py-8" data-amazon-link="bottom">
        <AmazonSearchCard keyword={keyword} />
      </div>
      {!NO_MIDDLE.has(pathname.split("/")[1]) && <MiddleLink key={pathname} keyword={keyword} />}
    </>
  );
}
