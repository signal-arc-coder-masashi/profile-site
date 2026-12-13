/* ── 実績サマリー（ヒーロー下端に重ねる数値カード）─────────
   Signal Arc LP・職務経歴書マスターと数値を統一（DESIGN_SPEC.md §3）。
   数字は大きく・単位は小さく・出典は mono。暗い帯は使わない。 */
const metrics = [
  { value: "152", unit: "リポジトリ", label: ["業務システム・", "自社SaaS"], src: "GitHub全体・2025年5月〜" },
  { value: "1.2", unit: "万件", label: "自動テスト", src: "本体コード約42万行" },
  { value: "260", unit: "人/月", label: ["応募書類を", "AIが一次判定"], src: "直近3か月の実測平均" },
  { value: "210", unit: "万円/年〜", label: ["生み出した", "事務時間の", "金額換算"], src: "実測件数×公開調査の平均時間" },
];

export default function Metrics() {
  return (
    <section aria-label="主要な実績" style={{ position: "relative", zIndex: 2, marginTop: -88, paddingBottom: 24 }}>
      <div className="sa-wrap">
        <div className="sa-nums">
          {metrics.map((m) => (
            <div key={m.src} className="sa-num">
              <p className="n">
                {m.value}
                <small>{m.unit}</small>
              </p>
              <p className="l">
                {(Array.isArray(m.label) ? m.label : [m.label]).map((t) => (
                  <span key={t} className="pw">{t}</span>
                ))}
              </p>
              <p className="s">{m.src}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
