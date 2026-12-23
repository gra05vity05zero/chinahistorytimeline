// サイト内検索の照合と並べ替え（components/Search.jsx から使う）。

// 全角/半角・大文字小文字・ひらがな/カタカナ・旧字の違いを吸収するための簡易正規化
export function normalize(str) {
  return String(str)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // "Lü" → "lu"（英語版向け。仮名の濁点は下でNFCに戻す）
    .normalize("NFC")
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/國/g, "国") // ゲーム『三國志』を「三国志」でも探せるように
    .replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60)); // カタカナ→ひらがな
}

export function prepareIndex(index) {
  return index.map((item) => ({
    item,
    title: normalize(item.title),
    keys: item.keys.map(normalize),
    rest: normalize(`${item.note} ${item.text}`),
  }));
}

// 小さいほど上に出す。名前そのもの → 名前の先頭 → 名前の一部 → 読み・別名など → 説明文
function scoreTerm(row, term) {
  if (row.title === term) return 0;
  // 別名の完全一致は人物・時代・故事成語などの「その項目自身の名前」のときだけ上げる。
  // 出来事・ドラマ・記事の keys は関係する人物や関連語なので、本人のページより上に出さない
  if (row.keys.includes(term)) return ["person", "era", "suikoden"].includes(row.item.type) ? 0 : 3;
  if (row.title.startsWith(term)) return 1;
  if (row.title.includes(term)) return 2;
  if (row.keys.some((k) => k.includes(term))) return 3;
  return row.rest.includes(term) ? 4 : -1;
}

// 空白で区切った語をすべて含む項目を、関連の強い順に返す（同点は索引の並び順）
export function searchIndex(rows, query) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  // 英語名は「Zhuge Liang」のように空白を含むので、入力全体が名前と一致すればそれを最優先する
  const whole = terms.join(" ");
  const hits = [];
  rows.forEach((row) => {
    let score = 0;
    for (const term of terms) {
      const s = scoreTerm(row, term);
      if (s < 0) return;
      score += s;
    }
    if (terms.length > 1) {
      const s = scoreTerm(row, whole);
      score = s >= 0 ? s : 5 + score;
    }
    hits.push({ item: row.item, score });
  });
  return hits.sort((a, b) => a.score - b.score).map((h) => h.item);
}
