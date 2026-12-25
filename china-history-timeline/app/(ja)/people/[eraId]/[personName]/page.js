import Breadcrumbs from "@/components/Breadcrumbs";
import { notFound } from "next/navigation";
import { ERAS, SITE_URL, getEraFigures, getConnectedPeople, getPersonById, personSlug, stripRuby, buildOpenGraph, buildTwitter } from "@/lib/data";
import { ClosePeopleSection, NameLinksSection } from "@/components/PersonLinks";
import { leadWithSubject, personSubject } from "@/lib/constants";
import PersonDetail from "@/components/PersonDetail";
import { deathRowIndex, formatLifeYear, lifeAge } from "@/lib/personDetails";
import { englishPersonPath } from "@/lib/en";
import { getIdiomsByPerson } from "@/lib/idioms";
import { IdiomBacklinks } from "@/components/IdiomBlocks";
import { PERSON_DATES } from "@/lib/personDates";
import { authorship } from "@/lib/site";
import { PublishedDates, ContentEndMatter } from "@/components/TrustBlocks";
import { PERSON_SEO_TITLES } from "@/lib/personSeoTitles";
import { PERSON_DETAILS } from "@/lib/personDetails";
import { createPersonLinker } from "@/lib/autoLinkPeople";

function personDates(era, person) {
  const key = `${era.id}/${personSlug(person.name)}`;
  const dates = PERSON_DATES[key];
  if (!dates) throw new Error(`人物ページの公開日がありません（lib/personDates.js に追加してください）: ${key}`);
  return dates;
}

// 生涯年表の行を表示用に整える（先頭行=誕生、deathRowIndex の行=死去）
function buildLifeRows({ id, life }) {
  if (!life) return [];
  const born = life[0][0];
  const deathIndex = deathRowIndex(id);
  return life.map(([year, text, approx], i) => ({
    year: formatLifeYear(year, approx === "頃"),
    age: i === 0 ? (born === null ? null : 0) : lifeAge(born, year),
    text,
    kind: i === 0 ? (born === null ? null : "birth") : i === deathIndex ? "death" : null,
  }));
}

const personHref = (p) => `/people/${p.eraId}/${encodeURIComponent(personSlug(p.name))}`;

// 「関わりの深い人物」（同じ出来事に関わった人物。最大12人）と「同じ時代のほかの人物」。
// 関わりの深い人物がいなければ、従来どおり「同じ時代の人物」を1つだけ出す（relatedPeople）
// 詳細データの relations（説明の上書き）に書いた人物は、書いた順に先頭へ並べる。
// otherPeople（人物ページの無い関係人物）はリンクなしのカードとして後ろに足す
function buildPeopleSections(era, person, details, link) {
  const relations = details.relations || {};
  const connected = getConnectedPeople(person.id);
  const pinned = Object.keys(relations).map((id) => {
    const found = connected.find((c) => c.person.id === id);
    if (found) return found;
    const p = getPersonById(id);
    if (!p || !p.bio) throw new Error(`relations に人物ページの無い人物があります: ${person.id} → ${id}`);
    return { person: p, shared: [] };
  });
  const close = [...pinned, ...connected.filter((c) => !(c.person.id in relations))].slice(0, 12);
  const closeIds = new Set(close.map((c) => c.person.id));
  const others = getEraFigures(era).filter((p) => p.bio && p.id !== person.id && !closeIds.has(p.id));
  const extra = (details.otherPeople || []).map((p) => ({ name: p.name, role: p.role, note: link(p.text) }));
  if (close.length === 0 && extra.length === 0) {
    return { relatedPeople: others.map((p) => ({ href: personHref(p), label: p.name })), peopleSections: null };
  }
  return {
    relatedPeople: [],
    peopleSections: (
      <>
        <ClosePeopleSection
          heading="関わりの深い人物"
          people={[
            ...close.map(({ person: p, shared }) => ({
              href: personHref(p),
              name: p.name,
              imageUrl: p.imageUrl,
              note: relations[p.id] ?? `共通の出来事：${shared[0].title}${shared.length > 1 ? ` ほか${shared.length - 1}件` : ""}`,
            })),
            ...extra,
          ]}
        />
        <NameLinksSection
          heading="同じ時代のほかの人物"
          people={others.map((p) => ({ href: personHref(p), label: p.name }))}
          more={{ href: `/people/${era.id}`, label: `${era.name}の人物一覧 →` }}
        />
      </>
    ),
  };
}

// 「1950年」形式の生没年（構造化データ用）。紀元前は天文学的年代（前259年 → -0258）で書く
function isoYear(year) {
  const y = year < 0 ? year + 1 : year;
  return `${y < 0 ? "-" : ""}${String(Math.abs(y)).padStart(4, "0")}`;
}

