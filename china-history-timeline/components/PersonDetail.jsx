"use client";

import Link from "next/link";
import { COLORS, displayEventYear, displayPeriod } from "@/lib/constants";
import { SealMark, HeritageThumb, HeritageGrid, MiscLinksSection, A8AdBlock, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";

// idiomsSection: この人物にまつわる故事成語（サーバー側で描画したもの）。無ければ null
// breadcrumbs: パンくずリスト（サーバー側で描画したもの）
// dates: 公開日・更新日 / endMatter: 参考文献と誤りの報告（どちらもサーバー側で描画したもの）
// peopleSections: 「関わりの深い人物」「同じ時代のほかの人物」（サーバー側で描画したもの）。
//                 無いとき（関わりの深い人物が0人）は relatedPeople を「同じ時代の人物」として出す
// article: 本文（人名リンク済み）。{ headline, lead, profile, bio, sections, verdict, faq, related }。
//          組み立ては app/(ja)/people/[eraId]/[personName]/page.js の buildArticle、構成は docs/person-page-design.md
const serif = { fontFamily: "var(--font-serif), serif" };
const h2Style = { ...serif, fontSize: 16, fontWeight: 900, color: COLORS.vermilion, letterSpacing: "0.1em", marginBottom: 12 };
const bodyStyle = { fontSize: 14, lineHeight: 1.9, color: COLORS.inkSoft };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };

function Paragraphs({ items }) {
  return items.map((para, idx) => (
    <p key={idx} style={{ ...bodyStyle, marginTop: idx > 0 ? 14 : 0 }}>
      <RubyText text={para} />
    </p>
  ));
}

function LifeTable({ lifeRows, ageCompareHref }) {
  const showAge = lifeRows.some((r) => r.age !== null);
  return (
    <div className="mt-10" id="nenpyo">
      <h2 style={h2Style}>生涯年表</h2>
      <table className="w-full" style={{ borderCollapse: "collapse", fontSize: 13.5, lineHeight: 1.75 }}>
        <thead>
          <tr style={{ backgroundColor: COLORS.paperDeep, color: COLORS.ink, ...serif }}>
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
                <th scope="row" className="text-left align-top px-3 py-2" style={{ ...serif, fontWeight: 700, color: edge ? COLORS.vermilion : COLORS.ink, whiteSpace: "nowrap" }}>
                  {row.year}
                </th>
                {showAge && (
                  <td className="align-top px-2 py-2" style={{ color: COLORS.inkSoft, whiteSpace: "nowrap" }}>
                    {row.age === null ? "" : `${row.age}歳`}
                  </td>
                )}
                <td className="align-top px-3 py-2" style={{ color: COLORS.inkSoft }}>
                  {row.kind === "birth" && <span style={{ fontSize: 12, color: COLORS.vermilion, fontWeight: 700, marginRight: 6 }}>誕生</span>}
                  {row.kind === "death" && row.text !== "死去" && <span style={{ fontSize: 12, color: COLORS.vermilion, fontWeight: 700, marginRight: 6 }}>死去</span>}
                  <RubyText text={row.text} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {showAge && (
        <p style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 8 }}>※年齢は生年との差から出した目安です（当時の数え年とは1歳ほどずれることがあります）。生没年には諸説ある人物もいます。</p>
      )}
      {ageCompareHref && (
        <p style={{ fontSize: 12.5, marginTop: 8 }}>
          <Link href={ageCompareHref} style={linkStyle}>
            同じ時代の人物と年齢を比べる（年齢比べツール） →
          </Link>
        </p>
      )}
    </div>
  );
}

