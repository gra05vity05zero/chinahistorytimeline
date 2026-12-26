"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { COLORS } from "@/lib/constants";

// 一問一答（/ichimon-itto）の「答えをかくす」切り替え。
// 初期表示は答えが見える状態にして、答えと解説をサーバーで描画したHTMLに必ず残す（検索と、JavaScriptなしでの閲覧のため）。
// round は切り替えのたびに増やす番号。1問ずつ開いた状態を、かくし直したときにまとめて元に戻すために使う
const AnswerContext = createContext({ hidden: false, round: 0 });

export function AnswerVisibility({ children }) {
  const [state, setState] = useState({ hidden: false, round: 0 });
  return (
    <AnswerContext.Provider value={state}>
      <button
        type="button"
        onClick={() => setState((s) => ({ hidden: !s.hidden, round: s.round + 1 }))}
        style={{ padding: "10px 16px", minHeight: 44, backgroundColor: state.hidden ? "transparent" : COLORS.vermilion, border: `1px solid ${COLORS.vermilion}`, color: state.hidden ? COLORS.vermilion : "#FBF8F0", fontSize: 13, fontWeight: 700, cursor: "pointer" }}
      >
        {state.hidden ? "答えをすべて表示する" : "答えをすべてかくす"}
      </button>
      {children}
    </AnswerContext.Provider>
  );
}

export function Answer({ children }) {
  const { hidden, round } = useContext(AnswerContext);
  const [openedRound, setOpenedRound] = useState(null);
  const ref = useRef(null);
  const covered = hidden && openedRound !== round;

  // 押したボタンは消えるので、開いた答えにフォーカスを移す（キーボード・読み上げで続きから読めるように）
  useEffect(() => {
    if (openedRound !== null) ref.current?.focus({ preventScroll: true });
  }, [openedRound]);

  return (
    <>
      {covered && (
        <button
          type="button"
          onClick={() => setOpenedRound(round)}
          style={{ marginTop: 8, padding: "8px 14px", minHeight: 44, border: `1px solid ${COLORS.mist}`, color: COLORS.vermilion, fontSize: 13, fontWeight: 700, cursor: "pointer" }}
        >
          答えを見る
        </button>
      )}
      <div ref={ref} tabIndex={-1} hidden={covered} style={{ outline: "none" }}>
        {children}
      </div>
    </>
  );
}
