import { notFound } from "next/navigation";

export const metadata = {
  title: { absolute: "Page not found | Chinese History Timeline" },
  robots: { index: false, follow: true },
};

// Unknown /en/... URLs render the English 404 inside the English layout.
export default function EnglishCatchAll() {
  notFound();
}
