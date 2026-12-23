import { COLORS, SITE_NAME, buildOpenGraph, buildTwitter } from "@/lib/data";
import { buildSearchIndex } from "@/lib/searchIndex";
import SearchClient from "@/components/Search";
import { MiscLinksSection } from "@/components/Shared";
import { bilingualAlternates } from "@/lib/en";

const title = "サイト内検索";
const fullTitle = `サイト内検索 | ${SITE_NAME}`;
const description = "人物・出来事・王朝・故事成語・特集記事をまとめて検索できます。三国志の英雄や歴代皇帝、合戦などキーワードでお探しください。";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/search", "ja"),
  // 検索UIのみで固有の本文がないため、インデックスさせずリンクは辿らせる
  robots: { index: false, follow: true },
  openGraph: buildOpenGraph({ title: fullTitle, description, path: "/search" }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

export default function SearchPage() {
  const index = buildSearchIndex();
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <div className="max-w-2xl mx-auto px-6 py-12">
        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 24, fontWeight: 900, color: COLORS.ink, marginBottom: 16 }}>
          サイト内検索
        </h1>
        <SearchClient index={index} />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
