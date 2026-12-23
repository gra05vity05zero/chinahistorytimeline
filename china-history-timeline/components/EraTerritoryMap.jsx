import Link from "next/link";
import { COLORS } from "@/lib/constants";
import { RubyText } from "@/components/Ruby";
import { territoryFrameForEra } from "@/lib/dynastyTerritories";
import { TERRITORY_TEXT_EN } from "@/lib/en/territoriesEn";
import { TerritorySvg, prepareFrame, localizeFrame } from "@/components/TerritorySvg";

// 時代ページ（/eras/[eraId]・/en/eras/[eraId]）に載せる、その時代の版図の静的な地図。
// データは領域変遷マップ（/dynasty-territory-map）と共通。対応するフレームが無い時代は何も描かない

const serif = { fontFamily: "var(--font-serif), serif" };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };

const TEXT = {
  ja: {
    shared: (name, year) => `${name}だけを描いた地図はないため、続く時代の様子（${year}）を載せています。`,
    note: "版図は勢力範囲の目安として大まかに描いたもので、国境を{{厳密|げんみつ}}に示すものではありません。",
    more: "領域変遷マップで前後の時代と比べる →",
    href: "/dynasty-territory-map",
  },
  en: {
    shared: (name, year) => `There is no map of the ${name} era on its own, so this shows the period that followed (${year}).`,
    note: "Territories are drawn roughly, as a guide to each power’s sphere, not as exact borders.",
    more: "Compare with earlier and later eras on the territory map →",
    href: "/en/dynasty-territory-map",
  },
};

export function hasEraTerritoryMap(eraId) {
  return territoryFrameForEra(eraId) !== null;
}

export function EraTerritoryMap({ era, lang = "ja" }) {
  const found = territoryFrameForEra(era.id);
  if (!found) return null;
  const en = lang === "en";
  const text = TEXT[lang];
  const frame = prepareFrame(en ? localizeFrame(found.frame, TERRITORY_TEXT_EN) : found.frame);
  const bodySize = en ? 14 : 12.5;

  return (
    <div style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: 16 }}>
      <TerritorySvg frame={frame} ui={en ? TERRITORY_TEXT_EN.ui : undefined} />

      <div style={{ marginTop: 12, paddingTop: 10, borderTop: `1px solid ${COLORS.mist}` }}>
        <div className="flex items-baseline gap-2 flex-wrap">
          <span style={{ ...serif, fontSize: en ? 15.5 : 14.5, fontWeight: 700, color: COLORS.ink }}>
            <RubyText text={frame.title} />
          </span>
          <span style={{ ...serif, fontSize: 12, color: COLORS.goldText }}>{frame.year}</span>
        </div>
        {found.shared && (
          <p style={{ fontSize: bodySize - 0.5, lineHeight: 1.8, color: COLORS.vermilion, marginTop: 4 }}>
            <RubyText text={text.shared(era.name, frame.year)} />
          </p>
        )}
        <p style={{ fontSize: bodySize, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 4 }}>
          <RubyText text={frame.desc} />
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3">
          {frame.factions.map((f, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <span style={{ width: 11, height: 11, backgroundColor: f.color, display: "inline-block", border: `1px solid ${COLORS.ink}` }} />
              <span style={{ fontSize: en ? 13 : 12, color: COLORS.inkSoft }}>
                <RubyText text={f.name} />
              </span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: en ? 12.5 : 12, lineHeight: 1.7, color: COLORS.inkSoft, marginTop: 10 }}>
          <RubyText text={text.note} />
        </p>
        <Link href={text.href} className="inline-block mt-2" style={{ ...linkStyle, fontSize: en ? 14 : 13 }}>
          {text.more}
        </Link>
      </div>
    </div>
  );
}
