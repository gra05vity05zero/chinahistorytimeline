import { notFound } from "next/navigation";
import { bilingualAlternates } from "@/lib/en";
import { ERAS, findEventBySlug, getNextEvent, getPrevEvent, stripRuby, SITE_URL, SITE_NAME, buildOpenGraph, buildTwitter, displayEventYear, getEventPeople, personSlug } from "@/lib/data";
import { EventPeopleSection, nameReading, firstSentence } from "@/components/PersonLinks";
import { createPersonLinker, linkEventDetail } from "@/lib/autoLinkPeople";
import EventDetail from "@/components/EventDetail";
import Breadcrumbs from "@/components/Breadcrumbs";
import EventArticle from "@/components/EventArticle";
import { getEventDetail } from "@/lib/eventDetails";
import { getDramaIndex, toDramaCard } from "@/lib/dramas";
import { japanChinaTimelineHref, japaneseErasDuring } from "@/lib/japanChinaTimeline";
import { getIdiomsByEvent, getRelatedIdiomsByEvent } from "@/lib/idioms";
import { IdiomBacklinks } from "@/components/IdiomBlocks";
import { authorship } from "@/lib/site";
import { ReportErrorLink } from "@/components/TrustBlocks";

// ビルド時に全イベントの静的ページを生成（SSG）
export function generateStaticParams() {
  return ERAS.flatMap((era) => era.events.map((ev) => ({ slug: ev.slug })));
}

// 検索結果のスニペットに収まるよう、本文の冒頭を文の区切りで切り出す（目安100字）
function leadSentences(text, maxLength = 100) {
  const sentences = text.match(/[^。]+。?/g) || [];
  let lead = "";
  for (const s of sentences) {
    if ((lead + s).length > maxLength) break;
    lead += s;
  }
  return lead || `${text.slice(0, maxLength - 1)}…`;
}

// 乱・変・戦い・事件などの名前が付いた出来事は「永嘉の乱とは」「太平天国の乱 いつ」で検索されるので、
// 「〇〇とは？いつ・何が起きたか」の形のタイトルにする。
// 「靖康の変・北宋滅亡」のような複合タイトルは、名前の部分を「とは」の前に出し、残りを後ろに回す。
// 「文化大革命の開始」「日中戦争の勃発」は「の開始」「の勃発」を外した名前で検索されるので外す。
// 「陳勝・呉広の乱」のように「・」が人名の並びのときは分けず、両側が「〇〇の〇〇」の句のときだけ分ける。
const INCIDENT_SUFFIX = /(乱|変|役|戦い|事件|禁|の盟|戦争|革命|運動|暴動|変法|新法|北伐|政策|焚書坑儒|杯酒釈兵権)(（[^）]*）)?$/;
function incidentSeoTitle(title, yearLabel) {
  const parts = title.split("・");
  if (parts.length === 2 && parts.every((p) => /の|滅亡/.test(p))) {
    const i = parts.findIndex((p) => INCIDENT_SUFFIX.test(p));
    if (i < 0) return null;
    return `${parts[i]}とは？いつ・何が起きたか、${parts[1 - i]}までわかりやすく（${yearLabel}）`;
  }
  const name = title.replace(/の(開始|勃発)$/, "");
  if (INCIDENT_SUFFIX.test(name)) return `${name}とは？いつ・何が起きたかをわかりやすく解説（${yearLabel}）`;
  return null;
}

