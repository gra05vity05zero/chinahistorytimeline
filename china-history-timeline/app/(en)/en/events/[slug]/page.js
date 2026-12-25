import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { EnThemeLinks } from "@/components/en/EnMiscLinks";
import { notFound } from "next/navigation";
import { COLORS, CATEGORY_STYLE } from "@/lib/constants";
import { SealMark, HeritageGrid, InArticleAd, ArticleEndAd, BackToTimelineLink } from "@/components/Shared";
import {
  ERAS_EN,
  SITE_URL,
  SITE_NAME_EN,
  CATEGORY_LABEL_EN,
  HERITAGE_LABEL_EN,
  findEventEn,
  getAdjacentEventsEn,
  displayYearEn,
  bilingualAlternates,
  getEventPeopleEn,
  getPersonLinkCandidatesEn,
} from "@/lib/en";
import { RubyText } from "@/components/Ruby";
import { EventPeopleSection, firstSentence } from "@/components/PersonLinks";
import { createPersonLinkerEn, linkEventDetail } from "@/lib/autoLinkPeople";
import { buildOpenGraphEn, buildTwitterEn, leadSentencesEn } from "@/lib/en/seo";
import { EVENT_SEO_EN } from "@/lib/en/eventSeo";
import { getEventDetailEn } from "@/lib/en/eventDetails";
import EventArticle from "@/components/EventArticle";

const serif = { fontFamily: "var(--font-serif), serif" };

export function generateStaticParams() {
  return ERAS_EN.flatMap((era) => era.events.map((ev) => ({ slug: ev.slug })));
}

export function generateMetadata({ params }) {
  const found = findEventEn(params.slug);
  if (!found) return {};
  const { event, era } = found;
  const year = displayYearEn(event.year);
  // Search results cut titles at about 60 characters, so the era and the site name are
  // added only when the whole title still fits
  const [seoTitle, seoDescription] = EVENT_SEO_EN[event.slug] ?? [];
  const base = `${event.title} (${year})`;
  const withEra = `${base} – ${era.name}`;
  const title = seoTitle ?? (withEra.length <= 60 ? withEra : base);
  const withSite = `${title} | ${SITE_NAME_EN}`;
  const prefix = `${year}, ${era.name}. `;
  const description = seoDescription ?? `${prefix}${leadSentencesEn(event.summary, 158 - prefix.length)}`;
  const path = `/en/events/${event.slug}`;
  return {
    title: { absolute: withSite.length <= 65 ? withSite : title },
    description,
    alternates: bilingualAlternates(`/events/${event.slug}`, "en"),
    openGraph: buildOpenGraphEn({
      title: `${title} | ${SITE_NAME_EN}`,
      description,
      path,
      type: "article",
      image: { title: event.title, kicker: `${era.name} · ${year}`, seal: era.seal },
    }),
    twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
  };
}

function AdjacentLink({ item, label, align }) {
  if (!item) return <div />;
  return (
    <Link
      href={`/en/events/${item.event.slug}`}
      className="block px-4 py-3"
      style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", textAlign: align }}
    >
      <span style={{ display: "block", fontSize: 12, color: COLORS.inkSoft }}>
        {label} · {displayYearEn(item.event.year)}
      </span>
      <span style={{ ...serif, fontSize: 14, fontWeight: 700, color: COLORS.ink, lineHeight: 1.4 }}>{item.event.title}</span>
    </Link>
  );
}

