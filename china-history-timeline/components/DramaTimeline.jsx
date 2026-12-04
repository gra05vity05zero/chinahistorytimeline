"use client";

import { useState } from "react";
import Link from "next/link";
import { COLORS } from "@/lib/constants";
import { RubyText } from "@/components/Ruby";

// 「中国時代劇ドラマ年表」。日英共通。史実の解説ページのある作品も同じ年表に並べ、史実度・主役・解説の有無で絞り込める。
// groups: [{ id, name, period, href, works: [Work] }]
// Work: { key, when, title, meta, who, lead, score, estimated, summary?, detail?: { href, label }, links: [{ href, label }],
//         product?: { href, image, label, alt } }
//   estimated: 史実度が解説ページの4基準による採点ではなく、あらすじからの目安であること
// t: 表示文言（日英）。サーバーから渡すので文字列だけにする
const serif = { fontFamily: "var(--font-serif), serif" };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };
const SCORE_MINS = [0, 4, 3, 2];

function Badge({ color, filled, children }) {
  return (
    <span
      style={{
        fontSize: 10.5,
        fontWeight: 700,
        color: filled ? "#fff" : color,
        backgroundColor: filled ? color : "transparent",
        border: `1px solid ${color}`,
        padding: "0 6px",
        lineHeight: 1.7,
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

function Stars({ score, aria }) {
  return (
    <span role="img" aria-label={aria.replace("{n}", score)} style={{ color: COLORS.vermilion, fontSize: 14, letterSpacing: "0.05em", whiteSpace: "nowrap" }}>
      {"★".repeat(score)}
      {/* 空き星は☆にする。同じ★を色だけ変えると、テキストとして読まれたとき常に★5に見える */}
      <span style={{ color: COLORS.mist }}>{"☆".repeat(5 - score)}</span>
    </span>
  );
}

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={{
        ...serif,
        fontSize: 12.5,
        minHeight: 32,
        padding: "0 11px",
        color: active ? "#fff" : COLORS.vermilion,
        backgroundColor: active ? COLORS.vermilion : "transparent",
        border: `1px solid ${COLORS.vermilion}`,
      }}
    >
      {children}
    </button>
  );
}

function ProductImage({ product }) {
  return (
    <a href={product.href} target="_blank" rel="nofollow noopener noreferrer sponsored" className="shrink-0 flex flex-col items-center gap-1 hover:opacity-90" style={{ width: 84 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://m.media-amazon.com/images/I/${product.image}._SL300_.jpg`}
        alt={product.alt}
        width={84}
        height={112}
        loading="lazy"
        decoding="async"
        style={{ width: 84, height: 112, objectFit: "contain", border: `1px solid ${COLORS.mist}`, backgroundColor: "#fff" }}
      />
      <span style={{ fontSize: 10.5, color: COLORS.vermilion, textAlign: "center", lineHeight: 1.4 }}>{product.label}</span>
    </a>
  );
}

function WorkCard({ w, t }) {
  const guide = !!w.detail;
  return (
    <article
      style={{
        backgroundColor: guide ? "#FFFDF7" : "#FBF8F0",
        border: "1px solid #DCD3B8",
        borderLeft: `4px solid ${guide ? COLORS.vermilion : "#DCD3B8"}`,
        padding: "14px 16px",
      }}
    >
      <div className="flex items-center gap-2 flex-wrap" style={{ fontSize: 12, color: COLORS.gold, fontWeight: 700 }}>
        <RubyText text={w.when} />
        <Badge color={w.lead === "real" ? COLORS.vermilion : COLORS.gold}>{t.badges[w.lead]}</Badge>
        {guide && (
          <Badge color={COLORS.vermilion} filled>
            {t.guideBadge}
          </Badge>
        )}
      </div>
      <div className="flex gap-4" style={{ marginTop: 6 }}>
        <div className="min-w-0 flex-1">
          <h4 style={{ ...serif, fontSize: 17.5, fontWeight: 700, lineHeight: 1.55, color: COLORS.ink }}>
            {guide ? (
              <Link href={w.detail.href} style={{ color: COLORS.ink }}>
                <RubyText text={w.title} />
              </Link>
            ) : (
              <RubyText text={w.title} />
            )}
          </h4>
          <div style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 2 }}>
            <RubyText text={w.meta} />
          </div>
          <div style={{ fontSize: 13.5, lineHeight: 1.8, color: COLORS.ink, marginTop: 6 }}>
            <RubyText text={w.who} />
          </div>
          <div className="flex items-center gap-2 flex-wrap" style={{ fontSize: 12.5, color: COLORS.inkSoft, marginTop: 6 }}>
            <span>{t.score}</span>
            <Stars score={w.score} aria={t.starsAria} />
            {w.estimated && <span style={{ fontSize: 11 }}>{t.estimated}</span>}
          </div>
          {w.summary && (
            <p style={{ fontSize: 13, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 8 }}>
              <RubyText text={w.summary} />
            </p>
          )}
        </div>
        {w.product && <ProductImage product={w.product} />}
      </div>
      {(guide || w.links.length > 0) && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2" style={{ fontSize: 12.5, marginTop: 10 }}>
          {guide && (
            <Link href={w.detail.href} className="hover:opacity-90" style={{ ...serif, color: "#fff", backgroundColor: COLORS.vermilion, padding: "6px 14px", fontWeight: 700 }}>
              {w.detail.label}
            </Link>
          )}
          {w.links.map((l) => (
            <Link key={l.href} href={l.href} style={linkStyle}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </article>
  );
}

export function DramaTimeline({ groups, t }) {
  const [minScore, setMinScore] = useState(0);
  const [lead, setLead] = useState(null);
  const [guideOnly, setGuideOnly] = useState(false);

  const visible = groups
    .map((g) => ({ ...g, works: g.works.filter((w) => w.score >= minScore && (!lead || w.lead === lead) && (!guideOnly || w.detail)) }))
    .filter((g) => g.works.length > 0);
  const count = visible.reduce((n, g) => n + g.works.length, 0);

  return (
    <>
      <div className="px-4 py-3" style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", marginBottom: 14 }}>
        <div style={{ fontSize: 11.5, color: COLORS.inkSoft, marginBottom: 6 }}>{t.filterScore}</div>
        <div className="flex flex-wrap gap-2">
          {SCORE_MINS.map((min) => (
            <Chip key={min} active={minScore === min} onClick={() => setMinScore(min)}>
              {min === 0 ? t.all : t.scoreAtLeast.replace("{n}", min)}
            </Chip>
          ))}
        </div>
        <div style={{ fontSize: 11.5, color: COLORS.inkSoft, marginTop: 10, marginBottom: 6 }}>{t.filterLead}</div>
        <div className="flex flex-wrap gap-2">
          <Chip active={!lead} onClick={() => setLead(null)}>
            {t.all}
          </Chip>
          {["real", "fic"].map((k) => (
            <Chip key={k} active={lead === k} onClick={() => setLead(k)}>
              {t.badges[k]}
            </Chip>
          ))}
          <Chip active={guideOnly} onClick={() => setGuideOnly(!guideOnly)}>
            {t.guideOnly}
          </Chip>
        </div>
        <div style={{ fontSize: 12, color: COLORS.ink, marginTop: 10 }} aria-live="polite">
          {t.showing.replace("{n}", count)}
        </div>
      </div>

      <nav aria-label={t.jump} className="flex flex-wrap gap-x-4 gap-y-1" style={{ fontSize: 12.5, marginBottom: 16 }}>
        {visible.map((g) => (
          <a key={g.id} href={`#timeline-${g.id}`} style={linkStyle}>
            <RubyText text={g.name} />（{g.works.length}）
          </a>
        ))}
      </nav>

      {visible.length === 0 && (
        <p className="text-center" style={{ fontSize: 13, color: COLORS.inkSoft, margin: "24px 0" }}>
          {t.none}
        </p>
      )}

      {visible.map((g) => (
        <section key={g.id} id={`timeline-${g.id}`} style={{ marginBottom: 26, scrollMarginTop: 16 }}>
          <h3 className="flex items-baseline gap-2 flex-wrap" style={{ ...serif, fontSize: 17, fontWeight: 900, backgroundColor: "#F3ECD9", borderLeft: `4px solid ${COLORS.vermilion}`, padding: "7px 12px" }}>
            <Link href={g.href} style={{ color: COLORS.ink }}>
              <RubyText text={g.name} />
            </Link>
            <span style={{ fontSize: 11.5, fontWeight: 400, color: COLORS.inkSoft }}>
              <RubyText text={g.period} />
            </span>
          </h3>
          <ol style={{ listStyle: "none", margin: "0 0 0 6px", padding: 0, borderLeft: `2px solid ${COLORS.mist}` }}>
            {g.works.map((w) => (
              <li key={w.key} style={{ position: "relative", padding: "12px 0 0 16px" }}>
                <span
                  aria-hidden
                  style={{ position: "absolute", left: -7, top: 24, width: 12, height: 12, borderRadius: "50%", backgroundColor: w.detail ? COLORS.vermilion : COLORS.paper, border: `2px solid ${w.detail ? COLORS.vermilion : COLORS.gold}` }}
                />
                <WorkCard w={w} t={t} />
              </li>
            ))}
          </ol>
        </section>
      ))}
    </>
  );
}