export function generateMetadata({ params }) {
  const found = findEventBySlug(params.slug);
  if (!found) return {};
  const { event, era } = found;
  const title = stripRuby(event.title);
  const eraName = stripRuby(era.name);
  // 「c. 1300 BC」→「前1300年頃」、「AD 8」→「8年」、「630s」→「630年代」。「12世紀」などはそのまま
  const yearLabel = event.year
    .replace(/^c\. (.+)$/, "$1頃")
    .replace(/^(\S+) BC/, "前$1")
    .replace(/^AD /, "")
    .replace(/^(\d+)-(\d+)$/, "$1〜$2")
    .replace(/^(\d+)s$/, "$1年代")
    .replace(/\d(?=頃|$)/, "$&年");
  // 「〇〇が起きた時の王朝は？」「〇〇 日本は何時代」といった検索に、タイトルと説明文の時点で答える
  // 「〇〇とは」「〇〇が建国したのは何」で検索される出来事は、データ側のseoTitle・seoDescriptionで検索語に答える
  const pageTitle = event.seoTitle ?? incidentSeoTitle(title, yearLabel) ?? `${title}（${yearLabel}）｜${eraName}の出来事をわかりやすく解説`;
  const japaneseEras = japaneseErasDuring(era.id).map(stripRuby);
  // seoDescription は検索の問いに直接答える文なので、時代全体の「同じ頃の日本は…」は付けない
  const description =
    event.seoDescription ??
    `${yearLabel}、${eraName}の時代の出来事。${leadSentences(stripRuby(event.summary))}` +
      (japaneseEras.length > 0 ? `同じ頃の日本は${japaneseEras.join("・")}。` : "");
  const path = `/events/${event.slug}`;
  const image = { title, kicker: `${stripRuby(era.name)} ・ ${yearLabel}`, seal: era.seal };
  return {
    title: pageTitle,
    description,
    alternates: bilingualAlternates(path, "ja"),
    openGraph: buildOpenGraph({ title: pageTitle, description, path, type: "article", image }),
    twitter: buildTwitter({ title: pageTitle, description }),
  };
}

export default function EventPage({ params }) {
  const found = findEventBySlug(params.slug);
  if (!found) notFound();
  const { event, era } = found;
  const title = stripRuby(event.title);
  const description = stripRuby(event.summary);
  const next = getNextEvent(event.slug);
  const prev = getPrevEvent(event.slug);
  const detail = getEventDetail(event.slug);
  // 本文の人名を、最初に出てきた1か所だけ人物ページへのリンクにする（表示用の写し。元のデータは書き換えない）。
  // 表示される順（要約 → ざっくり言うと → 各セクション → よくある質問）に通す
  const linker = createPersonLinker({ eraId: era.id });
  const linkedEvent = { ...event, summary: linker.link(event.summary) };
  const linkedDetail = detail ? linkEventDetail(detail, linker.link) : null;
  const peopleSection = (
    <EventPeopleSection
      heading="この出来事に関わった人物"
      people={getEventPeople(event.slug).map((p) => ({
        href: `/people/${p.eraId}/${encodeURIComponent(personSlug(p.name))}`,
        name: p.name,
        reading: nameReading(p.name),
        summary: firstSentence(p.description),
        imageUrl: p.imageUrl,
      }))}
    />
  );

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${title}（${displayEventYear(event.year)}）`,
    description,
    about: era.name,
    ...authorship(detail),
    articleSection: era.name,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/events/${event.slug}`,
    },
  };


  // 詳しい解説のある出来事だけ、よくある質問を構造化データにも載せる
  const faqJsonLd = detail?.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: detail.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <>
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stripRuby(JSON.stringify(faqJsonLd)) }} />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: stripRuby(JSON.stringify(articleJsonLd)) }}
      />
      <EventDetail
        event={linkedEvent}
        era={era}
        prev={prev}
        next={next}
        japanTimeline={{ href: japanChinaTimelineHref(era.id), japaneseEras: japaneseErasDuring(era.id) }}
        dramas={(getDramaIndex().byEvent.get(event.slug) || []).map(toDramaCard)}
        article={detail ? <EventArticle detail={linkedDetail} era={era} peopleSection={peopleSection} /> : null}
        peopleSection={detail ? null : peopleSection}
        endMatter={<ReportErrorLink path={`/events/${event.slug}`} />}
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: "ホーム", href: "/" },
              { name: "中国史年表", href: "/timeline" },
              { name: era.name, href: `/eras/${era.id}` },
              { name: event.title, href: `/events/${event.slug}` },
            ]}
          />
        }
        idiomsSection={
          <>
            <IdiomBacklinks
              heading="この出来事から生まれた故事成語"
              lead="この出来事にまつわる故事から生まれた言葉です。意味と由来を解説しています。"
              idioms={getIdiomsByEvent(event.slug)}
              showIndexLink={getRelatedIdiomsByEvent(event.slug).length === 0}
            />
            <IdiomBacklinks
              heading="あわせて知りたい故事成語"
              lead="この出来事と同じころの話や、関わった人物の話から生まれた言葉です。"
              idioms={getRelatedIdiomsByEvent(event.slug)}
            />
          </>
        }
      />
    </>
  );
}
