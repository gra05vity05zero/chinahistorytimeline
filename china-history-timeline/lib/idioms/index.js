// 故事成語データベース（設計は docs/idioms-design.md）。
// データは舞台の時代ごとのファイルに分け、ここでまとめて検索関数を提供する。
// 公開するのは status: "published" の語だけ（下書きはページ・目次・sitemap・逆リンクのどれにも出さない）
import { ERAS, getEraFigures, findEventBySlug, personSlug, stripRuby } from "@/lib/data";
import CHUNQIU from "./chunqiu";
import ZHANGUO from "./zhanguo";
import QIN_HAN from "./qinHan";
import SANGUO from "./sanguo";
import JIN_NANBEI from "./jinNanbei";
import SUI_TANG_LATER from "./suiTangLater";

export const ALL_IDIOMS = [...CHUNQIU, ...ZHANGUO, ...QIN_HAN, ...SANGUO, ...JIN_NANBEI, ...SUI_TANG_LATER];
export const IDIOMS = ALL_IDIOMS.filter((i) => i.status === "published");

// slug に使わない語（将来の一覧ページ /idioms/era/... などとぶつけないため）
export const RESERVED_SLUGS = ["era", "theme", "page", "search", "all"];

export const KIND_LABELS = {
  history: "歴史の故事",
  fable: "寓話（たとえ話）",
  thought: "思想家の言葉・たとえ",
  literature: "詩文・小説",
};

export const THEMES = {
  effort: "努力・忍耐",
  friendship: "友情・信頼",
  strategy: "戦い・策略",
  leadership: "人の上に立つ",
  wisdom: "処世術・教訓",
  study: "学問",
  character: "人の性質",
  futility: "無駄・余計なこと",
  fortune: "運・めぐり合わせ",
  revenge: "復讐・雪辱",
};

export const DIFFICULTY_LABELS = { 1: "基本", 2: "標準", 3: "発展" };
export const DIFFICULTY_NOTES = { 1: "小中学校で習う・よく使う", 2: "高校・一般教養", 3: "知っていると一目置かれる" };

export function idiomPath(slug) {
  return `/idioms/${slug}`;
}

export function getIdiomBySlug(slug) {
  return IDIOMS.find((i) => i.slug === slug) || null;
}

export function idiomName(idiom) {
  return stripRuby(idiom.phrase);
}

export function idiomTitle(idiom) {
  return `${idiomName(idiom)}の意味と由来｜例文・類義語`;
}

// 例：「臥薪嘗胆（がしんしょうたん）とは、〜こと。『史記』などに見える春秋時代の故事に由来します。…」
export function idiomDescription(idiom) {
  const name = idiomName(idiom);
  const meaning = stripRuby(idiom.meaning).replace(/。$/, "");
  const book = idiom.source[0] ? `『${stripRuby(idiom.source[0].title)}』` : "";
  const era = idiom.storyEraId ? storyLabel(idiom) : "";
  const origin =
    idiom.kind === "history"
      ? `${era}の故事に由来し、出典は${book}です。`
      : `${book}に出てくる${idiom.kind === "fable" ? "たとえ話" : "言葉"}に由来します。`;
  return `${name}（${idiom.reading}）とは、${meaning}。${origin}由来の物語、出典、例文、類義語を解説します。`;
}

// ── 人物・出来事・時代の解決（既存データから引く）
export function parsePersonId(personId) {
  const idx = personId.indexOf("/");
  return { eraId: personId.slice(0, idx), name: personId.slice(idx + 1) };
}

// 既存の人物データにいれば { name, eraId, href|null } を返す（伝記ページがある人物だけ href を付ける）
export function resolvePerson(personId) {
  const { eraId, name } = parsePersonId(personId);
  const era = ERAS.find((e) => e.id === eraId);
  if (!era) return null;
  const figure = getEraFigures(era).find((f) => personSlug(f.name) === name);
  if (!figure) return null;
  return { name: figure.name, eraId, href: figure.bio ? `/people/${eraId}/${personSlug(figure.name)}` : null };
}

export function resolveEvent(slug) {
  const found = findEventBySlug(slug);
  if (!found) return null;
  return { ...found, href: `/events/${slug}` };
}

export function getEra(eraId) {
  return ERAS.find((e) => e.id === eraId) || null;
}

// 「春秋」→「春秋時代」のように、文中で読みやすい時代名にする（ルビなし）
export function eraLabel(eraId) {
  const era = getEra(eraId);
  if (!era) return "";
  const name = stripRuby(era.name);
  return ["春秋", "戦国", "三国"].includes(name) ? `${name}時代` : name;
}

// 物語の時期を文中で呼ぶ名前。年表上の時代区分と一般的な呼び名がずれるとき（楚漢戦争・後漢末など）は
// データの storyPeriodLabel を優先する
export function storyLabel(idiom) {
  return idiom.storyPeriodLabel || eraLabel(idiom.storyEraId);
}

// ── 逆リンク用の検索（公開済みの語だけ）
export function getIdiomsByPerson(personId) {
  return IDIOMS.filter((i) => i.personIds.includes(personId));
}

export function getIdiomsByEvent(eventSlug) {
  return IDIOMS.filter((i) => i.eventIds.includes(eventSlug));
}

