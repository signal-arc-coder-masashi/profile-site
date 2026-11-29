/* ── 実績サマリー（ヒーロー下端に重ねる数値カード）─────────
   Signal Arc LP・職務経歴書マスターと数値を統一（DESIGN_SPEC.md §3）。
   数字は大きく・単位は小さく・出典は mono。暗い帯は使わない。 */
const metrics = [
  { value: "152", unit: "リポジトリ", label: "業務システム・自社SaaS", src: "GitHub全体・2025年5月〜" },
  { value: "1.2", unit: "万件", label: "自動テスト", src: "本体コード約42万行" },
  { value: "230", unit: "件/月", label: "書類選考を全自動化", src: "実質1名で運用" },
  { value: "250", unit: "万円/年", label: "採用事務コスト削減", src: "保守的な試算" },
];

export default function Metrics() {
  return (
    <section aria-label="主要な実績" style={{ position: "relative", zIndex: 2, marginTop: -88, paddingBottom: 24 }}>
      <div className="sa-wrap">
        <div className="sa-nums">
          {metrics.map((m) => (
            <div key={m.label} className="sa-num">
              <p className="n">
                {m.value}
                <small>{m.unit}</small>
              </p>
              <p className="l">{m.label}</p>
              <p className="s">{m.src}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
