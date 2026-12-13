# Signal Arc サイト刷新 設計書（2026-11-29）

参照: TCDテーマDEMOの「構造原則のみ」を借用（VALUE=左右交互50/50ブロック、Beyond=ヒーロー下の数値カード／全幅数値帯、BLAZE=2x2サービス＋事例横スクロール）。TCDのアセット・文言・見た目そのものは使わない。
既存ブランド: ~/.claude/skills/signal-arc-design/SKILL.md に完全準拠（ライトテーマ、Noto Sans JP 900、IBM Plex Mono eyebrow、Cormorant ロゴ、brand #1666BE / teal #0A9B88）。ダークな帯は作らない（フッターのみ --ink 可）。

## 1. グリッドとリズム（カラム管理の正本）
- コンテナ: max-width 1120px、左右 padding 24px（≤640px は 20px）。全幅帯は 100vw、内側に同じコンテナ。
- 12カラム: grid-template-columns: repeat(12, minmax(0,1fr)); column-gap 32px（≤900px 20px）。
  - 2分割 = 6/6、ヒーロー = 7/5、本文+サイド = 8/4、3カード = 4/4/4、2x2 = 6/6×2。
  - ≤900px で全て 12（縦積み）。画像を先・テキストを後。
- 縦リズム（8pxベース）: セクション padding 112px（≤900px 72px）。見出しブロック下 48px。カード内 padding 28px。カード間 gap 24px。
- セクション背景は交互: --bg → --surface → --bg-1 → --surface …（区切り線 1px --brand-l）。
- 横と縦のバランス: 縦に積むだけのセクションを2つ連続させない。左右交互ブロック（ジグザグ）・横スクロール・全幅帯を挟んで視線を左右に振る。

## 2. タイポ
- H1 clamp(2.6rem,5vw,4rem)/900、H2 clamp(1.9rem,3.4vw,2.6rem)/900、H3 1.15rem/900、本文 1rem/400 行間1.9、eyebrow mono .62rem .24em。
- 見出しは左揃えを基本、数値帯・CTA のみ中央。
- body に font-feature-settings:"palt"; text-wrap:pretty。h1-h3 text-wrap:balance。文節改行エンジン（SKILL.md の内蔵版）を適用。語中改行・孤立文字の改行を作らない（例:「させ/る。」NG）。

## 3. 数値表現（Beyond型）
- 数字は大（3.2rem/900、--brand）、単位は小（.45em/700）、ラベル .8rem --muted、出典は mono .6rem。
- 数値は画像にしない（HTMLテキスト）。
- 採用数値（全公開資料で統一）:
  123 リポジトリ（約7か月で構築・GitHub実測）／ 1.2万件 自動テスト（本体コード約34万行）／ 260人/月 応募書類をAIが一次判定（直近3か月の実測平均・多い月は約300人）・実質1名運用／ 年約210〜270万円相当 生み出した事務時間の金額換算（月約1,170件の自動実行の実測×公開調査の平均作業時間×時間単価2,200円の推計。カードは下限の210万円/年〜）／ 95%（採用の子タスク257件中243件完了）／ 0.2日（AI判定の応募者へ結論を返すまでの中央値。人手経路8.6日）／ 3,118件（人の承認なしで自動送信した連絡・2026-12-07時点。AI一次判定は累計1,144人）／ 4業種+ 横断実績／ 15年 会社経営。
  旧数値（月230件、年250万円削減、書類選考の「全自動化・無人化」、52機能を主見出しにする表現、親タスク64本、月100件、110万円、担当2〜3名）は使わない。「初期11週で本番52機能を立ち上げ」は経緯として本文で使ってよい。

## 4. 画像
- 生成画像（/images/sa/*.webp）: hero_lp, hero_pf, svc_attendance, svc_security, svc_recruit, svc_enable, band_bg。角丸 20px、影 --shadow。全幅帯の背景は band_bg を opacity .35 で。
- 実物スクショ: case_slack-bot, case_recruit-dx, case_analytics（ブラウザ枠＝上部に3点ドットの白いバー 28px を付けたフレームで表示）。
- すべて width/height 属性、loading="lazy"（ヒーローのみ eager）、alt を日本語で。

## 5. 横並び整列（必須）
- 横に並ぶカード内の同じ役割の要素（画像・見出し・本文・チップ・リンク）は subgrid で上端と高さをそろえる。row-gap:0 を必ず付ける。リンクは最下段にそろえる。
- 検証: Playwright で同じ行の要素の getBoundingClientRect().top / height を比較し一致を確認（1440px と 390px）。

## 6. 文言ルール
- マイナスの言葉を使わない（減らせる・失敗・無駄・いらない 等）。＊を使わない。文末「〜だ。」で締めない。
- 社名は出さない（「医療法人グループ」）。チャンネル名などに会社を想起させる略称（fm- 等）を残さない。
- 画像生成APIを書く場合は「Google画像生成API（Imagen）」。

## 7. 動き
- IntersectionObserver のフェードアップ（16px, .45s）。横スクロールは scroll-snap。prefers-reduced-motion で全停止。
