// English top page (/en). Same structure as the Japanese top page (components/HomePage.jsx): a guide to the whole site
// ("Chinese history made easy"). The full timeline of every era and event belongs to /en/timeline, so this page
// links to era pages and person pages only, never to event pages.
//
// Server component: the era data stays out of the client bundle.
import Link from "next/link";
import { COLORS } from "@/lib/constants";
import { ERAS_EN, displayPeriodEn, getEraFiguresEn } from "@/lib/en";
import { FEATURES_READY } from "@/lib/en/features";
import { formatNewsDateEn } from "@/lib/en/news";
import { EN_ARTICLE_CATEGORIES } from "@/lib/en/articles";
import LanguageSwitch from "@/components/en/LanguageSwitch";

const serif = "var(--font-serif), serif";
const cardStyle = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist, textUnderlineOffset: 3 };

// Popular articles: English feature pages with the most Search Console impressions over the 90 days to November 2026
const POPULAR_SLUGS = ["kingdom", "qin-fall", "idioms", "saiyuki", "dramas", "china-capitals"];
const FEATURE_BY_SLUG = new Map(FEATURES_READY.map((f) => [f.slug, f]));
const POPULAR_ARTICLES = POPULAR_SLUGS.map((s) => FEATURE_BY_SLUG.get(s)).filter(Boolean);

// One-line summaries for the "Browse by Era" cards (the era pages' leads are too long for a card)
const ERA_TAGLINES = {
  neolithic: "Farming and pottery cultures along the Yellow and Yangtze rivers",
  xia: "The first dynasty of tradition, said to be founded by Yu",
  shang: "The earliest attested dynasty, known from oracle bones",
  westernzhou: "Kings who ruled through the Mandate of Heaven and vassal states",
  chunqiu: "Zhou power fades and hegemons lead the feudal lords",
  zhanguo: "Seven great states fight for survival",
  qin: "Qin Shi Huang unifies China for the first time",
  westernhan: "Founded by Liu Bang, at its height under Emperor Wu",
  xin: "Wang Mang’s short-lived dynasty between the two Hans",
  easternhan: "The restored Han, when papermaking was improved",
  sanguo: "Wei, Shu and Wu divide the empire in three",
  westernjin: "The Sima clan reunites China, then falls apart",
  sixteenkingdoms: "Rival states in the north, the Eastern Jin in the south",
  nanbei: "Southern and Northern courts split China for 170 years",
  sui: "Reunification, the Grand Canal and the exams",
  tang: "A cosmopolitan empire centred on Chang’an",
  wudai: "Five short dynasties and ten kingdoms",
  northernsong: "Civil government and a flourishing economy and culture",
  southernsong: "The Song carries on from its new capital, Lin’an",
  yuan: "Kublai Khan’s Mongol dynasty rules all of China",
  ming: "Zhu Yuanzhang’s dynasty and Zheng He’s great voyages",
  qing: "The Manchu dynasty, China’s last imperial house",
  roc: "A young republic beset by warlords and war",
  prc: "Founded in 1949, transformed by reform and opening",
};

// People shown in "Browse by Person" ([era id, Japanese person slug]); anyone missing from the data is skipped
const FEATURED_PEOPLE = [
  ["chunqiu", "孔子"],
  ["qin", "始皇帝"],
  ["qin", "項羽"],
  ["westernhan", "劉邦"],
  ["sanguo", "曹操"],
  ["sanguo", "劉備"],
  ["sanguo", "諸葛亮"],
  ["tang", "唐太宗"],
  ["tang", "武則天"],
  ["tang", "楊貴妃"],
  ["ming", "朱元璋"],
  ["qing", "西太后"],
];

const EVENT_COUNT = ERAS_EN.reduce((n, era) => n + era.events.length, 0);
const ALL_PEOPLE = ERAS_EN.flatMap((era) => getEraFiguresEn(era).filter((p) => p.href).map((p) => ({ era, p })));

