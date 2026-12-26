// 中国史クイズ（/quiz・/en/quiz）の検証。
// 除外設定と、選択肢の作り方の規則（lib/quiz.js）が守られているかを、実際に問題を大量に作って確かめる。
// 実行： npm run validate:quiz
const { ERAS } = await import("../lib/data.js");
const { ERAS_EN } = await import("../lib/en/index.js");
const { ERA_QUIZ_EXCLUDED_SLUGS, YEAR_QUIZ_EXCLUDED_SLUGS } = await import("../lib/quizConfig.js");
const { QUESTION_COUNT, buildQuizEras, buildQuizEvents, buildNextQuestions, buildYearQuestions, buildEraQuestions } = await import("../lib/quiz.js");

const ROUNDS = 1000; // クイズの種類・言語ごとに、10問セットを何回作るか
const EXPECTED = { era: 84, year: 103 }; // 年表に出来事を足したときや除外設定を変えたときは、ここも合わせて変える

const errors = new Set();
const check = (ok, msg) => ok || errors.add(msg);

// ---- 除外設定 ----
const allSlugs = new Set(ERAS.flatMap((e) => e.events.map((ev) => ev.slug)));
for (const [name, list] of Object.entries({ ERA_QUIZ_EXCLUDED_SLUGS, YEAR_QUIZ_EXCLUDED_SLUGS })) {
  check(new Set(list).size === list.length, `${name}: slug が重複している`);
  for (const slug of list) check(allSlugs.has(slug), `${name}: 年表に無い slug: ${slug}`);
}

// ---- 出題（画面の文言は検証に関係しないので空にする） ----
const T = { nextSub: () => "", nextExplain: () => "", yearSub: () => "", yearExplain: () => "", eraSub: () => "", eraExplain: () => "", eraHref: (id) => id, eventHref: (slug) => slug };

// 期間は lib/quiz.js の計算を使わず、年表の表記から別に読み取って突き合わせる
const toYear = (s) => (/BC/.test(s) ? -1 : 1) * Number(/\d+/.exec(s)?.[0] ?? 9999);
const PERIODS = Object.fromEntries(ERAS.map((e) => [e.id, e.period.split(" – ").map(toYear)]));

for (const [lang, source] of [["ja", ERAS], ["en", ERAS_EN]]) {
  const eras = buildQuizEras(source, (p) => p);
  const events = buildQuizEvents(source, String);
  const bySlug = new Map(events.map((e) => [e.slug, e]));
  const count = { era: events.filter((e) => e.inEraQuiz).length, year: events.filter((e) => e.inYearQuiz).length };
  check(count.era === EXPECTED.era, `${lang}: 出来事と王朝クイズが ${count.era} 件（想定 ${EXPECTED.era} 件）`);
  check(count.year === EXPECTED.year, `${lang}: 年号クイズが ${count.year} 件（想定 ${EXPECTED.year} 件）`);

  const builders = {
    next: () => buildNextQuestions(eras, T),
    year: () => buildYearQuestions(events, T),
    era: () => buildEraQuestions(events, eras, T),
  };
  for (const [mode, build] of Object.entries(builders)) {
    const seen = new Set();
    for (let r = 0; r < ROUNDS; r++) {
      const qs = build();
      check(qs.length === QUESTION_COUNT && new Set(qs.map((q) => q.id)).size === QUESTION_COUNT, `${lang}/${mode}: 1回の中で問題が重複、または${QUESTION_COUNT}問でない`);
      for (const q of qs) {
        const at = `${lang}/${mode}/${q.id}`;
        seen.add(q.id);
        const keys = q.choices.map((c) => c.key);
        check(keys.length === 4 && new Set(keys).size === 4 && new Set(q.choices.map((c) => c.text)).size === 4, `${at}: 選択肢が4つでない、または重複`);
        check(keys.filter((k) => k === q.answerKey).length === 1, `${at}: 正解が1つでない`);
        const wrong = keys.filter((k) => k !== q.answerKey);
        const eraIndex = (id) => eras.findIndex((e) => e.id === id);
        if (mode !== "year") check(wrong.every((k) => Math.abs(eraIndex(k) - eraIndex(q.answerKey)) <= 4), `${at}: 誤答が正解の前後4つより遠い`);
        if (mode === "next") {
          check(eraIndex(q.answerKey) === eraIndex(q.id) + 1, `${at}: 正解が次の王朝でない`);
          check(!wrong.includes(q.id), `${at}: 出題中の王朝が選択肢にある`);
          check(q.id !== "westernhan" || !wrong.includes("easternhan"), `${at}: 誤答に後漢がある`);
        }
        if (mode === "year") {
          check(Number(q.answerKey) === bySlug.get(q.id).value, `${at}: 正解の年が違う`);
          check(wrong.every((k) => Math.abs(Number(k) - Number(q.answerKey)) >= 5), `${at}: 誤答が正解と5年以上離れていない`);
          check(!YEAR_QUIZ_EXCLUDED_SLUGS.includes(q.id), `${at}: 除外した出来事が出ている`);
        }
        if (mode === "era") {
          const { value, eraId } = bySlug.get(q.id);
          check(q.answerKey === eraId, `${at}: 正解の王朝が違う`);
          check(wrong.every((k) => value < PERIODS[k][0] || value > PERIODS[k][1]), `${at}: 出来事の年を期間に含む王朝が誤答にある`);
          check(!ERA_QUIZ_EXCLUDED_SLUGS.includes(q.id), `${at}: 除外した出来事が出ている`);
        }
      }
    }
    const total = mode === "next" ? eras.length - 1 : count[mode];
    check(seen.size === total, `${lang}/${mode}: ${total}件のうち${seen.size}件しか出題されなかった`);
    console.log(`${lang}/${mode}: ${ROUNDS}回（${ROUNDS * QUESTION_COUNT}問）を作成、${seen.size}種類の問題`);
  }
}

if (errors.size) {
  console.error(`クイズの検証エラー ${errors.size} 件\n${[...errors].map((e) => `  - ${e}`).join("\n")}`);
  process.exit(1);
}
console.log("クイズの検証OK");
