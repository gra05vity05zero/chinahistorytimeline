import Link from "next/link";
import { COLORS, stripRuby, wikimediaThumb } from "@/lib/constants";
import { RubyText } from "@/components/Ruby";

// 人物どうし・人物と出来事をつなぐ表示部品（出来事ページの「この出来事に関わった人物」、
// 人物ページの「関わりの深い人物」「同じ時代のほかの人物」）。日本語版・英語版で共用する。

const serif = { fontFamily: "var(--font-serif), serif" };
const sectionHeading = { ...serif, fontSize: 19, fontWeight: 900, color: COLORS.ink, lineHeight: 1.6, paddingBottom: 6, marginBottom: 14, borderBottom: `2px solid ${COLORS.vermilion}` };
const smallHeading = { ...serif, fontSize: 13, color: COLORS.vermilion, letterSpacing: "0.15em", marginBottom: 10 };

// 名前のルビ記法からふりがなを取り出す（名前全体にふりがなが付いている場合だけ。「曹操」→「そうそう」）
export function nameReading(name) {
  const s = String(name || "").replace(/[（(].*$/, "").trim();
  if (!/^(\{\{[^|}]+\|[^}]+\}\})+$/.test(s)) return null;
  return s.replace(/\{\{[^|}]+\|([^}]+)\}\}/g, "$1");
}

// 説明文の最初の一文
export function firstSentence(text, lang = "ja") {
  if (!text) return "";
  if (lang === "en") {
    const m = String(text).match(/^.+?[.!?](?=\s|$)/);
    return m ? m[0] : text;
  }
  const idx = text.indexOf("。");
  return idx >= 0 ? text.slice(0, idx + 1) : text;
}

function Portrait({ imageUrl, name, size }) {
  return (
    <span className="flex items-center justify-center shrink-0" style={{ width: size, height: size, backgroundColor: "#EFE7D0", border: `1px solid ${COLORS.mist}`, overflow: "hidden" }}>
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={wikimediaThumb(imageUrl, 160)}
          alt={stripRuby(name)}
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          style={{ width: size, height: size, objectFit: "cover", objectPosition: "center top" }}
        />
      ) : (
        <span aria-hidden style={{ ...serif, fontSize: size / 2.6, fontWeight: 700, color: COLORS.note }}>
          {stripRuby(name).slice(0, 1)}
        </span>
      )}
    </span>
  );
}

// people: [{ href, name, reading?, summary, imageUrl? }]
export function EventPeopleSection({ heading, people }) {
  if (!people || people.length === 0) return null;
  return (
    <section className="mt-9">
      <h2 style={sectionHeading}>{heading}</h2>
      <ul className="grid gap-2 sm:grid-cols-2">
        {people.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="flex gap-3 px-3 py-3 h-full hover:opacity-90" style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" }}>
              <Portrait imageUrl={p.imageUrl} name={p.name} size={64} />
              <span className="min-w-0">
                <span className="block" style={{ ...serif, fontSize: 15, fontWeight: 700, color: COLORS.ink, lineHeight: 1.4 }}>
                  {stripRuby(p.name)}
                </span>
                {p.reading && <span className="block" style={{ fontSize: 12, color: COLORS.goldText, marginTop: 1 }}>{p.reading}</span>}
                <span className="block" style={{ fontSize: 12, lineHeight: 1.65, color: COLORS.inkSoft, marginTop: 4 }}>
                  <RubyText text={p.summary} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// people: [{ href?, name, role?, imageUrl?, note }]（note は「共通の出来事：赤壁の戦い ほか1件」など）。
// href の無い人物（人物ページが無い人物）はリンクなしのカードにする
export function ClosePeopleSection({ heading, people }) {
  if (!people || people.length === 0) return null;
  const cardClass = "flex items-center gap-3 px-3 py-2.5 h-full";
  const cardStyle = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };
  return (
    <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
      <h2 style={smallHeading}>{heading}</h2>
      <ul className="grid gap-2 sm:grid-cols-2">
        {people.map((p) => {
          const body = (
            <>
              <Portrait imageUrl={p.imageUrl} name={p.name} size={48} />
              <span className="min-w-0">
                <span className="block" style={{ ...serif, fontSize: 14, fontWeight: 700, color: COLORS.ink }}>
                  <RubyText text={p.name} />
                  {p.role && (
                    <span style={{ fontSize: 12, fontWeight: 400, color: COLORS.goldText, marginLeft: 6 }}>
                      <RubyText text={p.role} />
                    </span>
                  )}
                </span>
                <span className="block" style={{ fontSize: 12, lineHeight: 1.6, color: COLORS.inkSoft, marginTop: 2 }}>
                  <RubyText text={p.note} />
                </span>
              </span>
            </>
          );
          return (
            <li key={p.href || p.name}>
              {p.href ? (
                <Link href={p.href} className={`${cardClass} hover:opacity-90`} style={cardStyle}>
                  {body}
                </Link>
              ) : (
                <div className={cardClass} style={cardStyle}>
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// people: [{ href, label }]、more: { href, label }（時代別の人物一覧へのリンク）
export function NameLinksSection({ heading, people, more = null }) {
  if ((!people || people.length === 0) && !more) return null;
  return (
    <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
      <h2 style={smallHeading}>{heading}</h2>
      {people.length > 0 && (
        <ul className="flex flex-wrap gap-x-4 gap-y-2" style={{ fontSize: 13.5 }}>
          {people.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:underline" style={{ ...serif, color: COLORS.ink, fontWeight: 600, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                <RubyText text={item.label} />
              </Link>
            </li>
          ))}
        </ul>
      )}
      {more && (
        <Link href={more.href} className="inline-block mt-4" style={{ color: COLORS.vermilion, fontSize: 13, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
          <RubyText text={more.label} />
        </Link>
      )}
    </div>
  );
}
