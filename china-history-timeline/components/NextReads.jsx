import Link from "next/link";
import { COLORS } from "@/lib/data";
import { NEXT_READS } from "@/lib/nextReads";

// 特集ページの本文末に置く「次に読む」。行き先は lib/nextReads.js にパスごとに書く。
// 末尾のリンク集（テーマ別に読む）より前、読み終えたところで目に入る位置に置く
export function NextReads({ path }) {
  const items = NEXT_READS[path];
  if (!items?.length) return null;
  return (
    <section className="mt-10" aria-labelledby="next-reads" data-next-reads={path}>
      <h2
        id="next-reads"
        style={{ fontFamily: "var(--font-serif), serif", fontSize: 18, fontWeight: 900, color: COLORS.ink, marginBottom: 10 }}
      >
        次に読む
      </h2>
      <ol className="flex flex-col gap-2">
        {items.map((item, i) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="flex items-center gap-3 px-3 py-3 hover:opacity-90"
              style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", borderLeft: `3px solid ${COLORS.vermilion}` }}
            >
              <span
                className="shrink-0 text-center"
                style={{ fontFamily: "var(--font-serif), serif", fontSize: 13, fontWeight: 700, color: COLORS.goldText, width: 18 }}
              >
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block" style={{ fontFamily: "var(--font-serif), serif", fontSize: 14.5, fontWeight: 700, color: COLORS.ink }}>
                  {item.title}
                </span>
                <span className="block" style={{ fontSize: 12, lineHeight: 1.7, color: COLORS.inkSoft, marginTop: 2 }}>
                  {item.note}
                </span>
              </span>
              <span aria-hidden="true" className="shrink-0" style={{ color: COLORS.vermilion, fontSize: 14 }}>
                →
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
