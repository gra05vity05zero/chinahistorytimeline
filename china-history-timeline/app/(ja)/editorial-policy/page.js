import Link from "next/link";
import { SITE_NAME, SITE_URL, buildOpenGraph, buildTwitter } from "@/lib/data";
import { bilingualAlternates } from "@/lib/en";
import { AI_USAGE_NOTE, authorship } from "@/lib/site";
import { InfoPage, InfoSection, infoLink } from "@/components/InfoPage";
import { SOURCE_LABELS, SourceLabel } from "@/components/SourceLabel";
import { COLORS } from "@/lib/constants";

const title = "編集方針";
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  "「中国五千年史」の編集方針。史料の扱い、史実・伝承・創作の区別とラベル、年代の表記、人名・地名の読み、画像の出典、更新と訂正のルールを説明します。";
const PATH = "/editorial-policy";

export const metadata = {
  title: { absolute: fullTitle },
  description,
  alternates: bilingualAlternates(PATH, "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: PATH }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${PATH}`,
    url: `${SITE_URL}${PATH}`,
    name: fullTitle,
    description,
    inLanguage: "ja",
    ...authorship(null),
  },
];

const cell = { padding: "8px 10px", borderBottom: "1px solid #E4DBC4", verticalAlign: "top", textAlign: "left" };

export default function EditorialPolicyPage() {
  return (
    <InfoPage title={title} path={PATH} jsonLd={jsonLd}>
      <p style={{ fontSize: 14, lineHeight: 1.9, color: COLORS.inkSoft }}>
        「中国五千年史」で記事を書くときの方針です。
      </p>

      <InfoSection title="史料の扱い">
        <p>
          記事は、正史をはじめとする史料と、考古学の発掘・研究の成果をもとに書いています。『三国志演義』などの小説やドラマ・ゲームで描かれた内容は「創作」として、史実とは分けて扱います。
        </p>
        <p>
          各ページで参照している主な史料は、ページの最後の「参考文献」と
          <Link href="/sources" style={infoLink}>
            参考文献の一覧
          </Link>
          に載せています。
        </p>
      </InfoSection>

      <InfoSection title="史実・伝承・創作の区別" id="labels">
        <p>史実かどうかの区別が必要な箇所には、次のラベルを付けています。ラベルは色だけでなく文字でも区別しています。</p>
        <div className="overflow-x-auto" style={{ border: "1px solid #DCD3B8" }}>
          <table className="w-full" style={{ borderCollapse: "collapse", fontSize: 13.5, lineHeight: 1.75, backgroundColor: "#fff" }}>
            <thead>
              <tr style={{ backgroundColor: "#F0E8D2" }}>
                <th scope="col" style={{ ...cell, whiteSpace: "nowrap" }}>ラベル</th>
                <th scope="col" style={cell}>意味</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(SOURCE_LABELS).map(([kind, def]) => (
                <tr key={kind}>
                  <th scope="row" style={{ ...cell, whiteSpace: "nowrap" }}>
                    <SourceLabel kind={kind} />
                  </th>
                  <td style={{ ...cell, color: COLORS.inkSoft }}>{def.defJa}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>ラベルは一部のページから順に付けています。</p>
      </InfoSection>

      <InfoSection title="年代の表記">
        <p>
          紀元前の年は「前221年」のように「前○年」と書きます。諸説ある年代は「頃」「諸説あり」と明記します。王朝の期間は、各時代ページの基本データを基準にしています。
        </p>
      </InfoSection>

      <InfoSection title="人名・地名の読み">
        <p>人名・地名は日本で一般的な読みを使い、ふりがなを付けています。</p>
      </InfoSection>

      <InfoSection title="画像">
        <p>
          画像は主にWikimedia Commonsのパブリックドメインの画像を使い、所蔵先や出典をキャプションに記載しています。後世に描かれた肖像画は、その旨を明記しています。
        </p>
      </InfoSection>

      <InfoSection title="更新と訂正">
        <p>
          内容を大きく直したときだけ更新日を変えます。誤字の修正などの小さな直しでは更新日を変えません。内容の誤りに気づいた方は、
          <Link href="/contact" style={infoLink}>
            お問い合わせ・誤りの報告
          </Link>
          からお知らせください。確認のうえ訂正します。
        </p>
      </InfoSection>

      {AI_USAGE_NOTE && (
        <InfoSection title="AIの利用について">
          <p>{AI_USAGE_NOTE}</p>
        </InfoSection>
      )}
    </InfoPage>
  );
}
