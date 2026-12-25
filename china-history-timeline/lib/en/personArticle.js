// Builds the article part of an English person page (/en/people/[eraId]/[slug]), the counterpart of
// buildArticle / buildPeopleSections on the Japanese page. The structure is described in docs/person-page-design.md.
//
// English text comes from lib/en/personDetails (lead, profile, sections, verdict, faq, relations, otherPeople).
// Links, images, reign years, related articles and the order of connected figures come from the Japanese data
// (lib/personDetails), so people whose English text has not been written yet still get those parts.
import { deathRowIndex, PERSON_DETAILS } from "@/lib/personDetails";
import { PERSON_DATES } from "@/lib/personDates";
import { ERAS, stripRuby } from "@/lib/data";
import { formatLifeYearEn } from "./people";
import { PERSON_DETAILS_EN } from "./personDetails";
import { FEATURES_READY } from "./features";
import { englishPathFor, englishPersonPath, findEraEn, findEventEn, getConnectedPeopleEn, getPersonEnById } from "./index";

const EN_LAUNCH = "2026-11-16"; // the first English person pages

const REIGN_LABEL_EN = {
  王: "King",
  斉の君主: "Ruler of Qi",
  晋の君主: "Ruler of Jin",
  秦王: "King of Qin",
  皇帝: "Emperor",
  臨朝称制: "Ruled as empress dowager",
  呉王: "King of Wu",
  漢王: "King of Han",
  趙王: "King of Zhao",
  大ハン: "Great Khan",
  臨時大総統: "Provisional President",
  大総統: "President",
  党主席: "Party Chairman",
  国家主席: "State Chairman (President)",
  国務院総理: "Premier",
  党総書記: "Party General Secretary",
  清の皇帝: "Emperor of Qing",
  満洲国の皇帝: "Emperor of Manchukuo",
  後金のハン: "Khan of Later Jin",
};

// Name without the bracketed alternative: "Qin Shi Huang (Ying Zheng)" → "Qin Shi Huang"
export const shortName = (name) => name.replace(/\s*\(.*\)\s*$/, "");

const yearRow = (row) => formatLifeYearEn(row[0], row[2] === "頃");

export function personDatesEn(id) {
  const ja = PERSON_DATES[id];
  const publishedAt = ja && ja.publishedAt > EN_LAUNCH ? ja.publishedAt : EN_LAUNCH;
  return { publishedAt, updatedAt: PERSON_DETAILS_EN[id]?.updatedAt ?? publishedAt };
}

// Japanese link → English link with an English label, or null when there is no English page
function linkEn({ href }) {
  const [path] = href.split("#");
  const person = decodeURIComponent(path).match(/^\/people\/([^/]+)\/([^/]+)$/);
  if (person) {
    const to = englishPersonPath(person[1], person[2]);
    return to ? { href: to, label: shortName(getPersonEnById(`${person[1]}/${person[2]}`).name) } : null;
  }
  const to = englishPathFor(path);
  if (!to) return null;
  const event = path.match(/^\/events\/(.+)$/);
  if (event) {
    const found = findEventEn(event[1]);
    return found ? { href: to, label: found.event.title } : null;
  }
  const era = path.match(/^\/eras\/(.+)$/);
  if (era) return { href: to, label: `${findEraEn(era[1]).name}: overview and timeline` };
  const feature = FEATURES_READY.find((f) => `/${f.slug}` === path);
  return feature ? { href: to, label: feature.title } : null;
}

const linksEn = (links = []) => {
  const seen = new Set();
  return links.map(linkEn).filter((l) => l && !seen.has(l.href) && seen.add(l.href));
};

// Heritage lists are index-aligned between lib/data.js and the English merge
function heritageEn(eraId, key) {
  const ja = ERAS.find((e) => e.id === eraId);
  for (let i = 0; i < ja.events.length; i++) {
    const idx = (ja.events[i].heritage || []).findIndex((h) => stripRuby(h.name).includes(key));
    if (idx >= 0) return findEraEn(eraId).events[i].heritage[idx];
  }
  throw new Error(`English heritage not found: ${eraId} ${key}`);
}

// link: linker from createPersonLinkerEn. Text is passed through it in display order.
export function buildPersonArticleEn(person, link) {
  const { id } = person;
  const eraId = id.slice(0, id.indexOf("/"));
  const ja = PERSON_DETAILS[id] || {};
  const en = PERSON_DETAILS_EN[id];
  const life = person.life || [];
  const deathRow = life[deathRowIndex(id)];
  const span = life.length && life[0][0] === null && !deathRow ? "Dates unknown" : life.length ? `${yearRow(life[0])} – ${deathRow ? yearRow(deathRow) : "unknown"}` : null;
  const reign = (ja.reign || []).map(([label, from, to]) => {
    const name = REIGN_LABEL_EN[stripRuby(label)];
    if (!name) throw new Error(`Add an English reign label to lib/en/personArticle.js: ${label}`);
    return `${name} ${formatLifeYearEn(from)} – ${formatLifeYearEn(to)}`;
  });
  const paras = (text) => text.split("\n\n").map(link);

  const lead = link(en?.lead ?? person.description);
  const bio = en ? [] : paras(person.bio);
  const sections = (en?.sections || []).map((s) => {
    const src = ja.sections.find((x) => x.id === s.id);
    return { id: s.id, heading: s.heading, paragraphs: paras(s.body), links: linksEn(src.links), heritage: (src.heritage || []).map((k) => heritageEn(eraId, k)) };
  });
  const verdict = en?.verdict ? { heading: en.verdict.heading, paragraphs: paras(en.verdict.body) } : null;
  const faq = (en?.faq || []).map(({ q, a }) => ({ q, a: link(a) }));
  return {
    headline: [span, ...reign].filter(Boolean).join(" · "),
    lead,
    profile: en?.profile || [],
    bio,
    sections,
    verdict,
    faq,
    related: linksEn(ja.related),
  };
}

const firstSentence = (text) => text.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? text;

// "Closely Connected Figures" (up to 12): the people picked on the Japanese page first, in that order,
// then the rest by number of shared events. Figures without a page of their own follow as cards without a link.
export function buildClosePeopleEn(person, link) {
  const en = PERSON_DETAILS_EN[person.id];
  const connected = getConnectedPeopleEn(person.id);
  const pinnedIds = Object.keys(en?.relations ?? PERSON_DETAILS[person.id]?.relations ?? {});
  const pinned = pinnedIds.map((id) => connected.find((c) => c.person.id === id) ?? { person: getPersonEnById(id), shared: [] }).filter((c) => c.person);
  const close = [...pinned, ...connected.filter((c) => !pinnedIds.includes(c.person.id))].slice(0, 12);
  const note = ({ person: p, shared }) =>
    en?.relations?.[p.id] ??
    (shared.length ? `Shared events: ${shared[0].title}${shared.length > 1 ? ` and ${shared.length - 1} more` : ""}` : firstSentence(p.description));
  return {
    ids: new Set(close.map((c) => c.person.id)),
    cards: [
      ...close.map((c) => ({ href: c.person.href, name: c.person.name, imageUrl: c.person.imageUrl, note: note(c) })),
      ...(en?.otherPeople || []).map((p) => ({ name: p.name, role: p.role, note: link(p.text) })),
    ],
  };
}
