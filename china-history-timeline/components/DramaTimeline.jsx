import Link from "next/link";
import { COLORS } from "@/lib/constants";
import { RubyText } from "@/components/Ruby";

// 「中国時代劇ドラマ年表」。日英共通。
// groups: [{ id, name, period, href, works: [{ key, when, title, meta, who, lead, links: [{ href, label }], detail }] }]
// t: { badges: { real, fic }, jump }
const serif = { fontFamily: "var(--font-serif), serif" };
const linkStyle = { color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist };

function Badge({ lead, label }) {
  const color = lead === "real" ? COLORS.vermilion : COLORS.gold;
  return (
    <span style={{ fontSize: 10, fontWeight: 700, color, border: `1px solid ${color}`, padding: "0 5px", lineHeight: 1.7, whiteSpace: "nowrap" }}>
      {label}
    </span>
  );
}

export function DramaTimeline({ groups, t }) {
  return (
    <>
      <nav aria-label={t.jump} className="flex flex-wrap gap-x-4 gap-y-1" style={{ fontSize: 12.5, marginBottom: 14 }}>
        {groups.map((g) => (
          <a key={g.id} href={`#timeline-${g.id}`} style={linkStyle}>
            <RubyText text={g.name} />（{g.works.length}）
          </a>
        ))}
      </nav>
      {groups.map((g) => (
        <section key={g.id} id={`timeline-${g.id}`} style={{ marginBottom: 22, scrollMarginTop: 16 }}>
          <h3 className="flex items-baseline gap-2 flex-wrap" style={{ ...serif, fontSize: 16, fontWeight: 900, backgroundColor: "#F3ECD9", borderLeft: `4px solid ${COLORS.vermilion}`, padding: "6px 10px" }}>
            <Link href={g.href} style={{ color: COLORS.ink }}>
              <RubyText text={g.name} />
            </Link>
            <span style={{ fontSize: 11, fontWeight: 400, color: COLORS.inkSoft }}>
              <RubyText text={g.period} />
            </span>
          </h3>
          <ol style={{ listStyle: "none", margin: "0 0 0 6px", padding: 0, borderLeft: `2px solid ${COLORS.mist}` }}>
            {g.works.map((w) => (
              <li key={w.key} style={{ position: "relative", padding: "10px 0 2px 16px" }}>
                <span aria-hidden style={{ position: "absolute", left: -6, top: 16, width: 10, height: 10, borderRadius: "50%", backgroundColor: w.detail ? COLORS.vermilion : COLORS.paper, border: `2px solid ${w.detail ? COLORS.vermilion : COLORS.gold}` }} />
                <div className="flex items-center gap-2 flex-wrap" style={{ fontSize: 11.5, color: COLORS.gold, fontWeight: 700 }}>
                  <RubyText text={w.when} />
                  <Badge lead={w.lead} label={t.badges[w.lead]} />
                </div>
                <div style={{ ...serif, fontSize: 15, fontWeight: 700, lineHeight: 1.6, color: COLORS.ink }}>
                  {w.detail ? <Link href={w.detail.href} style={linkStyle}><RubyText text={w.title} /></Link> : <RubyText text={w.title} />}
                </div>
                <div style={{ fontSize: 11.5, color: COLORS.inkSoft }}>
                  <RubyText text={w.meta} />
                </div>
                <div style={{ fontSize: 12.5, lineHeight: 1.8, color: COLORS.inkSoft }}>
                  <RubyText text={w.who} />
                </div>
                {(w.detail || w.links.length > 0) && (
                  <div className="flex flex-wrap gap-x-4" style={{ fontSize: 12 }}>
                    {w.detail && <Link href={w.detail.href} style={linkStyle}>{w.detail.label}</Link>}
                    {w.links.map((l) => (
                      <Link key={l.href} href={l.href} style={linkStyle}>{l.label}</Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </>
  );
}
