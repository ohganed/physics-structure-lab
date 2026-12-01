# Physics Research Library — v0.1 設計

## 目的
毎日の電気・電磁気講座を長期蓄積し、既存 Physics Structure Lab の教材を科学的正確さと教育効果の評価を経て進化させる。既存アプリのファイルは変更しない。

## 保存と公開
- GitHub: コード、スキーマ、設計書のみ。このリポジトリは public のため個人用講座データ・認証情報をコミットしない。
- Cloudflare Pages/Workers: 認証付き閲覧・登録 API。D1: メタデータ、検索、採用履歴。R2: 本文 JSON、SVG、画像、アーカイブ。
- 直近6か月をオンライン保持する方針。ただし削除はバックアップのダウンロード・チェックサム検証・明示的承認後のみ。採用教材と参照中の資産は削除しない。
- 容量を実測し、無料枠の70/85/95%で警告。無料枠は設定値として更新可能にする。動画は原則外部参照、SVGを優先する。

## 講座データ契約 v1
JSON: schema_version, id, date (YYYY-MM-DD JST), category_id (physics_electricity), sequence, title, concept_ids, sections, figures, exercises, sources, candidates.
sections: id, title, text（Markdown/LaTeX）, figure_ids.
figures: id, title, caption, type, asset_key, alt, assumptions, units, concept_ids.
candidates: id, figure_ids, section_ids, action (add/replace), target_hint, rationale, review_status (pending/approved/rejected/adopted).
IDは安定させ、改訂番号・SHA-256を記録。同一IDと同一ハッシュは重複登録しない。改訂は旧版を保持。
SVGはスクリプト・イベント属性・外部参照を除去して表示。未信頼HTMLやJSを実行しない。操作教材は検証済み共通コンポーネントとパラメータで表現。

## 採用の流れ
講座 → 概念・図検索 → 比較 → 承認 → 既存教材への反映（別コミット、テスト）→ 採用履歴。
既存候補ファイル: electricity-definition-diagrams.js, electricity-situation-diagrams.js, electricity-example-figures.js, electricity-lab.js, electric-field-explorer.js。実際の差し替え位置は個別に確認。

## 実装段階
1. JSONインポート、ローカル閲覧、検索、採用候補、エクスポートのMVP。
2. 認証、Workers、D1/R2、容量実測、バックアップと復元。
3. 毎日講座からの取り込み自動化（接続・認証・失敗時再試行を確認）。
4. 既存アプリとの比較・採用・回帰テスト。
