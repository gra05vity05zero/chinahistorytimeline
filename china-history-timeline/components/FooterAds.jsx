"use client";

import { usePathname } from "next/navigation";
import { PAGE_TYPE_ADS, getPageType } from "@/lib/ads";
import { A8AdBlock } from "@/components/Shared";

// 本文の最後〜フッターの前に置く、ページの種類ごとのA8バナー（lib/ads.js の PAGE_TYPE_ADS）。
// articlePaths は記事ページのパスの一覧。記事ページかどうかの判定に使う
export default function FooterAds({ articlePaths }) {
  const pathname = usePathname();
  const ads = PAGE_TYPE_ADS[getPageType(pathname, articlePaths)] ?? [];
  return (
    <div className="no-print max-w-2xl mx-auto px-5">
      <A8AdBlock ad={ads} className="py-8" />
    </div>
  );
}
