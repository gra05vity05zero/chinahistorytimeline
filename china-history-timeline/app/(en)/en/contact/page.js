import { Suspense } from "react";
import { SITE_NAME_EN, bilingualAlternates } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { CONTACT_EMAIL } from "@/lib/site";
import { InfoPage, InfoSection } from "@/components/InfoPage";
import ContactMail from "@/components/ContactMail";

const title = "Contact and Error Reports";
const fullTitle = `${title} | ${SITE_NAME_EN}`;
const description = `How to contact ${SITE_NAME_EN} or report an error in our content. We take messages by email.`;
const PATH = "/en/contact";

export const metadata = {
  title: { absolute: fullTitle },
  description,
  alternates: bilingualAlternates("/contact", "en"),
  openGraph: buildOpenGraphEn({ title: fullTitle, description, path: PATH }),
  twitter: buildTwitterEn({ title: fullTitle, description }),
};

export default function EnglishContactPage() {
  return (
    <InfoPage title={title} path={PATH} lang="en">
      <p style={{ fontSize: 14, lineHeight: 1.9 }}>
        If you notice an error, please tell us — reports of mistakes in dates, names or descriptions of events are very welcome. We also welcome feedback and other questions.
      </p>

      <InfoSection title="Send us an email">
        <p>
          Address: <strong style={{ wordBreak: "break-all" }}>{CONTACT_EMAIL}</strong>
        </p>
        <p>It helps if you include:</p>
        <ul className="flex flex-col gap-1" style={{ listStyle: "disc", paddingLeft: "1.4em" }}>
          <li>The type of message (error report, feedback or other)</li>
          <li>The URL of the page</li>
          <li>The details (for an error, what is wrong and, if you have one, the source or book that shows it)</li>
          <li>Your name (optional)</li>
        </ul>
        <Suspense fallback={null}>
          <ContactMail email={CONTACT_EMAIL} lang="en" />
        </Suspense>
        <p style={{ fontSize: 12.5 }}>The button opens your email app with a draft containing these items. We check every report and correct the page where needed.</p>
      </InfoSection>
    </InfoPage>
  );
}
