import Link from "next/link";
import { RUBY_COMMON_WORDS } from "@/lib/rubyCommonWords";
import { COLORS } from "@/lib/constants";

const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist, textUnderlineOffset: 3 };

function rubyNodes(text, keyPrefix) {
  const parts = String(text).split(/\{\{(.+?)\|(.+?)\}\}/g);
  const nodes = [];
  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i]) nodes.push(parts[i]);
    if (parts[i + 1] !== undefined) {
      if (RUBY_COMMON_WORDS.has(`${parts[i + 1]}|${parts[i + 2]}`)) {
        nodes.push(parts[i + 1]);
        continue;
      }
      nodes.push(
        <ruby key={`${keyPrefix}-${i}`}>
          {parts[i + 1]}
          <rt>{parts[i + 2]}</rt>
        </ruby>
      );
    }
  }
  return nodes;
}

// ルビ記法 {{漢字|ふりがな}} を含むテキストを <ruby> 要素として描画する。
// 一般語（lib/rubyCommonWords.js）はルビを付けず漢字だけを出す。
// 本文の人名自動リンク（lib/autoLinkPeople.js）が埋め込むリンク記法 ⟦href⟧中身⟦/⟧ は、
// 中身（ルビ記法を含んでよい）を包むリンクとして描画する（ふりがなは <ruby> ごとリンクの中に入る）
export function RubyText({ text }) {
  if (!text) return null;
  const str = String(text);
  if (!str.includes("⟦")) return <>{rubyNodes(str, "r")}</>;
  const parts = str.split(/⟦([^⟧]+)⟧(.*?)⟦\/⟧/g);
  const nodes = [];
  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i]) nodes.push(...rubyNodes(parts[i], `t${i}`));
    if (parts[i + 1] !== undefined) {
      nodes.push(
        <Link key={`l${i}`} href={parts[i + 1]} style={linkStyle}>
          {rubyNodes(parts[i + 2], `l${i}`)}
        </Link>
      );
    }
  }
  return <>{nodes}</>;
}
