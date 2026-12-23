// 日本語ページの見出し用明朝（Noto Serif JP）から、サイトで実際に使う文字だけを抜き出したフォントを作る。
//
// 実行： npm run build && npm run build:font   （そのあともう一度 npm run build すると反映される）
//
// なぜ必要か：Google Fonts の Noto Serif JP は約120個に分割されていて、見出しに出てくる漢字が散らばるため、
// 1ページで40個以上・約1.6MBを読み込んでいた。使う文字だけにして、よく使う文字を1つにまとめると約1/6になる。
//
// 入力： .next/server/app の日本語ページのHTML（どの文字が明朝で表示されるかを数える）
// 出力： app/fonts/serif-ja/*.woff2 と app/fonts/serif-ja.css（どちらもコミットする）
//
// ページを足して新しい漢字が増えても、作り直すまでは app/(ja)/layout.js の予備（Google Fonts 版）で表示されるので
// 表示は崩れない。記事を大きく増やしたときに作り直せばよい。
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import subsetFont from "subset-font";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const HTML_DIR = path.join(ROOT, ".next/server/app");
const OUT_DIR = path.join(ROOT, "app/fonts/serif-ja");
const CSS_FILE = path.join(ROOT, "app/fonts/serif-ja.css");
const FAMILY = "Serif JA Subset";

// core: 多くのページで使う文字を何字まで1つのファイルにまとめるか / slice: 残りを何字ずつに分けるか
// 本文の見出しは太字（700）だけにし、年代などの細い文字用に 500 を持つ
const FACES = [
  { weight: 700, range: "600 900", core: 600, slice: 25 },
  { weight: 500, range: "400 500", core: 250, slice: 25 },
];

const VOID = new Set("area base br col embed hr img input link meta source track wbr".split(" "));

// globals.css で明朝を指定しているクラス（.hp-tile-name など）。太さは区別せず両方に入れる
const serifClasses = [...readFileSync(path.join(ROOT, "app/globals.css"), "utf8").matchAll(/([^{}]+)\{([^{}]*)\}/g)]
  .filter((m) => m[2].includes("--font-serif"))
  .flatMap((m) => [...m[1].matchAll(/\.([\w-]+)/g)].map((c) => c[1]));
const serifClassRe = new RegExp(`class="[^"]*(?<![\\w-])(?:${[...new Set(serifClasses)].join("|")})(?![\\w-])`);

function decode(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&(?:lt|gt|quot|amp);/g, (m) => ({ "&lt;": "<", "&gt;": ">", "&quot;": '"', "&amp;": "&" })[m]);
}

// 1ページのHTMLから、明朝で表示される文字を太さ別に集める
function collect(html) {
  // 空白が無いと、空白のためだけに予備のフォントが読み込まれるので必ず入れる
  const used = { 500: new Set(" "), 700: new Set(" ") };
  const stack = [{ serif: false, weights: [500] }];
  const add = (text, state) => {
    if (state.serif) for (const ch of decode(text)) if (ch > " ") state.weights.forEach((w) => used[w].add(ch));
  };
  const body = html.replace(/<(script|style|head)\b[\s\S]*?<\/\1>/g, "").replace(/<!--[\s\S]*?-->/g, "");
  for (const [, close, tag, attrs, text] of body.matchAll(/<(\/?)([a-zA-Z][\w:-]*)((?:"[^"]*"|[^>"])*)>|([^<]+)/g)) {
    const top = stack[stack.length - 1];
    if (text !== undefined) add(text, top);
    else if (close) {
      if (stack.length > 1) stack.pop();
    } else {
      let { serif, weights } = top;
      if (/font-family:/.test(attrs)) serif = attrs.includes("--font-serif");
      if (serifClassRe.test(attrs)) [serif, weights] = [true, [500, 700]];
      const weight = attrs.match(/font-weight[:=]"?(\d+)/)?.[1] || (/^(b|strong)$/.test(tag) || /\bfont-(semi)?bold\b/.test(attrs) ? 700 : 0);
      if (weight) weights = [weight >= 600 ? 700 : 500];
      const state = { serif, weights };
      const char = attrs.match(/data-char="([^"]*)"/)?.[1]; // 印章風の飾り文字（CSSの content で描く）
      if (char) add(char, state);
      if (!VOID.has(tag) && !attrs.endsWith("/")) stack.push(state);
    }
  }
  return used;
}

