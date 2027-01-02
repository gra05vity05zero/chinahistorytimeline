import Link from "next/link";
import { COLORS } from "@/lib/constants";
import { RubyText } from "@/components/Ruby";
import MapScroller from "@/components/MapScroller";

// 上から下へ枝分かれする家系図。線は globals.css の .ftree で引く。
// 文言はすべて呼び出し側から渡す（adoptedLabel・motherLabel は日英で変わるため）。
// node.href があれば名前を人物ページへのリンクにする。養子は点線の枠と線で表す。
function NodeBox({ node, color, motherLabel, adoptedLabel, boxWidth = 73 }) {
  const style = {
    display: "inline-block",
    width: boxWidth,
    padding: "5px 2px",
    fontSize: 11,
    lineHeight: 1.45,
    textAlign: "center",
    color: node.emperor ? "#fff" : COLORS.inkSoft,
    backgroundColor: node.emperor ? color : "#FBF8F0",
    border: `${node.key || node.emperor ? 2 : 1}px ${node.adopted ? "dashed" : "solid"} ${node.adopted && node.emperor ? COLORS.ink : node.key || node.emperor ? color : COLORS.mist}`,
  };
  const nameStyle = { fontSize: 13.5, fontWeight: 700, lineHeight: 1.7, color: node.emperor ? "#fff" : COLORS.ink };
  return (
    <span style={style}>
      {node.portrait && (
        // すぐ下に名前があるので alt は空にする
        // eslint-disable-next-line @next/next/no-img-element
        <img src={node.portrait} alt="" width={60} height={60} loading="lazy" decoding="async" style={{ display: "block", width: 60, height: 60, margin: "1px auto 3px", border: `1px solid ${COLORS.mist}` }} />
      )}
      <span style={{ display: "block" }}>
        {node.href ? (
          <Link href={node.href} style={{ ...nameStyle, textDecoration: "underline", textUnderlineOffset: 3 }}><RubyText text={node.name} /></Link>
        ) : (
          <span style={nameStyle}><RubyText text={node.name} /></span>
        )}
      </span>
      {node.zh && <span lang="ja" style={{ display: "block" }}>{node.zh}</span>}
      {node.title && <span style={{ display: "block", fontWeight: 700 }}>{node.title}</span>}
      {node.years && <span style={{ display: "block" }}>{node.years}</span>}
      {node.adopted && <span style={{ display: "block" }}>{adoptedLabel}</span>}
      {node.mother && <span style={{ display: "block" }}>{motherLabel}<RubyText text={node.mother} /></span>}
      {node.note && <span style={{ display: "block" }}><RubyText text={node.note} /></span>}
    </span>
  );
}

function Branch({ node, ...rest }) {
  return (
    <li className={node.adopted ? "ftree-adopted" : undefined}>
      <NodeBox node={node} {...rest} />
      {node.children?.length > 0 && (
        <ul>
          {node.children.map((c, i) => <Branch key={i} node={c} {...rest} />)}
        </ul>
      )}
    </li>
  );
}

export function FamilyTree({ tree, color, motherLabel, adoptedLabel, label, boxWidth, focusX = 0.5 }) {
  return (
    <div role="group" aria-label={label} style={{ backgroundColor: "#F3ECD9", border: "1px solid #DCD3B8" }}>
      <MapScroller focusX={focusX}>
        <ul className="ftree">
          <Branch node={tree} color={color} motherLabel={motherLabel} adoptedLabel={adoptedLabel} boxWidth={boxWidth} />
        </ul>
      </MapScroller>
    </div>
  );
}
