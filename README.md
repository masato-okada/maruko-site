# 丸幸商会 コーポレートサイト

プラント設計マネジメント・設計コンサルティングを行う丸幸商会のコーポレートサイトです。
Vite + React + TypeScript で構築した静的サイト（SPA）で、Framer Motion によるモーションと
Three.js（React Three Fiber）による粒子スフィア → ブレイン変形のビジュアルを含みます。

## 技術スタック

| 用途 | ライブラリ |
| --- | --- |
| ビルド / 開発サーバー | Vite 8 |
| UI | React 19 + TypeScript |
| ルーティング | React Router 7 |
| モーション | Framer Motion 13 |
| 3D / パーティクル | Three.js + @react-three/fiber |

## 開発

```bash
npm install
npm run dev        # http://localhost:5173
```

## ビルド

```bash
npm run build      # 型チェック + dist/ に静的ファイルを出力
npm run preview    # ビルド結果をローカル確認
```

`dist/` の内容をそのまま静的ホスティング（Vercel / Netlify / Cloudflare Pages / S3 など）に配置できます。
SPA のため、すべてのパスを `index.html` にフォールバックさせる設定（rewrite）が必要です。

## ディレクトリ構成

```
src/
  components/   Header / Footer / PageHero / PlantLines(P&ID風ライン) / Reveal(スクロール出現)
  pages/        Home / Company / Services / Projects / News / Contact
  three/        ParticleBrain(球体→脳への粒子モーフ・シェーダー) / brainGeometry(点群生成)
  data/         サイト内テキスト・ナビ・サービス内容などのコンテンツ定義
  styles/       デザイントークン（カンパニーブルー）とグローバルCSS
public/
  img/          ヒーロー背景画像
```

## コンテンツの更新

会社情報・サービス・実績・お知らせなどの文言は `src/data/content.ts` にまとめています。
テキスト変更の際は基本的にこのファイルのみ編集すれば反映されます。

## カラー

旧サイトのカンパニーブルーを継承しています。

- `--blue-600: #245b9a`（メイン）
- `--blue-700: #19426f`（濃色）
- `--cyan-400: #4fd1ff`（テクノロジー系アクセント）
- `--gold-400: #e3b85a`（補助アクセント）
