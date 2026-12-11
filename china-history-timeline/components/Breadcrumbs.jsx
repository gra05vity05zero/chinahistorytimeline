// パンくずリスト。画面の表示とBreadcrumbListのJSON-LDを同じ items から出力し、両者が食い違わないようにする。
// items: [{ name, href }]（href はサイト内パス。最後の要素が現在のページ）。name にはルビ記法 {{漢字|かな}} を使ってよい
import Link from "next/link";
import { COLORS, SITE_URL, stripRuby } from "@/lib/constants";
import { RubyText } from "@/components/Ruby";

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: stripRuby(it.name),
      item: `${SITE_URL}${it.href}`,
    })),
  };
}

export default function Breadcrumbs({ items, lang = "ja", style }) {
  const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist, textUnderlineOffset: 3 };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(items)) }} />
      <nav aria-label={lang === "en" ? "Breadcrumb" : "パンくずリスト"} style={{ fontSize: 12, color: COLORS.inkSoft, ...style }}>
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          {items.map((it, i) => {
            const last = i === items.length - 1;
            return (
              <li key={it.href} className="flex items-center gap-x-1.5">
                {i > 0 && (
                  <span aria-hidden style={{ color: COLORS.mist }}>
                    ›
                  </span>
                )}
                {last ? (
                  <span aria-current="page">
                    <RubyText text={it.name} />
                  </span>
                ) : (
                  <Link href={it.href} style={linkStyle}>
                    <RubyText text={it.name} />
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
