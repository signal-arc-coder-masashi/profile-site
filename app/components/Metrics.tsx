"use client";

/* ── 実績サマリー（数字帯）─────────────────────────
   Signal Arc LP と数値を統一し、成果の「規模」を第一印象で示す。 */
const metrics = [
  { value: "123", unit: "リポジトリ", label: "約7か月で構築（GitHub実測）" },
  { value: "1.2", unit: "万件", label: "自動テスト（本体約34万行）" },
  { value: "230", unit: "件/月", label: "書類選考を全自動化" },
  { value: "250", unit: "万円/年", label: "採用事務コスト削減（試算）" },
  { value: "15", unit: "年", label: "会社経営（代表取締役）" },
  { value: "4", unit: "業種+", label: "横断の自動化実績" },
];

export default function Metrics() {
  return (
    <section
      style={{
        background: "var(--ink)",
        padding: "40px 0",
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "28px 16px",
          }}
          className="metrics-grid"
        >
          {metrics.map((m) => (
            <div key={m.label} style={{ textAlign: "center" }}>
              <p
                style={{
                  fontFamily: "var(--jp)",
                  fontWeight: 900,
                  color: "#fff",
                  lineHeight: 1,
                  fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                  letterSpacing: "-.02em",
                }}
              >
                {m.value}
                <span
                  style={{
                    fontSize: ".62em",
                    color: "var(--brand-b)",
                    marginLeft: 2,
                    fontWeight: 700,
                  }}
                >
                  {m.unit}
                </span>
              </p>
              <p
                style={{
                  fontSize: ".68rem",
                  color: "rgba(255,255,255,.62)",
                  marginTop: 8,
                  letterSpacing: ".04em",
                  lineHeight: 1.5,
                }}
              >
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 640px) {
          .metrics-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (min-width: 900px) {
          .metrics-grid {
            grid-template-columns: repeat(6, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