function Profile({ rows }) {
  return (
    <table className="w-full mt-6" style={{ borderCollapse: "collapse", fontSize: 13, lineHeight: 1.7, border: "1px solid #DCD3B8" }}>
      <caption className="text-left" style={{ ...serif, fontSize: 12, color: COLORS.goldText, letterSpacing: "0.15em", paddingBottom: 6 }}>基本情報</caption>
      <tbody>
        {rows.map(([label, value], i) => (
          <tr key={i} style={{ borderBottom: "1px solid #E6DEC6" }}>
            <th scope="row" className="text-left align-top px-3 py-2" style={{ ...serif, width: "6.5em", fontWeight: 700, color: COLORS.ink, backgroundColor: "#FBF8F0", whiteSpace: "nowrap" }}>
              <RubyText text={label} />
            </th>
            <td className="align-top px-3 py-2" style={{ color: COLORS.inkSoft, overflowWrap: "anywhere" }}>
              <RubyText text={value} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Toc({ items }) {
  return (
    <nav aria-label="目次" className="mt-8" style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "14px 18px" }}>
      <div style={{ ...serif, fontSize: 12, letterSpacing: "0.15em", color: COLORS.goldText, marginBottom: 8 }}>目次</div>
      <ol className="grid gap-x-4 gap-y-1.5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", fontSize: 12.5 }}>
        {items.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} style={linkStyle}>
              <RubyText text={label} />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function PersonDetail({ person, era, lifeRows = [], article, relatedPeople = [], peopleSections = null, idiomsSection = null, breadcrumbs = null, dates = null, endMatter = null, ageCompareHref = null }) {
  const { headline, lead, profile, bio, sections, verdict, faq, related } = article;
  const hasSections = sections.length > 0;
  const toc = hasSections
    ? [
        ...(lifeRows.length ? [["nenpyo", "生涯年表"]] : []),
        ...sections.map((s) => [s.id, s.heading]),
        ...(verdict ? [["hyoka", verdict.heading]] : []),
        ...(faq.length ? [["faq", "よくある質問"]] : []),
      ]
    : [];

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
          <div style={{ fontSize: 12, color: COLORS.goldText, fontFamily: "var(--font-serif), serif" }}>
            <RubyText text={era.name} /> ／ <RubyText text={displayPeriod(era.period)} />
          </div>
        </div>

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 26, fontWeight: 900, color: COLORS.ink, marginBottom: 14 }}>
          <RubyText text={person.name} />
        </h1>
        {headline && (
          <div style={{ ...serif, fontSize: 12, color: COLORS.goldText, marginTop: -6, marginBottom: 14 }}>
            <RubyText text={headline} />
          </div>
        )}
        {dates}

        <p style={{ fontSize: 15, lineHeight: 1.9, color: COLORS.inkSoft, fontWeight: 600 }}>
          <RubyText text={lead} />
        </p>

        <InArticleAd />

        {person.imageUrl && (
          <div className="mt-6" style={{ maxWidth: 280 }}>
            <div style={{ aspectRatio: "4 / 3", backgroundColor: "#EFE7D0", border: `1px solid ${COLORS.mist}`, overflow: "hidden" }}>
              <HeritageThumb imageUrl={person.imageUrl} name={person.name} type="figure" />
            </div>
            {person.credit && <div style={{ fontSize: 12, color: COLORS.note, marginTop: 4 }}><RubyText text={person.credit} /></div>}
          </div>
        )}

        {profile.length > 0 && <Profile rows={profile} />}

        {toc.length >= 3 && <Toc items={toc} />}

        {bio.length > 0 && (
          <div className="mt-10">
            <h2 style={h2Style}>生涯・業績</h2>
            <Paragraphs items={bio} />
          </div>
        )}

        {lifeRows.length > 0 && <LifeTable lifeRows={lifeRows} ageCompareHref={ageCompareHref} />}

        {sections.map((sec) => (
          <section key={sec.id} id={sec.id} className="mt-10">
            <h2 style={h2Style}>
              <RubyText text={sec.heading} />
            </h2>
            <Paragraphs items={sec.paragraphs} />
            {sec.heritage.length > 0 && (
              <div className="mt-4">
                <HeritageGrid items={sec.heritage} eraId={era.id} />
              </div>
            )}
            {sec.links.length > 0 && (
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3" style={{ fontSize: 12.5 }}>
                {sec.links.map((l) => (
                  <Link key={l.href} href={l.href} style={linkStyle}>
                    <RubyText text={l.label} /> →
                  </Link>
                ))}
              </div>
            )}
          </section>
        ))}

        {verdict && (
          <section id="hyoka" className="mt-10">
            <h2 style={h2Style}>
              <RubyText text={verdict.heading} />
            </h2>
            <Paragraphs items={verdict.paragraphs} />
          </section>
        )}

        {faq.length > 0 && (
          <section id="faq" className="mt-10">
            <h2 style={h2Style}>よくある質問</h2>
            <div className="flex flex-col gap-3">
              {faq.map(({ q, a }, i) => (
                <div key={i} style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: 14 }}>
                  <h3 style={{ ...serif, fontSize: 14, fontWeight: 700, color: COLORS.ink, marginBottom: 6 }}>
                    Q. <RubyText text={q} />
                  </h3>
                  <p style={{ fontSize: 13, lineHeight: 1.8, color: COLORS.inkSoft }}>
                    <RubyText text={a} />
                  </p>
                </div>
              ))}
            </div>
          </section>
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

        {related.length > 0 && (
          <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
            <h2 style={{ ...serif, fontSize: 13, color: COLORS.vermilion, letterSpacing: "0.15em", marginBottom: 10 }}>関連記事</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="block px-4 py-3 hover:opacity-90" style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", ...serif, fontSize: 14, fontWeight: 600, color: COLORS.ink }}>
                    <RubyText text={r.label} /> <span style={{ color: COLORS.vermilion }}>→</span>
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
          <span style={{ color: COLORS.note }}>|</span>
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