// 解説の節に添える画像（同じ時代の出来事の heritage から名前の一部で探す）
function findHeritage(era, key) {
  const item = era.events.flatMap((ev) => ev.heritage || []).find((h) => stripRuby(h.name).includes(key));
  if (!item) throw new Error(`解説の節の画像が見つかりません: ${era.id} ${key}`);
  return item;
}

// lib/personDetails の任意項目（lead・profile・sections など）を表示用に整える。
// 本文の人名は、表示する順に1か所だけ人物ページへのリンクにする（自分自身は除く）
function buildArticle(era, person, details, link) {
  const life = person.life || [];
  const deathRow = life[deathRowIndex(person.id)];
  const lifeSpan = life.length ? `${formatLifeYear(life[0][0], life[0][2] === "頃")} – ${deathRow ? formatLifeYear(deathRow[0], deathRow[2] === "頃") : "没年不詳"}` : null;
  const reign = (details.reign || []).map(([label, from, to]) => `${label}：${formatLifeYear(from)} – ${formatLifeYear(to)}`);
  const lead = link(details.lead ?? leadWithSubject(personSubject(person), person.description));
  const bio = details.sections ? [] : (person.bio || "").split("\n\n").filter(Boolean).map(link);
  const sections = (details.sections || []).map((s) => ({
    id: s.id,
    heading: s.heading,
    paragraphs: s.body.split("\n\n").map(link),
    links: s.links || [],
    heritage: (s.heritage || []).map((key) => findHeritage(era, key)),
  }));
  const verdict = details.verdict ? { heading: details.verdict.heading, paragraphs: details.verdict.body.split("\n\n").map(link) } : null;
  const faq = (details.faq || []).map(({ q, a }) => ({ q, a: link(a) }));
  return {
    headline: [lifeSpan, ...reign].filter(Boolean).join("　"),
    lead,
    profile: details.profile || [],
    bio,
    sections,
    verdict,
    faq,
    related: details.related || [],
  };
}

function findPerson(eraId, personName) {
  const era = ERAS.find((e) => e.id === eraId);
  if (!era) return null;
  const person = getEraFigures(era).find((p) => p.bio && personSlug(p.name) === personName);
  if (!person) return null;
  return { era, person };
}

// ビルド時に、伝記本文（bio）が用意されている人物のみ静的ページを生成する（SSG）
// bioが未整備の人物はページ化せず、空コンテンツのインデックスを避ける
export function generateStaticParams() {
  return ERAS.flatMap((era) =>
    getEraFigures(era)
      .filter((p) => p.bio)
      .map((p) => ({ eraId: era.id, personName: personSlug(p.name) }))
  );
}

// 伝記の1文目が「管仲（名は夷吾）は春秋時代の斉の宰相である。」のように人物を言い直す文か。
// 紹介文の「管仲とは、…」と内容が重なるので、descriptionには足さない。
// 「晋の文公」→「文公は」のように「〜の」を省いた書き出しや、括弧内の別名（重耳は）も同じ人物とみなす。
const stripParenNo = (s) => s.replace(/（[^）]*）/g, "").replace(/の/g, "");
function restatesSubject(sentence, names) {
  const m = sentence.match(/^([^（、。]{1,20}?)(（[^）]*）)?は/);
  if (!m) return false;
  const head = stripParenNo(m[1]);
  if (!head) return false;
  return names.some((n) => {
    const v = stripParenNo(n);
    return v === head || v.endsWith(head) || [...n.matchAll(/（([^）]*)）/g)].some((a) => stripParenNo(a[1]) === head);
  });
}

// 日本語の文を max 字以内に収める。読点で切れるならそこで切り、末尾に「…」を付ける。
// 閉じていない括弧（「酒… のような形）が残る場合は、その括弧の手前で切る。
function cutSentence(s, max) {
  if (s.length <= max) return s;
  let head = s.slice(0, max);
  const comma = head.lastIndexOf("、");
  if (comma > max / 2) head = head.slice(0, comma);
  for (const [open, close] of [["（", "）"], ["「", "」"], ["『", "』"]]) {
    const i = head.lastIndexOf(open);
    if (i >= 0 && head.indexOf(close, i) < 0) head = head.slice(0, i);
  }
  return `${head.replace(/[、，]+$/, "")}…`;
}

// 人物カード用の短い紹介文（description）だけだと50字に満たない人物がいる。
// その場合は伝記本文の冒頭から文を足して、検索結果に出る説明を80字前後にそろえる。
// 足す文が長すぎて70字に届かないときは、その文を途中で切って足す。
function withBioLead(description, bio, names) {
  if (!bio || description.length >= 70) return description;
  let sentences = stripRuby(bio.split("\n\n")[0]).split(/(?<=。)/).filter(Boolean);
  if (sentences.length && restatesSubject(sentences[0], names)) sentences = sentences.slice(1);
  let out = description;
  for (const s of sentences) {
    if (out.length >= 80) break;
    if (out.length + s.length > 160) {
      if (out.length < 70) out += cutSentence(s, 110 - out.length);
      break;
    }
    out += s;
  }
  return out;
}

