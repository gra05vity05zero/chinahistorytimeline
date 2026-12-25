import HomePage from "@/components/HomePage";
import { bilingualAlternates } from "@/lib/en";
import { buildOpenGraph, buildTwitter } from "@/lib/data";

// 「中国歴史年表」「中国史 年表」などの検索ではGoogleが /timeline ではなくこのページを出すため、titleとH1に「中国史年表」を入れる。
// 2026-12-11に外したところ、順位は同じでもクリック率が下がったので戻した（2026-12-25）
const title = "中国史年表｜中国の歴史を王朝・人物・出来事でわかりやすく解説 | 中国五千年史";
const description =
  "中国の歴史を新石器時代から現代まで、年表・王朝・人物・出来事からわかりやすく学べる中国史の総合ガイド。全24時代の年表と解説、人物事典、合戦、故事成語、華流ドラマの史実解説まで、目的に合わせて探せます。";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: bilingualAlternates("/", "ja"),
  openGraph: buildOpenGraph({ title, description, path: "/" }),
  twitter: buildTwitter({ title, description }),
};

export default function Page() {
  return <HomePage />;
}
