import { SITE_NAME_EN } from "./index";

// English counterpart of buildOpenGraph (lib/constants.js). OG images come from
// the /og route with l=en so the English site name is drawn.
export function buildOgImageUrlEn({ title, subtitle, kicker, seal }) {
  const params = new URLSearchParams({ t: title, l: "en" });
  if (subtitle) params.set("s", subtitle);
  if (kicker) params.set("k", kicker);
  if (seal) params.set("m", seal);
  return `/og?${params.toString()}`;
}

export function buildOpenGraphEn({ title, description, path, type = "website", image = {} }) {
  const url = buildOgImageUrlEn({ title: image.title ?? title, ...image });
  return {
    type,
    locale: "en_US",
    alternateLocale: ["ja_JP"],
    url: path,
    siteName: SITE_NAME_EN,
    title,
    description,
    images: [{ url, width: 1200, height: 630, alt: title }],
  };
}

export function buildTwitterEn({ title, description }) {
  return { card: "summary_large_image", title, description };
}

// Cut the summary at a sentence boundary for meta descriptions (about 155 characters).
// When whole sentences would leave it shorter than minLength (e.g. a short first
// sentence such as "Late Ming eunuch." followed by a long one), the next sentence is
// cut at a word boundary and ended with "…", so search results still get a real summary.
export function leadSentencesEn(text, maxLength = 155, minLength = 70) {
  // A sentence may end with a closing quote (“…come again.”); every piece keeps its trailing space
  const sentences = text.split(/(?<=[.!?][”’")]*\s+)(?=[A-Z“‘"(])/);
  let lead = "";
  let i = 0;
  for (; i < sentences.length; i++) {
    if ((lead + sentences[i]).length > maxLength) break;
    lead += sentences[i];
  }
  if (lead.trim().length >= minLength || i >= sentences.length) return lead.trim();
  const rest = sentences.slice(i).join("").slice(0, maxLength - 1 - lead.length);
  const space = rest.lastIndexOf(" ");
  const cut = (space > 0 ? rest.slice(0, space) : rest).replace(/[\s,;:—–-]+$/, "");
  return `${lead}${cut}…`.trim();
}
