// 人物の生没年（年齢比べツール /age-compare 用）。
// 人物ページの生涯年表 life（先頭行＝誕生、最後の行＝死去）から取り出す。生年が不詳（先頭行の年が null）の人物は含めない。
// 最後の行が死去ではない人物は DEATH_OVERRIDES で没年を直す（ない場合は年表の最後の行の年を没年とする）。
// 年は lib/data.js と同じく紀元前をマイナスで表し、西暦0年は無い。
import { getAllPersons, compareByBirth, ERAS, stripRuby, personSlug } from "./data";
import { lifeAge } from "./personDetails";

// 生涯年表の最後の行が死去ではない人物の没年。note は表に添える注記
const DEATH_OVERRIDES = {
  "ming/于謙": { year: 1457, note: "奪門の変のあと処刑" },
  "ming/張居正": { year: 1582, note: "在職中に病死" },
  "ming/建文帝": { year: 1402, note: "南京陥落で行方不明（没年は不明）", unknown: true },
};

export function formatYear(year) {
  return year < 0 ? `前${-year}年` : `${year}年`;
}

export { lifeAge };

function eraName(eraId) {
  return ERAS.find((e) => e.id === eraId)?.name ?? "";
}

// [{ id, name, eraId, eraName, href, born, bornApprox, died, diedApprox, diedNote, diedUnknown, age }]（生まれた順）
export function getLifespans() {
  return getAllPersons()
    .filter((p) => p.life?.length && p.life[0][0] !== null)
    .sort(compareByBirth)
    .map((p) => {
      const first = p.life[0];
      const last = p.life[p.life.length - 1];
      const override = DEATH_OVERRIDES[p.id];
      const died = override ? override.year : last[0];
      if (died === null || died < first[0]) throw new Error(`没年が正しくありません: ${p.id}`);
      const name = personSlug(p.name);
      return {
        id: p.id,
        name,
        nameRuby: p.name,
        eraId: p.eraId,
        eraName: stripRuby(eraName(p.eraId)),
        href: `/people/${p.eraId}/${encodeURIComponent(name)}`,
        born: first[0],
        bornApprox: first[2] === "頃",
        died,
        diedApprox: override ? false : last[2] === "頃",
        diedNote: override?.note ?? null,
        diedUnknown: Boolean(override?.unknown),
        age: lifeAge(first[0], died),
      };
    });
}

// 出来事の年表記（"208"・"356 BC"・"c. 2070 BC"・"755-763"・"630s"）を数値の年にする（範囲は始まりの年）。読めなければ null
export function eventYearNumber(year) {
  const str = String(year).trim();
  const m = str.replace(/^c\.\s*/, "").replace(/^AD\s*/, "").match(/^(\d+)(?:s|-\d+)?(\s*BC)?(\s*AD)?$/);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  return m[2] ? -n : n;
}

// 年表の出来事のうち、年が数値で読めるもの（年の順）
export function getDatedEvents() {
  return ERAS.flatMap((era) =>
    era.events
      .map((ev) => ({ slug: ev.slug, title: stripRuby(ev.title), year: eventYearNumber(ev.year) }))
      .filter((ev) => ev.year !== null)
  ).sort((a, b) => a.year - b.year);
}
