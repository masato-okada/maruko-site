# 丸幸商会 コーポレートサイト（別案 v3）

プラント建設の設計マネジメント・設計コンサルティングを行う丸幸商会のサイトです。
PHP 版と、PR #2 の React 版（粒子スフィア）とは別の案として、ゼロから作り直しています。

## 技術構成

- Vite 8 / React 19 / TypeScript / React Router 7
- CSS はトークン（`src/styles/tokens.css`）とプレーンな CSS のみ。UI ライブラリは使っていません
- DX セクションの等高線は自前の WebGL シェーダー（`src/components/ContourField.tsx`）。画面外では停止し、`prefers-reduced-motion` では静止画になります

## 開発

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # 型チェック + 本番ビルド（dist/）
npm run preview   # dist/ を確認
```

`dist/` は静的ファイルなので、任意の静的ホスティングに置けます。SPA のため、全パスを `index.html` に向けるリライト設定が必要です。

## 内容の編集

文章・会社情報・サービス・実績・お知らせはすべて `src/data/content.ts` にあります。

## 写真について

`public/img/` の写真は、デザイン確認のための仮置き（Wikimedia Commons のライセンス付き素材）です。
出典とライセンスはフッター最終行に表記しています。公開前に自社で撮影した写真に差し替えてください。
差し替える場合は 500 / 960 / 1280px 幅の WebP を用意し、`content.ts` の `photos` の `id` と `sizes` を合わせます。

## 連絡先

電話番号は載せていません。住所は区名までにしています。メールアドレスは `content.ts` の `company.mail` を書き換えてください。
