import Breadcrumbs from "@/components/Breadcrumbs";
import { notFound } from "next/navigation";
import { ERAS, SITE_URL, getEraFigures, getConnectedPeople, personSlug, stripRuby, buildOpenGraph, buildTwitter } from "@/lib/data";
import { ClosePeopleSection, NameLinksSection } from "@/components/PersonLinks";
import { leadWithSubject, personSubject } from "@/lib/constants";
import PersonDetail from "@/components/PersonDetail";
import { formatLifeYear, lifeAge } from "@/lib/personDetails";
import { englishPersonPath } from "@/lib/en";
import { getIdiomsByPerson } from "@/lib/idioms";
import { IdiomBacklinks } from "@/components/IdiomBlocks";
import { PERSON_DATES } from "@/lib/personDates";
import { authorship } from "@/lib/site";
import { PublishedDates, ContentEndMatter } from "@/components/TrustBlocks";
import { PERSON_SEO_TITLES } from "@/lib/personSeoTitles";

function personDates(era, person) {
  const key = `${era.id}/${personSlug(person.name)}`;
  const dates = PERSON_DATES[key];
  if (!dates) throw new Error(`人物ページの公開日がありません（lib/personDates.js に追加してください）: ${key}`);
  return dates;
}

// 生涯年表の行を表示用に整える（先頭行=誕生、最後の行=死去）
function buildLifeRows(life) {
  if (!life) return [];
  const born = life[0][0];
  return life.map(([year, text, approx], i) => ({
    year: formatLifeYear(year, approx === "頃"),
    age: i === 0 ? (born === null ? null : 0) : lifeAge(born, year),
    text,
    kind: i === 0 ? (born === null ? null : "birth") : i === life.length - 1 ? "death" : null,
  }));
}

const personHref = (p) => `/people/${p.eraId}/${encodeURIComponent(personSlug(p.name))}`;

// 「関わりの深い人物」（同じ出来事に関わった人物。最大12人）と「同じ時代のほかの人物」。
// 関わりの深い人物がいなければ、従来どおり「同じ時代の人物」を1つだけ出す（relatedPeople）
function buildPeopleSections(era, person) {
  const close = getConnectedPeople(person.id).slice(0, 12);
  const closeIds = new Set(close.map((c) => c.person.id));
  const others = getEraFigures(era).filter((p) => p.bio && p.id !== person.id && !closeIds.has(p.id));
  if (close.length === 0) {
    return { relatedPeople: others.map((p) => ({ href: personHref(p), label: p.name })), peopleSections: null };
  }
  return {
    relatedPeople: [],
    peopleSections: (
      <>
        <ClosePeopleSection
          heading="関わりの深い人物"
          people={close.map(({ person: p, shared }) => ({
            href: personHref(p),
            name: p.name,
            imageUrl: p.imageUrl,
            note: `共通の出来事：${shared[0].title}${shared.length > 1 ? ` ほか${shared.length - 1}件` : ""}`,
          }))}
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

export function generateMetadata({ params }) {
  const found = findPerson(params.eraId, decodeURIComponent(params.personName));
  if (!found) return {};
  const { era, person } = found;
  const name = stripRuby(person.name);
  // 検索される呼び名が見出しの表記と違う人物（例: 唐太宗→李世民）は、データ側のseoTitleを優先する
  const title = person.seoTitle ?? PERSON_SEO_TITLES[`${era.id}/${personSlug(person.name)}`] ?? `${name}とは？生涯と業績`;
  const description = withBioLead(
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
  const { relatedPeople, peopleSections } = buildPeopleSections(era, person);
  const personEntity = {
    "@type": "Person",
    name,
    description,
    ...(person.imageUrl ? { image: person.imageUrl } : {}),
  };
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
    name: person.seoTitle ?? `${name}とは？生涯と業績`,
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
      <PersonDetail
        person={person}
        era={era}
        lifeRows={buildLifeRows(person.life)}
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
            lead="この人物が登場する故事から生まれた言葉です。意味と由来を解説しています。"
            idioms={getIdiomsByPerson(`${era.id}/${personSlug(person.name)}`)}
          />
        }
      />
    </>
  );
}