// 検索される呼び名が見出しの表記と違う人物（例: 唐太宗→李世民）は、データ側のseoTitleを優先する
function personTitle(era, person) {
  return person.seoTitle ?? PERSON_SEO_TITLES[`${era.id}/${personSlug(person.name)}`] ?? `${stripRuby(person.name)}とは？生涯と業績`;
}

export function generateMetadata({ params }) {
  const found = findPerson(params.eraId, decodeURIComponent(params.personName));
  if (!found) return {};
  const { era, person } = found;
  const name = stripRuby(person.name);
  const title = personTitle(era, person);
  const description = PERSON_DETAILS[person.id]?.metaDescription ?? withBioLead(
    stripRuby(leadWithSubject(personSubject(person), person.description)),
    person.bio,
    [stripRuby(personSubject(person)), name]
  );
  const path = `/people/${era.id}/${personSlug(person.name)}`;
  const image = { title: `${name}とは？`, subtitle: "生涯と業績", kicker: `${stripRuby(era.name)}の人物`, seal: era.seal };
  // 英語版の人物ページがある人物は hreflang で対にする（英語版はURLの人物名が英語表記）
  const enPath = englishPersonPath(era.id, personSlug(person.name));
  return {
    title,
    description,
    alternates: enPath ? { canonical: path, languages: { ja: path, en: enPath, "x-default": enPath } } : { canonical: path },
    openGraph: buildOpenGraph({ title, description, path, type: "article", image }),
    twitter: buildTwitter({ title, description }),
  };
}

export default function PersonPage({ params }) {
  const found = findPerson(params.eraId, decodeURIComponent(params.personName));
  if (!found) notFound();
  const { era, person } = found;
  const name = stripRuby(person.name);
  const description = stripRuby(person.description);
  const path = `/people/${era.id}/${personSlug(person.name)}`;

  const dates = personDates(era, person);
  const details = PERSON_DETAILS[person.id] || {};
  const link = createPersonLinker({ eraId: era.id, excludeIds: [person.id] }).link;
  const article = buildArticle(era, person, details, link);
  const { relatedPeople, peopleSections } = buildPeopleSections(era, person, details, link);
  const life = person.life || [];
  const born = life[0];
  const died = life[deathRowIndex(person.id)];
  const personEntity = {
    "@type": "Person",
    name,
    ...(details.aliases ? { alternateName: details.aliases } : {}),
    description,
    ...(born && born[0] !== null && !born[2] ? { birthDate: isoYear(born[0]) } : {}),
    ...(died && !died[2] ? { deathDate: isoYear(died[0]) } : {}),
    ...(person.imageUrl ? { image: person.imageUrl } : {}),
  };
  // 回答はリンクを付ける前の文章を使う
  const faqJsonLd = details.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: details.faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      }
    : null;
  const personJsonLd = {
    "@context": "https://schema.org",
    ...personEntity,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}${path}`,
    },
  };
  // 人物そのもの（Person）とは別に、このページ自体の情報（書き手・公開日）を WebPage として出す
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${path}`,
    url: `${SITE_URL}${path}`,
    name: personTitle(era, person),
    inLanguage: "ja",
    about: personEntity,
    ...authorship(dates),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: stripRuby(JSON.stringify(personJsonLd)) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stripRuby(JSON.stringify(webPageJsonLd)) }} />
      {faqJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stripRuby(JSON.stringify(faqJsonLd)) }} />}
      <PersonDetail
        person={person}
        era={era}
        lifeRows={buildLifeRows(person)}
        ageCompareHref={person.life?.[0]?.[0] != null ? `/age-compare#p=${encodeURIComponent(person.id)}` : null}
        article={article}
        dates={<PublishedDates publishedAt={dates.publishedAt} updatedAt={dates.updatedAt} className="mb-4" style={{ marginTop: -6 }} />}
        endMatter={<ContentEndMatter path={path} eras={[era]} />}
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: "ホーム", href: "/" },
              { name: "人物事典", href: "/people" },
              { name: era.name, href: `/people/${era.id}` },
              { name, href: path },
            ]}
          />
        }
        relatedPeople={relatedPeople}
        peopleSections={peopleSections}
        idiomsSection={
          <IdiomBacklinks
            heading={`${name}にまつわる故事成語`}
            lead="この人物が登場する故事や、この人物の言葉・著書から生まれた言葉です。意味と由来を解説しています。"
            idioms={getIdiomsByPerson(`${era.id}/${personSlug(person.name)}`)}
          />
        }
      />
    </>
  );
}
