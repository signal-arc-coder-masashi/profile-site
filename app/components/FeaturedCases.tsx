/* ── 主要事例（左右交互 50/50 ブロック）──────────────────
   TCD VALUE 型の構造（画像と本文を左右交互に置く）を借用。
   画像: 実物スクショはブラウザ枠つき、それ以外はブランド生成画像。 */
type Case = {
  tag: string;
  title: string[]; // 見出しは文節ごとに分けて語中改行を防ぐ
  img: string;
  alt: string;
  frame: boolean;
  steps: { k: string; v: string }[];
  chips: { t: string; teal?: boolean }[];
  link?: { href: string; label: string };
};

const cases: Case[] = [
  {
    tag: "01 / 医療法人グループ・採用業務",
    title: ["採用業務の", "全工程を", "自動化"],
    img: "/images/sa/case_recruit-dx.webp",
    alt: "採用業務の承認をSlack上のボタン操作で進めるデモ画面",
    frame: true,
    steps: [
      { k: "課題", v: "月200件を超えて増え続ける応募（現在は月400件超）を、複数名の手作業で回していた。" },
      { k: "施策", v: "HERP・SmartHR・Jobgram・求人媒体6社をSlack Botで統合。初期11週で本番52機能を立ち上げ、以降も拡張。" },
      { k: "成果", v: "採用の子タスク257件中243件が完了。月約260人の応募書類をAIが一次判定し、実質1名で運用できる規模へ。" },
    ],
    chips: [{ t: "完了率 95%" }, { t: "結論まで中央値0.2日", teal: true }, { t: "自動送信3,118件" }],
    link: { href: "https://signal-arc-lp.vercel.app/recruit-dx.html", label: "採用DXの仕組みを見る" },
  },
  {
    tag: "02 / Slack Bot・勤怠承認",
    title: ["勤怠承認を", "Slackで", "完結"],
    img: "/images/sa/case_slack-bot.webp",
    alt: "勤怠の申請から承認までをSlack上で完結させるデモ画面",
    frame: true,
    steps: [
      { k: "課題", v: "申請・承認・差し戻しが複数の画面に分かれ、確認の往復が発生していた。" },
      { k: "施策", v: "Slackのボタン操作だけで承認経路を自動で振り分け、エラー検知と一覧ダッシュボードを一体化。" },
      { k: "成果", v: "申請から承認・差し戻しまでがSlack上で完結し、確認の往復がひとつの画面に。" },
    ],
    chips: [{ t: "Slack Bot" }, { t: "勤怠管理API" }, { t: "承認フロー", teal: true }],
    link: { href: "https://signal-arc-lp.vercel.app/slack-bot.html", label: "勤怠承認DXを見る" },
  },
  {
    tag: "03 / 建築設計事務所・Web解析",
    title: ["GA4月次レポートを", "完全自動化"],
    img: "/images/sa/case_analytics.webp",
    alt: "GA4のデータから月次レポートを自動で作る仕組みの紹介画面",
    frame: true,
    steps: [
      { k: "課題", v: "毎月のアクセス解析と報告資料づくりに、まとまった時間が必要だった。" },
      { k: "施策", v: "GA4の抽出からファネル分析・帳票・共有ページの配信までを定時実行に。" },
      { k: "成果", v: "担当者の作業なしで、毎月決まった日に月次レポートが届く。" },
    ],
    chips: [{ t: "GA4 API" }, { t: "Claude Code / MCP" }, { t: "毎月自動実行", teal: true }],
    link: { href: "https://signal-arc-lp.vercel.app/analytics.html", label: "Web解析の自動化を見る" },
  },
  {
    tag: "04 / セキュリティ・DB認証",
    title: ["共有パスワードを", "個人の", "ワンタイムパスへ"],
    img: "/images/sa/svc_security.webp",
    alt: "鍵と盾でワンタイムパスワードによる安全なログインを表したイメージ",
    frame: false,
    steps: [
      { k: "課題", v: "データベースのログインを、共有パスワードで運用していた。" },
      { k: "施策", v: "個人ごとのワンタイムパスワード発行・失効管理・アクセスログ記録をシステム化。" },
      { k: "成果", v: "誰がいつ使ったかを追える、コンプライアンスに沿った運用へ。" },
    ],
    chips: [{ t: "OTP認証" }, { t: "アクセス管理" }, { t: "ログ記録", teal: true }],
    link: { href: "https://slide-tools.vercel.app/outputs/shared-pw-to-individual-lp/", label: "DBログインの刷新を見る" },
  },
];

export default function FeaturedCases() {
  return (
    <section id="cases" className="sa-sec">
      <div className="sa-wrap">
        <div className="sec-eyebrow">Featured Cases</div>
        <h2 className="sa-h2">
          <span className="pw">現場で動き続ける、</span>
          <span className="pw">主要な事例</span>
        </h2>
        <p className="sa-lead">
          課題・施策・成果の順に、実際に稼働している仕組みを紹介します。会社経営15年と、採用・Web解析・集客・業務DXの4業種以上での実装が土台です。
        </p>

        <div style={{ marginTop: 64 }}>
          {cases.map((c, i) => (
            <article key={c.tag} className={`sa-zig${i % 2 === 1 ? " rev" : ""}`}>
              <div className="media">
                {c.frame ? (
                  <div className="sa-frame">
                    <div className="bar" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </div>
                    <img src={c.img} alt={c.alt} width={1440} height={900} loading="lazy" />
                  </div>
                ) : (
                  <div className="sa-frame">
                    <img src={c.img} alt={c.alt} width={1536} height={1024} loading="lazy" />
                  </div>
                )}
              </div>
              <div className="body">
                <p style={{ fontFamily: "var(--mono)", fontSize: ".62rem", letterSpacing: ".18em", color: "var(--brand)" }}>{c.tag}</p>
                <h3 style={{ fontWeight: 900, fontSize: "clamp(1.4rem, 2.4vw, 1.8rem)", color: "var(--ink)", lineHeight: 1.35, marginTop: 10 }}>
                  {c.title.map((t) => (
                    <span key={t} className="pw">
                      {t}
                    </span>
                  ))}
                </h3>
                <div className="sa-steps">
                  {c.steps.map((s) => (
                    <div key={s.k} className="sa-step">
                      <b>{s.k}</b>
                      <span>{s.v}</span>
                    </div>
                  ))}
                </div>
                <div className="sa-chips">
                  {c.chips.map((ch) => (
                    <span key={ch.t} className={`sa-chip${ch.teal ? " teal" : ""}`}>
                      {ch.t}
                    </span>
                  ))}
                </div>
                {c.link && (
                  <a
                    href={c.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 24, color: "var(--brand)", fontWeight: 700, fontSize: ".88rem", textDecoration: "none", borderBottom: "2px solid var(--brand-l)", paddingBottom: 2 }}
                  >
                    {c.link.label}
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
