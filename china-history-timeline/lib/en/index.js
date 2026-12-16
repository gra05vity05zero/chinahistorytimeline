// English edition data layer.
// lib/data.js stays the single source for years, slugs, categories and images;
// the files in lib/en/eras/ supply only the English text (name, description,
// event title/summary, heritage [name, description]) and are merged onto it here.
import { ERAS, stripRuby, personSlug, SITE_URL, getEraFigures, getEventPeople, getConnectedPeople, getPersonById } from "@/lib/data";
import { PERSON_DETAILS } from "@/lib/personDetails";
import { PEOPLE_EN, enPersonSlug } from "./people";
import { FEATURE_SLUGS, EXTRA_PAIRED } from "./features";
import ancient from "./eras/ancient";
import zhou from "./eras/zhou";
import qinhan from "./eras/qinhan";
import hanSanguo from "./eras/hanSanguo";
import jin from "./eras/jin";
import suitang from "./eras/suitang";
import wudaiSong from "./eras/wudaiSong";
import songYuan from "./eras/songYuan";
import mingQing from "./eras/mingQing";
import modern from "./eras/modern";

const EN_TEXT = { ...ancient, ...zhou, ...qinhan, ...hanSanguo, ...jin, ...suitang, ...wudaiSong, ...songYuan, ...mingQing, ...modern };

export { SITE_URL };
export const SITE_NAME_EN = "Chinese History Timeline";
export const SITE_DESCRIPTION_EN =
  "An illustrated timeline of Chinese history, from Neolithic cultures to the People’s Republic. Explore 24 eras and about 150 key events — dynasties, wars, culture and foreign relations — with the people, sites and treasures behind them.";

export const CATEGORY_LABEL_EN = {
  王朝: "Dynasty",
  戦争: "War & Conflict",
  文化: "Culture",
  対外: "Foreign Relations",
};

export const HERITAGE_LABEL_EN = {
  building: "Sites & Buildings",
  artifact: "Treasures & Artifacts",
  figure: "Key Figures",
};

// Image credits are written in Japanese in lib/data.js. Photo credits keep the
// photographer and licence; descriptive Japanese prefixes on public-domain
// images (source books, painters) are dropped.
export function translateCredit(credit) {
  if (!credit) return credit;
  const text = stripRuby(credit);
  const photo = text.match(/(写真|地図):\s*(.+)$/);
  const core = photo ? `${photo[1] === "地図" ? "Map" : "Photo"}: ${photo[2]}` : text.slice(text.indexOf("Wikimedia Commons"));
  return core
    .replace(/パブリックドメイン/g, "public domain")
    .replace(/陝西歴史博物館/g, "Shaanxi History Museum")
    .replace(/金上京歴史博物館/g, "Jin Shangjing History Museum")
    .replace(/(\d{3,4})年/g, "$1")
    .replace(/, 中国/g, ", China")
    .replace(/（/g, " (")
    .replace(/）/g, ")")
    .replace(/\s+/g, " ")
    .trim();
}

// Figures with a translated person page get bio/life and the English page URL (href, used by HeritageGrid).
const usedPeople = new Set();
function withPersonPage(eraId, h, item) {
  const jaSlug = personSlug(h.name);
  const key = `${eraId}/${jaSlug}`;
  const p = PEOPLE_EN[key];
  if (!p) return item;
  usedPeople.add(key);
  const jaLife = PERSON_DETAILS[key]?.life;
  if ((jaLife?.length || 0) !== (p.life?.length || 0)) {
    throw new Error(`English life rows (${p.life?.length || 0}) differ from lib/personDetails (${jaLife?.length || 0}): ${key}`);
  }
  if (!p.bio) throw new Error(`Missing English bio: ${key}`);
  const slug = p.slug || enPersonSlug(item.name);
  return {
    ...item,
    bio: p.bio,
    life: jaLife ? jaLife.map(([year, , approx], i) => [year, p.life[i], approx]) : null,
    slug,
    jaSlug,
    href: `/en/people/${eraId}/${slug}`,
  };
}

function mergeEra(era) {
  const t = EN_TEXT[era.id];
  if (!t) throw new Error(`Missing English translation for era: ${era.id}`);
  return {
    id: era.id,
    seal: stripRuby(era.seal),
    period: era.period,
    name: t.name,
    description: t.description,
    events: era.events.map((ev) => {
      const e = t.events[ev.slug];
      if (!e) throw new Error(`Missing English translation for event: ${ev.slug}`);
      if ((e.heritage?.length || 0) !== (ev.heritage?.length || 0)) {
        throw new Error(`English heritage count differs from lib/data.js for event: ${ev.slug}`);
      }
      const heritage = (ev.heritage || []).map((h, i) => {
        const pair = e.heritage?.[i];
        if (!pair) throw new Error(`Missing English heritage #${i} for event: ${ev.slug}`);
        const item = {
          type: h.type,
          name: pair[0],
          description: pair[1],
          imageUrl: h.imageUrl,
          objectPosition: h.objectPosition,
          credit: translateCredit(h.credit),
        };
        return h.type === "figure" && h.bio ? withPersonPage(era.id, h, item) : item;
      });
      return { year: ev.year, slug: ev.slug, category: ev.category, title: e.title, summary: e.summary, heritage };
    }),
  };
}

