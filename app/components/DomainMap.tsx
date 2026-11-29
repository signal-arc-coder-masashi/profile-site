/* ── 医療法人グループでの取り組み全体（6領域）──────────────
   社内GitHubの稼働中リポジトリを領域別に整理。会社名・院名・個人名は出さない。
   設計段階・停止中のものは載せない。 */
type Domain = { no: string; en: string; title: string; items: string[]; foot: string };

const domains: Domain[] = [
  {
    no: "01",
    en: "Recruitment",
    title: "採用",
    items: [
      "求人媒体6社の応募を採用管理システムへ自動登録し、初報まで自動返信",
      "AIが書類を一次判定し、合否の連絡と評価依頼を自動で送る",
      "面接の日程調整から内定・入社手続きまでをSlackで一気通貫",
    ],
    foot: "子タスク257件中243件が完了",
  },
  {
    no: "02",
    en: "HR & Workforce",
    title: "労務・人事",
    items: [
      "部署ごとのシフト表を、勤怠システムへ毎晩自動で反映",
      "医師名簿の自動記載と、半年ごとの近況確認メールを自動化",
      "組織マスタを人事がWebから安全に編集できる画面を整備",
    ],
    foot: "勤怠・名簿・組織情報を一本化",
  },
  {
    no: "03",
    en: "Data Platform",
    title: "データ基盤",
    items: [
      "EC受注・物流・オンライン診療・BI・広告の6系統を毎日自動で取込",
      "取込が1回失敗しても欠測しないよう、再試行と監視を標準化",
      "顧客データの表記を統一し、基幹システムへ自動で同期",
    ],
    foot: "部門集計の元データを毎日更新",
  },
  {
    no: "04",
    en: "Clinic Operations",
    title: "現場の運用",
    items: [
      "医師への確認依頼をSlackだけで完結させ、台帳へ自動で記録",
      "保管温湿度を15分ごとに記録し、基準を超えたら即時に通知",
      "診察依頼のメールや忘れ物の記入を、Slackへ即時に通知",
    ],
    foot: "現場の操作はSlackの数タッチ",
  },
  {
    no: "05",
    en: "AI Enablement",
    title: "組織のAI活用",
    items: [
      "依頼者が自分で要件を言葉にできる、要件整理の練習アプリ",
      "幹部向けのAI研修キットと、全社のタスク受付パネル",
      "会議要約ツールと、チームで使う社内共有ライブラリ",
    ],
    foot: "各部署が自分で進められる体制へ",
  },
  {
    no: "06",
    en: "Reliability",
    title: "運用の基盤",
    items: [
      "自動化の全体を1画面で見渡せる、運用コンソール",
      "警告を1か所に集約し、自動で直るものと人が見るものを振り分け",
      "夜間の自動品質チェックと、3台のPCの自動同期",
    ],
    foot: "社内PCで73本が常時稼働",
  },
];

export default function DomainMap() {
  return (
    <section id="domains" className="sa-sec alt">
      <div className="sa-wrap">
        <div className="sec-eyebrow">Scope</div>
        <h2 className="sa-h2">
          <span className="pw">採用から現場まで、</span>
          <span className="pw">6つの領域を自動化</span>
        </h2>
        <p className="sa-lead">
          医療法人グループの次世代戦略推進室 課長補佐として、社内GitHubの123リポジトリを約7か月で構築しました。採用だけでなく、労務・データ・現場の運用・組織のAI活用まで広げています。
        </p>

        <div className="sa-domains">
          {domains.map((d) => (
            <article key={d.no} className="sa-domain">
              <p className="hd">
                <span className="no">{d.no}</span>
                <span className="en">{d.en}</span>
              </p>
              <h3>{d.title}</h3>
              <ul>
                {d.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
              <p className="ft">{d.foot}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
