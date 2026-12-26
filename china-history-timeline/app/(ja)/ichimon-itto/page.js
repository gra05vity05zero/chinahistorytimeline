import { COLORS, SITE_NAME, buildOpenGraph, buildTwitter } from "@/lib/data";
import { BackToTopButton, NavButton, MiscLinksSection, InArticleAd, ArticleEndAd } from "@/components/Shared";
import { RubyText } from "@/components/Ruby";
import { bilingualAlternates } from "@/lib/en";
import { ArticleDates, ArticleEndMatter } from "@/components/TrustBlocks";
import { AnswerVisibility, Answer } from "@/components/IchimonAnswers";
import { PageJsonLd } from "@/components/JsonLd";
import { ICHIMON_SECTIONS, ICHIMON_QUESTIONS } from "@/lib/ichimonQuestions";

// 定期テスト・入試で問われる「〇〇したのは何という王朝？」形式の一問一答。
// Search Console で問題文そのままの検索（例: 八王の乱が起こった当時の統一王朝は何）が多かったため、
// 問いを見出しにして、答えを最初の一行に置く。問題は lib/ichimonQuestions.js
const COUNT = ICHIMON_QUESTIONS.length;
const SECTIONS = ICHIMON_SECTIONS.map((s) => ({ ...s, items: ICHIMON_QUESTIONS.filter((it) => it.section === s.id) }));
const FAQ = ICHIMON_QUESTIONS.map((it) => ({ q: it.question, a: `${it.answer}。${it.explanation}` }));

const PATH = "/ichimon-itto";
const title = `中国史 一問一答｜テストによく出る王朝の問題と答え${COUNT}`;
const fullTitle = `${title} | ${SITE_NAME}`;
const description =
  `「八王の乱が起こった当時の統一王朝は？」「孫権が建国したのは？」「清が滅亡したのは何世紀？」など、中学・高校の歴史や世界史のテストによく出る中国史の問題${COUNT}問を、答えと短い解説つきで時代順にまとめました。`;

export const metadata = {
  title,
  description,
  alternates: bilingualAlternates(PATH, "ja"),
  openGraph: buildOpenGraph({ title: fullTitle, description, path: PATH, type: "article" }),
  twitter: buildTwitter({ title: fullTitle, description }),
};

const serif = "var(--font-serif), serif";

export default function IchimonIttoPage() {
  return (
    <div style={{ backgroundColor: COLORS.paper, minHeight: "100%" }}>
      <div className="max-w-2xl mx-auto px-6 py-12">
        <BackToTopButton />

        <h1 style={{ fontFamily: serif, fontSize: 26, fontWeight: 900, color: COLORS.ink, marginTop: 16, marginBottom: 14 }}>
          中国史 一問一答
          <span style={{ display: "block", fontSize: 15, fontWeight: 700, color: COLORS.inkSoft, marginTop: 6 }}>テストによく出る王朝の問題と答え{COUNT}</span>
        </h1>
        <ArticleDates path={PATH} />
        <PageJsonLd path={PATH} title={title} description={description} breadcrumbName="中国史 一問一答" faq={FAQ} />
        <p style={{ fontSize: 13.5, lineHeight: 1.9, color: COLORS.inkSoft, marginBottom: 14 }}>
          中学・高校の歴史や世界史のテストでは、「〇〇を建てたのは誰？」「〇〇が起きたときの王朝は？」という形で中国史が出題されます。
          よく出る{COUNT}問を時代の順に並べ、答えと短い解説をつけました。「答えをすべてかくす」を押すと、問題だけを見て自分で言えるか試せます。
        </p>

        <AnswerVisibility>
          <nav aria-label="目次" style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "12px 16px", marginTop: 20, marginBottom: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.ink, marginBottom: 6 }}>目次</div>
            <ol style={{ fontSize: 12.5, lineHeight: 1.9, paddingLeft: 18, listStyle: "decimal" }}>
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} style={{ color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                    <RubyText text={s.heading} />
                  </a>
                  <span style={{ color: COLORS.inkSoft }}>（{s.items.length}問）</span>
                </li>
              ))}
            </ol>
          </nav>

          <InArticleAd />

          {(() => {
            let n = 0;
            return SECTIONS.map((s) => (
              <section key={s.id} id={s.id} style={{ marginTop: 28, scrollMarginTop: 16 }}>
                <h2 style={{ fontFamily: serif, fontSize: 19, fontWeight: 900, color: COLORS.ink, marginBottom: 12 }}>
                  <RubyText text={s.heading} />
                </h2>
                <div className="flex flex-col gap-3">
                  {s.items.map((it) => {
                    n += 1;
                    return (
                      <div key={it.id} id={it.id} className="target:outline target:outline-2 target:outline-[#B8863B]" style={{ backgroundColor: "#FBF8F0", border: "1px solid #DCD3B8", padding: "14px 16px", scrollMarginTop: 16 }}>
                        <h3 style={{ fontFamily: serif, fontSize: 14.5, fontWeight: 700, color: COLORS.ink, lineHeight: 1.7 }}>
                          <a href={`#${it.id}`} title="この問題へのリンク" className="hover:underline" style={{ color: COLORS.goldText, marginRight: 6 }}>Q{n}.</a>
                          <RubyText text={it.question} />
                        </h3>
                        <Answer>
                          <p style={{ fontFamily: serif, fontSize: 17, fontWeight: 700, color: COLORS.vermilion, marginTop: 6 }}>
                            <span style={{ fontSize: 12, color: COLORS.inkSoft, marginRight: 6 }}>答え</span>
                            <RubyText text={it.answer} />
                          </p>
                          <p style={{ fontSize: 12.5, lineHeight: 1.8, color: COLORS.inkSoft, marginTop: 6 }}>
                            <RubyText text={it.explanation} />
                          </p>
                          {it.href && (
                            <a href={it.href} style={{ display: "inline-block", marginTop: 6, fontSize: 12, color: COLORS.vermilion, textDecoration: "underline", textDecorationColor: COLORS.mist }}>
                              くわしく読む →
                            </a>
                          )}
                        </Answer>
                      </div>
                    );
                  })}
                </div>
              </section>
            ));
          })()}
        </AnswerVisibility>

        <section style={{ marginTop: 32 }}>
          <div className="flex items-center gap-2.5 flex-wrap">
            <NavButton href="/quiz" variant="solid">クイズに挑戦する</NavButton>
            <NavButton href="/mnemonics" variant="outline">王朝の覚え方を見る</NavButton>
            <NavButton href="/year-mnemonics" variant="outline">年号ゴロ合わせ</NavButton>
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
