import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { notFound } from "next/navigation";
import { ERAS, ERA_ALIASES, COLORS, stripRuby, getEraFigures, buildOpenGraph, buildTwitter, displayPeriod } from "@/lib/data";
import { SealMark, PersonGrid, MiscLinksSection } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";

export function generateStaticParams() {
  return ERAS.map((era) => ({ eraId: era.id }));
}

export function generateMetadata({ params }) {
  const era = ERAS.find((e) => e.id === params.eraId);
  if (!era) return {};
  const alias = stripRuby(ERA_ALIASES[era.id]);
  const eraName = stripRuby(era.name);
  const title = `${eraName}の人物一覧${alias ? `（${alias}）` : ""}`;
  const description = `${eraName}（${displayPeriod(era.period)}）に登場する主要人物と、ゆかりの出来事をまとめて紹介します。${
    alias ? `${alias}` : eraName
  }の人物について知りたい方はこちら。`;
  const path = `/people/${era.id}`;
  const image = { title: `${eraName}の人物一覧`, subtitle: alias || "", kicker: displayPeriod(era.period), seal: era.seal };
  const hasFigures = getEraFigures(era).length > 0;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: buildOpenGraph({ title, description, path, image }),
    twitter: buildTwitter({ title, description }),
    // 人物情報が未登録のページはインデックス対象から外す
    ...(hasFigures ? {} : { robots: { index: false, follow: true } }),
  };
}

export default function EraPeoplePage({ params }) {
  const era = ERAS.find((e) => e.id === params.eraId);
  if (!era) notFound();
  const people = getEraFigures(era);
  const alias = ERA_ALIASES[era.id];

  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <div className="max-w-2xl mx-auto px-6 py-10">
        <Breadcrumbs
          items={[
            { name: "ホーム", href: "/" },
            { name: "人物事典", href: "/people" },
            { name: `${era.name}の人物`, href: `/people/${era.id}` },
          ]}
        />

        <div className="flex items-center gap-3 mt-5 mb-4">
          <SealMark char={era.seal} active />
          <div style={{ fontSize: 12, color: COLORS.goldText, fontFamily: "var(--font-serif), serif" }}><RubyText text={displayPeriod(era.period)} /></div>
        </div>

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 24, fontWeight: 900, color: COLORS.ink }}>
          <RubyText text={era.name} />の人物一覧
          {alias && (
            <span style={{ fontSize: 13, color: COLORS.inkSoft, fontWeight: 400, marginLeft: 8 }}>（<RubyText text={alias} />）</span>
          )}
        </h1>

        {era.description && (
          <p style={{ fontSize: 13, lineHeight: 1.8, color: COLORS.inkSoft, marginTop: 10 }}><RubyText text={era.description} /></p>
        )}

        <Link href={`/eras/${era.id}`} className="inline-block mt-3" style={{ color: COLORS.vermilion, fontSize: 13, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
          この時代の流れを読む →
        </Link>

        <div className="mt-8">
          {people.length > 0 ? (
            <PersonGrid people={people} eraId={era.id} />
          ) : (
            <div className="px-3 py-6 text-center" style={{ border: `1px dashed ${COLORS.mist}`, backgroundColor: "#FBF8F0" }}>
              <div style={{ fontSize: 12, color: COLORS.note }}>この時代の人物情報はまだ登録されていません</div>
            </div>
          )}
        </div>

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <Link href={`/eras/${era.id}`} style={{ color: COLORS.vermilion, fontSize: 13, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
            <RubyText text={era.name} />とはどんな時代？（時代解説・年表）→
          </Link>
        </div>

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
