# KISHINO MASASHI - Portfolio Site

フリーランスエンジニア / 業務自動化・AI活用支援のポートフォリオサイトです。

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Vercel (Hosting)

## 変更履歴

### 2026-12-09（実測ベースの数値へ）
- **変更ファイル**: `app/components/Metrics.tsx`, `app/components/FeaturedCases.tsx`, `app/recruit/page.tsx`, `DESIGN_SPEC.md`
- **内容**: 「月230件の書類選考を全自動化」を「月約260人の応募書類をAIが一次判定（直近3か月の実測平均）」へ、「年250万円削減（試算）」を「年約210〜270万円相当（実測件数×公開調査の平均作業時間の推計。カードは下限の210万円/年〜）」へ変更。自動送信は3,118件（2026-12-07時点）へ更新。
- **追記（2026-12-13）**: 数値カードの見出しを文節で折り返すよう `.pw` で区切り、公開。/recruit の公開用職務経歴書PDFも新しい数値の版へ差し替え（リンクは同じ）。
- **理由**: 採用デリバリー実績シートの実測（自動実行の月次件数）と公開調査の平均作業時間をもとに、試算だった数値を根拠のある形へそろえるため。AIは一次判定で通過者は評価者が確認する実態に表現を合わせた。

### 2026-12-07
- **変更ファイル**: `app/recruit/page.tsx`
- **内容**: 職務経歴書PDFのリンクを最新の公開用PDF（住所・電話番号なし）へ差し替え。履歴書PDFのリンクは外し、「ご依頼時にお送りします」としてお問い合わせへつなぐ形に変更。
- **理由**: 旧PDFは限定公開で外部から開けず内容も古かったため。履歴書は住所・電話番号を含むので公開ページに置かない

### 2026-11-29（GitHub全体の数値へ）
- **変更ファイル**: `app/components/Metrics.tsx`, `app/recruit/page.tsx`
- **内容**: ヒーローの数値カードを、GitHub 3アカウント合算・重複除外の実測（152リポジトリ・本体約42万行・2025年5月〜）へ更新。医療法人グループ単独の123リポジトリは6領域の欄に残す。
- **理由**: 会社の組織アカウントだけを数えており、Signal Arc側の開発実績が含まれていなかったため

### 2026-11-29（6領域の実績を追加）
- **変更ファイル**: `app/components/DomainMap.tsx`（新規）, `app/page.tsx`, `app/globals.css`, `app/recruit/page.tsx`
- **内容**: 医療法人グループでの取り組みを、社内GitHubの稼働中リポジトリから「採用・労務/人事・データ基盤・現場の運用・組織のAI活用・運用の基盤」の6領域に整理して掲載。会社名・院名・個人名・特定できるSaaS名は出さない。カード内の段はsubgridでそろえた。
- **理由**: 採用以外の構築実績がサイトに反映されていなかったため

### 2026-11-29（デザイン刷新）
- **変更ファイル**: `app/globals.css`, `app/page.tsx`, `app/components/Hero.tsx`, `app/components/Metrics.tsx`, `app/components/FeaturedCases.tsx`（新規）, `app/components/PhraseBreak.tsx`（新規）, `app/components/Works.tsx`, `app/components/Strengths.tsx`, `public/images/sa/*`, `DESIGN_SPEC.md`
- **内容**: TCDテーマDEMO（VALUE/Beyond）の構造原則を参考に、1120px・12カラム・縦112pxのリズムへ統一。ヒーロー右に生成画像、下端に数値カードを重ねる形へ。主要事例4件を左右交互ブロック（実物スクショ＋課題/施策/成果）で新設し、一覧の重複を整理。暗い数値帯を廃止。文節改行エンジンを全体適用。実績カードに生成サムネを追加し行の高さをそろえた。
- **理由**: 文字中心で単調だった構成を、横と縦のバランスが取れた読みやすい構成へ引き上げるため

