// 本文中の人名を、人物ページへのリンクにする（表示するときだけ変換する。元の文章データは書き換えない）。
//
// ルール
// - 1ページにつき、人物ごとに最初に出てきた1か所だけ。1ページで最大20リンク
// - 見出し・既存のリンクの中・ふりがな（<rt>）は対象外（呼び出し側が本文の文字列だけを、表示する順に渡す）
// - ページ自身の人物（excludeIds）はリンクしない
// - あいまいな名前（lib/personLinkConfig.js）と1文字の名前は、ページと同じ時代の人物の場合だけ。
//   さらに前後が漢字（英語版は前後に大文字で始まる語）のときは、別の語の一部とみなしてリンクしない
// - ふりがな付きの名前（{{曹操|そうそう}}）は、ルビ記法をまるごとリンクで包む。
//   ルビの途中で名前が始まる・終わる場合（{{曹操軍|そうそうぐん}}など）は、ふりがなを壊すのでリンクしない
//
// 出力はリンク記法 ⟦href⟧中身⟦/⟧ を埋め込んだ文字列で、components/Ruby.jsx の RubyText がリンクとして描画する。
import { getAllPersons, personSlug } from "@/lib/data";
import { AMBIGUOUS_PERSON_NAMES } from "@/lib/personLinkConfig";

export const MAX_AUTO_LINKS_PER_PAGE = 20;

const CJK = /[㐀-鿿豈-﫿]/;

// ルビ記法・リンク記法・ラベル記法（[[tradition]] など）を区切って、表示される文字と元の位置の対応を作る
function tokenize(raw) {
  const tokens = []; // { start, end, plain, kind: "text" | "ruby" | "opaque" }
  const re = /\{\{(.+?)\|(.+?)\}\}|⟦[^⟧]*⟧.*?⟦\/⟧|\[\[[a-z]+\]\]/g;
  let last = 0;
  let m;
  while ((m = re.exec(raw))) {
    for (let i = last; i < m.index; i++) tokens.push({ start: i, end: i + 1, plain: raw[i], kind: "text" });
    if (m[0].startsWith("{{")) tokens.push({ start: m.index, end: m.index + m[0].length, plain: m[1], kind: "ruby" });
    else tokens.push({ start: m.index, end: m.index + m[0].length, plain: "\u0000", kind: "opaque" });
    last = m.index + m[0].length;
  }
  for (let i = last; i < raw.length; i++) tokens.push({ start: i, end: i + 1, plain: raw[i], kind: "text" });
  // 表示される文字1つごとに、どのトークンの何文字目か
  const chars = [];
  tokens.forEach((t, ti) => [...t.plain].forEach((c, ci) => chars.push({ c, ti, first: ci === 0, last: ci === [...t.plain].length - 1 })));
  return { tokens, chars, plain: chars.map((x) => x.c).join("") };
}