const files = readdirSync(HTML_DIR, { recursive: true })
  .map(String)
  .filter((f) => f.endsWith(".html") && !/^en([\\/.])/.test(f))
  .sort();
if (files.length < 100) throw new Error("日本語ページのHTMLが足りません。先に npm run build を実行してください");
const pages = files.map((f) => collect(readFileSync(path.join(HTML_DIR, f), "utf8")));

async function fetchTtf(weight) {
  // ブラウザ以外の User-Agent には、分割されていない TTF が返る
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@${weight}`, { headers: { "user-agent": "curl/8" } })).text();
  const url = css.match(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.ttf)\)/)?.[1];
  if (!url) throw new Error("Noto Serif JP の TTF が見つかりません");
  return Buffer.from(await (await fetch(url)).arrayBuffer());
}

const hex = (ch) => `U+${ch.codePointAt(0).toString(16).toUpperCase()}`;
const median = (list) => [...list].sort((a, b) => a - b)[list.length >> 1];

const output = [];
const rules = [];
const perPage = pages.map(() => ({ files: 0, bytes: 0 }));
for (const { weight, range, core, slice } of FACES) {
  const count = new Map();
  const firstPage = new Map();
  pages.forEach((p, i) =>
    p[weight].forEach((ch) => {
      count.set(ch, (count.get(ch) || 0) + 1);
      if (!firstPage.has(ch)) firstPage.set(ch, i);
    })
  );
  const chars = [...count.keys()].sort((a, b) => count.get(b) - count.get(a) || a.codePointAt(0) - b.codePointAt(0));
  // 使うページが近い文字どうしを同じファイルに入れる（1ページで読むファイルを減らすため）
  const rest = chars.slice(core).sort((a, b) => firstPage.get(a) - firstPage.get(b) || a.codePointAt(0) - b.codePointAt(0));
  const groups = [chars.slice(0, core)];
  for (let i = 0; i < rest.length; i += slice) groups.push(rest.slice(i, i + slice));

  const ttf = await fetchTtf(weight);
  for (const [i, group] of groups.entries()) {
    const woff2 = await subsetFont(ttf, group.join(""), { targetFormat: "woff2" });
    const name = `${weight}-${String(i).padStart(2, "0")}.woff2`;
    output.push([name, woff2]);
    const ranges = group.sort((a, b) => a.codePointAt(0) - b.codePointAt(0)).map(hex).join(",");
    rules.push(`@font-face{font-family:"${FAMILY}";font-style:normal;font-weight:${range};font-display:swap;src:url("./serif-ja/${name}") format("woff2");unicode-range:${ranges}}`);
    pages.forEach((p, n) => {
      if (group.some((ch) => p[weight].has(ch))) {
        perPage[n].files += 1;
        perPage[n].bytes += woff2.length;
      }
    });
  }
  console.log(`${weight}: ${chars.length}字 → ${groups.length}ファイル`);
}

rmSync(OUT_DIR, { recursive: true, force: true });
mkdirSync(OUT_DIR, { recursive: true });
output.forEach(([name, data]) => writeFileSync(path.join(OUT_DIR, name), data));
writeFileSync(CSS_FILE, `/* scripts/build-serif-font.mjs が作るファイル。手で編集しない。Noto Serif JP（SIL Open Font License 1.1）の一部の文字 */\n${rules.join("\n")}\n`);
const kb = (n) => Math.round(n / 1024);
console.log(`合計 ${output.length}ファイル・${kb(output.reduce((s, [, d]) => s + d.length, 0))}KB / 1ページの中央値 ${median(perPage.map((p) => p.files))}ファイル・${kb(median(perPage.map((p) => p.bytes)))}KB、最大 ${kb(Math.max(...perPage.map((p) => p.bytes)))}KB（${pages.length}ページ）`);
