import Link from "next/link";
import { COLORS } from "@/lib/data";
import FooterAds from "@/components/FooterAds";
import { ARTICLE_META } from "@/lib/articleMeta";
import AmazonSearchLink from "@/components/AmazonSearchLink";
import LanguageSwitch from "@/components/en/LanguageSwitch";

export default function Footer() {
  const linkStyle = { color: COLORS.inkSoft, textDecoration: "none" };
  return (
    <>
    {/* ページの種類ごとのA8バナーは、フッターの中ではなく直前に置く */}
    <FooterAds articlePaths={Object.keys(ARTICLE_META)} />
    {/* ページの内容に合わせたAmazon検索リンク。ここ（最下段）と本文の中段に出る */}
    <AmazonSearchLink />
    <footer
      className="flex flex-wrap items-center justify-center gap-4 px-6 py-8"
      style={{ backgroundColor: COLORS.paperDeep, borderTop: `1px solid ${COLORS.mist}`, fontSize: 12 }}
    >
      <Link href="/timeline" style={linkStyle}>年表</Link>
      <span style={{ color: COLORS.note }}>|</span>
      <Link href="/eras" style={linkStyle}>時代一覧</Link>
      <span style={{ color: COLORS.note }}>|</span>
      <Link href="/people" style={linkStyle}>人物事典</Link>
      <span style={{ color: COLORS.note }}>|</span>
      <Link href="/articles" style={linkStyle}>記事一覧</Link>
      <span style={{ color: COLORS.note }}>|</span>
      <Link href="/about" style={linkStyle}>このサイトについて</Link>
      <span style={{ color: COLORS.note }}>|</span>
      <Link href="/editorial-policy" style={linkStyle}>編集方針</Link>
      <span style={{ color: COLORS.note }}>|</span>
      <Link href="/sources" style={linkStyle}>参考文献</Link>
      <span style={{ color: COLORS.note }}>|</span>
      <Link href="/contact" style={linkStyle}>お問い合わせ</Link>
      <span style={{ color: COLORS.note }}>|</span>
      <Link href="/privacy" style={linkStyle}>プライバシーポリシー</Link>
      <span style={{ color: COLORS.note }}>|</span>
      <LanguageSwitch lang="ja" />
      <span style={{ width: "100%", textAlign: "center", color: COLORS.note, marginTop: 8, fontSize: 12 }}>
        © {new Date().getFullYear()} 中国五千年史
      </span>
    </footer>
    </>
  );
}
