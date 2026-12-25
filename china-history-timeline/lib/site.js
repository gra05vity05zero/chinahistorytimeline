// 運営者情報・編集方針まわりの値（/about・/editorial-policy・/contact・/sources と各ページの構造化データで共有する）。
// ここにある値は運営者が決めたもの。事実でないことは書かない。
import { SITE_NAME, SITE_URL } from "./constants";

// 運営者名（構造化データの author / founder にも使う）
export const OPERATOR_NAME = "chinahistorytimeline";

// 問い合わせ・誤りの報告の受付先。フォームは使わず、メールアドレスだけを載せる
export const CONTACT_EMAIL = "chinahistorytimeline@gmail.com";

// 運営者紹介（/about）。英語版は運営者の確認前の訳
export const OPERATOR_INTRO = [
  "chinahistorytimelineは、このサイト「中国五千年史」の企画・執筆・運営をしています。",
  "中国の歴史を王朝ごとの流れと、人物・出来事のつながりからたどれるよう、正史などの史料と考古学の成果をもとに記事をまとめています。",
  "内容の誤りに気づいた方は、お問い合わせページからお知らせください。",
];
export const OPERATOR_INTRO_EN = [
  "chinahistorytimeline plans, writes and runs this site.",
  "The articles are compiled from the official dynastic histories and other historical sources, together with the results of archaeology, so that readers can follow Chinese history dynasty by dynasty and see how its people and events connect.",
  "If you notice an error, please let us know through the contact page.",
];

// 制作でのAIの利用についての記載。null のときは /about と /editorial-policy に見出しごと出さない
export const AI_USAGE_NOTE = null;
export const AI_USAGE_NOTE_EN = null;

// 運営者が実際に参照している概説書・研究書（全時代共通の secondary）。リストにない本を足さないこと。
// 2026-12-11 時点：運営者の回答により、講談社『中国の歴史』・岩波新書『シリーズ 中国の歴史』とも参照していないため空。
// 表示する文字列そのものを書く（例: "講談社『中国の歴史』全12巻"）。英語版は同じ順で SECONDARY_SOURCES_EN に書く
export const SECONDARY_SOURCES = [];
export const SECONDARY_SOURCES_EN = [];

export const ABOUT_URL = `${SITE_URL}/about`;

// 構造化データの author（運営者）と publisher（サイト）
export function authorJsonLd(lang = "ja") {
  return { "@type": "Person", name: OPERATOR_NAME, url: lang === "en" ? `${SITE_URL}/en/about` : ABOUT_URL };
}
export function publisherJsonLd() {
  return { "@type": "Organization", name: SITE_NAME, url: SITE_URL };
}

// Article / WebPage に足す author・publisher・日付。dates が無ければ日付は付けない
export function authorship(dates, lang = "ja") {
  return {
    author: authorJsonLd(lang),
    publisher: publisherJsonLd(),
    ...(dates?.publishedAt ? { datePublished: dates.publishedAt } : {}),
    ...(dates?.updatedAt ? { dateModified: dates.updatedAt } : {}),
  };
}

// 「誤りを報告する」リンクの行き先（/contact#page=現在のパス）。
// ?page= にするとページの数だけ別URLができ、検索エンジンが全部を巡回してしまうので # で渡す
export function reportErrorHref(path, lang = "ja") {
  return `${lang === "en" ? "/en/contact" : "/contact"}#page=${encodeURIComponent(path)}`;
}