export const ERAS_EN = ERAS.map(mergeEra);

Object.keys(PEOPLE_EN).forEach((key) => {
  if (!usedPeople.has(key)) throw new Error(`English person entry matches no figure with a Japanese bio: ${key}`);
});

// ---- Person pages ----
const PEOPLE_BY_ERA = ERAS_EN.map((era) => {
  const people = [];
  const seen = new Set();
  era.events.forEach((ev) =>
    ev.heritage.forEach((h) => {
      if (!h.href || seen.has(h.slug)) return;
      seen.add(h.slug);
      people.push(h);
    })
  );
  return { era, people };
});

{
  const slugs = new Map();
  PEOPLE_BY_ERA.forEach(({ era, people }) =>
    people.forEach((p) => {
      const k = `${era.id}/${p.slug}`;
      if (slugs.has(k) && slugs.get(k) !== p.jaSlug) throw new Error(`Duplicate English person slug: ${k}`);
      slugs.set(k, p.jaSlug);
    })
  );
}

export function getPeopleByEraEn() {
  return PEOPLE_BY_ERA;
}

// { era, person } where person also carries the events it appears in (from getEraFiguresEn)
export function findPersonEn(eraId, slug) {
  const row = PEOPLE_BY_ERA.find((r) => r.era.id === eraId);
  if (!row) return null;
  const person = getEraFiguresEn(row.era).find((p) => p.slug === slug);
  return person ? { era: row.era, person } : null;
}

// Japanese person page (/people/eraId/<ja slug>) → English page path, or null
export function englishPersonPath(eraId, jaSlug) {
  const row = PEOPLE_BY_ERA.find((r) => r.era.id === eraId);
  const p = row?.people.find((x) => x.jaSlug === jaSlug);
  return p ? p.href : null;
}

const FLAT = ERAS_EN.flatMap((era) => era.events.map((event) => ({ event, era })));

export function findEraEn(id) {
  return ERAS_EN.find((e) => e.id === id) || null;
}

export function findEventEn(slug) {
  return FLAT.find((item) => item.event.slug === slug) || null;
}

export function getAdjacentEventsEn(slug) {
  const idx = FLAT.findIndex((item) => item.event.slug === slug);
  return { prev: idx > 0 ? FLAT[idx - 1] : null, next: idx >= 0 && idx < FLAT.length - 1 ? FLAT[idx + 1] : null };
}

// English figure items by person ID ("eraId/<Japanese person slug>", as in lib/data.js)
const EN_PERSON_BY_ID = new Map();
ERAS_EN.forEach((era) =>
  era.events.forEach((ev) =>
    ev.heritage.forEach((h) => {
      if (h.type === "figure" && h.jaSlug) EN_PERSON_BY_ID.set(`${era.id}/${h.jaSlug}`, { ...h, id: `${era.id}/${h.jaSlug}`, eraId: era.id });
    })
  )
);

// Event links in English: [{ slug, year, title }]. The person–event relation lives in lib/data.js (each event's people).
function eventsEn(events) {
  return events.map((ev) => ({ slug: ev.slug, year: ev.year, title: findEventEn(ev.slug)?.event.title ?? stripRuby(ev.title), eraId: ev.eraId }));
}

function personEn(jaPerson) {
  const en = EN_PERSON_BY_ID.get(jaPerson.id);
  return en ? { ...en, events: eventsEn(jaPerson.events) } : null;
}

// Key figures of an era (defined in that era's heritage), with all the events they are linked to (oldest first).
export function getEraFiguresEn(era) {
  const ja = ERAS.find((e) => e.id === era.id);
  return getEraFigures(ja).map(personEn).filter(Boolean);
}

// People involved in an event, by year of birth
export function getEventPeopleEn(slug) {
  return getEventPeople(slug).map(personEn).filter(Boolean);
}

// People who share events with this person, most shared events first: [{ person, shared }]
export function getConnectedPeopleEn(id) {
  return getConnectedPeople(id)
    .map(({ person, shared }) => ({ person: personEn(person), shared: eventsEn(shared) }))
    .filter((c) => c.person);
}

export function getPersonEnById(id) {
  const ja = getPersonById(id);
  return ja ? personEn(ja) : null;
}

