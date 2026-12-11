import EnHomePage from "@/components/en/EnHomePage";
import { bilingualAlternates } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { getFreshNewsEn } from "@/lib/en/news";

// The top page is the guide to the whole site; "Chinese History Timeline" as a search term belongs to /en/timeline.
// The trailing brand is the site name, which happens to contain "Timeline".
const title = "Chinese History Made Easy | Dynasties, People and Events | Chinese History Timeline";
const description =
  "Learn Chinese history from the Neolithic to today through its dynasties, people and events. A guide to all 24 eras, a who’s who of Chinese history, battles, idioms and the history behind Chinese dramas, organised by what you want to explore.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: bilingualAlternates("/", "en"),
  openGraph: buildOpenGraphEn({
    title,
    description,
    path: "/en",
    image: { title: "Chinese History Made Easy", subtitle: "5,000 years of dynasties, people and events", seal: "史" },
  }),
  twitter: buildTwitterEn({ title, description }),
};

// Rebuilt daily so the news block disappears on its own once the newest item is 60 days old.
export const revalidate = 86400;

export default function EnglishHomePage() {
  return <EnHomePage latestNews={getFreshNewsEn(3, 60)} />;
}
