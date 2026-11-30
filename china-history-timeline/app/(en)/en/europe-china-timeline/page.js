import { SITE_NAME_EN, bilingualAlternates } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import * as data from "@/lib/comparison/europe";
import { ComparisonTimeline, comparisonFaq } from "@/components/ComparisonTimeline";
import { FeaturePage } from "@/components/en/EnFeature";

const title = "China and Europe: A Comparative Timeline of Dynasties and Ages";
const description =
  "Which age of European history lines up with each Chinese dynasty? The Qin ran alongside the Roman Republic, the Tang alongside Charlemagne, the Ming alongside the Renaissance. A quick-reference table, a single timeline in date order, and contemporaries compared.";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates(data.PATH, "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: `/en${data.PATH}`, image: { title: "China and Europe: A Comparative Timeline", seal: "欧" } }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: comparisonFaq(data, "en").map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Page() {
  return (
    <FeaturePage
      title="China and Europe: A Comparative Timeline"
      jaPath={data.PATH}
      intro="When Qin unified China, Europe was in the age of the Roman Republic; the Three Kingdoms ran alongside the Roman Empire, the Tang alongside the Early Middle Ages, and the Ming alongside the Renaissance and the Age of Discovery. This page matches each Chinese dynasty to Europe at the same time, then sets the events of both in a single line in date order."
      related={[
        { href: "/en/world-china-timeline", label: "China and the world" },
        { href: "/en/japan-china-timeline", label: "Japan and China" },
        { href: "/en/silk-road", label: "The Silk Road" },
      ]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <ComparisonTimeline data={data} lang="en" from={-2100} banded otherName={["ヨーロッパ", "Europe"]} />
    </FeaturePage>
  );
}