export function getIdiomsByEra(eraId) {
  return IDIOMS.filter((i) => i.storyEraId === eraId);
}

// 由来そのものではないが、その出来事の前後の話や、関わった人物の話から生まれた語（relatedEventIds）
export function getRelatedIdiomsByEvent(eventSlug) {
  return IDIOMS.filter((i) => i.relatedEventIds?.includes(eventSlug));
}

// 物語の舞台の時代は決められないが、その時代の人物が語ったとされるたとえ話から生まれた語（relatedEraIds）
export function getRelatedIdiomsByEra(eraId) {
  return IDIOMS.filter((i) => i.relatedEraIds?.includes(eraId));
}

export function getIdiomsByWork(type, slug) {
  return IDIOMS.filter((i) => i.works.some((w) => w.type === type && w.slug === slug));
}

// ── 関連する故事成語（docs/idioms-design.md §8）。同じ時代というだけでは関連語にしない
const overlap = (a = [], b = []) => a.filter((x) => b.includes(x)).length;
const sourceKeys = (idiom) => idiom.source.map((s) => `${stripRuby(s.title)}|${stripRuby(s.chapter || "")}`);

export function getRelatedIdioms(idiom, limit = 6) {
  const picks = new Map();
  const add = (other, reason) => {
    if (!other || other.slug === idiom.slug || picks.has(other.slug)) return;
    picks.set(other.slug, { idiom: other, reason });
  };
  const bySlug = (slug) => getIdiomBySlug(slug);
  const names = (list = []) => list.map((s) => stripRuby(s));

  // 1. 類義語・対義語（DBにある語だけ）
  IDIOMS.forEach((o) => {
    if (names(idiom.synonyms).includes(idiomName(o)) || (idiom.synonyms || []).includes(o.slug)) add(o, "類義語");
    if (names(idiom.antonyms).includes(idiomName(o)) || (idiom.antonyms || []).includes(o.slug)) add(o, "対義語");
  });
  // 2. 同じ出来事 3. 同じ人物 4. 同じ出典（書名と篇名）
  IDIOMS.forEach((o) => overlap(idiom.eventIds, o.eventIds) > 0 && add(o, "同じ出来事の故事"));
  IDIOMS.forEach((o) => overlap(idiom.personIds, o.personIds) > 0 && add(o, "同じ人物の故事"));
  IDIOMS.forEach((o) => overlap(sourceKeys(idiom), sourceKeys(o)) > 0 && add(o, "同じ出典"));
  // 5. 意味が近い（テーマが2つ以上重なる）
  IDIOMS.forEach((o) => overlap(idiom.themes, o.themes) >= 2 && add(o, "意味が近い"));
  // 6. 手で指定したもの
  (idiom.related || []).forEach((r) => add(bySlug(r.slug), r.reason));

  return Array.from(picks.values()).slice(0, limit);
}

// 類義語・対義語を、DBにあればリンク付きで返す
export function resolveWordList(list = []) {
  return list.map((w) => {
    const hit = IDIOMS.find((o) => o.slug === w || idiomName(o) === stripRuby(w));
    return hit ? { label: hit.phrase, href: idiomPath(hit.slug) } : { label: w, href: null };
  });
}

// ── 目次（/idioms）用
const GOJUON_ROWS = [
  ["あ", "あいうえお"],
  ["か", "かきくけこがぎぐげご"],
  ["さ", "さしすせそざじずぜぞ"],
  ["た", "たちつてとだぢづでど"],
  ["な", "なにぬねの"],
  ["は", "はひふへほばびぶべぼぱぴぷぺぽ"],
  ["ま", "まみむめも"],
  ["や", "やゆよ"],
  ["ら", "らりるれろ"],
  ["わ", "わをん"],
];

export function gojuonRow(reading) {
  const head = reading[0];
  const row = GOJUON_ROWS.find(([, chars]) => chars.includes(head));
  return row ? `${row[0]}行` : "その他";
}

export const GOJUON_ROW_ORDER = GOJUON_ROWS.map(([r]) => `${r}行`);

// クライアントの目次部品に渡す、表示と絞り込みに必要な最小限のデータ
export function buildIdiomIndexItems() {
  return IDIOMS.map((i) => {
    const era = getEra(i.storyEraId);
    return {
      slug: i.slug,
      phrase: i.phrase,
      name: idiomName(i),
      reading: i.reading,
      meaning: i.meaning,
      kind: i.kind,
      eraId: i.storyEraId,
      eraName: era ? era.name : null,
      sourceLabel: i.source.map((s) => `『${s.title}』`).join("・"),
      sourceDateLabel: i.sourceDate?.label || null,
      themes: i.themes,
      difficulty: i.difficulty,
      row: gojuonRow(i.reading),
      // キーワード検索の対象：熟語・読み・意味・人物名・出典の書名
      keywords: [
        idiomName(i),
        i.reading,
        stripRuby(i.meaning),
        ...i.personIds.map((p) => parsePersonId(p).name),
        ...(i.otherPeople || []).map((p) => stripRuby(p)),
        ...i.source.map((s) => stripRuby(s.title)),
      ].join(" "),
    };
  }).sort((a, b) => a.reading.localeCompare(b.reading, "ja"));
}

export const ERA_ORDER = ERAS.map((e) => e.id);
