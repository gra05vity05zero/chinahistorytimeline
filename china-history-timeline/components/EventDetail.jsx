"use client";

import Link from "next/link";
import { COLORS, CATEGORY_STYLE, HERITAGE_TYPES, resolveMediaUrl, stripRuby, displayEventYear, displayPeriod } from "@/lib/constants";
import { SealMark, HeritageGrid, A8AdBlock, InArticleAd, ArticleEndAd, MiscLinksSection, JapanTimelineCallout } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";
import { PAGE_TYPE_ADS } from "@/lib/ads";
import { DramaBacklinks } from "@/components/DramaBlocks";

const MEDIA_TYPES = [
  { key: "movie", label: "映画・ドラマ" },
  { key: "anime", label: "アニメ" },
  { key: "game", label: "ゲーム" },
  { key: "book", label: "{{書籍|しょせき}}・{{漫画|まんが}}" },
];

// 楚漢戦争特集ページに関連する出来事（秦滅亡前後の挙兵・鴻門の会・漢の建国）かどうかを判定する
function isChuHanEvent(era, event) {
  const t = stripRuby(event.title);
  if (era.id === "qin") return t.includes("陳勝") || t.includes("鴻門");
  if (era.id === "westernhan") return t.includes("劉邦") && t.includes("建国");
  return false;
}

// 春秋・戦国時代の合戦特集ページに関連する出来事かどうかを判定する
function isChunqiuZhanguoEvent(era) {
  return era.id === "chunqiu" || era.id === "zhanguo";
}

function isSuitangEvent(era) {
  return era.id === "sui" || era.id === "tang" || era.id === "wudai";
}

// 元は南宋の滅亡・元寇（13世紀）までを宋・金・元の合戦マップで扱い、元末の紅巾の乱以降は対象外
function isSongYuanEvent(era, event) {
  if (era.id === "northernsong" || era.id === "southernsong") return true;
  return era.id === "yuan" && parseInt(event.year, 10) < 1300;
}