// candidates: [{ id, eraId, name, href }]
function makeLinker({ candidates, eraId, excludeIds = [], lang, max = MAX_AUTO_LINKS_PER_PAGE }) {
  // あいまいな名前は人物IDの名前の部分で判定する（英語版も同じ人物が対象になる）
  const ambiguous = new Set(AMBIGUOUS_PERSON_NAMES);
  const exclude = new Set(excludeIds);
  const linked = new Set();
  // 英語版で綴りが同じ別人（Lu Xun：陸遜と魯迅）は、ページと同じ時代の人物だけにリンクする
  const nameCount = new Map();
  if (lang === "en") candidates.forEach((c) => nameCount.set(c.name, (nameCount.get(c.name) || 0) + 1));
  const list = candidates
    .filter((c) => !exclude.has(c.id) && c.name)
    .map((c) => {
      const isAmbiguous = ambiguous.has(c.id.slice(c.id.indexOf("/") + 1));
      const short = lang === "en" ? !c.name.includes(" ") : [...c.name].length < 2;
      return { ...c, sameEraOnly: isAmbiguous || nameCount.get(c.name) > 1 || (lang !== "en" && short), strict: isAmbiguous || short };
    })
    .filter((c) => !c.sameEraOnly || c.eraId === eraId)
    .sort((a, b) => b.name.length - a.name.length);

  function boundaryOk(plain, s, e, c) {
    const before = plain.slice(0, s);
    const after = plain.slice(e);
    if (lang === "en") {
      if (/[A-Za-z0-9À-ɏ]$/.test(before) || /^[A-Za-z0-9À-ɏ]/.test(after)) return false;
      // 1語の名前（Yu・Laozi など）が「Zhou Yu」のような別の名前の一部にならないように
      if (c.strict && (/[A-Z][\wÀ-ɏ’'-]*\s$/.test(before) || /^\s[A-Z]/.test(after))) return false;
      return true;
    }
    if (c.strict && (CJK.test(before.slice(-1)) || CJK.test(after.slice(0, 1)))) return false;
    return true;
  }

  function link(raw) {
    if (!raw || linked.size >= max) return raw;
    const { tokens, chars, plain } = tokenize(String(raw));
    const found = []; // { s, e, c }
    for (const c of list) {
      if (linked.has(c.id)) continue;
      let from = 0;
      while (from <= plain.length) {
        const s = plain.indexOf(c.name, from);
        if (s < 0) break;
        const e = s + c.name.length;
        from = s + 1;
        const a = chars[s];
        const b = chars[e - 1];
        if (!a.first || !b.last) continue; // ルビの途中で始まる・終わる
        if (tokens[a.ti].kind === "opaque") continue;
        if (!boundaryOk(plain, s, e, c)) continue;
        if (found.some((f) => s < f.e && f.s < e)) continue; // 長い名前を優先
        found.push({ s, e, c });
        break;
      }
    }
    if (found.length === 0) return raw;
    found.sort((x, y) => x.s - y.s);
    const accepted = [];
    for (const f of found) {
      if (linked.size >= max) break;
      linked.add(f.c.id);
      accepted.push(f);
    }
    let out = String(raw);
    for (const f of accepted.reverse()) {
      const rs = tokens[chars[f.s].ti].start;
      const re = tokens[chars[f.e - 1].ti].end;
      out = `${out.slice(0, rs)}⟦${f.c.href}⟧${out.slice(rs, re)}⟦/⟧${out.slice(re)}`;
    }
    return out;
  }

  return { link, get count() { return linked.size; } };
}

// 日本語版：人物ページのある全人物が対象
export function createPersonLinker({ eraId, excludeIds = [] }) {
  const candidates = getAllPersons()
    .filter((p) => p.bio)
    .map((p) => ({ id: p.id, eraId: p.eraId, name: personSlug(p.name), href: `/people/${p.eraId}/${encodeURIComponent(personSlug(p.name))}` }));
  return makeLinker({ candidates, eraId, excludeIds, lang: "ja" });
}

// 英語版：candidates は lib/en の人物（{ id, eraId, name, href }）
export function createPersonLinkerEn({ candidates, eraId, excludeIds = [] }) {
  return makeLinker({ candidates, eraId, excludeIds, lang: "en" });
}

// ---- ページごとの本文の変換（表示する順に link を通す） ----

// 出来事の詳しい解説（lib/eventDetails の1件）。見出し・関連リンク・地図・数字・ラベル類は変換しない
export function linkEventDetail(detail, link) {
  if (!detail) return detail;
  const item = (it) => (typeof it === "string" ? link(it) : { ...it, text: link(it.text) });
  const block = (b) => {
    switch (b.type) {
      case "p":
        return { ...b, text: link(b.text) };
      case "list":
        return { ...b, items: b.items.map(item) };
      case "table":
        return { ...b, rows: b.rows.map((row) => row.map((c, i) => (i === 0 ? c : link(c)))) };
      case "flow":
        return { ...b, steps: b.steps.map((s) => ({ ...s, text: link(s.text) })) };
      case "compare":
        return { ...b, columns: b.columns.map((col) => ({ ...col, items: col.items.map(link) })) };
      case "note":
        return { ...b, text: link(b.text) };
      case "image":
        return { ...b, caption: link(b.caption) };
      default:
        return b; // related（既存のリンク）・figures・map
    }
  };
  const points = detail.points.map(link);
  const sections = detail.sections.map((s) => ({ ...s, blocks: s.blocks.map(block) }));
  const faq = detail.faq?.map((f) => ({ ...f, a: link(f.a) }));
  return { ...detail, points, sections, ...(faq ? { faq } : {}) };
}

// 時代ページの解説（lib/eraOverviews の1件）。EraOverview が表示する順に変換する。
// 年表の出来事カード（全体がリンク）・見出し・関連ページは変換しない
export function linkEraOverview(overview, link) {
  if (!overview) return overview;
  const lead = link(overview.lead);
  const facts = overview.facts?.map((f) => ({ ...f, value: link(f.value) }));
  const keyPoints = overview.keyPoints?.map(link);
  // 年表：区分ごとに説明文 → その区分の補足項目（milestones）の順に出る
  // （components/EraOverview.jsx の buildTimeline と同じく、年が区分の start 以上なら後ろの区分に入る）
  const ms = (overview.milestones || []).map((m, i) => ({ m, i }));
  const phaseOf = (year) => {
    let idx = 0;
    (overview.phases || []).forEach((p, i) => {
      if (year >= p.start) idx = i;
    });
    return idx;
  };
  const linkedMs = new Array(ms.length);
  const phases = overview.phases?.map((p, pi) => {
    const text = link(p.text);
    // 英語版の milestones は年を sortYear に持つ
    const y = (m) => m.sortYear ?? m.year;
    ms.filter(({ m }) => phaseOf(y(m)) === pi)
      .sort((a, b) => y(a.m) - y(b.m) || a.i - b.i)
      .forEach(({ m, i }) => (linkedMs[i] = { ...m, text: link(m.text) }));
    return { ...p, text };
  });
  const milestones = overview.milestones?.map((m, i) => linkedMs[i] || m);
  const themes = overview.themes?.map((t) => ({ ...t, paragraphs: t.paragraphs.map(link) }));
  const japan = overview.japan
    ? { ...overview.japan, intro: link(overview.japan.intro), ...(overview.japan.items ? { items: overview.japan.items.map((it) => ({ ...it, text: link(it.text) })) } : {}) }
    : overview.japan;
  const fall = overview.fall?.map((f) => ({ ...f, text: link(f.text) }));
  const faq = overview.faq?.map((f) => ({ ...f, a: link(f.a) }));
  return { ...overview, lead, facts, keyPoints, phases, milestones, themes, japan, fall, faq };
}

// ---- 記事ページ ----

// 「〇〇はなぜ滅亡したのか」記事（components/DynastyFall.jsx の DynastyFallArticle のデータ）。
// 表示される順に変換する。見出し・目次・年表の年・表の見出しと1列目（行の見出し）・関連リンク・人物相関図（SVG）は変換しない
export function linkFallArticle(a, link) {
  const paras = (list) => list?.map(link);
  const block = (b) => ({
    ...b,
    ...(b.lead ? { lead: link(b.lead) } : {}),
    ...(b.paras ? { paras: paras(b.paras) } : {}),
    ...(b.rulers ? { rulers: b.rulers.map((r) => ({ ...r, name: link(r.name), note: link(r.note) })) } : {}),
    ...(b.table ? { table: { ...b.table, rows: b.table.rows.map((row) => row.map((c, j) => (j === 0 ? c : link(c)))) } } : {}),
  });
  const intro = link(a.intro);
  const keyFacts = a.keyFacts.map((f) => ({ ...f, a: link(f.a) }));
  const basics = { ...a.basics, blocks: a.basics.blocks.map(block) };
  const diagram = { ...a.diagram, lead: link(a.diagram.lead) };
  const reasonsLead = link(a.reasonsLead);
  const reasons = a.reasons.map((r) => ({ ...r, body: paras(r.body) }));
  const comparison = a.comparison.map((row) => ({ ...row, who: link(row.who), effect: link(row.effect) }));
  const chronology = {
    ...a.chronology,
    lead: link(a.chronology.lead),
    items: a.chronology.items.map((c) => ({ ...c, text: link(c.text) })),
    note: link(a.chronology.note),
  };
  const whatIf = { ...a.whatIf, paras: paras(a.whatIf.paras) };
  const after = {
    ...a.after,
    blocks: a.after.blocks.map((b) => ({ ...b, paras: paras(b.paras) })),
    ...(a.after.cards ? { cards: a.after.cards.map(([head, text]) => [head, link(text)]) } : {}),
  };
  const summary = { ...a.summary, bullets: paras(a.summary.bullets), paras: paras(a.summary.paras) };
  const faq = a.faq.map((f) => ({ ...f, a: link(f.a) }));
  return { ...a, intro, keyFacts, basics, diagram, reasonsLead, reasons, comparison, chronology, whatIf, after, summary, faq };
}
