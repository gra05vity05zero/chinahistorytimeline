import Link from "next/link";
import { SITE_NAME, SITE_URL, buildOpenGraph, buildTwitter } from "@/lib/data";
import { bilingualAlternates } from "@/lib/en";
import { OPERATOR_NAME, OPERATOR_INTRO, AI_USAGE_NOTE, ABOUT_URL } from "@/lib/site";
import { InfoPage, InfoSection, infoLink } from "@/components/InfoPage";

const title = "このサイトについて";
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  "「中国五千年史」は、新石器文化から中華人民共和国まで中国の歴史を王朝ごとにたどれる年表サイトです。サイトの目的、運営者、編集方針、参考文献、広告、お問い合わせについて紹介します。";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/about", "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: "/about" }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": ABOUT_URL,
    url: ABOUT_URL,
    name: fullTitle,
    description,
    inLanguage: "ja",
    about: { "@id": `${SITE_URL}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    founder: { "@type": "Person", name: OPERATOR_NAME },
  },
];

export default function AboutPage() {
  return (
    <InfoPage title={title} path="/about" jsonLd={jsonLd}>
      <InfoSection title="このサイトについて">
        <p>
          「中国五千年史」は、新石器文化から<ruby>中華人民共和国<rt>ちゅうかじんみんきょうわこく</rt></ruby>まで、中国の歴史を王朝ごとに区切って縦スクロールの年表でたどれるサイトです。
          各出来事の詳細ページでは、背景や影響に加えて、関連する映画・ゲーム・書籍、建造物や人物の情報もあわせて<ruby>掲載<rt>けいさい</rt></ruby>しています。
        </p>
        <p>
          歴史は教科書で学ぶだけでなく、映画やゲーム、実際に残る建造物を通して触れることでより身近に感じられると考え、このサイトを作成しました。
        </p>
      </InfoSection>

      <InfoSection title="運営者">
        <p>
          運営者：<strong>{OPERATOR_NAME}</strong>
        </p>
        {OPERATOR_INTRO.length > 0 && <p>{OPERATOR_INTRO.join("")}</p>}
      </InfoSection>

      <InfoSection title="編集方針">
        <ul className="flex flex-col gap-1.5" style={{ listStyle: "disc", paddingLeft: "1.4em" }}>
          <li>正史などの史料と考古学の成果をもとに書き、小説・ドラマ・ゲームの内容は「創作」として史実と分けています。</li>
          <li>史実・諸説・伝承・創作の区別が必要な箇所には、ラベルを付けています。</li>
          <li>内容を大きく直したときは更新日を改め、誤りの報告を受けたときは確認して訂正します。</li>
        </ul>
        <p>
          <Link href="/editorial-policy" style={infoLink}>
            編集方針の詳細 →
          </Link>
        </p>
      </InfoSection>

      {AI_USAGE_NOTE && (
        <InfoSection title="制作について">
          <p>{AI_USAGE_NOTE}</p>
        </InfoSection>
      )}

      <InfoSection title="主な参考文献">
        <p>各ページの記述のもとにしている史料（正史など）は、参考文献の一覧にまとめています。時代・人物・記事の各ページの最後にも、そのページに関わる史料を載せています。</p>
        <p>
          <Link href="/sources" style={infoLink}>
            参考文献の一覧 →
          </Link>
        </p>
      </InfoSection>

      <InfoSection title="広告・アフィリエイトについて">
        <p>
          このサイトは、Google AdSenseによる広告と、Amazonアソシエイト・A8.netなどのアフィリエイトリンクを掲載しています。詳しくは
          <Link href="/privacy" style={infoLink}>
            プライバシーポリシー
          </Link>
          をご覧ください。
        </p>
      </InfoSection>

      <InfoSection title="お問い合わせ・誤りの報告">
        <p>内容の誤りのご指摘やご意見は、お問い合わせページからお送りください。</p>
        <p>
          <Link href="/contact" style={infoLink}>
            お問い合わせ・誤りの報告 →
          </Link>
        </p>
      </InfoSection>
    </InfoPage>
  );
}
