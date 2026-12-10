import { COLORS, AMAZON_ASSOCIATE_TAG, buildAmazonUrl } from "@/lib/constants";
import { RubyText } from "@/components/Ruby";

// 特集ページ末尾の「もっと知りたい人へ」本のリンク（Amazonアソシエイト）。
// asin（書籍はISBN-10）があれば商品ページへ表紙つきで、なければ search のキーワードで本の検索結果へリンクする。
// ASINは確かめたものだけを書くこと（/novelists と同じ方針）
function bookUrl(b) {
  if (b.asin) return buildAmazonUrl(b.asin);
  return `https://www.amazon.co.jp/s?k=${encodeURIComponent(b.search)}&i=stripbooks&tag=${AMAZON_ASSOCIATE_TAG}`;
}

const bookCover = (asin) => `https://images-na.ssl-images-amazon.com/images/P/${asin}.09.MZZZZZZZ.jpg`;

export function AmazonBookShelf({ title = "もっと知りたい人へ：おすすめの本", books }) {
  return (
    <section style={{ marginTop: 32 }}>
      <h2 style={{ fontFamily: "var(--font-serif), serif", fontSize: 17, fontWeight: 900, color: COLORS.ink, marginBottom: 10 }}>
        <RubyText text={title} />
        <span style={{ fontSize: 10.5, fontWeight: 400, color: COLORS.inkSoft, marginLeft: 8 }}>PR</span>
      </h2>
      <div className="flex flex-col gap-2">
        {books.map((b) => (
          <a
            key={b.label}
            href={bookUrl(b)}
            target="_blank"
            rel="nofollow noreferrer sponsored"
            className="flex gap-3 items-center hover:opacity-90"
            style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "10px 12px", textDecoration: "none" }}
          >
            {b.asin ? (
              <img
                src={bookCover(b.asin)}
                alt={`${b.label}の表紙`}
                loading="lazy"
                style={{ width: 48, height: 70, objectFit: "contain", border: `1px solid ${COLORS.mist}`, backgroundColor: "#FFFDF7", flexShrink: 0 }}
              />
            ) : (
              <span
                className="flex items-center justify-center text-center"
                style={{ width: 48, height: 70, border: `1px dashed ${COLORS.mist}`, backgroundColor: "#FFFDF7", fontSize: 9.5, lineHeight: 1.4, color: COLORS.inkSoft, flexShrink: 0 }}
              >
                Amazonで
                <br />
                探す
              </span>
            )}
            <span className="min-w-0">
              <span style={{ display: "block", fontFamily: "var(--font-serif), serif", fontSize: 14, fontWeight: 700, color: COLORS.vermilion }}>
                <RubyText text={b.label} />
              </span>
              {b.note && (
                <span style={{ display: "block", fontSize: 12, lineHeight: 1.7, color: COLORS.inkSoft, marginTop: 2 }}>
                  <RubyText text={b.note} />
                </span>
              )}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
