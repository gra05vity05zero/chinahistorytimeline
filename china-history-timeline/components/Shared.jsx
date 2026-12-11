"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { getA8Banner } from "@/lib/ads";
import { COLORS, CATEGORY_STYLE, ADSENSE_CLIENT_ID, ADSENSE_SLOT_IN_ARTICLE, ADSENSE_SLOT_MID_ARTICLE, ADSENSE_SLOT_ARTICLE_END, stripRuby, wikimediaThumb, personSlug, displayEventYear } from "@/lib/constants";
import { RubyText } from "@/components/Ruby";
import { MISC_SECTIONS } from "@/lib/miscLinks";

export function NavButton({ href, children, variant = "solid" }) {
  const solid = variant === "solid";
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center"
      style={{
        fontFamily: "var(--font-serif), serif",
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: "0.05em",
        height: 42,
        padding: "0 18px",
        color: solid ? "#fff" : COLORS.vermilion,
        backgroundColor: solid ? COLORS.vermilion : "transparent",
        border: `1.5px solid ${COLORS.vermilion}`,
      }}
    >
      {children}
    </Link>
  );
}

export function BackToTopButton() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-1.5"
      style={{ color: COLORS.vermilion, fontFamily: "var(--font-serif), serif", fontSize: 13 }}
    >
      <span aria-hidden>←</span> ホームへ戻る
    </Link>
  );
}

// 年表ページ（/timeline）の、指定した時代の位置（#era-<id>）へ戻るリンク
export function BackToTimelineLink({ eraId, label = "中国史年表へ戻る", lang = "ja" }) {
  const base = lang === "en" ? "/en/timeline" : "/timeline";
  return (
    <Link
      href={eraId ? `${base}#era-${eraId}` : base}
      className="inline-flex items-center gap-1.5"
      style={{ color: COLORS.vermilion, fontFamily: "var(--font-serif), serif", fontSize: 13 }}
    >
      <span aria-hidden>←</span> {label}
    </Link>
  );
}


