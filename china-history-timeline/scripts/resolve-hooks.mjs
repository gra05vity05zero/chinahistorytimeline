// Node から lib/ の ESM をそのまま読み込むための解決フック（scripts/register-hooks.mjs から登録する）。
// Next.js と同じく、拡張子なしの import・ディレクトリ import（index.js）・"@/..." の別名を解決する。
// package.json に "type": "module" が無いので、このプロジェクトの .js は ESM として読むよう指定する。
import { existsSync, statSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function tryFile(p) {
  for (const cand of [p, `${p}.js`, `${p}.jsx`, `${p}.mjs`, path.join(p, "index.js")]) {
    if (existsSync(cand) && statSync(cand).isFile()) return cand;
  }
  return null;
}

export async function resolve(specifier, context, next) {
  let base = null;
  if (specifier.startsWith("@/")) base = path.join(ROOT, specifier.slice(2));
  else if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL?.startsWith("file:"))
    base = path.resolve(path.dirname(fileURLToPath(context.parentURL)), specifier);
  if (base) {
    const file = tryFile(base);
    if (file) {
      const inProject = file.startsWith(ROOT) && !file.includes(`${path.sep}node_modules${path.sep}`);
      return { url: pathToFileURL(file).href, format: inProject && /\.(js|mjs)$/.test(file) ? "module" : undefined, shortCircuit: true };
    }
  }
  return next(specifier, context);
}
