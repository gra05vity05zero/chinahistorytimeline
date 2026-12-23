import Link from "next/link";
import { notFound } from "next/navigation";
import { ERAS, COLORS, SITE_URL, SITE_NAME, stripRuby, getEraFigures, personSlug, buildOpenGraph, buildTwitter } from "@/lib/data";
import { SUIKODEN_CHARACTERS, SUIKODEN_PUBLISHED, SUIKODEN_IMAGE_CREDIT, getSuikodenCharacter, findSuikodenCharacterByJa, suikodenCharacterPath, suikodenImageUrl } from "@/lib/suikodenCharacters";
import Breadcrumbs from "@/components/Breadcrumbs";
import { HeritageThumb, InArticleAd, ArticleEndAd, MiscLinksSection, NavButton } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";
import { PublishedDates, ReportErrorLink } from "@/components/TrustBlocks";
import { bilingualAlternates } from "@/lib/en";
import { authorship } from "@/lib/site";

const serif = { fontFamily: "var(--font-serif), serif" };
const card = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };
const bodyText = { fontSize: 13.5, lineHeight: 1.95, color: COLORS.inkSoft };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };

const NORTHERN_SONG = ERAS.find((e) => e.id === "northernsong");

export const dynamicParams = false;

export function generateStaticParams() {
  return SUIKODEN_CHARACTERS.map((c) => ({ slug: c.slug }));
}

// 関わりの深い人物：好漢なら物語人物ページ、北宋の史実の人物なら人物ページ
function resolveRelated(plain) {
  const c = findSuikodenCharacterByJa(plain);
  if (c) return { href: suikodenCharacterPath(c.slug), name: c.ja.name, note: `{{水滸伝|すいこでん}}の好漢・「${c.ja.nickname}」`, imageUrl: suikodenImageUrl(c) };
  const p = getEraFigures(NORTHERN_SONG).find((f) => f.bio && stripRuby(f.name) === plain);
  if (p) return { href: `/people/northernsong/${encodeURIComponent(personSlug(p.name))}`, name: p.name, note: "{{北宋|ほくそう}}の人物（史実）", imageUrl: p.imageUrl || null };
  throw new Error(`水滸伝の関連人物が見つかりません: ${plain}`);
}

export function generateMetadata({ params }) {
  const c = getSuikodenCharacter(params.slug);
  if (!c) return {};
  const title = c.ja.seoTitle;
  const fullTitle = `${title} | ${SITE_NAME}`;
  const description = c.ja.description;
  const path = suikodenCharacterPath(c.slug);
  return {
    title,
    description,
    alternates: bilingualAlternates(path, "ja"),
    openGraph: buildOpenGraph({
      title: fullTitle,
      description,
      path,
      type: "article",
      image: { title: `${c.ja.plain}とは？`, subtitle: `『水滸伝』の好漢「${stripRuby(c.ja.nickname)}」`, kicker: "水滸伝", seal: "梁" },
    }),
    twitter: buildTwitter({ title: fullTitle, description }),
  };
}

