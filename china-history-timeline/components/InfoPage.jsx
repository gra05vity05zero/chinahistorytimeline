// サイト情報のページ（/about・/editorial-policy・/contact・/sources と英語版）の共通レイアウト
import Link from "next/link";
import { COLORS } from "@/lib/constants";
import Breadcrumbs from "@/components/Breadcrumbs";

const serif = { fontFamily: "var(--font-serif), serif" };
export const infoBody = { fontSize: 14, lineHeight: 1.9, color: COLORS.inkSoft };
export const infoLink = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist, textUnderlineOffset: 3 };

export function InfoPage({ title, path, lang = "ja", children, jsonLd = [] }) {
  const en = lang === "en";
  const items = [
    { name: en ? "Home" : "ホーム", href: en ? "/en" : "/" },
    { name: title, href: path },
  ];
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      {jsonLd.map((item, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />
      ))}
      <div className="max-w-2xl mx-auto px-6 py-10">
        <Breadcrumbs items={items} lang={lang} />
        <h1 style={{ ...serif, fontSize: 24, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 20 }}>{title}</h1>
        {children}
        <nav aria-label={en ? "Site information" : "サイト情報"} className="mt-12 pt-6 flex flex-wrap gap-x-4 gap-y-2" style={{ borderTop: `1px solid ${COLORS.mist}`, fontSize: 12.5 }}>
          {(en
            ? [
                ["/en/about", "About"],
                ["/en/editorial-policy", "Editorial policy"],
                ["/en/sources", "References"],
                ["/en/contact", "Contact"],
                ["/en/privacy", "Privacy policy"],
              ]
            : [
                ["/about", "このサイトについて"],
                ["/editorial-policy", "編集方針"],
                ["/sources", "参考文献"],
                ["/contact", "お問い合わせ"],
                ["/privacy", "プライバシーポリシー"],
              ]
          )
            .filter(([href]) => href !== path)
            .map(([href, label]) => (
              <Link key={href} href={href} style={infoLink}>
                {label}
              </Link>
            ))}
        </nav>
      </div>
    </div>
  );
}

export function InfoSection({ title, id, children }) {
  return (
    <section className="mt-10" id={id} style={{ scrollMarginTop: 16 }}>
      <h2 style={{ ...serif, fontSize: 18, fontWeight: 900, color: COLORS.ink, marginBottom: 12, paddingBottom: 6, borderBottom: `1px solid ${COLORS.mist}` }}>{title}</h2>
      <div className="flex flex-col gap-3" style={infoBody}>
        {children}
      </div>
    </section>
  );
}
