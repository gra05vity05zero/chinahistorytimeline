import { ERAS, SITE_URL, getEraFigures, personSlug } from "@/lib/data";
import { DRAMAS } from "@/lib/dramas";
import { getEventDetail } from "@/lib/eventDetails";
import { getPeopleByEraEn } from "@/lib/en";
import { FEATURE_SLUGS } from "@/lib/en/features";
import { IDIOMS, idiomPath } from "@/lib/idioms";
import { SUIKODEN_CHARACTERS } from "@/lib/suikodenCharacters";

export default function sitemap() {
  // lastModifiedは付けない。ビルド日時（new Date()）を入れると毎デプロイで全ページが
  // 「更新された」扱いになり、Googleがこの値自体を信用しなくなるため。
  const staticRoutes = [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/timeline`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/articles`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/editorial-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/sources`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/people`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/eras`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/mnemonics`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/idioms`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/year-mnemonics`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/japan-china-timeline`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/japan-china-relations`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/china-japan-eras`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/europe-china-timeline`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/world-china-timeline`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/printable-timeline`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/qin-fall`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/han-fall`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/sanguo-fall`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/jin-fall`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/sui-fall`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/tang-fall`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/song-fall`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/yuan-fall`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/ming-fall`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/qing-fall`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/terracotta-army`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/world-heritage`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/china-castles`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/ancient-towns`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/emperors`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/age-compare`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/rebellions`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/northern-peoples`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/five-hegemons-seven-states`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/place-names`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/china-capitals`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/ancient-capitals`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/dynasty-territory-map`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/silk-road`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/great-wall`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/hundred-schools`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/four-inventions`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/eto`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/shunsetsu`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/chinese-food`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/four-great-novels`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/four-beauties`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/harem-ranks`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/keju`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/eunuchs`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/women-rulers`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/tyrants`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/great-rulers`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/quiz`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/ichimon-itto`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/glossary`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/history-books`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/novelists`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/sanguo-battles`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/sanguo-comparison`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/sanguo-family-tree`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/sanguo-yanyi`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/chuhan-battles`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/chunqiu-zhanguo-battles`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/suitang-battles`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/song-yuan-battles`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/yangjiajiang`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/suikoden`, changeFrequency: "yearly", priority: 0.5 },
    ...SUIKODEN_CHARACTERS.map((c) => ({ url: `${SITE_URL}/suikoden/${c.slug}`, changeFrequency: "yearly", priority: 0.5 })),
    { url: `${SITE_URL}/saiyuki`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/houshin-engi`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/koei-sangokushi`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/musou`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/wuxia-games`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/kingdom`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/kusuriya`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/funny-episodes`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/dramas`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/drama-ranking`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/history-movies`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/history-manga`, changeFrequency: "yearly", priority: 0.6 },
  ];

  // ドラマの解説ページは本文の更新日（updatedAt）を持っているので、ここだけlastModifiedを付ける
  const dramaRoutes = DRAMAS.map((d) => ({
    url: `${SITE_URL}/dramas/${d.slug}`,
    lastModified: d.updatedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const eventRoutes = ERAS.flatMap((era) =>
    era.events.map((event) => {
      // 詳しい解説のある出来事は、その更新日をlastModifiedに付ける
      const detail = getEventDetail(event.slug);
      return {
        url: `${SITE_URL}/events/${event.slug}`,
        ...(detail && { lastModified: detail.updatedAt }),
        changeFrequency: "monthly",
        priority: detail ? 0.8 : 0.7,
      };
    })
  );

  // 人物情報が未登録の時代ページは実質空ページのためサイトマップから除外する
  const peopleRoutes = ERAS.filter((era) => getEraFigures(era).length > 0).map((era) => ({
    url: `${SITE_URL}/people/${era.id}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const eraRoutes = ERAS.map((era) => ({
    url: `${SITE_URL}/eras/${era.id}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // 伝記本文（bio）が用意されている人物のみ個別ページをサイトマップに含める
  const personRoutes = ERAS.flatMap((era) =>
    getEraFigures(era)
      .filter((p) => p.bio)
      .map((p) => ({
        url: `${SITE_URL}/people/${era.id}/${personSlug(p.name)}`,
          changeFrequency: "yearly",
        priority: 0.6,
      }))
  );

  // 故事成語の個別ページ（公開済みの語のみ）
  const idiomRoutes = IDIOMS.map((i) => ({
    url: `${SITE_URL}${idiomPath(i.slug)}`,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  // 英語版（/en）。日本語版と対になるページのみ
  const englishRoutes = [
    { url: `${SITE_URL}/en`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/en/eras`, changeFrequency: "monthly", priority: 0.5 },
    ...ERAS.map((era) => ({ url: `${SITE_URL}/en/eras/${era.id}`, changeFrequency: "monthly", priority: 0.5 })),
    ...ERAS.flatMap((era) => era.events.map((event) => ({ url: `${SITE_URL}/en/events/${event.slug}`, changeFrequency: "monthly", priority: 0.6 }))),
    { url: `${SITE_URL}/en/people`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/en/topics`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/en/timeline`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/en/about`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/en/editorial-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/en/sources`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/en/contact`, changeFrequency: "yearly", priority: 0.2 },
    ...FEATURE_SLUGS.map((s) => ({ url: `${SITE_URL}/en/${s}`, changeFrequency: "yearly", priority: 0.6 })),
    ...(FEATURE_SLUGS.includes("suikoden") ? SUIKODEN_CHARACTERS.map((c) => ({ url: `${SITE_URL}/en/suikoden/${c.slug}`, changeFrequency: "yearly", priority: 0.5 })) : []),
    ...(FEATURE_SLUGS.includes("dramas") ? DRAMAS.map((d) => ({ url: `${SITE_URL}/en/dramas/${d.slug}`, changeFrequency: "yearly", priority: 0.5 })) : []),
    ...getPeopleByEraEn().flatMap(({ people }) => people.map((p) => ({ url: `${SITE_URL}${p.href}`, changeFrequency: "yearly", priority: 0.5 }))),
  ];

  return [...staticRoutes, ...eventRoutes, ...peopleRoutes, ...eraRoutes, ...personRoutes, ...dramaRoutes, ...idiomRoutes, ...englishRoutes];
}
