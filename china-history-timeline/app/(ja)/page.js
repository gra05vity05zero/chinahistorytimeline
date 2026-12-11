import HomePage from "@/components/HomePage";
import { bilingualAlternates } from "@/lib/en";
import { buildOpenGraph, buildTwitter } from "@/lib/data";
import { getFreshNews } from "@/lib/news";

// 総合案内としてのトップページ。「中国史年表」は /timeline に任せるため、titleとH1に「年表」を入れない
const title = "中国の歴史をわかりやすく解説｜王朝・人物・出来事で学ぶ中国史 | 中国五千年史";
const description =
  "中国の歴史を新石器時代から現代まで、王朝・人物・出来事から学べる中国史の総合ガイド。全24時代の解説、人物事典、合戦、故事成語、華流ドラマの史実解説まで、目的に合わせて探せます。";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: bilingualAlternates("/", "ja"),
  openGraph: buildOpenGraph({ title, description, path: "/" }),
  twitter: buildTwitter({ title, description }),
};

// ニュース欄の表示判定（最新記事が60日以内か）を日付の経過に合わせて切り替えるため、1日ごとに再生成する
export const revalidate = 86400;

export default function Page() {
  return <HomePage latestNews={getFreshNews(3, 60)} />;
}