// 「テーマ別に読む」記事への横断リンク集。
// variant="full" はトップページ上部用のカテゴリ一覧、既定の "compact" は各ページ末尾用の小さい版
// omit: 表示しないカテゴリ名（トップページでは「作品で楽しむ中国史」を別セクションで出すので除く）
export function MiscLinksSection({ variant = "compact", omit = [] }) {
  const sections = MISC_SECTIONS.filter((section) => !omit.includes(section.title));
  const heading = (
    <div
      className="text-center"
      style={{ fontFamily: "var(--font-serif), serif", fontSize: 17, fontWeight: 900, letterSpacing: "0.08em", color: COLORS.ink, marginBottom: 14 }}
    >
      テーマ別に読む
    </div>
  );

  if (variant === "full") {
    return (
      <div className="max-w-3xl mx-auto text-left">
        {heading}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {sections.map((section) => (
            <div key={section.title} className="px-3 pt-2.5 pb-1.5" style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" }}>
              <div
                style={{
                  fontFamily: "var(--font-serif), serif",
                  fontSize: 14,
                  fontWeight: 700,
                  color: COLORS.ink,
                  paddingBottom: 6,
                  marginBottom: 2,
                  borderBottom: `1px solid ${COLORS.mist}`,
                }}
              >
                <RubyText text={section.title} />
              </div>
              <ul>
                {section.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="flex items-center gap-1.5 hover:underline" style={{ minHeight: 34, fontSize: 13.5, color: COLORS.vermilion }}>
                      <span aria-hidden style={{ color: COLORS.mist }}>›</span>
                      <RubyText text={item.label} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="text-right" style={{ marginTop: 12, fontSize: 13 }}>
          <Link href="/articles" className="hover:underline" style={{ color: COLORS.vermilion }}>
            記事一覧をすべて見る →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto text-left">
      {heading}
      <div className="flex flex-col gap-2.5">
        {sections.map((section) => (
          <div key={section.title} className="flex items-baseline gap-3">
            <div className="shrink-0" style={{ width: 92, fontFamily: "var(--font-serif), serif", fontSize: 13, fontWeight: 700, color: COLORS.ink }}>
              <RubyText text={section.title} />
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1.5" style={{ fontSize: 13.5 }}>
              {section.links.map((item) => (
                <Link key={item.href} href={item.href} className="hover:underline" style={{ color: COLORS.vermilion }}>
                  <RubyText text={item.label} />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="text-right" style={{ marginTop: 12, fontSize: 13 }}>
        <Link href="/articles" className="hover:underline" style={{ color: COLORS.vermilion }}>
          記事一覧をすべて見る →
        </Link>
      </div>
    </div>
  );
}

export function SealMark({ char, active }) {
  return (
    <div
      className="flex items-center justify-center shrink-0 transition-all duration-300"
      style={{
        width: 40,
        height: 40,
        border: `2px solid ${COLORS.vermilion}`,
        color: active ? "#fff" : COLORS.vermilion,
        backgroundColor: active ? COLORS.vermilion : COLORS.paper,
        transform: "rotate(2deg)",
        boxShadow: active ? `0 0 0 3px ${COLORS.paper}, 0 0 0 4px ${COLORS.vermilion}55` : "none",
      }}
    >
      <span
        aria-hidden="true"
        className="seal-char"
        data-char={stripRuby(char)}
        style={{ fontFamily: "var(--font-serif), serif", fontSize: 18, fontWeight: 700, transform: "rotate(-2deg)" }}
      />
    </div>
  );
}

// onClick はページ遷移ではなく、戻ってきたときのスクロール復元用の記録に使う
export function EventCard({ event, onClick }) {
  const cat = CATEGORY_STYLE[event.category] || CATEGORY_STYLE["文化"];
  return (
    <Link
      href={`/events/${event.slug}`}
      onClick={onClick}
      className="w-full text-left mb-3 last:mb-0 group"
      style={{ display: "block" }}
    >
      <div
        className="px-4 py-3 transition-all duration-200 group-hover:shadow-sm"
        style={{
          backgroundColor: "#FBF8F0",
          border: `1px solid #DCD3B8`,
          borderLeft: `3px solid ${cat.color}`,
        }}
      >
        <div className="flex items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span style={{ fontFamily: "var(--font-serif), serif", color: COLORS.inkSoft, fontSize: 13 }}>
              <RubyText text={displayEventYear(event.year)} />
            </span>
            <span style={{ fontFamily: "var(--font-serif), serif", color: COLORS.ink, fontSize: 16, fontWeight: 600 }}>
              <RubyText text={event.title} />
            </span>
          </div>
          <span className="shrink-0 uppercase tracking-wider flex items-center gap-1.5" style={{ fontSize: 10, color: cat.color, letterSpacing: "0.08em" }}>
            {event.media && event.media.length > 0 && (
              <span title="関連作品あり" style={{ color: COLORS.vermilion, fontSize: 11 }}>●</span>
            )}
            {event.heritage && event.heritage.length > 0 && (
              <span title="関連する建造物・人物あり" style={{ color: COLORS.gold, fontSize: 11 }}>●</span>
            )}
            <RubyText text={cat.label} />
          </span>
        </div>
        <div className="mt-1 flex items-center justify-between">
          <p
            className="pr-4"
            style={{ fontSize: 12.5, lineHeight: 2, color: COLORS.inkSoft, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
          >
            <RubyText text={event.summary} />
          </p>
          <span className="shrink-0" style={{ color: COLORS.vermilion, fontSize: 13 }}>→</span>
        </div>
      </div>
    </Link>
  );
}

export function HeritageThumb({ imageUrl, name, type, objectPosition }) {
  const [failed, setFailed] = useState(false);
  if (imageUrl && !failed) {
    // 人物の肖像画は縦長の掛け軸などが多く、4:3の枠でcoverすると顔や全身が
    // 切れてしまうため、containで画像全体が必ず収まるようにする。
    // 建造物・国宝の写真は横長が多くcoverの方が枠を綺麗に埋められる。
    const isFigure = type === "figure";
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={wikimediaThumb(imageUrl)}
        alt={stripRuby(name)}
        loading="lazy"
        decoding="async"
        style={{
          width: "100%",
          height: "100%",
          objectFit: isFigure ? "contain" : "cover",
          objectPosition: objectPosition || (isFigure ? "center" : "top"),
        }}
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <span style={{ fontFamily: "var(--font-serif), serif", fontSize: 26, fontWeight: 700, color: COLORS.mist }}>
      {stripRuby(name).slice(0, 1)}
    </span>
  );
}

export function HeritageGrid({ items, eraId }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}>
      {items.map((it, idx) => {
        // 英語版は items 側に href を持たせる（英語の人物ページのURL）
        const href = it.href || (eraId && it.type === "figure" && it.bio ? `/people/${eraId}/${encodeURIComponent(personSlug(it.name))}` : null);
        return (
          <div key={idx} style={{ border: `1px solid ${COLORS.mist}`, backgroundColor: "#fff" }}>
            <div
              className="flex items-center justify-center"
              style={{ aspectRatio: "4 / 3", backgroundColor: "#EFE7D0", borderBottom: `1px solid ${COLORS.mist}`, overflow: "hidden" }}
            >
              <HeritageThumb imageUrl={it.imageUrl} name={it.name} type={it.type} />
            </div>
            <div className="px-2.5 py-2">
              <div style={{ fontSize: 12.5, fontWeight: 600, color: COLORS.ink, fontFamily: "var(--font-serif), serif" }}>
                {href ? (
                  <Link href={href} style={{ color: COLORS.ink, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                    <RubyText text={it.name} />
                  </Link>
                ) : (
                  <RubyText text={it.name} />
                )}
              </div>
              <div style={{ fontSize: 11, color: COLORS.inkSoft, lineHeight: 1.5, marginTop: 2 }}>
                <RubyText text={it.description} />
              </div>
              {it.credit && <div style={{ fontSize: 9.5, color: COLORS.mist, marginTop: 3 }}><RubyText text={it.credit} /></div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// 人物カードに出す「関連する出来事」の最大件数（年代順。それより多い場合は「ほか○件」）
const PERSON_CARD_MAX_EVENTS = 3;

export function PersonCard({ person, eraId }) {
  const href = eraId && person.bio ? `/people/${eraId}/${encodeURIComponent(personSlug(person.name))}` : null;
  return (
    <div style={{ border: `1px solid ${COLORS.mist}`, backgroundColor: "#fff" }}>
      <div
        className="flex items-center justify-center"
        style={{ aspectRatio: "4 / 3", backgroundColor: "#EFE7D0", borderBottom: `1px solid ${COLORS.mist}`, overflow: "hidden" }}
      >
        <HeritageThumb imageUrl={person.imageUrl} name={person.name} type="figure" />
      </div>
      <div className="px-2.5 py-2.5">
        <div style={{ fontSize: 13.5, fontWeight: 700, color: COLORS.ink, fontFamily: "var(--font-serif), serif" }}>
          {href ? (
            <Link href={href} style={{ color: COLORS.ink, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
              <RubyText text={person.name} />
            </Link>
          ) : (
            <RubyText text={person.name} />
          )}
        </div>
        <div style={{ fontSize: 11.5, color: COLORS.inkSoft, lineHeight: 1.6, marginTop: 3 }}>
          <RubyText text={person.description} />
        </div>
        {person.credit && <div style={{ fontSize: 9.5, color: COLORS.mist, marginTop: 3 }}><RubyText text={person.credit} /></div>}
        {person.events && person.events.length > 0 && (
          <div className="mt-2.5 pt-2" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
            <div style={{ fontSize: 10, color: COLORS.gold, marginBottom: 4, letterSpacing: "0.05em" }}>関連する出来事</div>
            <div className="flex flex-col gap-1">
              {person.events.slice(0, PERSON_CARD_MAX_EVENTS).map((ev, i) => (
                <Link
                  key={i}
                  href={`/events/${ev.slug}`}
                  style={{ fontSize: 11.5, color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}
                >
                  <RubyText text={displayEventYear(ev.year)} />　<RubyText text={ev.title} />
                </Link>
              ))}
              {person.events.length > PERSON_CARD_MAX_EVENTS && (
                <span style={{ fontSize: 11, color: COLORS.inkSoft }}>ほか{person.events.length - PERSON_CARD_MAX_EVENTS}件</span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function PersonGrid({ people, eraId }) {
  if (!people || people.length === 0) return null;
  return (
    <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
      {people.map((person, idx) => (
        <PersonCard key={idx} person={person} eraId={eraId} />
      ))}
    </div>
  );
}

export function EventListItem({ event, eraName }) {
  const cat = CATEGORY_STYLE[event.category] || CATEGORY_STYLE["文化"];
  return (
    <Link href={`/events/${event.slug}`} className="block mb-3 last:mb-0 group">
      <div
        className="px-4 py-3 transition-all duration-200 group-hover:shadow-sm"
        style={{ backgroundColor: "#FBF8F0", border: `1px solid #DCD3B8`, borderLeft: `3px solid ${cat.color}` }}
      >
        <div className="flex items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span style={{ fontFamily: "var(--font-serif), serif", color: COLORS.inkSoft, fontSize: 13 }}><RubyText text={displayEventYear(event.year)} /></span>
            <span style={{ fontFamily: "var(--font-serif), serif", color: COLORS.ink, fontSize: 16, fontWeight: 600 }}>
              <RubyText text={event.title} />
            </span>
          </div>
          <span className="shrink-0 uppercase tracking-wider" style={{ fontSize: 10, color: cat.color, letterSpacing: "0.08em" }}>
            <RubyText text={cat.label} />
          </span>
        </div>
        <div className="mt-1 flex items-center justify-between">
          <p
            className="pr-4"
            style={{ fontSize: 12.5, lineHeight: 2, color: COLORS.inkSoft, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
          >
            <RubyText text={event.summary} />
          </p>
          <span className="shrink-0" style={{ color: COLORS.vermilion, fontSize: 13 }}>→</span>
        </div>
      </div>
    </Link>
  );
}

export function A8Banner({ href, imgSrc, gifSrc, width, height, alt }) {
  return (
    <div style={{ textAlign: "center" }}>
      <a href={href} rel="nofollow noreferrer sponsored" target="_blank">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          border="0"
          width={width}
          height={height}
          alt={alt}
          src={imgSrc}
          loading="lazy"
          decoding="async"
          style={{ display: "inline-block", maxWidth: "100%", height: "auto" }}
        />
      </a>
      {/* A8の計測用の1x1画像（消さない）。display:none だと loading="lazy" の画像は読み込まれないので、
          1pxのブロックとして置き、バナーと同じく画面に近づいたときに読み込ませる */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        border="0"
        width="1"
        height="1"
        src={gifSrc}
        alt=""
        loading="lazy"
        style={{ display: "block", width: 1, height: 1, margin: "0 auto" }}
      />
    </div>
  );
}

// 時代ページ・出来事ページから日中対照年表の該当箇所へ誘導するカード。
// href・japaneseEras は lib/japanChinaTimeline.js からサーバー側で求めて渡す
export function JapanTimelineCallout({ eraName, href, japaneseEras, className = "mt-6" }) {
  return (
    <Link
      href={href}
      className={`${className} flex items-center justify-between gap-3 px-4 py-3 hover:opacity-90`}
      style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" }}
    >
      <div>
        <div style={{ fontFamily: "var(--font-serif), serif", fontSize: 14, fontWeight: 700, color: COLORS.ink }}>
          <RubyText text={eraName} />の頃、日本は何時代？
        </div>
        {japaneseEras.length > 0 && (
          <div style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 3 }}>
            同じ頃の日本：<RubyText text={japaneseEras.join("・")} />
          </div>
        )}
        <div style={{ fontSize: 12, color: COLORS.vermilion, marginTop: 3 }}>日本史・中国史 対照年表で見る</div>
      </div>
      <span aria-hidden style={{ color: COLORS.vermilion, fontSize: 18 }}>→</span>
    </Link>
  );
}

// 「いつ・誰が・どこ」のような検索でまず知りたい答えを、記事冒頭に一問一答でまとめる枠
export function KeyFacts({ heading, items, className = "mb-8" }) {
  return (
    <section className={className} style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "14px 16px" }}>
      <h2 style={{ fontFamily: "var(--font-serif), serif", fontSize: 15, fontWeight: 700, color: COLORS.ink, marginBottom: 8 }}>
        <RubyText text={heading} />
      </h2>
      <dl className="flex flex-col gap-2">
        {items.map((item) => (
          <div key={item.q} className="flex gap-3" style={{ fontSize: 12.5, lineHeight: 1.75 }}>
            <dt className="shrink-0" style={{ fontWeight: 700, color: COLORS.vermilion, minWidth: 72 }}>
              <RubyText text={item.q} />
            </dt>
            <dd style={{ color: COLORS.inkSoft }}>
              <RubyText text={item.a} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// 「広告」ラベル付きのA8.netバナー枠。ad には lib/ads.js の A8_BANNERS のキー（複数並べる場合はキーの配列）を指定する。
// タグがまだ貼られていないバナーは出さず、1枚もなければ枠ごと出さない
export function A8AdBlock({ ad, className = "mt-8" }) {
  const banners = [].concat(ad).map(getA8Banner).filter(Boolean);
  if (banners.length === 0) return null;
  return (
    <div className={className}>
      <div style={{ fontSize: 10.5, color: COLORS.inkSoft, marginBottom: 8, textAlign: "center" }}>広告</div>
      <div className="flex flex-col items-center gap-3">
        {banners.map((banner) => (
          <A8Banner key={banner.href} {...banner} />
        ))}
      </div>
    </div>
  );
}

// 記事の導入文の直後に置くAdSense広告枠。ページを移ったときに新しい広告を読み込むよう、パスごとに作り直す。
// 広告が配信されなかったとき（data-ad-status="unfilled"）は globals.css でラベルごと隠す
export function InArticleAd({ lang = "ja", className = "my-6" }) {
  const pathname = usePathname();
  if (!ADSENSE_SLOT_IN_ARTICLE) return null;
  return (
    <>
      <div className={`in-article-ad ${className}`} data-ad-anchor="intro">
        <AdLabel lang={lang} />
        <AdSenseSlot key={pathname} slot={ADSENSE_SLOT_IN_ARTICLE} />
      </div>
      <MidArticleAd key={`mid-${pathname}`} lang={lang} />
    </>
  );
}

// 本文の最後（関連リンク欄の直前）に置くAdSense広告枠（広告ユニット「記事の下」）。
// 中央の広告は、導入文の下の広告とこの広告の間にある見出しを探して入れる
export function ArticleEndAd({ lang = "ja", className = "mt-10" }) {
  const pathname = usePathname();
  if (!ADSENSE_SLOT_ARTICLE_END) return null;
  return (
    <div className={`in-article-ad ${className}`} data-ad-anchor="end">
      <AdLabel lang={lang} />
      <AdSenseSlot key={pathname} slot={ADSENSE_SLOT_ARTICLE_END} />
    </div>
  );
}

function AdLabel({ lang }) {
  return (
    <div style={{ fontSize: 10.5, color: COLORS.inkSoft, marginBottom: 6, textAlign: "center" }}>
      {lang === "en" ? "Advertisement" : "広告"}
    </div>
  );
}

// 導入文の下の広告と記事の下の広告から十分離れた h2 見出しのうち、本文の真ん中に最も近いものの手前に
// 記事内広告（広告ユニット「記事の中央」）を差し込む。ページごとに構成が違うので、表示後のDOMから位置を決める。
// 見出しが少ない・本文が短いページでは入れない
const MID_AD_MIN_GAP_FROM_INTRO = 700;
const MID_AD_MIN_GAP_TO_END = 500;

function MidArticleAd({ lang }) {
  const [host, setHost] = useState(null);

  useEffect(() => {
    if (!ADSENSE_SLOT_MID_ARTICLE) return;
    const intro = document.querySelector('[data-ad-anchor="intro"]');
    const end = document.querySelector('[data-ad-anchor="end"]');
    if (!intro || !end) return;
    const follows = (a, b) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    const y = (el) => el.getBoundingClientRect().top + window.scrollY;
    const top = y(intro) + intro.offsetHeight;
    const bottom = y(end);
    const middle = (top + bottom) / 2;

    let best = null;
    for (const h2 of document.querySelectorAll("h2")) {
      if (!follows(intro, h2) || !follows(h2, end)) continue;
      // 見出しが「小見出し＋h2」の入れ物に入っているときは入れ物ごと押し下げる
      let anchor = h2;
      while (
        anchor.parentElement &&
        !anchor.parentElement.contains(intro) &&
        anchor.parentElement.textContent.length - anchor.textContent.length < 60
      ) {
        anchor = anchor.parentElement;
      }
      const at = y(anchor);
      if (at - top < MID_AD_MIN_GAP_FROM_INTRO || bottom - at < MID_AD_MIN_GAP_TO_END) continue;
      if (!best || Math.abs(at - middle) < Math.abs(best.at - middle)) best = { anchor, at };
    }
    if (!best) return;

    const div = document.createElement("div");
    div.className = "in-article-ad my-8";
    best.anchor.parentElement.insertBefore(div, best.anchor);
    setHost(div);
    return () => div.remove();
  }, []);

  if (!host) return null;
  return createPortal(
    <>
      <AdLabel lang={lang} />
      <AdSenseSlot slot={ADSENSE_SLOT_MID_ARTICLE} layout="in-article" />
    </>,
    host
  );
}

export function AdSenseSlot({ slot, layout }) {
  const loaded = useRef(false);
  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      // AdSenseスクリプト未読み込み時は何もしない
    }
  }, []);
  if (layout === "in-article") {
    return (
      <ins
        className="adsbygoogle"
        style={{ display: "block", textAlign: "center" }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-layout="in-article"
        data-ad-format="fluid"
      />
    );
  }
  return (
    <ins
      className="adsbygoogle"
      style={{ display: "block" }}
      data-ad-client={ADSENSE_CLIENT_ID}
      data-ad-slot={slot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