export default function SuikodenCharacterPage({ params }) {
  const c = getSuikodenCharacter(params.slug);
  if (!c) notFound();
  const path = suikodenCharacterPath(c.slug);
  const related = c.related.map(resolveRelated);
  const others = SUIKODEN_CHARACTERS.filter((o) => o.slug !== c.slug).sort((a, b) => a.rank - b.rank);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    ...authorship(SUIKODEN_PUBLISHED),
    headline: c.ja.seoTitle,
    description: c.ja.description,
    image: suikodenImageUrl(c),
    about: ["水滸伝", c.ja.plain, stripRuby(c.ja.nickname), "梁山泊"],
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${path}` },
  };

  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stripRuby(JSON.stringify(jsonLd)) }} />
      <div className="max-w-2xl mx-auto px-6 py-12">
        <Breadcrumbs
          items={[
            { name: "ホーム", href: "/" },
            { name: "{{水滸伝|すいこでん}}とは", href: "/suikoden" },
            { name: c.ja.name, href: path },
          ]}
        />

        <h1 style={{ ...serif, fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 6 }}>
          <RubyText text={c.ja.name} />とは？
        </h1>
        <p style={{ ...serif, fontSize: 14, color: COLORS.goldText, marginBottom: 4 }}>
          『<ruby>水滸伝<rt>すいこでん</rt></ruby>』の好漢・百八星の第{c.rank}位「<RubyText text={c.ja.nickname} />」
        </p>
        <PublishedDates publishedAt={SUIKODEN_PUBLISHED.publishedAt} updatedAt={SUIKODEN_PUBLISHED.updatedAt} className="mb-5" />

        <div className="flex gap-4 flex-col sm:flex-row" style={{ marginBottom: 24 }}>
          <figure className="shrink-0" style={{ margin: 0 }}>
            <div className="flex items-center justify-center" style={{ width: 150, height: 200, backgroundColor: "#EFE7D0", border: `1px solid ${COLORS.mist}`, overflow: "hidden" }}>
              <HeritageThumb imageUrl={suikodenImageUrl(c)} name={c.ja.name} type="figure" objectPosition="top" />
            </div>
            <figcaption style={{ fontSize: 12, color: COLORS.note, marginTop: 4, maxWidth: 150, lineHeight: 1.5 }}>
              <RubyText text={SUIKODEN_IMAGE_CREDIT.ja} />
            </figcaption>
          </figure>
          <p style={{ ...bodyText, fontSize: 14, color: COLORS.ink }}>
            <RubyText text={c.ja.lead} />
          </p>
        </div>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ ...serif, fontSize: 19, fontWeight: 900, color: COLORS.ink, marginBottom: 12 }}>プロフィール</h2>
          <div style={{ ...card, overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <tbody>
                {c.ja.profile.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row" style={{ ...serif, padding: "8px 12px", textAlign: "left", whiteSpace: "nowrap", color: COLORS.goldText, fontWeight: 700, borderTop: "1px solid #E8E0CA", verticalAlign: "top", width: 96 }}>
                      {label}
                    </th>
                    <td style={{ padding: "8px 12px", color: COLORS.ink, lineHeight: 1.7, borderTop: "1px solid #E8E0CA" }}>
                      <RubyText text={value} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 12, color: COLORS.inkSoft, marginTop: 6 }}>
            ※ 席次と星は、第71回で天から降った石碑に刻まれていたもの。最期は100回本・120回本による。
          </p>
        </section>

        <InArticleAd />

        {c.ja.sections.map((s, i) => (
          <section key={s.title} style={{ marginBottom: 30 }}>
            <h2 style={{ ...serif, fontSize: 19, fontWeight: 900, color: COLORS.ink, marginBottom: 12 }}>{s.title}</h2>
            <div className="flex flex-col gap-3" style={bodyText}>
              {s.paras.map((p, j) => (
                <p key={j}>
                  <RubyText text={p} />
                </p>
              ))}
            </div>
            {i === 0 && (
              <p style={{ fontSize: 12.5, color: COLORS.inkSoft, marginTop: 10 }}>
                『<ruby>水滸伝<rt>すいこでん</rt></ruby>』のあらすじや時代背景は、<Link href="/suikoden" style={linkStyle}><ruby>水滸伝<rt>すいこでん</rt></ruby>とは</Link>で解説しています。
              </p>
            )}
          </section>
        ))}

        <section style={{ marginBottom: 30 }}>
          <h2 style={{ ...serif, fontSize: 19, fontWeight: 900, color: COLORS.ink, marginBottom: 12 }}>関わりの深い人物</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {related.map((r) => (
              <Link key={r.href} href={r.href} className="flex gap-3 p-3" style={card}>
                <div className="flex items-center justify-center shrink-0" style={{ width: 56, height: 56, backgroundColor: "#EFE7D0", border: `1px solid ${COLORS.mist}`, overflow: "hidden" }}>
                  <HeritageThumb imageUrl={r.imageUrl} name={r.name} type="figure" objectPosition="top" />
                </div>
                <div className="flex-1 min-w-0">
                  <div style={{ ...serif, fontSize: 15, fontWeight: 700, color: COLORS.ink }}>
                    <RubyText text={r.name} />
                  </div>
                  <div style={{ fontSize: 12, color: COLORS.goldText, marginTop: 2 }}>
                    <RubyText text={r.note} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 30 }}>
          <h2 style={{ ...serif, fontSize: 17, fontWeight: 700, color: COLORS.ink, marginBottom: 10 }}>
            <ruby>水滸伝<rt>すいこでん</rt></ruby>のほかの好漢
          </h2>
          <div className="flex flex-wrap gap-x-4 gap-y-2" style={{ fontSize: 13.5 }}>
            <Link href="/people/northernsong/宋江" style={linkStyle}>
              <ruby>宋江<rt>そうこう</rt></ruby>（第1位・<ruby>呼保義<rt>こほうぎ</rt></ruby>）
            </Link>
            {others.map((o) => (
              <Link key={o.slug} href={suikodenCharacterPath(o.slug)} style={linkStyle}>
                <RubyText text={o.ja.name} />（第{o.rank}位・<RubyText text={o.ja.nickname} />）
              </Link>
            ))}
          </div>
        </section>

        <p style={{ fontSize: 12.5, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 24 }}>
          原典：『<ruby>水滸伝<rt>すいこでん</rt></ruby>』（100回本・120回本、<ruby>金聖嘆<rt>きんせいたん</rt></ruby>の70回本）、<ruby>龔開<rt>きょうかい</rt></ruby>『<ruby>宋江三十六人賛<rt>そうこうさんじゅうろくにんさん</rt></ruby>』、『<ruby>大宋宣和遺事<rt>だいそうせんないじ</rt></ruby>』
        </p>
        <ReportErrorLink path={path} className="mt-2" />

        <div className="flex items-center gap-2.5 flex-wrap mt-8">
          <NavButton href="/suikoden" variant="solid"><ruby>水滸伝<rt>すいこでん</rt></ruby>とは</NavButton>
          <NavButton href="/people/northernsong" variant="outline"><ruby>北宋<rt>ほくそう</rt></ruby>の人物一覧</NavButton>
          <NavButton href="/four-great-novels" variant="outline">中国の四大名著とは</NavButton>
        </div>

        <ArticleEndAd />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
