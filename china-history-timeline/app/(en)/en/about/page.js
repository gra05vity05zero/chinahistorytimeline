import Link from "next/link";
import { SITE_NAME_EN, bilingualAlternates } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { OPERATOR_NAME, OPERATOR_INTRO_EN, AI_USAGE_NOTE_EN } from "@/lib/site";
import { InfoPage, InfoSection, infoLink } from "@/components/InfoPage";

const title = "About This Site";
const fullTitle = `${title} | ${SITE_NAME_EN}`;
const description = `${SITE_NAME_EN} follows Chinese history dynasty by dynasty, from the Neolithic to the People’s Republic. About the site, who runs it, our editorial policy, references, advertising and how to contact us.`;
const PATH = "/en/about";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/about", "en"),
  openGraph: buildOpenGraphEn({ title: fullTitle, description, path: PATH }),
  twitter: buildTwitterEn({ title: fullTitle, description }),
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_URL}${PATH}`,
    url: `${SITE_URL}${PATH}`,
    name: fullTitle,
    description,
    inLanguage: "en",
    about: { "@id": `${SITE_URL}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: SITE_NAME_EN,
    url: SITE_URL,
    founder: { "@type": "Person", name: OPERATOR_NAME },
  },
];

export default function EnglishAboutPage() {
  return (
    <InfoPage title={title} path={PATH} lang="en" jsonLd={jsonLd}>
      <InfoSection title="About this site">
        <p>
          {SITE_NAME_EN} is a timeline of Chinese history, divided by dynasty, that you can follow by scrolling — from the Neolithic cultures to the People’s Republic of China.
        </p>
        <p>
          Each event has its own page covering its background and consequences, along with related buildings, historic sites and people, and the films, games and books connected with it. Feature pages look at themes that cut across the eras, from the Great Wall and the Silk Road to battle maps, historical dramas and the history behind popular manga and games.
        </p>
        <p>We made this site because history feels closer when you meet it not only in textbooks but through films, games and the buildings that still stand today.</p>
        <p>
          The site was first written in Japanese, and this English edition translates its timeline, event articles, people and feature pages. Some pages written mainly for Japanese readers — such as Japanese wordplay for memorizing dates — have been adapted rather than translated word for word.
        </p>
      </InfoSection>

      <InfoSection title="Who runs this site">
        <p>
          Operator: <strong>{OPERATOR_NAME}</strong>
        </p>
        {OPERATOR_INTRO_EN.length > 0 && <p>{OPERATOR_INTRO_EN.join(" ")}</p>}
      </InfoSection>

      <InfoSection title="Editorial policy">
        <ul className="flex flex-col gap-1.5" style={{ listStyle: "disc", paddingLeft: "1.4em" }}>
          <li>We write from the official histories and other historical sources and from archaeology, and keep what novels, dramas and games portray apart from history as “fiction”.</li>
          <li>Where it matters whether something is history, disputed, tradition or fiction, we mark it with a label.</li>
          <li>We change the “updated” date only after a substantial revision, and check and correct errors that readers report.</li>
        </ul>
        <p>
          <Link href="/en/editorial-policy" style={infoLink}>
            Read the full editorial policy →
          </Link>
        </p>
      </InfoSection>

      {AI_USAGE_NOTE_EN && (
        <InfoSection title="How the content is made">
          <p>{AI_USAGE_NOTE_EN}</p>
        </InfoSection>
      )}

      <InfoSection title="Main references">
        <p>The historical sources (such as the official dynastic histories) that our pages are based on are collected on the references page.</p>
        <p>
          <Link href="/en/sources" style={infoLink}>
            See the references →
          </Link>
        </p>
      </InfoSection>

      <InfoSection title="Advertising and affiliate links">
        <p>
          This site shows ads served by Google AdSense and contains affiliate links, including Amazon Associates and A8.net. For details, see our{" "}
          <Link href="/en/privacy" style={infoLink}>
            privacy policy
          </Link>
          .
        </p>
      </InfoSection>

      <InfoSection title="Contact and error reports">
        <p>To point out an error or send us feedback, please use the contact page.</p>
        <p>
          <Link href="/en/contact" style={infoLink}>
            Contact us / report an error →
          </Link>
        </p>
      </InfoSection>
    </InfoPage>
  );
}
