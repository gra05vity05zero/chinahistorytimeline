import Link from "next/link";
import { notFound } from "next/navigation";
import { COLORS } from "@/lib/data";
import { SITE_URL, SITE_NAME_EN, bilingualAlternates, englishPersonPath, figureEnByJa } from "@/lib/en";
import { buildOpenGraphEn, buildTwitterEn } from "@/lib/en/seo";
import { SUIKODEN_CHARACTERS, SUIKODEN_PUBLISHED, SUIKODEN_IMAGE_CREDIT, getSuikodenCharacter, findSuikodenCharacterByJa, suikodenCharacterPath, suikodenImageUrl } from "@/lib/suikodenCharacters";
import { HeritageThumb } from "@/components/Shared";
import { PublishedDates, ReportErrorLink } from "@/components/TrustBlocks";
import { FeaturePage, Section, Paras, cardStyle, serif } from "@/components/en/EnFeature";
import { authorship } from "@/lib/site";

const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };

export const dynamicParams = false;

export function generateStaticParams() {
  return SUIKODEN_CHARACTERS.map((c) => ({ slug: c.slug }));
}

// Related people: heroes link to their character pages, historical Northern Song figures to their person pages
function resolveRelated(plain) {
  const c = findSuikodenCharacterByJa(plain);
  if (c) return { href: suikodenCharacterPath(c.slug, "en"), name: c.en.name, note: `Water Margin hero · “${c.en.nickname}”`, imageUrl: suikodenImageUrl(c) };
  const href = englishPersonPath("northernsong", plain);
  const fig = figureEnByJa("northernsong", plain);
  if (href && fig) return { href, name: fig.name, note: "Historical figure of the Northern Song", imageUrl: fig.imageUrl || null };
  throw new Error(`Water Margin related person not found: ${plain}`);
}

export function generateMetadata({ params }) {
  const c = getSuikodenCharacter(params.slug);
  if (!c) return {};
  const title = c.en.seoTitle;
  const description = c.en.description;
  const path = suikodenCharacterPath(c.slug, "en");
  return {
    title,
    description,
    alternates: bilingualAlternates(suikodenCharacterPath(c.slug), "en"),
    openGraph: buildOpenGraphEn({ title: `${title} | ${SITE_NAME_EN}`, description, path, image: { title: c.en.name, subtitle: `“${c.en.nickname}” of Water Margin`, seal: "梁" } }),
    twitter: buildTwitterEn({ title: `${title} | ${SITE_NAME_EN}`, description }),
  };
}

