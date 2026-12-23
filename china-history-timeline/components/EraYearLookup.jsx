"use client";

import { useState } from "react";
import { COLORS } from "@/lib/constants";
import { RubyText } from "@/components/Ruby";
import { CHINA_RANGES, JAPAN_RANGES, rangesAt } from "@/lib/chinaJapanEras";

// 西暦を入れると、その年の中国の王朝と日本の時代を表示する
export function EraYearLookup({ defaultYear = 755 }) {
  const [bc, setBc] = useState(defaultYear < 0);
  const [value, setValue] = useState(String(Math.abs(defaultYear)));
  const n = Number(value);
  const valid = /^\d+$/.test(value) && n > 0 && (bc ? n <= 8000 : n <= 2100);
  const year = bc ? -n : n;
  const inputStyle = { padding: "6px 10px", fontSize: 16, border: `1px solid ${COLORS.mist}`, backgroundColor: "#fff", color: COLORS.ink };

  return (
    <div style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "16px 18px" }}>
      <label htmlFor="era-year" style={{ fontSize: 12.5, fontWeight: 700, color: COLORS.ink }}>
        西暦を入れると、その年の中国と日本の時代がわかります
      </label>
      <div className="flex items-center gap-2 flex-wrap" style={{ marginTop: 8 }}>
        <select aria-label="紀元前か紀元後か" value={bc ? "bc" : "ad"} onChange={(e) => setBc(e.target.value === "bc")} style={inputStyle}>
          <option value="ad">西暦</option>
          <option value="bc">紀元前</option>
        </select>
        <input id="era-year" type="number" inputMode="numeric" min="1" value={value} onChange={(e) => setValue(e.target.value)} style={{ ...inputStyle, width: 110 }} />
        <span style={{ fontSize: 13, color: COLORS.inkSoft }}>年</span>
      </div>
      <div aria-live="polite" style={{ marginTop: 12, minHeight: 60 }}>
        {valid ? (
          <dl style={{ display: "grid", gridTemplateColumns: "auto 1fr", columnGap: 14, rowGap: 6, alignItems: "baseline" }}>
            {[["中国", CHINA_RANGES, COLORS.vermilion], ["日本", JAPAN_RANGES, COLORS.ink]].map(([label, ranges, color]) => (
              <div key={label} style={{ display: "contents" }}>
                <dt style={{ fontSize: 12, fontWeight: 700, color: COLORS.goldText }}>{label}</dt>
                <dd style={{ fontFamily: "var(--font-serif), serif", fontSize: 18, fontWeight: 900, color }}>
                  <RubyText text={rangesAt(ranges, year).join("・")} />
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <div style={{ fontSize: 12, color: COLORS.inkSoft }}>紀元前8000年から西暦2100年までの年を、数字で入力してください。</div>
        )}
      </div>
      <p style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 8, lineHeight: 1.7 }}>
        ※ 時代の変わり目の年は、前後の両方を表示します。縄文・弥生・古墳時代の境目には諸説あります。
      </p>
    </div>
  );
}
