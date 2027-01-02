// 記事ページ（/qin-fall など）の公開日・更新日と、参考文献に出す「主に扱う時代」。
// 公開日の初期値は、そのページのファイルが最初にコミットされた日（git log --follow --diff-filter=A）。
// 内容を大きく直したときだけ updatedAt を変える（ビルドのたびに日付を変える仕組みは作らない）。
// eraIds は参考文献の欄にその時代の史料（lib/eraSources.js）を出す時代。主に扱う時代が決められない記事は空にする
import { ERAS } from "./data";

export const ARTICLE_META = {
  "/sanguo-family-tree": { publishedAt: "2027-01-02", updatedAt: "2027-01-02", eraIds: ["sanguo"] },
  "/five-hegemons-seven-states": { publishedAt: "2026-12-29", updatedAt: "2026-12-29", eraIds: ["chunqiu", "zhanguo"] },
  "/northern-peoples": { publishedAt: "2026-12-28", updatedAt: "2026-12-28", eraIds: [] },
  "/rebellions": { publishedAt: "2026-12-28", updatedAt: "2026-12-28", eraIds: [] },
  "/place-names": { publishedAt: "2026-12-23", updatedAt: "2026-12-23", eraIds: [] },
  "/age-compare": { publishedAt: "2026-12-23", updatedAt: "2026-12-23", eraIds: [] },
  "/ancient-capitals": { publishedAt: "2026-10-26", updatedAt: "2026-10-26", eraIds: [] },
  "/ancient-towns": { publishedAt: "2026-11-15", updatedAt: "2026-11-15", eraIds: [] },
  "/china-capitals": { publishedAt: "2026-09-08", updatedAt: "2026-09-08", eraIds: [] },
  "/china-castles": { publishedAt: "2026-09-06", updatedAt: "2026-09-06", eraIds: [] },
  "/china-japan-eras": { publishedAt: "2026-11-30", updatedAt: "2026-11-30", eraIds: [] },
  "/chinese-food": { publishedAt: "2026-11-20", updatedAt: "2026-11-20", eraIds: [] },
  "/chuhan-battles": { publishedAt: "2026-09-07", updatedAt: "2026-09-07", eraIds: [] },
  "/chunqiu-zhanguo-battles": { publishedAt: "2026-09-07", updatedAt: "2026-09-07", eraIds: ["chunqiu", "zhanguo"] },
  "/drama-ranking": { publishedAt: "2026-12-04", updatedAt: "2026-12-04", eraIds: [] },
  "/dynasty-territory-map": { publishedAt: "2026-10-21", updatedAt: "2026-10-21", eraIds: [] },
  "/emperors": { publishedAt: "2026-10-20", updatedAt: "2026-10-20", eraIds: [] },
  "/eto": { publishedAt: "2026-11-17", updatedAt: "2026-11-17", eraIds: [] },
  "/eunuchs": { publishedAt: "2026-11-01", updatedAt: "2026-11-01", eraIds: [] },
  "/europe-china-timeline": { publishedAt: "2026-11-30", updatedAt: "2026-11-30", eraIds: [] },
  "/four-beauties": { publishedAt: "2026-10-27", updatedAt: "2026-10-27", eraIds: [] },
  "/four-great-novels": { publishedAt: "2026-09-11", updatedAt: "2026-09-11", eraIds: [] },
  "/four-inventions": { publishedAt: "2026-09-11", updatedAt: "2026-09-11", eraIds: [] },
  "/funny-episodes": { publishedAt: "2026-10-07", updatedAt: "2026-10-07", eraIds: [] },
  "/glossary": { publishedAt: "2026-11-02", updatedAt: "2026-11-02", eraIds: [] },
  "/great-rulers": { publishedAt: "2026-12-10", updatedAt: "2026-12-10", eraIds: [] },
  "/great-wall": { publishedAt: "2026-09-11", updatedAt: "2026-09-11", eraIds: [] },
  "/han-fall": { publishedAt: "2026-12-14", updatedAt: "2026-12-14", eraIds: ["westernhan", "xin", "easternhan"] },
  "/harem-ranks": { publishedAt: "2026-11-01", updatedAt: "2026-11-01", eraIds: [] },
  "/history-books": { publishedAt: "2026-10-19", updatedAt: "2026-10-19", eraIds: [] },
  "/history-movies": { publishedAt: "2026-11-28", updatedAt: "2026-11-28", eraIds: [] },
  "/history-manga": { publishedAt: "2026-12-12", updatedAt: "2026-12-12", eraIds: [] },
  "/houshin-engi": { publishedAt: "2026-12-10", updatedAt: "2026-12-10", eraIds: [] },
  "/hundred-schools": { publishedAt: "2026-11-09", updatedAt: "2026-11-09", eraIds: [] },
  "/japan-china-relations": { publishedAt: "2026-12-09", updatedAt: "2026-12-09", eraIds: [] },
  "/japan-china-timeline": { publishedAt: "2026-09-06", updatedAt: "2026-09-06", eraIds: [] },
  "/keju": { publishedAt: "2026-11-01", updatedAt: "2026-11-01", eraIds: [] },
  "/kingdom": { publishedAt: "2026-10-26", updatedAt: "2026-10-26", eraIds: ["zhanguo"] },
  "/koei-sangokushi": { publishedAt: "2026-10-23", updatedAt: "2026-12-14", eraIds: [] },
  "/kusuriya": { publishedAt: "2026-11-07", updatedAt: "2026-11-07", eraIds: [] },
  "/ming-fall": { publishedAt: "2026-11-27", updatedAt: "2026-11-27", eraIds: ["ming"] },
  "/mnemonics": { publishedAt: "2026-09-06", updatedAt: "2026-09-06", eraIds: [] },
  "/musou": { publishedAt: "2026-11-08", updatedAt: "2026-11-08", eraIds: [] },
  "/novelists": { publishedAt: "2026-09-07", updatedAt: "2026-09-07", eraIds: [] },
  "/qin-fall": { publishedAt: "2026-11-09", updatedAt: "2026-11-09", eraIds: ["qin"] },
  "/qing-fall": { publishedAt: "2026-11-27", updatedAt: "2026-11-27", eraIds: ["qing"] },
  "/saiyuki": { publishedAt: "2026-10-19", updatedAt: "2026-10-19", eraIds: [] },
  "/sanguo-battles": { publishedAt: "2026-09-07", updatedAt: "2026-09-07", eraIds: ["sanguo"] },
  "/sanguo-comparison": { publishedAt: "2026-09-26", updatedAt: "2026-09-26", eraIds: ["sanguo"] },
  "/sanguo-fall": { publishedAt: "2026-11-27", updatedAt: "2026-11-27", eraIds: ["sanguo"] },
  "/sanguo-yanyi": { publishedAt: "2026-12-10", updatedAt: "2026-12-10", eraIds: ["sanguo"] },
  "/shunsetsu": { publishedAt: "2026-11-17", updatedAt: "2026-11-17", eraIds: [] },
  "/silk-road": { publishedAt: "2026-09-08", updatedAt: "2026-09-08", eraIds: [] },
  "/song-fall": { publishedAt: "2026-12-14", updatedAt: "2026-12-14", eraIds: ["northernsong", "southernsong"] },
  "/song-yuan-battles": { publishedAt: "2026-11-09", updatedAt: "2026-11-09", eraIds: [] },
  "/suikoden": { publishedAt: "2026-09-30", updatedAt: "2026-09-30", eraIds: [] },
  "/ichimon-itto": { publishedAt: "2026-12-15", updatedAt: "2026-12-26", eraIds: [] },
  "/jin-fall": { publishedAt: "2026-12-15", updatedAt: "2026-12-15", eraIds: ["westernjin", "sixteenkingdoms"] },
  "/sui-fall": { publishedAt: "2026-12-14", updatedAt: "2026-12-14", eraIds: ["sui"] },
  "/suitang-battles": { publishedAt: "2026-10-14", updatedAt: "2026-10-14", eraIds: [] },
  "/tang-fall": { publishedAt: "2026-11-27", updatedAt: "2026-11-27", eraIds: ["tang"] },
  "/terracotta-army": { publishedAt: "2026-09-06", updatedAt: "2026-09-06", eraIds: ["qin"] },
  "/tyrants": { publishedAt: "2026-11-23", updatedAt: "2026-11-23", eraIds: [] },
  "/women-rulers": { publishedAt: "2026-11-02", updatedAt: "2026-11-02", eraIds: [] },
  "/world-china-timeline": { publishedAt: "2026-11-30", updatedAt: "2026-11-30", eraIds: [] },
  "/world-heritage": { publishedAt: "2026-09-06", updatedAt: "2026-09-06", eraIds: [] },
  "/wuxia-games": { publishedAt: "2026-11-09", updatedAt: "2026-11-09", eraIds: [] },
  "/yangjiajiang": { publishedAt: "2026-09-28", updatedAt: "2026-09-28", eraIds: [] },
  "/year-mnemonics": { publishedAt: "2026-09-06", updatedAt: "2026-09-06", eraIds: [] },
  "/yuan-fall": { publishedAt: "2026-12-14", updatedAt: "2026-12-14", eraIds: ["yuan"] },
};

export function getArticleMeta(path) {
  const meta = ARTICLE_META[path];
  if (!meta) throw new Error(`記事の公開日がありません（lib/articleMeta.js に追加してください）: ${path}`);
  return meta;
}

export function getArticleEras(path) {
  return getArticleMeta(path).eraIds.map((id) => {
    const era = ERAS.find((e) => e.id === id);
    if (!era) throw new Error(`存在しない時代IDです: ${path} → ${id}`);
    return era;
  });
}
