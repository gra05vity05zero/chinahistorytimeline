import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { EnThemeLinks } from "@/components/en/EnMiscLinks";
import { notFound } from "next/navigation";
import { COLORS } from "@/lib/constants";
import { SealMark, HeritageThumb, HeritageGrid, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { SITE_URL, SITE_NAME_EN, getPeopleByEraEn, findPersonEn, displayYearEn, displayPeriodEn, getPersonLinkCandidatesEn } from "@/lib/en";
import { ClosePeopleSection, NameLinksSection } from "@/components/PersonLinks";
import { formatLifeYearEn } from "@/lib/en/people";
import { deathRowIndex, lifeAge } from "@/lib/personDetails";
import { buildOpenGraphEn, buildTwitterEn, leadSentencesEn } from "@/lib/en/seo";
import { PERSON_SEO_TITLES_EN } from "@/lib/en/personSeoTitles";
import { PERSON_DETAILS_EN } from "@/lib/en/personDetails";
import { buildClosePeopleEn, buildPersonArticleEn, personDatesEn, shortName } from "@/lib/en/personArticle";
import { createPersonLinkerEn } from "@/lib/autoLinkPeople";
import { ERAS } from "@/lib/data";
import { authorship } from "@/lib/site";
import { PublishedDates, ContentEndMatter } from "@/components/TrustBlocks";
import { RubyText } from "@/components/Ruby";

const serif = { fontFamily: "var(--font-serif), serif" };
const h2 = { ...serif, fontSize: 17, fontWeight: 700, color: COLORS.ink, marginBottom: 12, paddingBottom: 5, borderBottom: `1.5px solid ${COLORS.gold}` };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist, textUnderlineOffset: 3 };
const cardStyle = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };

// RubyText also draws the links that the person linker puts into the text
function Paragraphs({ items }) {
  return items.map((para, i) => (
    <p key={i} style={{ fontSize: 15, lineHeight: 1.85, color: COLORS.ink, marginTop: i > 0 ? 14 : 0 }}>
      <RubyText text={para} />
    </p>
  ));
}

// Year for structured data; BC years are astronomical (259 BC → -0258)
function isoYear(year) {
  const y = year < 0 ? year + 1 : year;
  return `${y < 0 ? "-" : ""}${String(Math.abs(y)).padStart(4, "0")}`;
}

export function generateStaticParams() {
  return getPeopleByEraEn().flatMap(({ era, people }) => people.map((p) => ({ eraId: era.id, slug: p.slug })));
}

function personTitleEn(era, person) {
  // Two people romanize to the same name (Lu Xun the Wu general, Lu Xun the writer): add the era so their titles differ.
  const sameName = getPeopleByEraEn().flatMap(({ people }) => people).filter((p) => p.name === person.name).length;
  const label = sameName > 1 ? `${person.name} (${era.name})` : person.name;
  return PERSON_SEO_TITLES_EN[`${era.id}/${person.slug}`] ?? `${label}: Life and Achievements`;
}

export function generateMetadata({ params }) {
  const found = findPersonEn(params.eraId, params.slug);
  if (!found) return {};
  const { era, person } = found;
  const title = personTitleEn(era, person);
  const description = leadSentencesEn(PERSON_DETAILS_EN[person.id]?.lead ?? `${person.description} ${person.bio.split("\n\n")[0]}`, 155, 110);
  const jaPath = `/people/${era.id}/${person.jaSlug}`;
  return {
    title,
    description,
    alternates: { canonical: person.href, languages: { ja: jaPath, en: person.href, "x-default": person.href } },
    openGraph: buildOpenGraphEn({
      title: `${title} | ${SITE_NAME_EN}`,
      description,
      path: person.href,
      type: "article",
      image: { title: person.name, subtitle: "Life and Achievements", kicker: era.name, seal: era.seal },
    }),
    twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
  };
}

function buildLifeRows({ id, life }) {
  if (!life) return [];
  const born = life[0][0];
  const deathIndex = deathRowIndex(id);
  return life.map(([year, text, approx], i) => ({
    year: formatLifeYearEn(year, approx === "頃"),
    age: i === 0 ? (born === null ? null : 0) : lifeAge(born, year),
    text,
    kind: i === 0 ? (born === null ? null : "birth") : i === deathIndex ? "death" : null,
  }));
}

