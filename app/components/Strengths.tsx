"use client";

const strengths = [
  {
    number: "01",
    title: "事業家視点の課題診断",
    body: "経営者・事業者として積み重ねた対話の経験から、ROIとボトルネックを起点に「本当にやるべき自動化」を見極めます。技術の前に、投資対効果を設計します。",
    tags: ["課題診断", "ROI設計", "要件定義"],
  },
  {
    number: "02",
    title: "AI × 自動化の設計・実装",
    body: "生成AI・LINE/Slack Bot・複数SaaS統合・SaaS開発まで、AIを実務レベルで動かす設計と実装を一貫して担います。上流から手を動かすところまでを一人で完結できます。",
    tags: ["生成AI", "SaaS統合", "フルスタック開発"],
  },
  {
    number: "03",
    title: "定着まで見据えた運用設計",
    body: "Instagram「埼玉コレクト」（18,000フォロワー）をチームで運用してきた経験から、導入して終わりにせず、現場が使い続けられる仕組みとして設計します。",
    tags: ["運用設計", "チーム運営", "継続改善"],
  },
  {
    number: "04",
    title: "AI活用の社内内製化を推進",
    body: "各部署の依頼を代行するのではなく、依頼者自身が要件を言語化できるよう指導。プロンプト作成アプリを整備し、現場が自走でAIを使いこなせる状態をつくります。属人化を排し、組織全体のAI活用レベルを引き上げます。",
    tags: ["社内内製化", "人材育成", "プロンプト設計"],
  },
];

export default function Strengths() {
  return (
    <section
      id="strengths"
      style={{
        background: "var(--bg-1)",
        borderTop: "1px solid var(--brand-l)",
        padding: "clamp(72px, 9vw, 112px) 0",
      }}
    >
      <div className="sa-wrap">
        <div className="sec-eyebrow">Strengths</div>

        <h2
          style={{
            fontFamily: "var(--jp)",
            fontWeight: 900,
            fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
            letterSpacing: "-.025em",
            color: "var(--ink)",
            marginBottom: "1rem",
          }}
        >
          私が提供できる、4つの強み。
        </h2>
        <p
          style={{
            fontSize: ".88rem",
            color: "var(--muted)",
            lineHeight: 1.85,
            maxWidth: 480,
            marginBottom: "3.5rem",
          }}
        >
          技術スキルだけでなく、現場経験・対話力・運用知見を組み合わせた
          トータルな支援が特長です。
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {strengths.map((s) => (
            <div
              key={s.number}
              className="sa-card"
              style={{
                paddingTop: 0,
                overflow: "hidden",
                position: "relative",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Top gradient bar */}
              <div
                style={{
                  height: 4,
                  background: "linear-gradient(90deg, var(--brand), var(--teal))",
                  marginLeft: -28,
                  marginRight: -28,
                  marginBottom: 28,
                  marginTop: 0,
                }}
              />

              <span
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: "2rem",
                  fontWeight: 500,
                  color: "var(--brand-l)",
                  display: "block",
                  marginBottom: "1.25rem",
                  lineHeight: 1,
                }}
              >
                {s.number}
              </span>

              <h3
                style={{
                  fontFamily: "var(--jp)",
                  fontWeight: 900,
                  fontSize: "1rem",
                  color: "var(--ink)",
                  marginBottom: "1rem",
                  lineHeight: 1.5,
                }}
              >
                {s.title}
              </h3>

              <p
                style={{
                  fontSize: ".82rem",
                  color: "var(--muted)",
                  lineHeight: 1.85,
                  marginBottom: "1.5rem",
                  flex: 1,
                }}
              >
                {s.body}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "auto" }}>
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: ".56rem",
                      letterSpacing: ".1em",
                      background: "var(--brand-s)",
                      color: "var(--brand)",
                      border: "1px solid var(--brand-l)",
                      padding: "3px 10px",
                      borderRadius: 999,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
