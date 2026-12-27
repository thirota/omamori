# <img src="public/favicon.svg" width="32" height="32" alt=""> Omamori

[![Test](https://github.com/thirota/omamori/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/thirota/omamori/actions/workflows/test.yml)

**日本語** | [English](README.en.md)

日々の不安とともに生きるすべての人へ、静かな安心を。

---

## はじめに

**Omamori（おまもり）** は、忙しさや孤独、心のざわつきのなかにいる人々に、  
少しでも「静かな安心」を届けたいという想いから始まりました。

このプロジェクトは、自分自身が「今、本当に欲しいもの」を形にする試みです。  

## ミッション

> 静かに、でも確かに。
>
> あなたのそばに、そっと寄り添う<br>
> 小さなお守りのようなアプリを。

---

## 現在の機能

[Omamoriを使う](https://omamori.thiro.workers.dev)

ブラウザの言語設定に応じて、日本語または英語で表示します（どちらにも一致しない場合は英語）。

### 言葉のお守り

心にそっと寄り添う言葉を届けます。

収録された8件の言葉から、起動時にランダムにひとつ表示します。「別の言葉」ボタンで、直前とは異なる言葉に切り替えられます。

### 呼吸のお守り

穏やかな呼吸を視覚的に案内します。

「呼吸を整える」ボタンから、6秒吐く・4秒吸う呼吸ガイドを1分間利用できます。無理にリズムに合わせる必要はなく、いつでも終了できます。

## 開発

配信対象は `public/` ディレクトリです。ビルド工程はなく、Cloudflare Workers Static Assetsでは `wrangler.jsonc` の設定によりこのディレクトリを配信します。Workers Buildsのビルドコマンドは空欄、デプロイコマンドは `npx wrangler deploy` とします。

ローカルの起動・テストとWranglerによる設定確認にはNode.js 22.12.0以上が必要です。また、ローカルの起動とテストにはPython 3が必要です。Python 3は標準HTTPサーバーの起動にのみ使用し、本番環境には必要ありません。依存関係をインストールします。

```sh
npm ci
npx playwright install chromium
```

ローカルで表示を確認するには、次を実行して http://localhost:4173/ を開きます。

```sh
npm start
```

単体テストとE2Eテストは次のコマンドで実行できます。

```sh
npm run test:all
```

Wranglerの設定をドライランで確認するには、次を実行します。Workers Previewを作成するコマンドは `npx wrangler preview` です。`previews` は静的アセット専用のため空の設定とし、追加のBindingsやWorkerスクリプトはありません。`preview_urls` は各デプロイの `workers.dev` URLを有効化する別設定であり、Workers Previewの作成には不要なため指定していません。Cloudflare連携、プレビュー、本番自動デプロイはIssue #7で実施・検証済みです（[実施結果・完了報告](https://github.com/thirota/omamori/issues/7#issuecomment-7433944758)）。

```sh
npx wrangler deploy --dry-run
npx wrangler preview
```

---

## ライセンス

このプロジェクトは [MIT License](LICENSE) のもとで提供されます。

---

## 謝辞

このプロジェクトは、個人の経験、家族の記憶、仲間たちの支え、  
そして日々を必死に生きるすべての人々への敬意から生まれました。
