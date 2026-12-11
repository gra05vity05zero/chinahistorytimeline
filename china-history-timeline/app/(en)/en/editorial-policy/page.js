import Link from "next/link";
import { SITE_NAME_EN, bilingualAlternates } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { SITE_URL, COLORS } from "@/lib/constants";
import { AI_USAGE_NOTE_EN, authorship } from "@/lib/site";
import { InfoPage, InfoSection, infoLink } from "@/components/InfoPage";
import { SOURCE_LABELS, SourceLabel } from "@/components/SourceLabel";

const title = "Editorial Policy";
const fullTitle = `${title} | ${SITE_NAME_EN}`;
const description = `The editorial policy of ${SITE_NAME_EN}: how we use historical sources, how we label history, disputed points, tradition and fiction, how we write dates and names, where our images come from, and how we update and correct pages.`;
const PATH = "/en/editorial-policy";

export const metadata = {
  title: { absolute: fullTitle },
  description,
  alternates: bilingualAlternates("/editorial-policy", "en"),
  openGraph: buildOpenGraphEn({ title: fullTitle, description, path: PATH }),
  twitter: buildTwitterEn({ title: fullTitle, description }),
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${PATH}`,
    url: `${SITE_URL}${PATH}`,
    name: fullTitle,
    description,
    inLanguage: "en",
    ...authorship(null, "en"),
  },
];

const cell = { padding: "8px 10px", borderBottom: "1px solid #E4DBC4", verticalAlign: "top", textAlign: "left" };

export default function EnglishEditorialPolicyPage() {
  return (
    <InfoPage title={title} path={PATH} lang="en" jsonLd={jsonLd}>
      <p style={{ fontSize: 14, lineHeight: 1.9, color: COLORS.inkSoft }}>These are the rules we follow when writing for {SITE_NAME_EN}.</p>

      <InfoSection title="How we use sources">
        <p>
          Our articles are based on the official dynastic histories and other historical sources, and on the results of archaeological excavation and research. What novels such as <i>Romance of the Three Kingdoms</i>, dramas and games portray is treated as fiction and kept apart from history.
        </p>
        <p>
          The main sources for each page are listed under “References” at the end of the page and on our{" "}
          <Link href="/en/sources" style={infoLink}>
            references page
          </Link>
          .
        </p>
      </InfoSection>

      <InfoSection title="History, tradition and fiction" id="labels">
        <p>Where it matters, we mark passages with the following labels. The labels are told apart by their text, not only by colour.</p>
        <div className="overflow-x-auto" style={{ border: "1px solid #DCD3B8" }}>
          <table className="w-full" style={{ borderCollapse: "collapse", fontSize: 13.5, lineHeight: 1.75, backgroundColor: "#fff" }}>
            <thead>
              <tr style={{ backgroundColor: "#F0E8D2" }}>
                <th scope="col" style={{ ...cell, whiteSpace: "nowrap" }}>Label</th>
                <th scope="col" style={cell}>Meaning</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(SOURCE_LABELS).map(([kind, def]) => (
                <tr key={kind}>
                  <th scope="row" style={{ ...cell, whiteSpace: "nowrap" }}>
                    <SourceLabel kind={kind} lang="en" />
                  </th>
                  <td style={{ ...cell, color: COLORS.inkSoft }}>{def.defEn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>We are adding the labels page by page.</p>
      </InfoSection>

      <InfoSection title="Dates">
        <p>
          Years before the Common Era are written “221 BC”. Where the date is uncertain, we say “c.” or note that accounts differ. The dates of each dynasty follow the key facts on its era page.
        </p>
      </InfoSection>

      <InfoSection title="Names of people and places">
        <p>The Japanese edition uses the readings common in Japan, with furigana. The English edition gives names in pinyin.</p>
      </InfoSection>

      <InfoSection title="Images">
        <p>
          We mainly use public-domain images from Wikimedia Commons and give the holding institution or source in the caption. Portraits painted in later centuries are marked as such.
        </p>
      </InfoSection>

      <InfoSection title="Updates and corrections">
        <p>
          We change a page’s “updated” date only when we revise it substantially, not for small fixes such as typos. If you notice an error, please{" "}
          <Link href="/en/contact" style={infoLink}>
            report it
          </Link>
          ; we will check it and correct the page.
        </p>
      </InfoSection>

      {AI_USAGE_NOTE_EN && (
        <InfoSection title="Use of AI">
          <p>{AI_USAGE_NOTE_EN}</p>
        </InfoSection>
      )}
    </InfoPage>
  );
}
