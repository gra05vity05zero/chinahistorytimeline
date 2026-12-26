// 中国史クイズ（/quiz・/en/quiz）の出題データと問題の作り方。画面は components/HistoryQuiz.jsx。
// クライアント側でも読み込むので、巨大な lib/data.js は import せず、年表データは引数で受け取る。
// 規則の検証： npm run validate:quiz（scripts/validate-quiz.mjs）
import { ERA_QUIZ_EXCLUDED_SLUGS, YEAR_QUIZ_EXCLUDED_SLUGS, NEXT_QUIZ_EXCLUDED_CHOICES } from "./quizConfig";

export const QUESTION_COUNT = 10;
const NEARBY_ERAS = 4; // 誤答の王朝は、正解の前後いくつまでから選ぶか
const MIN_YEAR_GAP = 5; // 誤答の年は、正解と何年以上離すか
const YEAR_CANDIDATES = 8; // 誤答の年は、正解に近い順の何個から選ぶか

// ---- 出題データ（ページ側でビルド時に作る） ------------------------------

// "221 BC" / "AD 25" / "1004" のように年がはっきりした出来事だけを使う（"c. 1000 BC" や "630s" は null）
function parseYear(year) {
  const m = /^(?:AD )?(\d+)( BC)?$/.exec(String(year));
  if (!m) return null;
  return m[2] ? -Number(m[1]) : Number(m[1]);
}

// "c. 2070 BC – 1600 BC"・"206 BC – 8 AD"・"1949 – 現在" を { start, end } にする
function parsePeriod(period) {
  const [start, end] = period.split(" – ").map((part) => {
    const m = /^(?:c\. )?(\d+)( BC| AD)?$/.exec(part);
    if (!m) return null;
    return m[2] === " BC" ? -Number(m[1]) : Number(m[1]);
  });
  if (start == null) throw new Error(`クイズ：王朝の期間を読み取れません: ${period}`);
  return { start, end: end ?? Infinity };
}

// 新石器文化は王朝ではないので出題から外す
export function buildQuizEras(eras, formatPeriod) {
  return eras
    .filter((e) => e.id !== "neolithic")
    .map((e) => ({ id: e.id, name: e.name, period: formatPeriod(e.period) }));
}

function assertKnownSlugs(eras) {
  const known = new Set(eras.flatMap((e) => e.events.map((ev) => ev.slug)));
  const unknown = [...ERA_QUIZ_EXCLUDED_SLUGS, ...YEAR_QUIZ_EXCLUDED_SLUGS].filter((slug) => !known.has(slug));
  if (unknown.length) throw new Error(`lib/quizConfig.js に年表に無い slug があります: ${unknown.join(", ")}`);
}

// 現代（中華人民共和国）の出来事は王朝の暗記と関係が薄いので外す。
// inEraQuiz・inYearQuiz は、それぞれのクイズに出すかどうか（lib/quizConfig.js の除外設定による）。
// overlapEraIds は、その年を期間に含む正解以外の王朝・時代（どちらとも答えられるので誤答に出さない）
export function buildQuizEvents(eras, formatYear) {
  assertKnownSlugs(eras);
  const periods = eras.map((e) => ({ id: e.id, ...parsePeriod(e.period) }));
  return eras
    .filter((e) => e.id !== "neolithic" && e.id !== "prc")
    .flatMap((era) =>
      era.events
        .map((ev) => ({ ev, value: parseYear(ev.year) }))
        .filter(({ value }) => value !== null)
        .map(({ ev, value }) => ({
          slug: ev.slug,
          title: ev.title,
          value,
          yearLabel: formatYear(value),
          eraId: era.id,
          eraName: era.name,
          inEraQuiz: !ERA_QUIZ_EXCLUDED_SLUGS.includes(ev.slug),
          inYearQuiz: !YEAR_QUIZ_EXCLUDED_SLUGS.includes(ev.slug),
          overlapEraIds: periods.filter((p) => p.id !== era.id && p.start <= value && value <= p.end).map((p) => p.id),
        }))
    );
}

// ---- 問題づくり（ボタンを押すたびにクライアント側で実行する） ----------------

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function sample(list, n) {
  return shuffle(list).slice(0, n);
}

// 遠い時代の王朝だとすぐ見分けがつくので、誤答は正解の近くの王朝から取る
function nearbyEras(eras, answerId) {
  const idx = eras.findIndex((e) => e.id === answerId);
  return eras.filter((e, i) => i !== idx && Math.abs(i - idx) <= NEARBY_ERAS);
}

// 王朝の順番：ある王朝の「次の王朝」を4択で選ぶ
export function buildNextQuestions(eras, T) {
  return sample(eras.slice(0, -1), QUESTION_COUNT).map((asked) => {
    const answer = eras[eras.indexOf(asked) + 1];
    const excluded = [asked.id, ...(NEXT_QUIZ_EXCLUDED_CHOICES[asked.id] ?? [])];
    const others = sample(
      nearbyEras(eras, answer.id).filter((e) => !excluded.includes(e.id)),
      3
    );
    return {
      id: asked.id,
      promptText: asked.name,
      promptSub: T.nextSub(asked),
      choices: shuffle([answer, ...others]).map((e) => ({ key: e.id, text: e.name })),
      answerKey: answer.id,
      explain: T.nextExplain(asked, answer),
      href: T.eraHref(answer.id),
    };
  });
}

// 年号：出来事の年を4択で選ぶ。誤答は年の近い別の出来事から取り、勘で当てにくくする
export function buildYearQuestions(allEvents, T) {
  const events = allEvents.filter((e) => e.inYearQuiz);
  const labels = new Map(events.map((e) => [e.value, e.yearLabel]));
  return sample(events, QUESTION_COUNT).map((ev) => {
    const distance = (v) => Math.abs(v - ev.value);
    const near = [...labels.keys()]
      .filter((v) => distance(v) >= MIN_YEAR_GAP)
      .sort((a, b) => distance(a) - distance(b))
      .slice(0, YEAR_CANDIDATES);
    return {
      id: ev.slug,
      promptText: ev.title,
      promptSub: T.yearSub(ev),
      choices: shuffle([ev.value, ...sample(near, 3)]).map((v) => ({ key: String(v), text: labels.get(v) })),
      answerKey: String(ev.value),
      explain: T.yearExplain(ev),
      href: T.eventHref(ev.slug),
    };
  });
}

// 出来事と王朝：出来事が起きた王朝を4択で選ぶ
export function buildEraQuestions(allEvents, eras, T) {
  return sample(allEvents.filter((e) => e.inEraQuiz), QUESTION_COUNT).map((ev) => {
    const answer = eras.find((e) => e.id === ev.eraId);
    const others = sample(
      nearbyEras(eras, answer.id).filter((e) => !ev.overlapEraIds.includes(e.id)),
      3
    );
    return {
      id: ev.slug,
      promptText: ev.title,
      promptSub: T.eraSub(ev),
      choices: shuffle([answer, ...others]).map((e) => ({ key: e.id, text: e.name })),
      answerKey: answer.id,
      explain: T.eraExplain(ev, answer),
      href: T.eventHref(ev.slug),
    };
  });
}