### 2026-11-29
- **変更ファイル**: `app/components/Metrics.tsx`, `app/components/Works.tsx`, `app/recruit/page.tsx`
- **内容**: 実績数値を社内GitHub実測（123リポジトリ・本体約34万行・自動テスト約1.2万件）と管理表の最新値（採用の子タスク257件中243件完了・連絡2,796件自動送信・結論まで中央値0.2日）へ更新。/recruit の職歴を正社員・次世代戦略推進室 課長補佐（2026-10-01昇格）に更新。
- **理由**: 職務経歴書・履歴書マスターと全公開資料の数値・役職をそろえるため

### 2026-09-20（追補）
- **変更ファイル**: `app/components/Strengths.tsx`, `app/components/Metrics.tsx`
- **内容**: Strengthsに4本目「AI活用の社内内製化を推進」（言語化指導＋プロンプト作成アプリで現場を自走させるenablement）を追加し2×2グリッド化。Metricsに「4業種+ 横断の自動化実績」タイルを追加し6列対応に変更。
- **理由**: 組織enablement・横展開の実態を可視化し、1200万レンジ（AI戦略ディレクター）の評価軸を満たすため

### 2026-09-20
- **変更ファイル**: `app/layout.tsx`, `app/components/Hero.tsx`, `app/components/Metrics.tsx`(新規), `app/page.tsx`, `app/components/Strengths.tsx`, `app/components/Works.tsx`, `app/components/About.tsx`, `app/components/Footer.tsx`, `app/recruit/page.tsx`
- **内容**: 年収900〜1200万レンジ向けにポジショニングを格上げ。肩書きを「フリーランスエンジニア」→「AI導入設計コンサル / フルスタックAIエンジニア」に変更。Hero直下に実績サマリー数字帯（Metrics）を新設し、職務経歴書マスターの実数値（52機能本番稼働・月230件書類選考自動化・年250万円削減・実質1名運用・会社経営15年）を反映。WorksにGA4月次自動化・業務DX一式・GBPコンテンツ自動生成（すべて業種カテゴリで抽象化）を追加、採用自動化はマスター実数値へ更新。Strengthsをシニア語彙（課題診断/設計・実装/運用設計）へ。AboutにSignal Arcブランド行を追加。Footerに/recruitクロスリンク（recruit側は非表示）。recruit技術スタック更新（n8n除去・Next.js 16化）・希望職種を上位ポジション寄りに変更。
- **機密配慮**: クライアント名は業種カテゴリで抽象化（FUTUREMIND→医療法人グループ、田口→建築設計事務所、うさぎ歯科→歯科クリニック）。議員関連の実績は掲載見送り。
- **理由**: コンサル案件獲得とIT転職（AI戦略ディレクター等）の二用途で、成果の「規模」と実数値を第一印象に出し、実装請負の相場観から脱するため

### 2026-06-28
- **変更ファイル**: `app/globals.css`, `app/layout.tsx`, `app/components/Header.tsx`, `app/components/Hero.tsx`, `app/components/About.tsx`, `app/components/Strengths.tsx`, `app/components/Works.tsx`, `app/components/Contact.tsx`, `app/components/Footer.tsx`
- **内容**: Signal Arc デザインシステム（#F2F8FE ライトベース）を全面適用。フォントを Noto Sans JP 900 + IBM Plex Mono + Cormorant 3体制に変更。Works セクションを勤怠承認DX・DBログインOTP化DX を Featured 最上位に再構成。Header nav に DX 2案件の外部リンクを追加。Contact を brand グラデーション CTA に変更。
- **理由**: Signal Arc ブランドデザインとの統一、DX 実績を前面に出したポートフォリオ再構成のため

### 2026-03-23
- **変更ファイル**: `app/components/Works.tsx`, `app/recruit/page.tsx`
- **内容**: cc-company AIエージェント管理ダッシュボード（レポートHTML）をpublic/cc-company-report/に配置し、Worksとリクルートページにリンクを追加
- **理由**: cc-company/report/index.htmlをポートフォリオに反映し、共有可能URLを提供するため
