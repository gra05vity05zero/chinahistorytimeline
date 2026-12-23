import "../globals.css";
import "../fonts/serif-ja.css";
import { bilingualAlternates } from "@/lib/en";
import { Noto_Serif_JP } from "next/font/google";
import Footer from "@/components/Footer";
import SiteHeader from "@/components/SiteHeader";
import EnglishVersionBanner from "@/components/en/EnglishVersionBanner";
import { ADSENSE_CLIENT_ID, GA_MEASUREMENT_ID, SITE_URL, SITE_NAME, SITE_DESCRIPTION, buildOpenGraph, buildTwitter } from "@/lib/data";

// 日本語サイトなので日本の字形（JP）のフォントを使う（SCだと「直」「骨」などが中国式の字形になる）。
// 見出しなどの明朝は、サイトで使う文字だけを抜き出した "Serif JA Subset"（app/fonts/serif-ja.css。
// scripts/build-serif-font.mjs で作る）を使う。そこに無い文字だけが、予備の Google Fonts 版で表示される。
// 本文のゴシックは端末のフォントを使い、Webフォントは読み込まない。各コンポーネントからはCSS変数で参照する。
const serifFallback = Noto_Serif_JP({ weight: ["700"], subsets: ["latin"], display: "swap", preload: false, variable: "--font-serif-fallback" });
const FONT_VARS = {
  "--font-serif": '"Serif JA Subset", var(--font-serif-fallback)',
  "--font-sans": "ui-sans-serif, system-ui, sans-serif",
};

// titleを指定していないページ（404など）とOGPの既定値。トップページ自身のtitleは app/(ja)/page.js で指定する。
// 「中国史年表」の語は年表ページ（/timeline）に任せ、ここには入れない。
const DEFAULT_TITLE = "中国の歴史をわかりやすく解説｜王朝・人物・出来事で学ぶ中国史 | 中国五千年史";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: bilingualAlternates("/", "ja"),
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: buildOpenGraph({ title: DEFAULT_TITLE, description: SITE_DESCRIPTION, path: "/" }),
  twitter: buildTwitter({ title: DEFAULT_TITLE, description: SITE_DESCRIPTION }),
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: ["中国史年表", "中国の歴史年表", "Chinese History Timeline"],
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "ja",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja" className={serifFallback.variable} style={FONT_VARS}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {ADSENSE_CLIENT_ID && (
          // Plain <script> (not next/script) so the AdSense crawler finds a
          // literal tag in the server-rendered <head>; next/script with
          // beforeInteractive only emits a <link rel="preload"> there.
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
            crossOrigin="anonymous"
          />
        )}
        {GA_MEASUREMENT_ID && (
          <>
            {/* Plain <script> tags (not next/script) so Search Console's
                Google Analytics verification finds a literal snippet in
                the server-rendered <head>, not Next's __next_s bootstrap. */}
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `,
              }}
            />
          </>
        )}
      </head>
      <body>
        <EnglishVersionBanner />
        <SiteHeader />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