export default function EnglishEventPage({ params }) {
  const found = findEventEn(params.slug);
  if (!found) notFound();
  const { event, era } = found;
  const { prev, next } = getAdjacentEventsEn(event.slug);
  const cat = CATEGORY_STYLE[event.category] || CATEGORY_STYLE["文化"];
  const year = displayYearEn(event.year);
  const detail = getEventDetailEn(event.slug);
  // People are shown together in "People Involved in This Event" (from each event's people in lib/data.js)
  const groups = ["building", "artifact"]
    .map((type) => ({ type, items: event.heritage.filter((h) => h.type === type) }))
    .filter((g) => g.items.length > 0);

  const peopleSection = (
    <EventPeopleSection
      heading="People Involved in This Event"
      people={getEventPeopleEn(event.slug).map((p) => ({
        href: p.href,
        name: p.name,
        summary: firstSentence(p.description, "en"),
        imageUrl: p.imageUrl,
      }))}
    />
  );
  // Link the first mention of each person in the text (display copy only; the data is not changed)
  const linker = createPersonLinkerEn({ candidates: getPersonLinkCandidatesEn(), eraId: era.id });
  const summary = linker.link(event.summary);
  const linkedDetail = detail ? linkEventDetail(detail, linker.link) : null;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${event.title} (${year})`,
    description: leadSentencesEn(event.summary),
    inLanguage: "en",
    articleSection: era.name,
    ...(detail && { datePublished: detail.publishedAt, dateModified: detail.updatedAt }),
    isPartOf: { "@type": "WebSite", name: SITE_NAME_EN, url: `${SITE_URL}/en` },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/en/events/${event.slug}` },
  };

  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      {detail?.faq?.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: detail.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            }),
          }}
        />
      )}
      <article className="max-w-2xl mx-auto px-6 py-8">
        <Breadcrumbs
          lang="en"
          items={[
            { name: "Home", href: "/en" },
            { name: "Chinese History Timeline", href: "/en/timeline" },
            { name: era.name, href: `/en/eras/${era.id}` },
            { name: event.title, href: `/en/events/${event.slug}` },
          ]}
        />
        <div className="mt-3">
          <BackToTimelineLink lang="en" eraId={era.id} label="See the events before and after on the timeline" />
        </div>

        <div className="flex items-center gap-3 mt-5">
          <SealMark char={era.seal} active />
          <div>
            <div style={{ ...serif, fontSize: 15, fontWeight: 700, color: cat.color }}>{year}</div>
            <div style={{ fontSize: 12, color: cat.color, letterSpacing: "0.08em", textTransform: "uppercase" }}>{CATEGORY_LABEL_EN[event.category]}</div>
          </div>
        </div>

        <h1 style={{ ...serif, fontSize: 28, fontWeight: 900, color: COLORS.ink, lineHeight: 1.3, marginTop: 14 }}>{event.title}</h1>

        <p style={{ fontSize: 16, lineHeight: 1.9, color: COLORS.ink, marginTop: 16 }}>
          <RubyText text={summary} />
        </p>

        <InArticleAd lang="en" />

        {linkedDetail ? <EventArticle detail={linkedDetail} lang="en" peopleSection={peopleSection} /> : peopleSection}

        {groups.map((g) => (
          <section key={g.type} className="mt-8">
            <h2 style={{ ...serif, fontSize: 17, fontWeight: 700, color: COLORS.ink, marginBottom: 10, paddingBottom: 5, borderBottom: `1.5px solid ${COLORS.gold}` }}>
              {HERITAGE_LABEL_EN[g.type]}
            </h2>
            <HeritageGrid items={g.items} />
          </section>
        ))}

        <nav className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3" aria-label="Previous and next events">
          <AdjacentLink item={prev} label="← Previous" align="left" />
          <AdjacentLink item={next} label="Next →" align="right" />
        </nav>

        <ArticleEndAd lang="en" />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <EnThemeLinks />
        </div>

        <div className="mt-8 pt-5 flex flex-wrap gap-x-6 gap-y-2" style={{ borderTop: `1px solid ${COLORS.mist}`, fontSize: 13 }}>
          <Link href={`/en/eras/${era.id}`} style={{ color: COLORS.vermilion }}>More from the {era.name} era →</Link>
          <Link href={`/events/${event.slug}`} hrefLang="ja" lang="ja" style={{ color: COLORS.inkSoft }}>
            この出来事を日本語で読む
          </Link>
        </div>
      </article>
    </div>
  );
}
