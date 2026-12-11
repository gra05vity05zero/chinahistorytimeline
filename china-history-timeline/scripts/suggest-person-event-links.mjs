// 出来事↔人物の関係（lib/data.js の各出来事の people）に足す候補を出すスクリプト。
//
// 実行：
//   node --import ./scripts/register-hooks.mjs scripts/suggest-person-event-links.mjs          … 一覧を書き出すだけ
//   node --import ./scripts/register-hooks.mjs scripts/suggest-person-event-links.mjs --write  … 自動で追加する分を people に書き込む
//
// 候補は3つに分ける（docs/person-event-links.md に一覧を出す）。
//   自動で追加（1） 出来事と人物が同じ時代・名前が2文字以上・あいまいな名前でない・出来事の本文に名前が出てくる
//   自動で追加（2） 出来事と人物が同じ時代・人物の生涯年表に出来事と同じ年の行があり、その行に出来事名の主要な語が含まれる
//   確認待ち         上に当てはまらない一致（別の時代の人物・1文字の名前・あいまいな名前など）。追加しない
//
// 本文 = 出来事の要約（summary）と詳しい解説（lib/eventDetails）のうち、「ほかの出来事」「あわせて読みたい」
// 「描かれたドラマ」より前。見出し・ふりがな・既存のリンク文字（related ブロック）は含めない。
// このリポジトリは TypeScript を使っていないため、既存の scripts/*.mjs と同じ形式にしている。
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WRITE = process.argv.includes("--write");

const { ERAS, getAllPersons, personSlug, stripRuby, displayEventYear } = await import("../lib/data.js");
const { getEventDetail } = await import("../lib/eventDetails.js");
const { AMBIGUOUS_PERSON_NAMES, EVENT_BODY_STOP_HEADINGS, GENERIC_TITLE_WORDS } = await import("../lib/personLinkConfig.js");
const { formatLifeYear } = await import("../lib/personDetails/index.js");

// ---- 本文の取り出し ----
function bodyTexts(event) {
  const out = [event.summary];
  const detail = getEventDetail(event.slug);
  if (!detail) return out;
  out.push(...detail.points);
  for (const section of detail.sections) {
    if (EVENT_BODY_STOP_HEADINGS.some((h) => stripRuby(section.heading).includes(h))) break;
    for (const b of section.blocks) {
      if (b.type === "p") out.push(b.text);
      else if (b.type === "list") b.items.forEach((it) => out.push(typeof it === "string" ? it : it.text));
      else if (b.type === "table") b.rows.forEach((row) => row.slice(1).forEach((c) => out.push(c)));
      else if (b.type === "flow") b.steps.forEach((s) => out.push(s.text));
      else if (b.type === "compare") b.columns.forEach((c) => out.push(...c.items));
      else if (b.type === "note") out.push(b.text);
      else if (b.type === "figures") b.items.forEach((it) => out.push(it.label));
      else if (b.type === "image") out.push(b.caption);
      // related（既存のリンク）・map（地名）は対象外
    }
  }
  return out.map(stripRuby);
}

// 名前を含む文（根拠として出す）
function sentenceWith(texts, name) {
  for (const t of texts) {
    const i = t.indexOf(name);
    if (i < 0) continue;
    const start = Math.max(t.lastIndexOf("。", i) + 1, 0);
    const endIdx = t.indexOf("。", i + name.length);
    const s = t.slice(start, endIdx < 0 ? t.length : endIdx + 1).trim();
    return s.length > 120 ? `${s.slice(0, 118)}…` : s;
  }
  return null;
}

// "c. 1046 BC" → -1046、"208" → 208、"AD 8" → 8、"755-763" → 755、"630s" → 630。「12世紀」などは null
function eventYearNumber(year) {
  const s = String(year).trim();
  const m = s.match(/^(?:c\.\s*)?(?:AD\s*)?(\d+)(?:s|-\d+)?(?:\s*(BC|AD))?$/);
  if (!m) return null;
  const n = Number(m[1]);
  return m[2] === "BC" ? -n : n;
}

// 出来事名の主要な語（「赤壁の戦い」→「赤壁」、「蜀漢の建国」→「蜀漢」）
function titleKeyTerms(title) {
  return stripRuby(title)
    .split(/[のとや・、，（）()「」『』\s〜]+/)
    .map((w) => w.replace(/^(第\d+次|初の)/, ""))
    .filter((w) => w.length >= 2 && !GENERIC_TITLE_WORDS.includes(w) && !/^[\d０-９]+年?$/.test(w));
}

