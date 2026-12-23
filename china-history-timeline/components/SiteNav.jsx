"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { COLORS } from "@/lib/constants";
import LanguageSwitch from "@/components/en/LanguageSwitch";

const NAV = {
  ja: {
    label: "サイトメニュー",
    items: [
      { href: "/timeline", text: "年表" },
      { href: "/eras", text: "時代" },
      { href: "/people", text: "人物" },
      { href: "/search", text: "検索" },
    ],
  },
  en: {
    label: "Site menu",
    items: [
      { href: "/en/timeline", text: "Timeline" },
      { href: "/en/eras", text: "Eras" },
      { href: "/en/people", text: "People" },
      { href: "/en/search", text: "Search" },
    ],
  },
};

// 上部ヘッダーのメニュー（日英共通）。スマホでも押しやすいよう、文字の上下に余白を持たせている。
// 今いる一覧ページは aria-current と下線で示す。
export default function SiteNav({ lang }) {
  const pathname = usePathname();
  const { label, items } = NAV[lang];
  return (
    <nav aria-label={label} className="flex items-center gap-3 sm:gap-5" style={{ fontSize: 13 }}>
      {items.map((it) => {
        const current = pathname === it.href;
        return (
          <Link
            key={it.href}
            href={it.href}
            aria-current={current ? "page" : undefined}
            style={{
              color: COLORS.vermilion,
              fontFamily: "var(--font-serif), serif",
              fontWeight: 700,
              padding: "8px 0",
              whiteSpace: "nowrap",
              textDecoration: current ? "underline" : "none",
              textUnderlineOffset: 5,
            }}
          >
            {it.text}
          </Link>
        );
      })}
      <LanguageSwitch lang={lang} style={{ fontSize: 13, padding: "8px 0", whiteSpace: "nowrap" }} />
    </nav>
  );
}
