import { stripRuby, SITE_URL } from "@/lib/data";
import { authorship } from "@/lib/site";
import { ARTICLE_META } from "@/lib/articleMeta";

// 特集ページ用の構造化データ（Article + パンくず + 任意でFAQ）。
// faq は [{ q, a }]（ルビ記法 {{漢字|かな}} はそのまま渡してよい。出力時に除去する）
export function PageJsonLd({ path, title, description, breadcrumbName, faq }) {
  const url = `${SITE_URL}${path}`;
  const items = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description,
      inLanguage: "ja",
      // 書き手・発行者・公開日（日付は lib/articleMeta.js に登録された記事のみ）
      ...authorship(ARTICLE_META[path]),
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: breadcrumbName, item: url },
      ],
    },
  ];
  if (faq?.length) {
    items.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: stripRuby(f.q),
        acceptedAnswer: { "@type": "Answer", text: stripRuby(f.a) },
      })),
    });
  }
  return (
    <>
      {items.map((item, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: stripRuby(JSON.stringify(item)) }} />
      ))}
    </>
  );
}

// Article の構造化データを持っていなかった記事ページ用（パンくずはページ側にあるので Article だけを出す）
export function ArticleJsonLd({ path, title, description }) {
  const url = `${SITE_URL}${path}`;
  const item = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    inLanguage: "ja",
    ...authorship(ARTICLE_META[path]),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stripRuby(JSON.stringify(item)) }} />;
}
