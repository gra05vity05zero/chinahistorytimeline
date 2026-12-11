// 史実・伝承・創作のラベル。定義は /editorial-policy#labels（ページ側の表もこの SOURCE_LABELS から出す）。
// 色だけで区別せず、必ず文字を入れる。クリックで編集方針の定義へ移動する
import Link from "next/link";
import { RubyText } from "@/components/Ruby";

export const SOURCE_LABELS = {
  record: {
    ja: "史書に記録",
    en: "Recorded in histories",
    color: "#3E5C4E",
    defJa: "正史など、同時代に近い史料に記録がある",
    defEn: "Recorded in the official histories or other sources close to the time",
  },
  disputed: {
    ja: "諸説あり",
    en: "Disputed",
    color: "#A9822F",
    defJa: "年代・人数・評価などについて史料や研究の見解が分かれている",
    defEn: "Sources or scholars disagree on the dates, numbers or assessment",
  },
  tradition: {
    ja: "伝承",
    en: "Tradition",
    color: "#6B5B8C",
    defJa: "後世の史書や言い伝えにのみ見え、裏付けが弱い",
    defEn: "Found only in later histories or legends, with weak corroboration",
  },
  fiction: {
    ja: "創作",
    en: "Fiction",
    color: "#A6332A",
    defJa: "小説『三国志演義』など・ドラマ・ゲームによる脚色",
    defEn: "Embellishment by novels such as Romance of the Three Kingdoms, dramas or games",
  },
};

export function SourceLabel({ kind, lang = "ja", style }) {
  const def = SOURCE_LABELS[kind];
  if (!def) throw new Error(`未定義のラベルです: ${kind}`);
  const text = lang === "en" ? def.en : def.ja;
  return (
    <Link
      href={lang === "en" ? "/en/editorial-policy#labels" : "/editorial-policy#labels"}
      title={lang === "en" ? def.defEn : def.defJa}
      className="source-label"
      data-kind={kind}
      style={{
        display: "inline-block",
        fontSize: 10.5,
        fontWeight: 700,
        lineHeight: 1.5,
        padding: "0 6px",
        margin: "0 3px",
        verticalAlign: "0.1em",
        color: def.color,
        backgroundColor: "#FFFDF7",
        border: `1px solid ${def.color}`,
        borderRadius: 3,
        textDecoration: "none",
        whiteSpace: "nowrap",
        fontFamily: "var(--font-sans), sans-serif",
      }}
    >
      {text}
    </Link>
  );
}

// ルビ記法に加えて、文中の [[tradition]] などをラベルとして描画する
export function LabeledText({ text, lang = "ja" }) {
  if (!text) return null;
  const parts = String(text).split(/\[\[(record|disputed|tradition|fiction)\]\]/g);
  return (
    <>
      {parts.map((part, i) => (i % 2 === 1 ? <SourceLabel key={i} kind={part} lang={lang} /> : <RubyText key={i} text={part} />))}
    </>
  );
}

// 文中のラベル記法を取り除く（メタデータ・構造化データ用）
export function stripLabels(text) {
  return String(text).replace(/\[\[(record|disputed|tradition|fiction)\]\]/g, "");
}