// article: 詳しい解説（EventArticle）。サーバー側で描画したものを受け取る。無い出来事は null
// idiomsSection: この出来事から生まれた故事成語（サーバー側で描画したもの）。無ければ null
// breadcrumbs: パンくずリスト（サーバー側で描画したもの）
// endMatter: 本文の最後に置く誤りの報告リンク（サーバー側で描画したもの）
// peopleSection: 「この出来事に関わった人物」。詳しい解説がある出来事では article の中（よくある質問の前）に入れるので、
//                ここで受け取るのは解説の無い出来事のときだけ
export default function EventDetail({ event, era, prev, next, japanTimeline, dramas, article, idiomsSection = null, breadcrumbs = null, endMatter = null, peopleSection = null }) {
  // 人物は「この出来事に関わった人物」にまとめて出すので、建造物・国宝の欄には入れない
  const heritage = (event.heritage || []).filter((h) => h.type !== "figure");
  const siblingEvents = era.events
    .filter((ev) => ev.slug !== event.slug)
    .map((ev) => ({ href: `/events/${ev.slug}`, year: displayEventYear(ev.year), label: ev.title }));
  const cat = CATEGORY_STYLE[event.category] || CATEGORY_STYLE["文化"];

  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <div className="sticky top-0 z-20 px-5 py-3" style={{ backgroundColor: COLORS.paperDeep, borderBottom: `1px solid ${COLORS.mist}` }}>
        {/* 年表ページ（/timeline）のうち、この出来事の時代（#era-<id>）へ戻る */}
        <Link href={`/timeline#era-${era.id}`} className="flex items-center gap-2" style={{ color: COLORS.vermilion, fontFamily: "var(--font-serif), serif", fontSize: 13 }}>
          <span aria-hidden>←</span> 年表で前後の出来事を見る
        </Link>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-8">
        {breadcrumbs && <div className="mb-5">{breadcrumbs}</div>}
        <Link href={`/eras/${era.id}`} className="inline-flex items-center gap-3 mb-5 hover:opacity-80">
          <SealMark char={era.seal} active />
          <div>
            <div style={{ fontSize: 12, color: COLORS.goldText, fontFamily: "var(--font-serif), serif" }}>
              <RubyText text={era.name} /> ／ <RubyText text={displayPeriod(era.period)} />
            </div>
            <div style={{ fontSize: 12, color: COLORS.vermilion, marginTop: 1 }}>
              この時代について →
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-2 mb-2">
          <span style={{ fontFamily: "var(--font-serif), serif", color: COLORS.inkSoft, fontSize: 14 }}><RubyText text={displayEventYear(event.year)} /></span>
          <span className="uppercase tracking-wider px-2 py-0.5" style={{ fontSize: 12, color: "#fff", backgroundColor: cat.color, letterSpacing: "0.08em" }}>
            <RubyText text={cat.label} />
          </span>
        </div>

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 26, fontWeight: 900, color: COLORS.ink, marginBottom: 16 }}>
          <RubyText text={event.title} />
        </h1>

        {/* 「〇〇が起きた時の王朝は？」のような検索に、本文の一文目で答える */}
        <p style={{ fontSize: 14, lineHeight: 1.8, color: COLORS.ink, fontWeight: 600, marginBottom: 10 }}>
          <RubyText text={`${event.title}は、${era.name}の時代、${displayEventYear(event.year).replace(/(\d)(頃)?$/, "$1年$2")}の出来事。`} />
        </p>

        <p style={{ fontSize: 15, lineHeight: 1.9, color: COLORS.inkSoft }}>
          <RubyText text={event.summary} />
        </p>

        <InArticleAd />

        {article}

        {!article && peopleSection}

        {endMatter}

        <div className="flex items-center gap-3 mt-5" style={{ fontSize: 12 }}>
          <Link href={`/people/${era.id}`} style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
            <RubyText text={era.name} />の人物一覧
          </Link>
          <span style={{ color: COLORS.note }}>|</span>
          <Link href={`/eras/${era.id}`} style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
            <RubyText text={era.name} />の時代解説・年表
          </Link>
          {era.id === "sanguo" && (
            <>
              <span style={{ color: COLORS.note }}>|</span>
              <Link href="/sanguo-battles" style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                三国時代 合戦マップ
              </Link>
            </>
          )}
          {isChuHanEvent(era, event) && (
            <>
              <span style={{ color: COLORS.note }}>|</span>
              <Link href="/chuhan-battles" style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                <ruby>楚漢戦争<rt>そかんせんそう</rt></ruby> 合戦マップ
              </Link>
            </>
          )}
          {isChunqiuZhanguoEvent(era) && (
            <>
              <span style={{ color: COLORS.note }}>|</span>
              <Link href="/chunqiu-zhanguo-battles" style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                春秋・戦国 合戦マップ
              </Link>
            </>
          )}
          {isSuitangEvent(era) && (
            <>
              <span style={{ color: COLORS.note }}>|</span>
              <Link href="/suitang-battles" style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                <ruby>隋唐<rt>ずいとう</rt></ruby>・五代 合戦マップ
              </Link>
            </>
          )}
          {isSongYuanEvent(era, event) && (
            <>
              <span style={{ color: COLORS.note }}>|</span>
              <Link href="/song-yuan-battles" style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                <ruby>宋<rt>そう</rt></ruby>・金・元 合戦マップ
              </Link>
            </>
          )}
        </div>

        <Link
          href={`/eras/${era.id}`}
          className="mt-6 flex items-center justify-between gap-3 px-4 py-3 hover:opacity-90"
          style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", borderLeft: `3px solid ${COLORS.vermilion}` }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <SealMark char={era.seal} />
            <div className="min-w-0">
              <div style={{ fontFamily: "var(--font-serif), serif", fontSize: 14, fontWeight: 700, color: COLORS.ink }}>
                <RubyText text={era.name} />とはどんな時代？
              </div>
              <div style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 2 }}>時代の流れ・年表・主な人物をまとめて見る</div>
            </div>
          </div>
          <span aria-hidden style={{ color: COLORS.vermilion, fontSize: 18 }}>→</span>
        </Link>

        {japanTimeline && (
          <JapanTimelineCallout eraName={era.name} href={japanTimeline.href} japaneseEras={japanTimeline.japaneseEras} />
        )}

        {heritage.length > 0 && (
          <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
            <div style={{ fontFamily: "var(--font-serif), serif", fontSize: 13, color: COLORS.vermilion, letterSpacing: "0.15em", marginBottom: 4 }}>
              関連する建造物・国宝
            </div>
            <div style={{ fontSize: 12, color: COLORS.inkSoft, marginBottom: 12 }}>
              ※ 画像はWikimedia Commonsのパブリックドメイン／CCライセンス素材を使用しています（各画像下にクレジット表記）
            </div>
            {Object.keys(HERITAGE_TYPES).map((typeKey) => {
              const items = heritage.filter((h) => h.type === typeKey);
              if (!items.length) return null;
              return (
                <div key={typeKey} className="mb-5 last:mb-0">
                  <div style={{ fontSize: 12, color: COLORS.goldText, marginBottom: 6, letterSpacing: "0.05em" }}>
                    <RubyText text={HERITAGE_TYPES[typeKey].label} />
                  </div>
                  <HeritageGrid items={items} eraId={era.id} />
                </div>
              );
            })}
          </div>
        )}

        {event.media && event.media.length > 0 && (
          <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
            <div style={{ fontFamily: "var(--font-serif), serif", fontSize: 13, color: COLORS.vermilion, letterSpacing: "0.15em", marginBottom: 4 }}>
              関連作品
            </div>
            <div style={{ fontSize: 12, color: COLORS.inkSoft, marginBottom: 12 }}>
              ※ 一部のリンクはAmazonアソシエイトによるアフィリエイト広告を含みます
            </div>
            <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
              {event.media.map((med, idx) => {
                const href = resolveMediaUrl(med);
                const typeLabel = MEDIA_TYPES.find((m) => m.key === med.type)?.label || med.type;
                return (
                  <div key={idx} className="px-3 py-3" style={{ border: `1px solid ${COLORS.mist}`, backgroundColor: "#fff" }}>
                    <div style={{ fontSize: 12, color: COLORS.vermilion, letterSpacing: "0.06em", marginBottom: 6 }}>
                      <RubyText text={typeLabel} />
                    </div>
                    <div style={{ fontSize: 12.5, color: COLORS.ink, lineHeight: 1.5 }}>
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer sponsored" style={{ color: COLORS.ink, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                          <RubyText text={med.title} />
                        </a>
                      ) : (
                        <RubyText text={med.title} />
                      )}
                      {med.year && <span style={{ color: COLORS.inkSoft, fontSize: 12 }}> （<RubyText text={med.year} />）</span>}
                      {href && (
                        <span className="ml-1 align-middle" style={{ fontSize: 12, color: "#fff", backgroundColor: COLORS.vermilionSoft, padding: "1px 4px", letterSpacing: "0.05em" }}>
                          PR
                        </span>
                      )}
                    </div>
                    {med.description && (
                      <div style={{ fontSize: 12, color: COLORS.inkSoft, lineHeight: 1.5, marginTop: 4 }}>
                        <RubyText text={med.description} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <DramaBacklinks heading="この出来事が描かれたドラマ" dramas={dramas} />

        {idiomsSection}

        <ArticleEndAd />

        {/* 内容に合わせたA8バナー（史跡があれば海外ツアー、関連作品があればAudible）。
            フッターの前（FooterAds）に出す出来事ページ共通のバナーと同じものは、ここでは出さない */}
        <A8AdBlock
          ad={[event.heritage?.length > 0 && "travelWest", event.media?.length > 0 && "audible"]
            .filter(Boolean)
            .filter((key) => !PAGE_TYPE_ADS.events.includes(key))}
          className="mt-10"
        />

        {/* 前後の2件だけでなく、同じ時代の出来事すべてへリンクする（クロールの入口を増やす） */}
        {siblingEvents.length > 0 && (
          <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
            <h2 style={{ fontFamily: "var(--font-serif), serif", fontSize: 13, color: COLORS.vermilion, letterSpacing: "0.15em", marginBottom: 10 }}>
              <RubyText text={era.name} />のほかの出来事
            </h2>
            <ul className="flex flex-col">
              {siblingEvents.map((item) => (
                <li key={item.href} style={{ borderBottom: "1px solid #E6DEC6" }}>
                  <Link href={item.href} className="flex items-baseline gap-3 py-2 hover:underline" style={{ fontSize: 13.5 }}>
                    <span className="shrink-0" style={{ fontFamily: "var(--font-serif), serif", color: COLORS.goldText, fontSize: 12, minWidth: 56 }}><RubyText text={item.year} /></span>
                    <span style={{ fontFamily: "var(--font-serif), serif", color: COLORS.ink, fontWeight: 600 }}>
                      <RubyText text={item.label} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {prev && (
          <Link
            href={`/events/${prev.event.slug}`}
            className="w-full mt-10 flex items-center justify-between gap-3 px-5 py-4 text-left"
            style={{ backgroundColor: COLORS.vermilionSoft, color: "#fff" }}
          >
            <span aria-hidden style={{ fontSize: 20 }}>←</span>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 12, letterSpacing: "0.15em", opacity: 0.85 }}>前のイベントへ</div>
              <div style={{ fontFamily: "var(--font-serif), serif", fontSize: 16, fontWeight: 700, marginTop: 2 }}>
                <RubyText text={displayEventYear(prev.event.year)} />　<RubyText text={prev.event.title} />
              </div>
            </div>
          </Link>
        )}

        {next ? (
          <Link
            href={`/events/${next.event.slug}`}
            className={`w-full flex items-center justify-between gap-3 px-5 py-4 text-left ${prev ? "mt-3" : "mt-10"}`}
            style={{ backgroundColor: COLORS.vermilion, color: "#fff" }}
          >
            <div>
              <div style={{ fontSize: 12, letterSpacing: "0.15em", opacity: 0.85 }}>次のイベントへ</div>
              <div style={{ fontFamily: "var(--font-serif), serif", fontSize: 16, fontWeight: 700, marginTop: 2 }}>
                <RubyText text={displayEventYear(next.event.year)} />　<RubyText text={next.event.title} />
              </div>
            </div>
            <span aria-hidden style={{ fontSize: 20 }}>→</span>
          </Link>
        ) : (
          <div className="mt-10 px-5 py-4 text-center" style={{ backgroundColor: "#F5EFDC", color: COLORS.inkSoft, fontSize: 13 }}>
            これが年表の最後のイベントです
          </div>
        )}

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
