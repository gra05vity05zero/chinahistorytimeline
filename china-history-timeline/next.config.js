/** @type {import('next').NextConfig} */
const nextConfig = {
  // 統合して無くなったページ → 統合先（恒久転送）
  async redirects() {
    return [
      // 「始皇帝とは」の記事は始皇帝の人物ページに統合した（2026-12-17）
      { source: "/qinshihuang", destination: "/people/qin/%E5%A7%8B%E7%9A%87%E5%B8%9D", permanent: true },
      { source: "/en/qinshihuang", destination: "/en/people/qin/qin-shi-huang", permanent: true }, // 英語版も同じ形で統合（2026-12-24）
      // ニュースは更新をやめて廃止した（2026-12-23）
      { source: "/news", destination: "/", permanent: true },
      { source: "/en/news", destination: "/en", permanent: true },
    ];
  },
  async headers() {
    // OGP画像（/og?t=… と /opengraph-image）はSNSのカード用で、検索結果に出すものではない。
    // robots.txtでブロックするとX（Twitter）などがカード画像を取得できなくなるため、
    // クロールは許可したままnoindexヘッダーだけ付けて、Search Consoleの
    // 「クロール済み - インデックス未登録」に画像URLが溜まらないようにする。
    const noindex = [{ key: "X-Robots-Tag", value: "noindex" }];
    return [
      { source: "/og", headers: noindex },
      { source: "/opengraph-image:path*", headers: noindex },
    ];
  },
};

module.exports = nextConfig;
