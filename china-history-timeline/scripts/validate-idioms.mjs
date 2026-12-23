// 故事成語データの公開前検証（docs/idioms-design.md §10.1）。
// `npm run build` の前に prebuild として実行される。エラーが一つでもあれば終了コード1でビルドを止める。
// 実行： node --import ./scripts/register-hooks.mjs scripts/validate-idioms.mjs
import { readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const {
  ALL_IDIOMS,
  IDIOMS,
  RESERVED_SLUGS,
  KIND_LABELS,
  THEMES,
  DIFFICULTY_LABELS,
  resolvePerson,
  resolveEvent,
  getEra,
  idiomPath,
  idiomTitle,
  idiomDescription,
} = await import("../lib/idioms/index.js");
const { DRAMAS } = await import("../lib/dramas.js");
const { bilingualAlternates } = await import("../lib/en/index.js");
const { stripRuby } = await import("../lib/constants.js");

const errors = [];
const warnings = [];
const err = (slug, msg) => errors.push(`[${slug}] ${msg}`);
const warn = (slug, msg) => warnings.push(`[${slug}] ${msg}`);

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const publishedSlugs = new Set(IDIOMS.map((i) => i.slug));

// app/(ja)/idioms/ の下にある固定ルート（[slug] 以外のフォルダ）。slug と同じ名前は使えない
const fixedRoutes = readdirSync(path.join(ROOT, "app", "(ja)", "idioms"), { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith("["))
  .map((d) => d.name);

// ── slug
const seen = new Map();
for (const idiom of ALL_IDIOMS) {
  const s = idiom.slug;
  if (!s || !SLUG_RE.test(s)) err(s, "slug は小文字の英数字とハイフンだけにしてください");
  if (seen.has(s)) err(s, "slug が重複しています");
  seen.set(s, true);
  if (RESERVED_SLUGS.includes(s)) err(s, `slug「${s}」は予約語です`);
  if (fixedRoutes.includes(s)) err(s, `slug「${s}」が既存のルート app/(ja)/idioms/${s} とぶつかります`);
}

// 本文中のサイト内リンク（/idioms/…・/people/…・/events/…・/eras/…）を探す
const LINK_RE = /\/(idioms|people|events|eras)\/([^\s"'）)」、。]+)/g;
function collectStrings(value, out = []) {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => collectStrings(v, out));
  return out;
}
function linkExists(kind, rest) {
  const decoded = decodeURIComponent(rest);
  if (kind === "idioms") return publishedSlugs.has(decoded);
  if (kind === "events") return !!resolveEvent(decoded);
  if (kind === "eras") return !!getEra(decoded);
  if (kind === "people") {
    const [eraId, name] = decoded.split("/");
    if (!name) return !!getEra(eraId);
    const p = resolvePerson(`${eraId}/${name}`);
    return !!p?.href;
  }
  return false;
}

// ── 各語の中身
for (const idiom of ALL_IDIOMS) {
  const s = idiom.slug;
  const published = idiom.status === "published";
  if (!["draft", "published"].includes(idiom.status)) err(s, `status が不正です: ${idiom.status}`);
  if (!KIND_LABELS[idiom.kind]) err(s, `kind が不正です: ${idiom.kind}`);
  if (!DIFFICULTY_LABELS[idiom.difficulty]) err(s, `difficulty は 1〜3 にしてください: ${idiom.difficulty}`);
  (idiom.themes || []).forEach((t) => THEMES[t] || err(s, `未定義のテーマです: ${t}`));
  if (!idiom.phrase || !idiom.reading) err(s, "phrase と reading は必須です");
  if (idiom.reading && !/^[ぁ-んー]+$/.test(idiom.reading)) err(s, `reading はひらがなだけにしてください: ${idiom.reading}`);

  // 時代・年代
  if (idiom.storyEraId !== null && !getEra(idiom.storyEraId)) err(s, `storyEraId が存在しません: ${idiom.storyEraId}`);
  if (idiom.storyPeriodLabel !== undefined && (typeof idiom.storyPeriodLabel !== "string" || !idiom.storyEraId))
    err(s, "storyPeriodLabel は、storyEraId がある語にだけ文字列で付けてください");
  for (const key of ["storyDate", "sourceDate"]) {
    const d = idiom[key];
    if (d === null || d === undefined) continue;
    if (!(typeof d.year === "number" || d.year === null)) err(s, `${key}.year は数値か null にしてください`);
    if (!d.label) err(s, `${key}.label がありません`);
  }
  if (["fable", "thought"].includes(idiom.kind) && idiom.storyDate) warn(s, `kind が ${idiom.kind} なのに storyDate が入っています（物語の年代を無理に設定していないか確認）`);
  if (idiom.kind === "fable" && idiom.storyEraId) warn(s, "寓話なのに storyEraId が入っています");

  // 人物・出来事
  (idiom.personIds || []).forEach((id) => resolvePerson(id) || err(s, `人物IDが既存の人物データにありません: ${id}`));
  (idiom.eventIds || []).forEach((id) => resolveEvent(id) || err(s, `出来事IDが存在しません: ${id}`));
  (idiom.relatedEventIds || []).forEach((id) => {
    if (!resolveEvent(id)) err(s, `relatedEventIds の出来事が存在しません: ${id}`);
    if (idiom.eventIds.includes(id)) err(s, `eventIds と relatedEventIds の両方に入っています: ${id}`);
  });
  (idiom.relatedEraIds || []).forEach((id) => {
    if (!getEra(id)) err(s, `relatedEraIds の時代が存在しません: ${id}`);
    if (idiom.storyEraId === id) err(s, `storyEraId と relatedEraIds が同じです: ${id}`);
  });

  // 関連語・作品
  const checkSlugRef = (ref, label) => {
    if (!SLUG_RE.test(ref)) return; // 日本語の語（DBに無い類義語など）は文字だけで表示するので検査しない
    if (!seen.has(ref)) err(s, `${label} の slug が存在しません: ${ref}`);
    else if (published && !publishedSlugs.has(ref)) err(s, `${label} の slug が公開されていません: ${ref}`);
  };
  (idiom.synonyms || []).forEach((r) => checkSlugRef(r, "synonyms"));
  (idiom.antonyms || []).forEach((r) => checkSlugRef(r, "antonyms"));
  (idiom.related || []).forEach((r) => {
    if (!SLUG_RE.test(r.slug || "")) err(s, `related の slug が不正です: ${r.slug}`);
    else checkSlugRef(r.slug, "related");
    if (!r.reason) err(s, `related に reason がありません: ${r.slug}`);
  });
  (idiom.works || []).forEach((w) => {
    if (w.type !== "drama") err(s, `works の type が不正です: ${w.type}`);
    else if (!DRAMAS.some((d) => d.slug === w.slug)) err(s, `works のドラマが存在しません: ${w.slug}`);
  });

  // 本文中の内部リンク
  for (const str of collectStrings(idiom)) {
    for (const m of str.matchAll(LINK_RE)) if (!linkExists(m[1], m[2])) err(s, `内部リンク切れ: ${m[0]}`);
  }

  // 公開の条件（§11）
  if (published) {
    if (!idiom.meaning) err(s, "meaning（意味）がありません");
    if (!idiom.story?.length) err(s, "story（由来の物語）がありません");
    if (!idiom.source?.length) err(s, "source（出典）がありません");
    (idiom.source || []).forEach((src) => (src.title && src.chapter) || err(s, "source には書名（title）と篇名（chapter）が必要です"));
    if (!idiom.examples?.length) err(s, "examples（例文）がありません");
    if (idiom.kind === "history" && !idiom.storyEraId) err(s, "歴史の故事には storyEraId（舞台の時代）が必要です");
    (idiom.faq || []).forEach((f) => (f.q && f.a) || err(s, "faq の q と a は両方必要です"));
    if (!/^\d{4}-\d{2}-\d{2}$/.test(idiom.publishedAt || "") || !/^\d{4}-\d{2}-\d{2}$/.test(idiom.updatedAt || ""))
      err(s, "publishedAt / updatedAt（公開日・更新日 YYYY-MM-DD）がありません");
    if (!idiom.checked) warn(s, "出典の確認（checked）が記録されていません。§10.2 のチェックリストで確認してください");
  }
}

// ── title・description の重複（公開済みの語どうし）
const dupCheck = (fn, label) => {
  const map = new Map();
  IDIOMS.forEach((i) => {
    const v = fn(i);
    if (map.has(v)) err(i.slug, `${label} が ${map.get(v)} と重複しています`);
    else map.set(v, i.slug);
  });
};
dupCheck(idiomTitle, "title");
dupCheck(idiomDescription, "description");

// ── canonical（自分自身を指し、英語版が無いうちは英語の hreflang を出さない）
IDIOMS.forEach((i) => {
  const p = idiomPath(i.slug);
  const alt = bilingualAlternates(p, "ja");
  if (alt.canonical !== p) err(i.slug, `canonical が ${alt.canonical} になっています（${p} であるべき）`);
  if (alt.languages.en) err(i.slug, `英語版が無いのに hreflang en が ${alt.languages.en} を指しています`);
});

// ── 結果
const total = ALL_IDIOMS.length;
console.log(`故事成語の検証: 全${total}語（公開${IDIOMS.length}語・下書き${total - IDIOMS.length}語）`);
if (warnings.length) {
  console.log(`警告 ${warnings.length}件:`);
  warnings.forEach((w) => console.log(`  ⚠ ${stripRuby(w)}`));
}
if (errors.length) {
  console.error(`エラー ${errors.length}件:`);
  errors.forEach((e) => console.error(`  ✖ ${stripRuby(e)}`));
  process.exit(1);
}
console.log("エラーはありません。");
