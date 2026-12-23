import { SITE_NAME_EN, bilingualAlternates } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { buildSearchIndexEn } from "@/lib/en/searchIndex";
import SearchClient from "@/components/Search";
import { FeaturePage } from "@/components/en/EnFeature";

const title = "Search";
const description = "Search the Chinese history timeline by person, event or dynasty — the heroes of the Three Kingdoms, emperors, battles, buildings and more.";

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates("/search", "en"),
  // A search UI with no content of its own: not indexed, but links are followed
  robots: { index: false, follow: true },
  openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path: "/en/search" }),
  twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
};

export default function EnglishSearchPage() {
  const index = buildSearchIndexEn();
  return (
    <FeaturePage title="Search" jaPath="/search">
      <SearchClient index={index} lang="en" />
    </FeaturePage>
  );
}
