// Index for /en/search. Same item shape as lib/searchIndex.js: { type, href, title, note, text, keys }.
import { ERAS_EN, CATEGORY_LABEL_EN, displayPeriodEn, displayYearEn, getEventPeopleEn, getPeopleByEraEn } from "@/lib/en";
import { FEATURES_READY } from "@/lib/en/features";
import { getSortedDramasEn } from "@/lib/en/dramas";
import { SUIKODEN_CHARACTERS, suikodenCharacterPath } from "@/lib/suikodenCharacters";

export function buildSearchIndexEn() {
  const eraName = new Map(ERAS_EN.map((era) => [era.id, era.name]));

  const people = getPeopleByEraEn().flatMap(({ era, people: list }) =>
    list.map((p) => ({
      type: "person",
      href: p.href,
      title: p.name,
      note: era.name,
      text: p.description,
      keys: [p.name.replace(/\s*\(.*$/, ""), p.jaSlug],
    }))
  );

  const eras = ERAS_EN.map((era) => ({
    type: "era",
    href: `/en/eras/${era.id}`,
    title: era.name,
    note: displayPeriodEn(era.period),
    text: era.description,
    keys: [],
  }));

  const articles = FEATURES_READY.map((f) => ({ type: "article", href: `/en/${f.slug}`, title: f.title, note: "", text: f.blurb, keys: [] }));

  const dramas = getSortedDramasEn().map((d) => ({
    type: "drama",
    href: `/en/dramas/${d.slug}`,
    title: d.title,
    note: d.eraIds.map((id) => eraName.get(id)).join(", "),
    text: d.summary,
    keys: [d.alt, ...d.characters.flatMap((c) => [c.role, c.real])].filter(Boolean),
  }));

  const suikoden = SUIKODEN_CHARACTERS.map((c) => ({
    type: "suikoden",
    href: suikodenCharacterPath(c.slug, "en"),
    title: c.en.name,
    note: "Water Margin",
    text: c.en.description,
    keys: [c.en.nickname],
  }));

  const events = ERAS_EN.flatMap((era) =>
    era.events.map((ev) => ({
      type: "event",
      href: `/en/events/${ev.slug}`,
      title: ev.title,
      note: `${era.name} · ${displayYearEn(ev.year)}`,
      text: ev.summary,
      keys: [CATEGORY_LABEL_EN[ev.category], ...getEventPeopleEn(ev.slug).map((p) => p.name)].filter(Boolean),
    }))
  );

  return [...people, ...eras, ...articles, ...dramas, ...suikoden, ...events];
}
