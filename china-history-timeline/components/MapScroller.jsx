"use client";

import { useEffect, useRef } from "react";

// 横スクロールになる狭い画面で、地図の注目点（focusX: 横幅に対する割合 0〜1）が最初から見えるようにする
export default function MapScroller({ focusX = 0.5, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    el.scrollLeft = Math.max(0, el.scrollWidth * focusX - el.clientWidth / 2);
  }, [focusX]);
  return (
    <div ref={ref} style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
      {children}
    </div>
  );
}