export default function EnglishPersonPage({ params }) {
  const found = findPersonEn(params.eraId, params.slug);
  if (!found) notFound();
  const { era, person } = found;
  const lifeRows = buildLifeRows(person);
  const showAge = lifeRows.some((r) => r.age !== null);
  const details = PERSON_DETAILS_EN[person.id];
  const dates = personDatesEn(person.id);
  const link = createPersonLinkerEn({ candidates: getPersonLinkCandidatesEn(), eraId: era.id, excludeIds: [person.id] }).link;
  const article = buildPersonArticleEn(person, link);
  const close = buildClosePeopleEn(person, link);
  const others = getPeopleByEraEn()
    .find((r) => r.era.id === era.id)
    .people.filter((p) => p.slug !== person.slug && !close.ids.has(`${era.id}/${p.jaSlug}`));
  const jaPath = `/people/${era.id}/${encodeURIComponent(person.jaSlug)}`;
  const toc = article.sections.length
    ? [
        ...(lifeRows.length ? [["timeline", "Timeline"]] : []),
        ...article.sections.map((s) => [s.id, s.heading]),
        ...(article.verdict ? [["assessment", article.verdict.heading]] : []),
        ...(article.faq.length ? [["faq", "Frequently asked questions"]] : []),
      ]
    : [];

  const life = person.life || [];
  const born = life[0];
  const died = life[deathRowIndex(person.id)];
  const personEntity = {
    "@type": "Person",
    name: person.name,
    ...(details?.aliases ? { alternateName: details.aliases } : {}),
    description: person.description,
    ...(born && born[0] !== null && !born[2] ? { birthDate: isoYear(born[0]) } : {}),
    ...(died && !died[2] ? { deathDate: isoYear(died[0]) } : {}),
    ...(person.imageUrl ? { image: person.imageUrl } : {}),
  };
  const pageUrl = `${SITE_URL}${person.href}`;
  const jsonLd = [
    { "@context": "https://schema.org", ...personEntity, mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl } },
    { "@context": "https://schema.org", "@type": "WebPage", "@id": pageUrl, url: pageUrl, name: personTitleEn(era, person), inLanguage: "en", about: personEntity, ...authorship(dates, "en") },
    ...(details
      ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: details.faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }]
      : []),
  ];

  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      {jsonLd.map((data) => (
        <script key={data["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}
      <article className="max-w-2xl mx-auto px-6 py-8">
        <Breadcrumbs
          lang="en"
          items={[
            { name: "Home", href: "/en" },
            { name: "People", href: "/en/people" },
            { name: era.name, href: `/en/eras/${era.id}` },
            { name: person.name, href: person.href },
          ]}
        />

        <div className="flex items-center gap-3 mt-5">
          <SealMark char={era.seal} active />
          <div style={{ ...serif, fontSize: 12.5, color: COLORS.goldText }}>
            {era.name} · {displayPeriodEn(era.period)}
          </div>
        </div>

        <h1 style={{ ...serif, fontSize: 28, fontWeight: 900, color: COLORS.ink, lineHeight: 1.3, marginTop: 14 }}>{person.name}</h1>
        {article.headline && <div style={{ ...serif, fontSize: 13, color: COLORS.goldText, marginTop: 6 }}>{article.headline}</div>}
        <PublishedDates publishedAt={dates.publishedAt} updatedAt={dates.updatedAt} lang="en" />
        <p style={{ fontSize: 16, lineHeight: 1.8, color: COLORS.inkSoft, fontWeight: 600, marginTop: 14 }}>
          <RubyText text={article.lead} />
        </p>

        <InArticleAd lang="en" />

        {person.imageUrl && (
          <figure className="mt-6" style={{ maxWidth: 280 }}>
            <div style={{ aspectRatio: "4 / 3", backgroundColor: "#EFE7D0", border: `1px solid ${COLORS.mist}`, overflow: "hidden" }}>
              <HeritageThumb imageUrl={person.imageUrl} name={person.name} type="figure" />
            </div>
            {person.credit && <figcaption style={{ fontSize: 12, color: COLORS.note, marginTop: 4 }}>{person.credit}</figcaption>}
          </figure>
        )}

        {article.profile.length > 0 && (
          <table className="w-full mt-6" style={{ borderCollapse: "collapse", fontSize: 14, lineHeight: 1.65, border: "1px solid #DCD3B8" }}>
            <caption className="text-left" style={{ ...serif, fontSize: 13, color: COLORS.goldText, paddingBottom: 6 }}>At a glance</caption>
            <tbody>
              {article.profile.map(([label, value]) => (
                <tr key={label} style={{ borderBottom: "1px solid #E6DEC6" }}>
                  <th scope="row" className="text-left align-top px-3 py-2" style={{ ...serif, width: "8.5em", fontWeight: 700, color: COLORS.ink, backgroundColor: "#FBF8F0" }}>{label}</th>
                  <td className="align-top px-3 py-2" style={{ color: COLORS.inkSoft }}>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {toc.length >= 3 && (
          <nav aria-label="Contents" className="mt-8" style={{ ...cardStyle, padding: "14px 18px" }}>
            <div style={{ ...serif, fontSize: 13, color: COLORS.goldText, marginBottom: 8 }}>Contents</div>
            <ol className="grid gap-x-5 gap-y-1.5 sm:grid-cols-2" style={{ fontSize: 13.5, lineHeight: 1.5 }}>
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} style={linkStyle}>{label}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {article.bio.length > 0 && (
          <section className="mt-10">
            <h2 style={h2}>Life and achievements</h2>
            <Paragraphs items={article.bio} />
          </section>
        )}

        {lifeRows.length > 0 && (
          <section id="timeline" className="mt-10">
            <h2 style={h2}>Timeline of {shortName(person.name)}’s life</h2>
            <table className="w-full" style={{ borderCollapse: "collapse", fontSize: 14, lineHeight: 1.7 }}>
              <thead>
                <tr style={{ backgroundColor: COLORS.paperDeep, color: COLORS.ink, ...serif }}>
                  <th scope="col" className="text-left px-3 py-2" style={{ width: "7.5em", fontWeight: 700, borderBottom: `2px solid ${COLORS.vermilion}` }}>Year</th>
                  {showAge && (
                    <th scope="col" className="text-left px-2 py-2" style={{ width: "3.4em", fontWeight: 700, borderBottom: `2px solid ${COLORS.vermilion}` }}>Age</th>
                  )}
                  <th scope="col" className="text-left px-3 py-2" style={{ fontWeight: 700, borderBottom: `2px solid ${COLORS.vermilion}` }}>Event</th>
                </tr>
              </thead>
              <tbody>
                {lifeRows.map((row, i) => {
                  const edge = row.kind !== null;
                  return (
                    <tr key={i} style={{ borderBottom: "1px solid #E6DEC6", backgroundColor: edge ? "#FBF8F0" : "transparent" }}>
                      <th scope="row" className="text-left align-top px-3 py-2" style={{ ...serif, fontWeight: 700, color: edge ? COLORS.vermilion : COLORS.ink, whiteSpace: "nowrap" }}>
                        {row.year}
                      </th>
                      {showAge && (
                        <td className="align-top px-2 py-2" style={{ color: COLORS.inkSoft, whiteSpace: "nowrap" }}>
                          {row.age === null ? "" : row.age}
                        </td>
                      )}
                      <td className="align-top px-3 py-2" style={{ color: COLORS.inkSoft }}>
                        {row.kind === "birth" && <span style={{ fontSize: 12, color: COLORS.vermilion, fontWeight: 700, marginRight: 6 }}>Born</span>}
                        {row.kind === "death" && row.text !== "Dies." && <span style={{ fontSize: 12, color: COLORS.vermilion, fontWeight: 700, marginRight: 6 }}>Died</span>}
                        {row.text}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {showAge && (
              <p style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 8 }}>
                Ages are rough figures counted from the birth year (traditional East Asian reckoning can differ by about a year). Some dates are disputed.
              </p>
            )}
          </section>
        )}

        {article.sections.map((sec) => (
          <section key={sec.id} id={sec.id} className="mt-10">
            <h2 style={h2}>{sec.heading}</h2>
            <Paragraphs items={sec.paragraphs} />
            {sec.heritage.length > 0 && (
              <div className="mt-4">
                <HeritageGrid items={sec.heritage} />
              </div>
            )}
            {sec.links.length > 0 && (
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3" style={{ fontSize: 13.5 }}>
                {sec.links.map((l) => (
                  <Link key={l.href} href={l.href} style={linkStyle}>{l.label} →</Link>
                ))}
              </div>
            )}
          </section>
        ))}

        {article.verdict && (
          <section id="assessment" className="mt-10">
            <h2 style={h2}>{article.verdict.heading}</h2>
            <Paragraphs items={article.verdict.paragraphs} />
          </section>
        )}

        {article.faq.length > 0 && (
          <section id="faq" className="mt-10">
            <h2 style={h2}>Frequently asked questions</h2>
            <div className="flex flex-col gap-3">
              {article.faq.map(({ q, a }) => (
                <div key={q} style={{ ...cardStyle, padding: 14 }}>
                  <h3 style={{ ...serif, fontSize: 15, fontWeight: 700, color: COLORS.ink, marginBottom: 6 }}>{q}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.75, color: COLORS.inkSoft }}>
                    <RubyText text={a} />
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <ContentEndMatter path={person.href} eras={[ERAS.find((e) => e.id === era.id)]} lang="en" />

        {person.events.length > 0 && (
          <section className="mt-10">
            <h2 style={h2}>Related events</h2>
            <div className="flex flex-col gap-2">
              {person.events.map((ev) => (
                <Link
                  key={ev.slug}
                  href={`/en/events/${ev.slug}`}
                  className="block px-4 py-3"
                  style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", borderLeft: `3px solid ${COLORS.vermilion}` }}
                >
                  <span style={{ ...serif, color: COLORS.inkSoft, fontSize: 13 }}>{displayYearEn(ev.year)}</span>
                  <span style={{ ...serif, color: COLORS.ink, fontSize: 15, fontWeight: 600, marginLeft: 10 }}>{ev.title}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {close.cards.length > 0 && (
          <>
            <ClosePeopleSection heading="Closely Connected Figures" people={close.cards} />
            <NameLinksSection
              heading="Other Figures of This Era"
              people={others.map((p) => ({ href: p.href, label: p.name }))}
              more={{ href: `/en/people#era-${era.id}`, label: `All figures of the ${era.name} era →` }}
            />
          </>
        )}

        {close.cards.length === 0 && others.length > 0 && (
          <section className="mt-10">
            <h2 style={h2}>Other people of the {era.name} era</h2>
            <ul className="flex flex-col">
              {others.map((p) => (
                <li key={p.slug} style={{ borderBottom: "1px solid #E6DEC6" }}>
                  <Link href={p.href} className="block py-2 hover:underline" style={{ ...serif, fontSize: 14, color: COLORS.ink, fontWeight: 600 }}>
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {article.related.length > 0 && (
          <section className="mt-10">
            <h2 style={h2}>Related articles</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {article.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="block px-4 py-3 h-full hover:opacity-90" style={{ ...cardStyle, ...serif, fontSize: 14, fontWeight: 600, color: COLORS.ink }}>
                    {r.label} <span style={{ color: COLORS.vermilion }}>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <ArticleEndAd lang="en" />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <EnThemeLinks />
        </div>

        <div className="mt-8 pt-5 flex flex-wrap gap-x-6 gap-y-2" style={{ borderTop: `1px solid ${COLORS.mist}`, fontSize: 13 }}>
          <Link href={`/en/eras/${era.id}`} style={{ color: COLORS.vermilion }}>About the {era.name} era →</Link>
          <Link href={jaPath} hrefLang="ja" lang="ja" style={{ color: COLORS.inkSoft }}>
            この人物のページを日本語で読む
          </Link>
        </div>
      </article>
    </div>
  );
}