export default function EnglishSuikodenCharacterPage({ params }) {
  const c = getSuikodenCharacter(params.slug);
  if (!c) notFound();
  const path = suikodenCharacterPath(c.slug, "en");
  const related = c.related.map(resolveRelated);
  const others = SUIKODEN_CHARACTERS.filter((o) => o.slug !== c.slug).sort((a, b) => a.rank - b.rank);
  const songJiang = englishPersonPath("northernsong", "宋江");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    ...authorship(SUIKODEN_PUBLISHED, "en"),
    headline: c.en.seoTitle,
    description: c.en.description,
    image: suikodenImageUrl(c),
    about: ["Water Margin", c.en.name, c.en.nickname, "Mount Liang"],
    inLanguage: "en",
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${path}` },
  };

  return (
    <FeaturePage
      title={`${c.en.name}, the “${c.en.nickname}” of Water Margin`}
      jaPath={suikodenCharacterPath(c.slug)}
      related={[
        { href: "/en/suikoden", label: "Water Margin: Mount Liang and the 108 heroes" },
        { href: "/en/eras/northernsong", label: "The Northern Song" },
        { href: "/en/four-great-novels", label: "The Four Great Classical Novels" },
      ]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PublishedDates publishedAt={SUIKODEN_PUBLISHED.publishedAt} updatedAt={SUIKODEN_PUBLISHED.updatedAt} lang="en" className="mb-5" />

      <div className="flex gap-4 flex-col sm:flex-row" style={{ marginBottom: 24 }}>
        <figure className="shrink-0" style={{ margin: 0 }}>
          <div className="flex items-center justify-center" style={{ width: 150, height: 200, backgroundColor: "#EFE7D0", border: `1px solid ${COLORS.mist}`, overflow: "hidden" }}>
            <HeritageThumb imageUrl={suikodenImageUrl(c)} name={c.en.name} type="figure" objectPosition="top" />
          </div>
          <figcaption style={{ fontSize: 12, color: COLORS.note, marginTop: 4, maxWidth: 150, lineHeight: 1.5 }}>{SUIKODEN_IMAGE_CREDIT.en}</figcaption>
        </figure>
        <p style={{ fontSize: 15.5, lineHeight: 1.85, color: COLORS.ink }}>{c.en.lead}</p>
      </div>

      <Section title="Profile">
        <div style={{ ...cardStyle, overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <tbody>
              {c.en.profile.map(([label, value]) => (
                <tr key={label}>
                  <th scope="row" style={{ ...serif, padding: "8px 12px", textAlign: "left", whiteSpace: "nowrap", color: COLORS.goldText, fontWeight: 700, borderTop: "1px solid #E8E0CA", verticalAlign: "top", width: 110 }}>
                    {label}
                  </th>
                  <td style={{ padding: "8px 12px", color: COLORS.ink, lineHeight: 1.7, borderTop: "1px solid #E8E0CA" }}>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 6 }}>
          Rank and star are those carved on the stone tablet that falls from heaven in chapter 71. His fate follows the 100- and 120-chapter versions.
        </p>
      </Section>

      {c.en.sections.map((s, i) => (
        <Section key={s.title} title={s.title}>
          <Paras items={s.paras} />
          {i === 0 && (
            <p style={{ fontSize: 13, color: COLORS.inkSoft, marginTop: 10 }}>
              For the plot and historical background of the novel, see <Link href="/en/suikoden" style={linkStyle}>Water Margin explained</Link>.
            </p>
          )}
        </Section>
      ))}

      <Section title="Closely connected people">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {related.map((r) => (
            <Link key={r.href} href={r.href} className="flex gap-3 p-3" style={cardStyle}>
              <div className="flex items-center justify-center shrink-0" style={{ width: 56, height: 56, backgroundColor: "#EFE7D0", border: `1px solid ${COLORS.mist}`, overflow: "hidden" }}>
                <HeritageThumb imageUrl={r.imageUrl} name={r.name} type="figure" objectPosition="top" />
              </div>
              <div className="flex-1 min-w-0">
                <div style={{ ...serif, fontSize: 16, fontWeight: 700, color: COLORS.ink }}>{r.name}</div>
                <div style={{ fontSize: 12, color: COLORS.goldText, marginTop: 2 }}>{r.note}</div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Other heroes of Water Margin">
        <div className="flex flex-wrap gap-x-4 gap-y-2" style={{ fontSize: 14 }}>
          {songJiang && (
            <Link href={songJiang} style={linkStyle}>
              Song Jiang (1st · Protector of Righteousness)
            </Link>
          )}
          {others.map((o) => (
            <Link key={o.slug} href={suikodenCharacterPath(o.slug, "en")} style={linkStyle}>
              {o.en.name} ({ordinal(o.rank)} · {o.en.nickname})
            </Link>
          ))}
        </div>
      </Section>

      <p style={{ fontSize: 13, lineHeight: 1.8, color: COLORS.inkSoft }}>
        Sources: Water Margin (100- and 120-chapter versions; Jin Shengtan’s 70-chapter version); Gong Kai, Eulogies of Song Jiang’s Thirty-Six; Old Incidents of the Xuanhe Era.
      </p>
      <ReportErrorLink path={path} lang="en" className="mt-2" />
    </FeaturePage>
  );
}

function ordinal(n) {
  const s = n % 100 >= 11 && n % 100 <= 13 ? "th" : { 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th";
  return `${n}${s}`;
}
