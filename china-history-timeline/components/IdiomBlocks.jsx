import Link from "next/link";
import { ERAS, COLORS, stripRuby, displayPeriod } from "@/lib/data";
import { yearNumber, displayEventYear, formatYear } from "@/components/EraOverview";
import { RubyText } from "@/components/Ruby";
import { idiomPath, resolvePerson, getEra, DIFFICULTY_LABELS } from "@/lib/idioms";

// 故事成語ページと、その逆リンクで使う部品（サーバーコンポーネント）。
// lib/idioms は lib/data.js 全体を読み込むので、クライアント部品からは import しないこと

const serif = { fontFamily: "var(--font-serif), serif" };
const panel = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };

// 全時代の出来事を年順に並べたもの（年表の帯で、物語の年に近い出来事を探すのに使う）
const FLAT_EVENTS = ERAS.flatMap((era) => era.events.map((event) => ({ event, era, sortYear: yearNumber(event.year) }))).filter((x) => x.sortYear !== null);

// 年表の帯を出すかどうか（docs/idioms-design.md §6）：歴史の故事で、出来事か年代が分かるものだけ
export function hasTimelineBand(idiom) {
  return idiom.kind === "history" && !!idiom.storyEraId && (idiom.eventIds.length > 0 || typeof idiom.storyDate?.year === "number");
}

function bandItems(idiom) {
  const linked = idiom.eventIds.map((slug) => FLAT_EVENTS.find((x) => x.event.slug === slug)).filter(Boolean);
  const storyYear = typeof idiom.storyDate?.year === "number" ? idiom.storyDate.year : linked[0]?.sortYear;
  const near = [...FLAT_EVENTS]
    .filter((x) => !linked.includes(x))
    .sort((a, b) => Math.abs(a.sortYear - storyYear) - Math.abs(b.sortYear - storyYear))
    .slice(0, Math.max(0, 5 - linked.length));
  const events = [...linked, ...near].map((x) => ({ type: "event", ...x, highlight: linked.includes(x) }));
  // 出来事と同じ年なら、出来事を強調するだけにして「この故事」の行は出来事のすぐ後に置く
  const items = [...events, { type: "story", sortYear: storyYear }];
  return items.sort((a, b) => a.sortYear - b.sortYear || (a.type === "story" ? 1 : -1));
}

export function IdiomTimelineBand({ idiom }) {
  if (!hasTimelineBand(idiom)) return null;
  const era = getEra(idiom.storyEraId);
  const items = bandItems(idiom);
  const years = items.map((i) => i.sortYear);
  const min = Math.min(...years);
  const max = Math.max(...years);
  const pos = (y) => (max === min ? 50 : 4 + ((y - min) / (max - min)) * 92);
  const people = idiom.personIds.map(resolvePerson).filter(Boolean);
  const name = stripRuby(idiom.phrase);

  return (
    <section className="mt-6" style={{ ...panel, padding: "16px 16px 14px" }} aria-label={`${name}の年表上の位置`}>
      <div className="flex items-baseline justify-between flex-wrap gap-2">
        <div style={{ ...serif, fontSize: 14, fontWeight: 700, color: COLORS.ink }}>年表で見る「{name}」</div>
        <Link href={`/eras/${era.id}`} style={{ ...linkStyle, fontSize: 12 }}>
          <RubyText text={era.name} />（{displayPeriod(era.period)}）
        </Link>
      </div>

      {/* 帯：出来事の点と、故事の位置（★）を年の比率で並べる */}
      <div className="relative mt-4 mb-2" style={{ height: 26 }} aria-hidden>
        <div className="absolute left-0 right-0" style={{ top: 12, height: 2, backgroundColor: COLORS.mist }} />
        {items.map((it, i) =>
          it.type === "story" ? (
            <span key={i} className="absolute" style={{ left: `${pos(it.sortYear)}%`, top: 0, transform: "translateX(-50%)", color: COLORS.vermilion, fontSize: 20, lineHeight: 1 }}>
              ★
            </span>
          ) : (
            <span
              key={i}
              className="absolute"
              style={{ left: `${pos(it.sortYear)}%`, top: 8, width: 10, height: 10, borderRadius: 999, transform: "translateX(-50%)", backgroundColor: it.highlight ? COLORS.vermilion : COLORS.gold }}
            />
          )
        )}
      </div>

      <ol className="flex flex-col" style={{ fontSize: 12.5 }}>
        {items.map((it, i) =>
          it.type === "story" ? (
            <li key={i} className="flex gap-3 py-1.5" style={{ borderBottom: "1px solid #E6DEC6", color: COLORS.vermilion, fontWeight: 700 }}>
              <span style={{ ...serif, minWidth: 64 }}>{idiom.storyDate ? <RubyText text={idiom.storyDate.label.replace(/（.*$/, "")} /> : formatYear(it.sortYear)}</span>
              <span>★ この故事（<RubyText text={idiom.phrase} />）</span>
            </li>
          ) : (
            <li key={i} className="flex gap-3 py-1.5" style={{ borderBottom: "1px solid #E6DEC6" }}>
              <span style={{ ...serif, minWidth: 64, color: COLORS.goldText }}>{displayEventYear(it.event.year)}</span>
              <Link href={`/events/${it.event.slug}`} className="hover:underline" style={{ color: COLORS.ink, fontWeight: it.highlight ? 700 : 400 }}>
                <RubyText text={it.event.title} />
                {it.highlight && <span style={{ fontSize: 12, color: COLORS.vermilion, marginLeft: 6 }}>関連する出来事</span>}
              </Link>
            </li>
          )
        )}
      </ol>

      {(people.length > 0 || idiom.otherPeople?.length > 0) && (
        <div className="mt-3" style={{ fontSize: 12.5, color: COLORS.inkSoft, lineHeight: 1.9 }}>
          <span style={{ fontWeight: 700, color: COLORS.ink }}>関係する人物：</span>
          {people.map((p, i) => (
            <span key={p.name}>
              {i > 0 && "、"}
              {p.href ? (
                <Link href={p.href} style={linkStyle}>
                  <RubyText text={p.name} />
                </Link>
              ) : (
                <RubyText text={p.name} />
              )}
            </span>
          ))}
          {(idiom.otherPeople || []).map((n, i) => (
            <span key={n}>
              {(people.length > 0 || i > 0) && "、"}
              <RubyText text={n} />
            </span>
          ))}
        </div>
      )}

      <div className="mt-3 flex gap-4 flex-wrap" style={{ fontSize: 12 }}>
        <Link href={`/eras/${era.id}`} style={linkStyle}>
          <RubyText text={era.name} />の時代を年表で見る →
        </Link>
        <Link href="/timeline" style={linkStyle}>
          中国史の年表全体を見る →
        </Link>
      </div>
    </section>
  );
}