function firstSentence(text) {
  const m = text.match(/^(.+?[.!?])\s+(?=[A-Z“"])/);
  return m ? m[1] : text;
}

function featuredPeople() {
  return FEATURED_PEOPLE.map(([eraId, jaSlug]) => ALL_PEOPLE.find(({ era, p }) => era.id === eraId && p.jaSlug === jaSlug))
    .filter(Boolean)
    .map(({ era, p }) => ({ href: p.href, name: p.name.replace(/\s*\(.*?\)$/, ""), eraName: era.name, desc: firstSentence(p.description || "") }));
}

// Visitors arriving on an old anchor (/en#era-qin) are sent to the same era on the timeline page
const LEGACY_HASH_REDIRECT = `if(location.hash.indexOf("#era-")===0)location.replace("/en/timeline"+location.hash);`;

// All articles, titles only, in the same 7 categories as /en/topics (no blurbs)
function ArticleIndex() {
  return (
    <section aria-labelledby="all-articles" className="max-w-4xl mx-auto px-5 pt-12 pb-12">
      <SectionHeading id="all-articles">All Articles</SectionHeading>
      <div className="hp-index">
        {EN_ARTICLE_CATEGORIES.map((c) => (
          <div key={c.id}>
            <h3 className="hp-index-title">
              <Link href={`/en/topics#${c.id}`}>{c.title}</Link>
            </h3>
            <ul>
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link href="/en/topics" className="hp-all-articles">
          See all articles with descriptions<span aria-hidden> →</span>
        </Link>
      </div>
    </section>
  );
}

function SectionHeading({ id, children, sub }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <h2 id={id} style={{ fontFamily: serif, fontSize: 21, fontWeight: 900, color: COLORS.ink, letterSpacing: "0.01em", scrollMarginTop: 16, lineHeight: 1.3 }}>
        {children}
      </h2>
      {sub && <p style={{ fontSize: 13, lineHeight: 1.7, color: COLORS.inkSoft, marginTop: 4 }}>{sub}</p>}
    </div>
  );
}

function PurposeCards() {
  return (
    <section aria-labelledby="purpose" className="max-w-4xl mx-auto px-5 pt-10">
      <SectionHeading id="purpose">Find by Purpose</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {EN_ARTICLE_CATEGORIES.map((card) => (
          <Link key={card.id} href={`/en/topics#${card.id}`} className={card.id === "works" ? "hp-purpose hp-purpose-last" : "hp-purpose"}>
            <span aria-hidden="true" className="seal-char hp-purpose-seal" data-char={card.seal} />
            <div className="min-w-0 flex flex-col">
              <h3 className="hp-purpose-title">{card.title}</h3>
              <p className="hp-purpose-desc">{card.desc}</p>
              <p className="hp-purpose-more">
                See {card.links.length} articles<span aria-hidden> →</span>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function PopularArticles() {
  return (
    <section aria-labelledby="popular" className="max-w-4xl mx-auto px-5 pt-10">
      <SectionHeading id="popular">Popular Articles</SectionHeading>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {POPULAR_ARTICLES.map((a) => (
          <li key={a.slug}>
            <Link href={`/en/${a.slug}`} className="block h-full hover:shadow-md transition-shadow" style={{ ...cardStyle, padding: "12px 14px", borderLeft: `3px solid ${COLORS.vermilion}` }}>
              <span className="block" style={{ fontFamily: serif, fontSize: 15, fontWeight: 700, color: COLORS.ink, lineHeight: 1.4 }}>
                {a.title}
              </span>
              <span className="block" style={{ fontSize: 12.5, lineHeight: 1.6, color: COLORS.inkSoft, marginTop: 4 }}>
                {a.blurb}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function EraTiles() {
  return (
    <section aria-labelledby="eras" className="max-w-4xl mx-auto px-5 pt-12">
      <SectionHeading id="eras" sub="From the Neolithic to the People’s Republic. Pick an era to read how it unfolded, who shaped it and what happened.">
        Browse by Era
      </SectionHeading>
      <ol className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
        {ERAS_EN.map((era) => (
          <li key={era.id} className="min-w-0">
            <Link href={`/en/eras/${era.id}`} className="hp-tile">
              <span className="hp-tile-name">{era.name}</span>
              <span className="hp-tile-period">{displayPeriodEn(era.period)}</span>
              {ERA_TAGLINES[era.id] && <span className="hp-tile-desc" style={{ fontSize: 12.5, lineHeight: 1.5 }}>{ERA_TAGLINES[era.id]}</span>}
            </Link>
          </li>
        ))}
      </ol>
      <div className="mt-6 text-center">
        <Link href="/en/timeline" className="hp-cta">
          See all {ERAS_EN.length} eras and {EVENT_COUNT} events on the timeline<span aria-hidden>&nbsp;→</span>
        </Link>
      </div>
    </section>
  );
}

function PeopleTiles() {
  const people = featuredPeople();
  return (
    <section aria-labelledby="people" className="max-w-4xl mx-auto px-5 pt-12">
      <SectionHeading id="people" sub="The emperors, generals and thinkers who shaped Chinese history. Pick a name to read about their life and legacy.">
        Browse by Person
      </SectionHeading>
      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
        {people.map((person) => (
          <li key={person.href} className="min-w-0">
            <Link href={person.href} className="hp-tile">
              <span className="hp-tile-name">{person.name}</span>
              <span className="hp-tile-period">{person.eraName}</span>
              <span className="hp-tile-desc line-clamp-2" style={{ fontSize: 12.5, lineHeight: 1.5 }}>{person.desc}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 text-center">
        <Link href="/en/people" className="hp-all-articles">
          See all {ALL_PEOPLE.length} people<span aria-hidden> →</span>
        </Link>
      </div>
    </section>
  );
}

export default function EnHomePage({ latestNews = [] }) {
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <script dangerouslySetInnerHTML={{ __html: LEGACY_HASH_REDIRECT }} />
      {/* Hero (H1 and site search) */}
      <div className="relative max-w-4xl mx-auto px-5 pt-8 pb-2">
        <div className="absolute" style={{ top: 10, right: 16 }}>
          <LanguageSwitch lang="en" style={{ fontSize: 13 }} />
        </div>
        <div className="text-center">
          <div style={{ fontFamily: serif, fontSize: 12, letterSpacing: "0.3em", color: COLORS.vermilion }}>5,000 YEARS OF CHINA</div>
          <h1 style={{ fontFamily: serif, fontWeight: 900, color: COLORS.ink, marginTop: 6, lineHeight: 1.25 }}>
            <span className="block" style={{ fontSize: 32 }}>Chinese History Made Easy</span>
            <span className="sr-only">: </span>
            <span className="block" style={{ fontSize: 17, fontWeight: 700, marginTop: 4 }}>5,000 Years of Dynasties, People and Events</span>
          </h1>
          <p className="max-w-xl mx-auto" style={{ fontSize: 14, lineHeight: 1.7, color: COLORS.inkSoft, marginTop: 10 }}>
            Chinese history from the Neolithic to the present, explained clearly through its eras, dynasties, people and events.
          </p>
          <form action="/en/search" method="get" role="search" className="max-w-xl mx-auto flex" style={{ marginTop: 14 }}>
            <label htmlFor="home-search" className="sr-only">Search the site</label>
            <input
              id="home-search"
              type="search"
              name="q"
              placeholder="Search eras, people and events"
              className="flex-1 min-w-0 px-4 outline-none"
              style={{ height: 46, backgroundColor: "#fff", border: `1.5px solid ${COLORS.mist}`, borderRight: "none", fontSize: 15, color: COLORS.ink }}
            />
            <button
              type="submit"
              className="shrink-0"
              style={{ height: 46, padding: "0 18px", backgroundColor: COLORS.vermilion, color: "#fff", fontFamily: serif, fontSize: 14, fontWeight: 700 }}
            >
              Search
            </button>
          </form>
        </div>
        <div className="mt-6" style={{ border: `1.5px solid ${COLORS.gold}` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero.webp"
            width={1774}
            height={887}
            alt="Bronze vessels and terracotta warriors, mounted armies, the Great Wall, the Forbidden City, a pagoda, sailing ships on a great river and the skyline of modern Shanghai, painted as one continuous scroll with a dragon in the sky"
            fetchPriority="high"
            style={{ display: "block", width: "100%", height: "auto", aspectRatio: "5 / 2", objectFit: "cover", objectPosition: "50% 35%" }}
          />
        </div>
      </div>

      <PurposeCards />

      <EraTiles />

      <PeopleTiles />

      <PopularArticles />

      {/* Latest archaeology and history news (only while the newest item is within 60 days) */}
      {latestNews.length > 0 && (
        <section aria-labelledby="news" className="max-w-4xl mx-auto px-5 pt-12">
          <div className="flex items-baseline justify-between gap-3">
            <SectionHeading id="news">Latest Archaeology and History News</SectionHeading>
            <Link href="/en/news" style={{ ...linkStyle, fontSize: 12.5, whiteSpace: "nowrap" }}>
              All news →
            </Link>
          </div>
          <ul className="flex flex-col gap-2.5">
            {latestNews.map((item) => (
              <li key={item.id} style={{ ...cardStyle, padding: "12px 14px" }}>
                <div style={{ fontSize: 12, color: COLORS.goldText, fontFamily: serif }}>
                  <time dateTime={item.date}>{formatNewsDateEn(item.date)}</time>
                </div>
                <Link href={`/en/news#${item.id}`} className="block hover:underline" style={{ fontFamily: serif, fontSize: 14.5, fontWeight: 700, lineHeight: 1.5, color: COLORS.ink, marginTop: 2 }}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Every feature article, titles only, linked straight from the top page */}
      <ArticleIndex />
    </div>
  );
}
