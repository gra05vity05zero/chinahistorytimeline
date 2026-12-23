import { COLORS, SITE_NAME, buildOpenGraph, buildTwitter } from "@/lib/data";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";
import { PlaceNameFinder } from "@/components/PlaceNameFinder";
import { bilingualAlternates } from "@/lib/en";
import { PageJsonLd } from "@/components/JsonLd";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";
import { PLACE_NAMES } from "@/lib/placeNames";

const PATH = "/place-names";
const title = "中国の昔の地名と今の地名一覧｜長安は今のどこ？建康・汴京・大都も地図で解説";
const fullTitle = `${title} | ${SITE_NAME}`;
const description = `長安は今の西安、建康（建業）は南京、汴京（開封）、臨安は杭州、大都は北京。中国史に出てくる都・古戦場・地方の名前${PLACE_NAMES.length}か所が、今のどこにあたるかを地図つきで一覧にしました。昔の名前・今の名前・読みがなで検索できます。`;

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates(PATH, "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: PATH, image: { title: "中国の昔の地名と今の地名", subtitle: "長安は今のどこ？地図で引ける地名今昔" } }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

const FAQ = [
  { q: "長安は今のどこ？", a: "陝西省の西安市です。前漢や唐の都として栄え、明の時代に「西安」と改められました。秦の都の咸陽は、西安の北西にある今の咸陽市です。" },
  { q: "建康・建業・金陵は今のどこ？", a: "いずれも江蘇省の南京市です。三国の呉では「建業」、東晋と南朝では「建康」と呼ばれ、古くは「金陵」とも呼ばれました。明の初めに都となり、のちに北京に対して「南京」と呼ばれるようになりました。" },
  { q: "汴京（東京開封府）は今のどこ？", a: "河南省の開封市です。北宋の都で、正式には「東京開封府」といいました。『水滸伝』の「東京」はこの開封のことで、日本の東京とは関係ありません。" },
  { q: "臨安は今のどこ？", a: "浙江省の杭州市です。北宋が滅んだあと、南宋が都としました。" },
  { q: "大都・燕京は今のどこ？", a: "どちらも今の北京市です。元のクビライが築いた都が「大都」、遼の時代の呼び名が「燕京」です。明の永楽帝が都を移して「北京」と名づけました。" },
];

const H2 = { fontFamily: "var(--font-serif), serif", fontSize: 19, fontWeight: 900, color: COLORS.ink, marginTop: 40, marginBottom: 12, paddingLeft: 10, borderLeft: `4px solid ${COLORS.vermilion}` };
const TEXT = { fontSize: 13.5, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 14 };
const CARD = { backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8" };

export default function PlaceNamesPage() {
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: "var(--font-serif), serif", fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>中国の昔の地名と今の地名</h1>
        <ArticleDates path={PATH} />
        <PageJsonLd path={PATH} title={title} description={description} breadcrumbName="中国の昔の地名と今の地名" faq={FAQ} />
        <p style={TEXT}>
          <RubyText
            text={
              "中国史の本や『三国志』『キングダム』を読んでいると、「{{長安|ちょうあん}}」「{{建康|けんこう}}」「{{汴京|べんけい}}」のように、今の地図では見つからない地名がたくさん出てきます。" +
              "中国の都市は、王朝が替わるたびに名前が変わることが多く、同じ場所に時代ごとに別の名前がついています。" +
              `このページでは、中国史によく出てくる都・古戦場・地方の名前${PLACE_NAMES.length}か所について、今のどこにあたるかを地図とあわせてまとめました。`
            }
          />
        </p>

        <div style={{ ...CARD, padding: "12px 16px", marginBottom: 8, borderLeft: `4px solid ${COLORS.gold}` }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.goldText }}>よく調べられる地名</div>
          <p style={{ fontSize: 13.5, lineHeight: 1.9, color: COLORS.ink, marginTop: 4 }}>
            <RubyText text="{{長安|ちょうあん}}＝西安／{{建康|けんこう}}・{{建業|けんぎょう}}・{{金陵|きんりょう}}＝南京／{{汴京|べんけい}}＝開封／{{臨安|りんあん}}＝杭州／{{大都|だいと}}・{{燕京|えんけい}}＝北京／{{盛京|せいけい}}・{{奉天|ほうてん}}＝瀋陽" />
          </p>
        </div>

        <h2 style={H2}>地名を検索する・地図で見る</h2>
        <PlaceNameFinder places={PLACE_NAMES} />

        <InArticleAd />

        <h2 style={H2}>中国の地名はなぜよく変わるのか</h2>
        <p style={TEXT}>
          <RubyText
            text={
              "中国では、新しい王朝が都を定めるとき、前の王朝とは違う名前をつけることがよくありました。たとえば南京は、呉の「{{建業|けんぎょう}}」、東晋・南朝の「{{建康|けんこう}}」、明の「応天府」、清の「{{江寧|こうねい}}」と、時代ごとに呼び名が変わっています。" +
              "北京も、元の「{{大都|だいと}}」から明の初めには「{{北平|ほくへい}}」（北を平定した）となり、永楽帝が都を移して「北京」になりました。"
            }
          />
        </p>
        <p style={TEXT}>
          <RubyText
            text={
              "また、地方の区分も時代によって変わります。漢の時代は「郡」と「県」、唐の時代は「州」、宋の時代以降は大きな都市に「府」が置かれ、同じ町が「〇〇郡」「〇〇州」「〇〇府」と呼び分けられました。" +
              "三国志に出てくる「{{荊州|けいしゅう}}」「{{益州|えきしゅう}}」のような州は、今の省に近い広い地域を指す名前で、今の荊州市や揚州市とは範囲がまったく違うことに注意が必要です。"
            }
          />
        </p>
        <p style={TEXT}>
          古戦場は、何百年もたつうちに川の流れや地形が変わり、正確な場所がわからなくなったものが少なくありません。このページでは、場所に諸説がある古戦場には一般的な比定地を載せ、説明にその旨を書いています。
        </p>

        <h2 style={H2}>よくある疑問</h2>
        {FAQ.map((f) => (
          <div key={f.q} style={{ ...CARD, padding: "12px 16px", marginBottom: 10 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: COLORS.ink }}>Q. {f.q}</div>
            <p style={{ fontSize: 13, lineHeight: 1.85, color: COLORS.inkSoft, marginTop: 6 }}>{f.a}</p>
          </div>
        ))}

        <section style={{ marginTop: 32 }}>
          <div className="flex items-center gap-2.5 flex-wrap">
            <NavButton href="/china-capitals" variant="solid">
              歴代王朝の都一覧
            </NavButton>
            <NavButton href="/ancient-capitals" variant="outline">
              古都の今と観光地
            </NavButton>
            <NavButton href="/sanguo-battles" variant="outline">
              三国時代の合戦マップ
            </NavButton>
          </div>
        </section>

        <ArticleEndMatter path={PATH} />

        <ArticleEndAd />

        <div className="mt-10 pt-6" style={{ borderTop: `1px solid ${COLORS.mist}` }}>
          <MiscLinksSection />
        </div>
      </div>
    </div>
  );
}
