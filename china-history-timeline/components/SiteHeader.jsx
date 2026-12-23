"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { COLORS, SITE_NAME } from "@/lib/constants";
import SiteNav from "@/components/SiteNav";

// トップページ以外の全ページ上部に出す1行のヘッダー（サイト名＝トップへのリンク、年表・時代・人物・検索へのリンク、言語切替）。
// 検索から記事に直接来た人に何のサイトかを示しつつ、H1と冒頭の答えがすぐ見えるよう小さくしている。
// トップページは自前のヒーロー（H1）があるので出さない。
export default function SiteHeader() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return (
    <header className="px-5 py-1 flex flex-wrap items-center justify-between gap-x-3" style={{ backgroundColor: COLORS.paper, borderBottom: `1px solid ${COLORS.mist}` }}>
      <Link
        href="/"
        title="トップページへ"
        style={{ fontFamily: "var(--font-serif), serif", fontSize: 15, fontWeight: 900, color: COLORS.ink, textDecoration: "none" }}
      >
        {SITE_NAME}
      </Link>
      <SiteNav lang="ja" />
    </header>
  );
}
