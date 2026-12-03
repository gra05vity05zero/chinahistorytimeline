// components/HistoryRegionMap.jsx に渡す、ページごとの描画内容（言語共通）。
// 文言と注記の位置は各ページ（日本語版・英語版）の MAP_TEXT に書く。

import { YANYUN } from "./mapGeo";

export const LIAO_COLOR = "#4F6FA0";

// /suikoden：北宋末（1120年ごろ）の華北〜江南
export const SUIKODEN_MAP_SPEC = {
  id: "suikoden",
  bounds: { lonMin: 105.5, lonMax: 122.6, latMin: 28.3, latMax: 41.2 },
  focus: [116.15, 35.85],
  rivers: [
    { id: "yellowModern", kind: "dotted" },
    { id: "wei", kind: "minor" },
    { id: "fen", kind: "minor" },
    { id: "han", kind: "minor" },
    { id: "huai", kind: "minor" },
    { id: "qiantang", kind: "minor" },
    { id: "yangtze", kind: "major" },
    { id: "yellowUpper", kind: "major" },
    { id: "yellowLateSong", kind: "major" },
  ],
  canals: ["bian", "jiangnan"],
  borders: ["songLiao", "songXia", "liaoXia"],
  lakes: ["taihu", "poyang", "dongting", "chaohu"],
  marshes: [{ lon: 116.15, lat: 35.85, rx: 22, ry: 16 }],
};

// /yangjiajiang：宋初（980〜1004年ごろ）の華北と遼
export const YANG_MAP_SPEC = {
  id: "yang",
  bounds: { lonMin: 109.3, lonMax: 123.8, latMin: 34.3, latMax: 44.3 },
  focus: [114.5, 39.2],
  rivers: [
    { id: "fen", kind: "minor" },
    { id: "wei", kind: "minor" },
    { id: "sanggan", kind: "minor" },
    { id: "baigou", kind: "minor" },
    { id: "hutuo", kind: "minor" },
    { id: "luan", kind: "minor" },
    { id: "liao", kind: "minor" },
    { id: "yellowUpper", kind: "major" },
    { id: "yellowEarlySong", kind: "major" },
  ],
  canals: ["bian"],
  borders: ["songLiao"],
  areas: [{ points: YANYUN, color: LIAO_COLOR }],
};