// ---- 候補を集める ----
// 元からあった関係（作業前の206組）は候補から外す。それ以外ですでに people にある組も区分を出し、
// 一覧には「追加済み」として残す（--write の後に実行し直しても一覧が消えないように）
const baseline = JSON.parse(readFileSync(path.join(ROOT, "scripts", "person-event-baseline.json"), "utf8"));
const baselineSet = new Set(baseline.map(([slug, id]) => `${slug} ${id}`));
const persons = getAllPersons();
const manual = [];
const ambiguous = new Set(AMBIGUOUS_PERSON_NAMES);
const auto1 = [];
const auto2 = [];
const pending = [];

for (const era of ERAS) {
  for (const ev of era.events) {
    const texts = bodyTexts(ev);
    const linked = new Set(ev.people);
    const evTitle = stripRuby(ev.title);
    const evYear = eventYearNumber(ev.year);
    const terms = titleKeyTerms(ev.title);
    for (const p of persons) {
      if (baselineSet.has(`${ev.slug} ${p.id}`)) continue;
      const name = personSlug(p.name);
      const sameEra = p.eraId === era.id;
      const row = { slug: ev.slug, eventLabel: `${displayEventYear(ev.year)} ${evTitle}`, eraId: era.id, personId: p.id, name, linked: linked.has(p.id) };
      const counts = auto1.length + auto2.length + pending.length;
      const sentence = sentenceWith(texts, name);
      if (sentence) {
        const reasons = [];
        if (!sameEra) reasons.push(`別の時代の人物（${p.eraId}）`);
        if (name.length < 2) reasons.push("1文字の名前");
        if (ambiguous.has(name)) reasons.push("あいまいな名前");
        if (reasons.length === 0) {
          auto1.push({ ...row, evidence: `本文：${sentence}` });
          continue;
        }
        // 同じ時代で、生涯年表からも根拠が取れる場合は（2）で拾う（下へ）
        if (!(sameEra && lifeMatch(p, evYear, terms))) {
          if (row.linked) manual.push({ ...row, evidence: `本文：${sentence}` });
          else pending.push({ ...row, evidence: `本文：${sentence}`, reason: reasons.join("・") });
          continue;
        }
      }
      if (sameEra) {
        const lm = lifeMatch(p, evYear, terms);
        if (lm) auto2.push({ ...row, evidence: `生涯年表：${formatLifeYear(lm[0], lm[2] === "頃")} ${stripRuby(lm[1])}` });
      }
      // どの区分にも当てはまらないのに people にある組 = 人が確認して手で足したもの
      if (row.linked && auto1.length + auto2.length + pending.length === counts) manual.push(row);
    }
  }
}

function lifeMatch(person, evYear, terms) {
  if (evYear === null || !person.life || terms.length === 0) return null;
  return person.life.find(([year, text]) => year === evYear && terms.some((t) => stripRuby(text).includes(t))) || null;
}

// ---- 元からあった206組が残っているか ----
const currentPairs = new Set(ERAS.flatMap((era) => era.events.flatMap((ev) => ev.people.map((id) => `${ev.slug} ${id}`))));
const missing = baseline.filter(([slug, id]) => !currentPairs.has(`${slug} ${id}`));

// ---- 分布 ----
function distributions(pairsBySlug) {
  const ev = { 0: 0, 1: 0, 2: 0, "3+": 0 };
  const per = new Map(persons.map((p) => [p.id, 0]));
  for (const era of ERAS)
    for (const e of era.events) {
      const ids = pairsBySlug(e);
      const n = ids.length;
      ev[n >= 3 ? "3+" : n] += 1;
      ids.forEach((id) => per.set(id, per.get(id) + 1));
    }
  const pp = { 0: 0, 1: 0, 2: 0, "3+": 0 };
  per.forEach((n) => (pp[n >= 3 ? "3+" : n] += 1));
  return { ev, pp };
}
const addBySlug = new Map();
[...auto1, ...auto2].filter((r) => !r.linked).forEach((r) => {
  if (!addBySlug.has(r.slug)) addBySlug.set(r.slug, []);
  addBySlug.get(r.slug).push(r.personId);
});
const baselineBySlug = new Map();
baseline.forEach(([slug, id]) => {
  if (!baselineBySlug.has(slug)) baselineBySlug.set(slug, []);
  baselineBySlug.get(slug).push(id);
});
const now = distributions((e) => baselineBySlug.get(e.slug) || []);
const after = distributions((e) => [...e.people, ...(addBySlug.get(e.slug) || [])]);