// Candidates for linking person names in English text (lib/autoLinkPeople.js)
export function getPersonLinkCandidatesEn() {
  return Array.from(EN_PERSON_BY_ID.values()).map((p) => ({ id: p.id, eraId: p.eraId, name: p.name.replace(/\s*\(.*\)\s*$/, "").trim(), href: p.href }));
}

function ordinal(n) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

// "c. 2070 BC" stays as is; "AD 23" → "AD 23"; "4世紀 BC" → "4th century BC"; "12世紀" → "12th century";
// "630s" and "755-763" pass through ("755–763").
export function displayYearEn(year) {
  return String(year)
    .trim()
    .replace(/(\d+)世紀/, (_, n) => `${ordinal(Number(n))} century`)
    .replace(/^(\d+)-(\d+)$/, "$1–$2");
}

export function displayPeriodEn(period) {
  if (!period) return period;
  return String(period)
    .split(/\s+–\s+/)
    .map((part) => (part === "現在" ? "present" : displayYearEn(part)))
    .join(" – ");
}

// Era period for search titles: "618–907", "1600–1046 BC", "206 BC – AD 8", "AD 8–23", "1949–present".
export function periodForTitleEn(period) {
  if (!period) return "";
  const parts = String(period)
    .split(/\s+–\s+/)
    .map((part) => {
      const str = part.trim();
      if (str === "現在") return null;
      return {
        n: str.replace(/^c\.\s*/, "").replace(/\s*(BC|AD)$/, "").replace(/^AD\s*/, ""),
        bc: /\s*BC$/.test(str),
        approx: /^c\.\s*/.test(str),
      };
    });
  const [start, end] = parts;
  if (!start) return "";
  const c = (p) => (p.approx ? "c. " : "");
  if (!end) return `${c(start)}${start.n}–present`;
  if (start.bc && end.bc) return `${c(start)}${start.n}–${c(end)}${end.n} BC`;
  if (start.bc) return `${c(start)}${start.n} BC – AD ${end.n}`;
  // Early AD years read better with an explicit "AD" ("AD 8–23", "AD 25–220")
  const ad = Number(start.n) < 300 && Number(end.n) < 300 ? "AD " : "";
  return `${ad}${c(start)}${start.n}–${c(end)}${end.n}`;
}

// Put the era's years into its search title, just before the first colon:
// "The Tang Dynasty: From Founding to Fall" → "The Tang Dynasty (618–907): From Founding to Fall";
// "The Xin Dynasty (Wang Mang): …" → "The Xin Dynasty (Wang Mang, AD 8–23): …". Titles that already carry a year are left alone.
export function addPeriodToEraTitleEn(title, period) {
  const years = periodForTitleEn(period);
  if (!years || /\d{3,4}/.test(title)) return title;
  const i = title.indexOf(":");
  if (i < 0) return `${title} (${years})`;
  const head = title.slice(0, i);
  const tail = title.slice(i);
  if (head.endsWith(")")) return `${head.slice(0, -1)}, ${years})${tail}`;
  return `${head} (${years})${tail}`;
}

// Japanese path ⇄ English path for pages that exist in both languages.
const PAIRED = [
  /^\/$/,
  /^\/eras$/,
  /^\/people$/,
  /^\/eras\/[^/]+$/,
  /^\/events\/[^/]+$/,
  ...FEATURE_SLUGS.map((s) => new RegExp(`^/${s}$`)),
  ...EXTRA_PAIRED,
];

export function englishPathFor(jaPath) {
  return PAIRED.some((re) => re.test(jaPath)) ? (jaPath === "/" ? "/en" : `/en${jaPath}`) : null;
}

export function japanesePathFor(enPath) {
  const p = enPath.replace(/^\/en(?=\/|$)/, "") || "/";
  return PAIRED.some((re) => re.test(p)) ? p : null;
}

// alternates for generateMetadata: canonical + hreflang pair
export function bilingualAlternates(jaPath, lang) {
  const enPath = englishPathFor(jaPath);
  return {
    canonical: lang === "en" ? enPath : jaPath,
    languages: { ja: jaPath, en: enPath, "x-default": enPath || jaPath },
  };
}

// Japanese figure name (ruby stripped; exact, else prefix) in an era → its English heritage item ({ name, imageUrl, credit, href? }), or null.
// Heritage lists are index-aligned between lib/data.js and the English merge.
export function figureEnByJa(eraId, jaName) {
  const ja = ERAS.find((e) => e.id === eraId);
  const en = findEraEn(eraId);
  if (!ja || !en) return null;
  for (const match of [(n) => n === jaName, (n) => n.startsWith(jaName)]) {
    for (let i = 0; i < ja.events.length; i++) {
      const idx = (ja.events[i].heritage || []).findIndex((h) => h.type === "figure" && match(stripRuby(h.name)));
      if (idx >= 0) return en.events[i].heritage[idx] || null;
    }
  }
  return null;
}
