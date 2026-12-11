"use client";

import Link from "next/link";
import { COLORS, displayEventYear, displayPeriod, leadWithSubject, personSubject } from "@/lib/constants";
import { SealMark, HeritageThumb, MiscLinksSection, A8AdBlock, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";

// idiomsSection: この人物にまつわる故事成語（サーバー側で描画したもの）。無ければ null
// breadcrumbs: パンくずリスト（サーバー側で描画したもの）
// dates: 公開日・更新日 / endMatter: 参考文献と誤りの報告（どちらもサーバー側で描画したもの）
// peopleSections: 「関わりの深い人物」「同じ時代のほかの人物」（サーバー側で描画したもの）。
//                 無いとき（関わりの深い人物が0人）は relatedPeople を「同じ時代の人物」として出す
export default function PersonDetail({ person, era, lifeRows = [], relatedPeople = [], peopleSections = null, idiomsSection = null, breadcrumbs = null, dates = null, endMatter = null }) {
  const bioParagraphs = (person.bio || "").split("\n\n").filter(Boolean);
  const showAge = lifeRows.some((r) => r.age !== null);

  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <div className="sticky top-0 z-20 px-5 py-3" style={{ backgroundColor: COLORS.paperDeep, borderBottom: `1px solid ${COLORS.mist}` }}>
        <Link href={`/people/${era.id}`} className="flex items-center gap-2" style={{ color: COLORS.vermilion, fontFamily: "var(--font-serif), serif", fontSize: 13 }}>
          <span aria-hidden>←</span> <RubyText text={era.name} />の人物一覧に戻る
        </Link>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-8">
        {breadcrumbs && <div className="mb-5">{breadcrumbs}</div>}
        <div className="flex items-center gap-3 mb-5">
          <SealMark char={era.seal} active />
          <div style={{ fontSize: 12, color: COLORS.gold, fontFamily: "var(--font-serif), serif" }}>
            <RubyText text={era.name} /> ／ <RubyText text={displayPeriod(era.period)} />
          </div>
        </div>

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 26, fontWeight: 900, color: COLORS.ink, marginBottom: 14 }}>
          <RubyText text={person.name} />
        </h1>
        {dates}

        <p style={{ fontSize: 15, lineHeight: 1.9, color: COLORS.inkSoft, fontWeight: 600 }}>
          <RubyText text={leadWithSubject(personSubject(person), person.description)} />
        </p>

        <InArticleAd />

        {person.imageUrl && (
          <div className="mt-6" style={{ maxWidth: 280 }}>
            <div style={{ aspectRatio: "4 / 3", backgroundColor: "#EFE7D0", border: `1px solid ${COLORS.mist}`, overflow: "hidden" }}>
              <HeritageThumb imageUrl={person.imageUrl} name={person.name} type="figure" />
            </div>
            {person.credit && <div style={{ fontSize: 9.5, color: COLORS.mist, marginTop: 4 }}><RubyText text={person.credit} /></div>}
          </div>
        )}

        {bioParagraphs.length > 0 && (
          <div className="mt-10">
            <h2 style={{ fontFamily: "var(--font-serif), serif", fontSize: 16, fontWeight: 900, color: COLORS.vermilion, letterSpacing: "0.1em", marginBottom: 12 }}>
              生涯・業績
            </h2>
            {bioParagraphs.map((para, idx) => (
              <p key={idx} style={{ fontSize: 14, lineHeight: 1.9, color: COLORS.inkSoft, marginTop: idx > 0 ? 14 : 0 }}>
                <RubyText text={para} />
              </p>
            ))}
          </div>
        )}

        {lifeRows.length > 0 && (
          <div className="mt-10">
            <h2 style={{ fontFamily: "var(--font-serif), serif", fontSize: 16, fontWeight: 900, color: COLORS.vermilion, letterSpacing: "0.1em", marginBottom: 12 }}>
              生涯年表
            </h2>
            <table className="w-full" style={{ borderCollapse: "collapse", fontSize: 13.5, lineHeight: 1.75 }}>
              <thead>
                <tr style={{ backgroundColor: COLORS.paperDeep, color: COLORS.ink, fontFamily: "var(--font-serif), serif" }}>
                  <th scope="col" className="text-left px-3 py-2" style={{ width: "6.5em", fontWeight: 700, borderBottom: `2px solid ${COLORS.vermilion}` }}>年</th>
                  {showAge && (
                    <th scope="col" className="text-left px-2 py-2" style={{ width: "3.6em", fontWeight: 700, borderBottom: `2px solid ${COLORS.vermilion}` }}>年齢</th>
                  )}
                  <th scope="col" className="text-left px-3 py-2" style={{ fontWeight: 700, borderBottom: `2px solid ${COLORS.vermilion}` }}>出来事</th>
                </tr>
              </thead>
              <tbody>
                {lifeRows.map((row, i) => {
                  const edge = row.kind !== null;
                  return (
                    <tr key={i} style={{ borderBottom: "1px solid #E6DEC6", backgroundColor: edge ? "#FBF8F0" : "transparent" }}>
                      <th scope="row" className="text-left align-top px-3 py-2" style={{ fontFamily: "var(--font-serif), serif", fontWeight: 700, color: edge ? COLORS.vermilion : COLORS.ink, whiteSpace: "nowrap" }}>
                        {row.year}
                      </th>
                      {showAge && (
                        <td className="align-top px-2 py-2" style={{ color: COLORS.inkSoft, whiteSpace: "nowrap" }}>
                          {row.age === null ? "" : `${row.age}歳`}
                        </td>
                      )}
                      <td className="align-top px-3 py-2" style={{ color: COLORS.inkSoft }}>
                        {row.kind === "birth" && <span style={{ fontSize: 11, color: COLORS.vermilion, fontWeight: 700, marginRight: 6 }}>誕生</span>}
                        {row.kind === "death" && row.text !== "死去" && <span style={{ fontSize: 11, color: COLORS.vermilion, fontWeight: 700, marginRight: 6 }}>死去</span>}
                        <RubyText text={row.text} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {showAge && (
              <p style={{ fontSize: 11, color: COLORS.inkSoft, marginTop: 8 }}>※年齢は生年との差から出した目安です（当時の数え年とは1歳ほどずれることがあります）。生没年には諸説ある人物もいます。</p>
            )}
          </div>
        )}

        {/* 参考文献・誤りの報告（本文の最後、関連記事の前） */}
        {endMatter}

        {person.events && person.events.length > 0 && (
          <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
            <h2 style={{ fontFamily: "var(--font-serif), serif", fontSize: 13, color: COLORS.vermilion, letterSpacing: "0.15em", marginBottom: 10 }}>
              関連する出来事
            </h2>
            <div className="flex flex-col gap-2">
              {person.events.map((ev, i) => (
                <Link
                  key={i}
                  href={`/events/${ev.slug}`}
                  className="block px-4 py-3"
                  style={{ backgroundColor: "#FBF8F0", border: `1px solid #DCD3B8`, borderLeft: `3px solid ${COLORS.vermilion}` }}
                >
                  <span style={{ fontFamily: "var(--font-serif), serif", color: COLORS.inkSoft, fontSize: 13 }}><RubyText text={displayEventYear(ev.year)} /></span>{"　"}
                  <span style={{ fontFamily: "var(--font-serif), serif", color: COLORS.ink, fontSize: 15, fontWeight: 600 }}>
                    <RubyText text={ev.title} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {peopleSections}

        {relatedPeople.length > 0 && (
          <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
            <h2 style={{ fontFamily: "var(--font-serif), serif", fontSize: 13, color: COLORS.vermilion, letterSpacing: "0.15em", marginBottom: 10 }}>
              同じ時代の人物
            </h2>
            <ul className="flex flex-col">
              {relatedPeople.map((item) => (
                <li key={item.href} style={{ borderBottom: "1px solid #E6DEC6" }}>
                  <Link href={item.href} className="flex items-baseline gap-3 py-2 hover:underline" style={{ fontSize: 13.5 }}>
                    
                    <span style={{ fontFamily: "var(--font-serif), serif", color: COLORS.ink, fontWeight: 600 }}>
                      <RubyText text={item.label} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-center gap-3 mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}`, fontSize: 12 }}>
          <Link href={`/people/${era.id}`} style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
            <RubyText text={era.name} />の人物一覧
          </Link>
          <span style={{ color: COLORS.mist }}>|</span>
          <Link href={`/eras/${era.id}`} style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
            <RubyText text={era.name} />の時代解説・年表
          </Link>
        </div>

        {idiomsSection}

        <ArticleEndAd />

        {/* 内容に合わせたA8バナー。ページの種類ごとのバナーはフッターの前（FooterAds）に出す */}
        <A8AdBlock ad="audible" className="mt-10" />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