// 故事成語の小さなカード（関連語・逆リンクで使う）
export function IdiomCard({ idiom, note }) {
  const era = getEra(idiom.storyEraId);
  return (
    <Link href={idiomPath(idiom.slug)} className="block hover:opacity-90" style={{ ...panel, padding: "10px 14px" }}>
      <div className="flex items-baseline justify-between gap-2 flex-wrap">
        <span style={{ ...serif, fontSize: 16, fontWeight: 700, color: COLORS.vermilion }}>
          <RubyText text={idiom.phrase} />
        </span>
        <span style={{ fontSize: 12, color: COLORS.goldText, ...serif }}>
          {note || (era ? <RubyText text={era.name} /> : "寓話・思想")}
        </span>
      </div>
      <div style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 3, lineHeight: 1.7 }}>
        <RubyText text={idiom.meaning} />
      </div>
    </Link>
  );
}

// 人物・出来事・時代・ドラマのページに置く逆リンク。該当が無ければ何も出さない
// 二つ続けて置くときは、上の方を showIndexLink={false} にして一覧へのリンクを一つにする
export function IdiomBacklinks({ heading, lead, idioms, className = "mt-10 pt-6", showIndexLink = true }) {
  if (!idioms || idioms.length === 0) return null;
  return (
    <section className={className} style={{ borderTop: `1px solid ${COLORS.mist}` }}>
      <h2 style={{ ...serif, fontSize: 16, fontWeight: 700, color: COLORS.ink, marginBottom: 4 }}>{heading}</h2>
      {lead && <p style={{ fontSize: 12, color: COLORS.inkSoft, marginBottom: 10 }}>{lead}</p>}
      <div className="grid gap-2">
        {idioms.map((i) => (
          <IdiomCard key={i.slug} idiom={i} />
        ))}
      </div>
      {showIndexLink && (
        <Link href="/idioms" className="inline-block mt-3 hover:underline" style={{ fontSize: 12.5, color: COLORS.vermilion }}>
          中国史から生まれた故事成語の一覧へ →
        </Link>
      )}
    </section>
  );
}

export function DifficultyBadge({ level }) {
  return (
    <span style={{ fontSize: 12, color: COLORS.inkSoft, border: `1px solid ${COLORS.mist}`, padding: "1px 6px", backgroundColor: "#fff" }}>
      難易度：{DIFFICULTY_LABELS[level]}
    </span>
  );
}
