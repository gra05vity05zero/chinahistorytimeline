import { notFound } from "next/navigation";

export const metadata = {
  title: { absolute: "ページが見つかりません | 中国五千年史" },
  robots: { index: false, follow: true },
};

// ルートレイアウトが (ja) と (en) に分かれているため、存在しないURLは
// このキャッチオールで受けて日本語レイアウト内の not-found.js を表示する。
export default function JapaneseCatchAll() {
  notFound();
}
