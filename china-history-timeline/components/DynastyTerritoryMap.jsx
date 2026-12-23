"use client";

import { useEffect, useState } from "react";
import { COLORS, stripRuby } from "@/lib/constants";
import { RubyText } from "@/components/Ruby";
import { TERRITORY_FRAMES } from "@/lib/dynastyTerritories";
import { TerritorySvg, prepareFrame, localizeFrame } from "@/components/TerritorySvg";

const FRAMES = TERRITORY_FRAMES.map(prepareFrame);

const STEP_MS = 3800;

// t: optional translations ({ ui, frames }) — see lib/en/territoriesEn.js. Without it the Japanese data is shown.
const UI_JA = {
  mapLabel: "%sの勢力範囲の地図",
  today: "現在の中国の範囲",
  capital: "都",
  rivers: "黄河・長江",
  prev: "前の時代へ",
  next: "次の時代へ",
  play: "再生",
  pause: "一時停止",
  replay: "はじめから再生",
};

function localize(t) {
  return t ? FRAMES.map((f) => localizeFrame(f, t)) : FRAMES;
}

export function DynastyTerritoryMap({ t } = {}) {
  const FRAMES_L = localize(t);
  const ui = t?.ui || UI_JA;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return undefined;
    if (index >= FRAMES.length - 1) {
      setPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => setIndex((i) => Math.min(i + 1, FRAMES.length - 1)), STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, index]);

  const frame = FRAMES_L[index];

  function handlePlayClick() {
    if (!playing && index >= FRAMES.length - 1) setIndex(0);
    setPlaying((p) => !p);
  }

  return (
    <div style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: 16, marginBottom: 28 }}>
      <TerritorySvg frame={frame} ui={t?.ui} animate />

      <div className="flex items-center gap-2 flex-wrap mt-3">
        <button
          type="button"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          aria-label={ui.prev}
          style={{ width: 30, height: 30, border: `1px solid ${COLORS.mist}`, backgroundColor: "#FBF8F0", color: COLORS.ink, opacity: index === 0 ? 0.35 : 1 }}
        >
          ←
        </button>
        <button
          type="button"
          onClick={handlePlayClick}
          style={{
            height: 30,
            padding: "0 14px",
            fontFamily: "var(--font-serif), serif",
            fontSize: 12,
            fontWeight: 700,
            border: `1px solid ${COLORS.vermilion}`,
            backgroundColor: playing ? "transparent" : COLORS.vermilion,
            color: playing ? COLORS.vermilion : "#fff",
          }}
        >
          {playing ? ui.pause : index >= FRAMES.length - 1 ? ui.replay : ui.play}
        </button>
        <button
          type="button"
          onClick={() => setIndex((i) => Math.min(FRAMES.length - 1, i + 1))}
          disabled={index === FRAMES.length - 1}
          aria-label={ui.next}
          style={{
            width: 30,
            height: 30,
            border: `1px solid ${COLORS.mist}`,
            backgroundColor: "#FBF8F0",
            color: COLORS.ink,
            opacity: index === FRAMES.length - 1 ? 0.35 : 1,
          }}
        >
          →
        </button>

        <div className="flex items-center gap-1.5 flex-wrap ml-1">
          {FRAMES_L.map((f, i) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setPlaying(false);
                setIndex(i);
              }}
              title={`${f.year} ${stripRuby(f.title)}`}
              style={{
                fontFamily: "var(--font-serif), serif",
                fontSize: 12,
                padding: "3px 7px",
                border: `1px solid ${i === index ? COLORS.vermilion : COLORS.mist}`,
                backgroundColor: i === index ? COLORS.vermilion : "transparent",
                color: i === index ? "#fff" : COLORS.inkSoft,
              }}
            >
              {f.short}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 12, paddingTop: 10, borderTop: `1px solid ${COLORS.mist}` }}>
        <div className="flex items-baseline gap-2 flex-wrap">
          <span style={{ fontFamily: "var(--font-serif), serif", fontSize: 14.5, fontWeight: 700, color: COLORS.ink }}>
            <RubyText text={frame.title} />
          </span>
          <span style={{ fontSize: 12, color: COLORS.goldText, fontFamily: "var(--font-serif), serif" }}>{frame.year}</span>
        </div>
        <p style={{ fontSize: 12, lineHeight: 1.8, color: COLORS.inkSoft, marginTop: 4 }}>
          <RubyText text={frame.desc} />
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3">
          {frame.factions.map((f, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <span style={{ width: 11, height: 11, backgroundColor: f.color, display: "inline-block", border: `1px solid ${COLORS.ink}` }} />
              <span style={{ fontSize: 12, color: COLORS.inkSoft }}>
                <RubyText text={f.name} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
