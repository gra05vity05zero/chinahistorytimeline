import { Suspense } from "react";
import { SITE_NAME, buildOpenGraph, buildTwitter } from "@/lib/data";
import { bilingualAlternates } from "@/lib/en";
import { CONTACT_EMAIL } from "@/lib/site";
import { InfoPage, InfoSection } from "@/components/InfoPage";
import ContactMail from "@/components/ContactMail";

const title = "お問い合わせ・誤りの報告";
const fullTitle = `${title} | ${SITE_NAME}`;
const description = "「中国五千年史」へのお問い合わせ・内容の誤りの報告はこちらから。メールで受け付けています。";
const PATH = "/contact";

export const metadata = {
  title: { absolute: fullTitle },
  description,
  alternates: bilingualAlternates(PATH, "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: PATH }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

export default function ContactPage() {
  return (
    <InfoPage title={title} path={PATH}>
      <p style={{ fontSize: 14, lineHeight: 1.9 }}>
        内容の誤りに気づいたら、ぜひお知らせください。年代・人名・出来事の説明などの誤りの報告を歓迎しています。ご意見やそのほかのお問い合わせも受け付けています。
      </p>

      <InfoSection title="メールで送る">
        <p>
          宛先：<strong style={{ wordBreak: "break-all" }}>{CONTACT_EMAIL}</strong>
        </p>
        <p>次の項目を書いていただけると、確認がスムーズです。</p>
        <ul className="flex flex-col gap-1" style={{ listStyle: "disc", paddingLeft: "1.4em" }}>
          <li>種別（誤りの報告・ご意見・その他）</li>
          <li>該当ページのURL</li>
          <li>内容（誤りの場合は、どこがどう違うか。根拠となる史料や文献があれば、その名前も）</li>
          <li>お名前（任意）</li>
        </ul>
        <Suspense fallback={null}>
          <ContactMail email={CONTACT_EMAIL} />
        </Suspense>
        <p style={{ fontSize: 12.5 }}>
          ボタンを押すと、お使いのメールソフトが開き、上の項目が入った下書きが作られます。いただいた報告は確認のうえ、必要に応じて記事を訂正します。
        </p>
      </InfoSection>
    </InfoPage>
  );
}