// ---- 書き出し ----
const esc = (s) => String(s).replace(/\|/g, "｜").replace(/\n/g, " ");
const table = (rows, withReason = false) =>
  rows.length === 0
    ? "（なし）\n"
    : [
        withReason ? "| 出来事 | 人物 | 理由 | 根拠 |" : "| 出来事 | 人物 | 根拠 |",
        withReason ? "| --- | --- | --- | --- |" : "| --- | --- | --- |",
        ...rows.map((r) =>
          withReason
            ? `| ${esc(r.eventLabel)}（${r.slug}） | ${esc(r.name)}（${r.personId}） | ${esc(r.reason)} | ${esc(r.evidence)} |`
            : `| ${esc(r.eventLabel)}（${r.slug}） | ${esc(r.name)}（${r.personId}） | ${esc(r.evidence)} |`
        ),
      ].join("\n") + "\n";
const dist = (d) =>
  `- 出来事ごとの関連人物数：0人 ${d.ev[0]}件／1人 ${d.ev[1]}件／2人 ${d.ev[2]}件／3人以上 ${d.ev["3+"]}件\n` +
  `- 人物ごとの関連出来事数：0件 ${d.pp[0]}人／1件 ${d.pp[1]}人／2件 ${d.pp[2]}人／3件以上 ${d.pp["3+"]}人\n`;

const status = (rows) => {
  const done = rows.filter((r) => r.linked || WRITE).length;
  return done === rows.length ? "people に追加済み" : `people に追加済み ${done}組・未追加 ${rows.length - done}組（--write で書き込む）`;
};
const md = `# 人物↔出来事の関係の候補

\`scripts/suggest-person-event-links.mjs\` が出力したファイルです（手で編集しない）。
出来事↔人物の関係は \`lib/data.js\` の各出来事の \`people\` だけで管理しています。

## まとめ

| 区分 | 件数 | 扱い |
| --- | ---: | --- |
| 自動で追加（1）本文に名前が出てくる | ${auto1.length} | ${status(auto1)} |
| 自動で追加（2）生涯年表の同じ年の行に出来事名の語がある | ${auto2.length} | ${status(auto2)} |
| 確認待ち | ${pending.length} | 追加しない（人が確認して、正しいものだけ手で people に足す） |
| 手で追加済み（上の条件に当てはまらないが people にある） | ${manual.length} | — |

- 元からあった人物↔出来事の関係：${baseline.length}組中 ${baseline.length - missing.length}組が残っている${missing.length ? `（**欠けている：${missing.map((m) => m.join(" ")).join("、")}**）` : ""}
- あいまいな名前（\`lib/personLinkConfig.js\`）：${AMBIGUOUS_PERSON_NAMES.join("・")}

### 分布（自動で追加する前 → 後）

作業前（元からあった関係だけ）：
${dist(now)}
自動で追加した後（今の people${addBySlug.size ? " ＋ 未追加の自動分" : ""}）：
${dist(after)}
## 自動で追加（1）本文に名前が出てくる

${table(auto1)}
## 自動で追加（2）生涯年表の同じ年の行に出来事名の語がある

${table(auto2)}
## 確認待ち（追加しない）

${table(pending, true)}
## 手で追加済み

${table(manual)}`;

writeFileSync(path.join(ROOT, "docs", "person-event-links.md"), md);

if (WRITE && addBySlug.size > 0) {
  const file = path.join(ROOT, "lib", "data.js");
  let src = readFileSync(file, "utf8");
  for (const [slug, ids] of addBySlug) {
    const re = new RegExp(`(slug: "${slug}", people: \\[)([^\\]]*)(\\])`);
    const m = src.match(re);
    if (!m) throw new Error(`lib/data.js に people が見つかりません: ${slug}`);
    const existing = m[2].trim() ? m[2].split(",").map((s) => s.trim()) : [];
    const merged = [...existing, ...ids.map((id) => JSON.stringify(id))];
    src = src.replace(re, `$1${merged.join(", ")}$3`);
  }
  writeFileSync(file, src);
}

console.log(`自動で追加（1）${auto1.length}組・（2）${auto2.length}組・確認待ち ${pending.length}組・手で追加済み ${manual.length}組${WRITE && addBySlug.size ? `（${[...addBySlug.values()].flat().length}組を people に書き込みました）` : ""}`);
console.log(`元からあった関係：${baseline.length}組中 ${baseline.length - missing.length}組が残っている`);
console.log(`作業前：\n${dist(now)}自動で追加した後：\n${dist(after)}`);
if (missing.length) process.exitCode = 1;
