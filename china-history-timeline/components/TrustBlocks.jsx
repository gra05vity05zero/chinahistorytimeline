// 各ページ共通の「公開日・更新日」「参考文献」「誤りの報告」表示。
// 日付・史料のデータは各コンテンツのデータ側（publishedAt / updatedAt / era.sources）にあり、ここでは表示だけを行う
import Link from "next/link";
import { COLORS } from "@/lib/constants";
import { reportErrorHref } from "@/lib/site";
import { ERA_SOURCE_NOTES, sourceToEn } from "@/lib/eraSources";
import { RubyText } from "@/components/Ruby";
import { getArticleMeta, getArticleEras } from "@/lib/articleMeta";

const serif = { fontFamily: "var(--font-serif), serif" };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist, textUnderlineOffset: 3 };

export function formatDate(date, lang = "ja") {
  if (lang === "en") {
    const d = new Date(`${date}T00:00:00Z`);
    return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  }
  return date.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, "$1年$2月$3日");
}

// H1 の下に置く「公開日：2026年11月4日 ／ 更新日：…」。更新日は公開日と違うときだけ出す
export function PublishedDates({ publishedAt, updatedAt, lang = "ja", className = "mt-2", style }) {
  if (!publishedAt) return null;
  const en = lang === "en";
  return (
    <p className={className} style={{ fontSize: 11.5, color: COLORS.inkSoft, ...style }}>
      {en ? "Published: " : "公開日："}
      <time dateTime={publishedAt}>{formatDate(publishedAt, lang)}</time>
      {updatedAt && updatedAt !== publishedAt && (
        <>
          {en ? " / Updated: " : "／ 更新日："}
          <time dateTime={updatedAt}>{formatDate(updatedAt, lang)}</time>
        </>
      )}
    </p>
  );
}

// 「参考文献」の見出しと史料・概説書の一覧。eraIds の時代の primary をまとめ、secondary は共通の概説書
export function ReferencesSection({ eras = [], secondary, lang = "ja", className = "mt-12" }) {
  const en = lang === "en";
  const primary = [...new Set(eras.flatMap((e) => e.sources?.primary || []))];
  const notes = eras.filter((e) => !(e.sources?.primary || []).length && ERA_SOURCE_NOTES[e.id]).map((e) => ERA_SOURCE_NOTES[e.id][lang]);
  const books = secondary ?? eras[0]?.sources?.secondary ?? [];
  return (
    <section className={className} aria-labelledby="references-heading">
      <h2 id="references-heading" style={{ ...serif, fontSize: 18, fontWeight: 900, color: COLORS.ink, marginBottom: 10, paddingBottom: 6, borderBottom: `1px solid ${COLORS.mist}` }}>
        {en ? "References" : "参考文献"}
      </h2>
      <div style={{ fontSize: 13, lineHeight: 1.85, color: COLORS.inkSoft }}>
        {primary.length > 0 && (
          <div>
            <span style={{ ...serif, fontWeight: 700, color: COLORS.ink }}>{en ? "Primary sources: " : "史料："}</span>
            {en ? primary.map((s) => sourceToEn(s).replace(/\*/g, "")).join("; ") : primary.join("、")}
          </div>
        )}
        {notes.map((n) => (
          <div key={n}>{n}</div>
        ))}
        {books.length > 0 && (
          <div>
            <span style={{ ...serif, fontWeight: 700, color: COLORS.ink }}>{en ? "General histories: " : "概説書："}</span>
            {books.join(en ? "; " : "、")}
          </div>
        )}
        {primary.length === 0 && notes.length === 0 && books.length === 0 && (
          <div>{en ? "The sources used on this site are listed on the references page." : "このサイトで参照している史料は、参考文献の一覧にまとめています。"}</div>
        )}
        <div className="mt-2">
          <Link href={en ? "/en/sources" : "/sources"} style={linkStyle}>
            {en ? "Full list of references →" : "参考文献の一覧 →"}
          </Link>
        </div>
      </div>
    </section>
  );
}

// 本文の最後に置く「内容の誤りに気づいたら → 誤りを報告する」
export function ReportErrorLink({ path, lang = "ja", className = "mt-6" }) {
  const en = lang === "en";
  return (
    <p className={className} style={{ fontSize: 12.5, color: COLORS.inkSoft }}>
      {en ? "Spotted an error? → " : "内容の誤りに気づいたら → "}
      <Link href={reportErrorHref(path, lang)} rel="nofollow" style={linkStyle}>
        {en ? "Report an error" : "誤りを報告する"}
      </Link>
    </p>
  );
}

// 参考文献＋誤りの報告（時代・人物・記事ページの本文の最後、関連記事の前に置く）
export function ContentEndMatter({ path, eras = [], lang = "ja" }) {
  return (
    <>
      <ReferencesSection eras={eras} lang={lang} />
      <ReportErrorLink path={path} lang={lang} />
    </>
  );
}

// 出来事ページの「主な出典」の下に足す概説書と一覧へのリンク
export function EventSourcesNote({ era, lang = "ja" }) {
  const en = lang === "en";
  const books = era?.sources?.secondary || [];
  return (
    <p className="mt-1" style={{ fontSize: 11.5, color: COLORS.inkSoft }}>
      {books.length > 0 && (
        <>
          {en ? "General histories: " : "概説書："}
          <RubyText text={books.join(en ? "; " : "、")} />
          {"　"}
        </>
      )}
      <Link href={en ? "/en/sources" : "/sources"} style={linkStyle}>
        {en ? "Full list of references →" : "参考文献の一覧 →"}
      </Link>
    </p>
  );
}

// ---- 記事ページ用（日付と主な時代は lib/articleMeta.js） ----
export function ArticleDates({ path, className, style }) {
  const meta = getArticleMeta(path);
  return <PublishedDates publishedAt={meta.publishedAt} updatedAt={meta.updatedAt} className={className} style={style} />;
}

export function ArticleEndMatter({ path }) {
  return <ContentEndMatter path={path} eras={getArticleEras(path)} />;
}
