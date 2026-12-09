import { COLORS } from "@/lib/constants";
import { HeritageThumb } from "@/components/Shared";
import { galleryCredit } from "@/lib/worldHeritageGallery";

// 遺産カードの下に並べる追加写真（2列）。各写真の下に作者とライセンスを表示する。
export function HeritageGallery({ photos, name, lang = "ja" }) {
  if (!photos?.length) return null;
  return (
    <div className="grid grid-cols-2 gap-2 px-3 pb-3">
      {photos.map((p, i) => (
        <figure key={p.imageUrl} style={{ margin: 0 }}>
          <div style={{ aspectRatio: "4 / 3", backgroundColor: "#EFE7D0", border: `1px solid ${COLORS.mist}`, overflow: "hidden" }}>
            <HeritageThumb imageUrl={p.imageUrl} name={p.caption?.[lang] || (lang === "ja" ? `${name}の写真${i + 1}` : `${name}, photo ${i + 1}`)} type="building" objectPosition="center" />
          </div>
          <figcaption style={{ marginTop: 3, lineHeight: 1.4 }}>
            {p.caption?.[lang] && <div style={{ fontSize: 11, color: COLORS.inkSoft }}>{p.caption[lang]}</div>}
            <div style={{ fontSize: 9.5, color: COLORS.mist }}>{galleryCredit(p, lang)}</div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
