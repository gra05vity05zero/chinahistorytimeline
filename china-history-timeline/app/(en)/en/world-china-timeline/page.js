import { SITE_NAME_EN, bilingualAlternates } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import * as data from "@/lib/comparison/world";
import { ComparisonTimeline, comparisonFaq } from "@/components/ComparisonTimeline";
import { FeaturePage } from "@/components/en/EnFeature";

const title = "China and the World: A Comparative Timeline by Dynasty";
const description =
  "What was happening in Japan, India, the Islamic world, Europe and the Americas during each Chinese dynasty? A five-region quick-reference table plus a single timeline of Chinese and world events in date order.";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates(data.PATH, "en"),
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: `/en${data.PATH}`, image: { title: "China and the World: A Comparative Timeline", seal: "世" } }),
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
      title="China and the World: A Comparative Timeline"
      jaPath={data.PATH}
      intro="While the Qin unified China, the Mauryas ruled India; the Tang ran alongside the Umayyad and Abbasid caliphates; and the Aztecs and Incas flourished during the Ming. This page matches each Chinese dynasty to five regions of the world, then sets Chinese and world events in a single line in date order."
      related={[
        { href: "/en/europe-china-timeline", label: "China and Europe" },
        { href: "/en/japan-china-timeline", label: "Japan and China" },
        { href: "/en/printable-timeline", label: "Printable timeline" },
      ]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <ComparisonTimeline data={data} lang="en" from={-5000} otherName={["世界", "The world"]} />
    </FeaturePage>
  );
}
