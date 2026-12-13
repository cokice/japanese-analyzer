<p align="center">
  <img src="./public/logo/logo-text.png" alt="日本語文章解析" width="340" />
</p>

<p align="center">
  <b>日本語の文を、一語ずつ読み解く。</b><br />
  単語を選ぶと文中での意味が、範囲を選ぶと文法がわかります。気になる点はそのまま質問できます。
</p>

<p align="center">
  <a href="https://nihongodemo.howen.ink/">オンラインで試す</a> ·
  <a href="https://doc.howen.ink/">ドキュメント</a> ·
  <a href="#クイックスタート">ローカルで起動</a> ·
  <a href="#デプロイ">デプロイ</a> ·
  <a href="https://github.com/cokice/japanese-analyzer/releases/latest">最新リリース</a>
</p>

<p align="center">
  <a href="./LICENSE"><img alt="License" src="https://img.shields.io/badge/license-AGPL--3.0--only-blue.svg" /></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-black" />
  <img alt="React" src="https://img.shields.io/badge/React-19-61dafb" />
  <a href="https://linux.do/"><img alt="LINUX DO" src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c" /></a>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.en.md">English</a> · <a href="README.ko.md">한국어</a> · 日本語
</p>

![「なければならない」を選択し、右側に意味と成り立ち、例文を表示した画面](./docs/images/ja/app-home.png)

## 例文で試す

[デモ](https://nihongodemo.howen.ink/)または自分で用意したサイトを開き、右上の地球アイコンから「日本語」を選びます。次の文を貼り付けて解析してみてください。

> 明日は大事な試験があるので、今夜は早く寝なければならない。

1. **単語を調べる**　「試験」を選ぶと、読み方の「しけん」、この文での意味、例文を確認できます。原文の上でふりがなとローマ字を切り替えられます。下線の色は品詞を表します。
2. **文法を調べる**　「なければならない」をまとめて選ぶと、「今夜は早く寝なければならない」が「今夜は早く寝る必要がある」という意味になる理由がわかります。
3. **別の言い方を聞く**　パソコンでは右側の「アシスタント」、スマートフォンでは全画面のチャットを開き、「友達にはどう言う？」と聞いてみましょう。「今夜は早く寝なきゃ」もその一例です。

パソコンではドラッグするか、最初の単語をクリックしてから Shift キーを押しながら最後の単語をクリックします。スマートフォンでは最初の単語を長押しして、最後の単語をタップします。意味の欄にある「複数の単語をまとめて解析」からも選択できます。

<details>
<summary>ダークモードでの単語検索とスマートフォンの全画面チャットを見る</summary>

<table>
  <tr>
    <td width="77%"><img src="./docs/images/ja/app-dark.png" alt="ダークモードで「試験」の読み方、意味、例文を表示" /></td>
    <td width="23%"><img src="./docs/images/ja/mobile-chat.png" alt="スマートフォンで「寝なければならない」のくだけた言い方を質問" /></td>
  </tr>
</table>

</details>

画面内の解説と会話はサンプルです。実際の回答はモデルによって変わります。

## できること

- **範囲選択と単語の結合**　句読点を除いて一度に 12 語まで選べます。原文の改行をまたぐことはできません。分割された一語だとモデルが判定した場合、「一つの単語にまとめる」で今回の結果だけを修正できます。
- **長文や画像の読み取り**　長文は分割して解析します。ウェブページや Markdown から貼り付けた文章の書式やリンクは自動で取り除きます。スクリーンショットをアップロードしたり貼り付けたりして、日本語を抽出することもできます。
- **読み上げ**　原文全体を聞くことも、意味の横にあるスピーカーアイコンで一語だけ聞くこともできます。
- **言語の切り替え**　日本語、中国語（簡体字・繁体字）、英語、韓国語に対応しています。画面と解説の言語を日本語にすると、訳文の代わりにやさしい日本語への言い換えが表示されます。
- **復習**　「今日の一文」は日本時間の午前 0 時に更新されます。解析履歴はブラウザに最大 50 件保存されます。単語の区切りが保存されていればすぐに読み返せます。必要に応じて「言い換え」を押してください。キャッシュのない過去の文は再解析されます。

## クイックスタート

ローカルでの実行には Node.js 22 と npm が必要です。Docker または Vercel を使う場合は[デプロイ](#デプロイ)に進んでください。

```bash
git clone https://github.com/cokice/japanese-analyzer.git
cd japanese-analyzer
npm ci
npm run dev
```

<http://localhost:3000> を開きます。起動時にキーは不要ですが、解析には選択したプロバイダーの API キーが必要です。次のいずれかの方法で設定します。

- **個人で使う場合**　右上の「設定」でプロバイダーを選び、自分の API キーを入力して「設定を保存」を押します。
- **サーバーで共有する場合**　[`.env.example`](./.env.example) を参考に、プロジェクト直下の `.env.local` を作成または編集します。`DEEPSEEK_API_KEY` または `GEMINI_API_KEY` を設定し、開発サーバーを再起動します。

> **Gemini だけを設定した場合**　初期設定は DeepSeek です。「設定」→「AIプロバイダー」で Gemini を選び、「設定を保存」を押してください。上の例文を解析して単語の区切りとふりがなが表示されれば成功です。

信頼できる LAN 内でスマートフォンから試すには、`npm run dev -- --hostname 0.0.0.0` で起動し、スマートフォンで `http://<パソコンのLAN内IPアドレス>:3000` を開きます。

## モデル

| 用途 | 初期設定 | その他の選択肢 |
| --- | --- | --- |
| 解析・翻訳・意味の解説・チャット | DeepSeek `deepseek-flash` | Gemini `gemini-flash-latest` または `gemini-flash-lite-latest` |
| 画像認識 | 選択したテキストモデルを使用。画像入力への対応が必要 | — |
| 原文の読み上げ | Edge TTS | Gemini TTS（Gemini のキーが必要） |
| 単語の発音 | Edge TTS | — |

**サーバーのキー** はサーバー側に保持され、ブラウザには送信されません。サイトにアクセスできる利用者全員で利用枠を共有します。「今日の一文」の生成にもこのキーを使います。キーがない場合や生成に失敗した場合は、内蔵の例文が表示されます。

**個人のキー** はブラウザの `localStorage` に保存され、同じプロバイダーのサーバーキーよりも優先されます。アプリのサーバーがキーとリクエストを設定済みの接続先に転送します。信頼できるサイトでのみ入力してください。解析履歴を消してもキーは残ります。削除するには「設定」で入力欄を空にして保存します。

解析・翻訳・チャット・画像認識では、処理に必要な内容をモデルの提供元に送信します。Edge TTS を使うときは、サーバーが読み上げる文章を `EDGE_TTS_URL` の接続先に送ります。

## デプロイ

**一般公開する前に**、HTTPS とアクセス用パスワード `CODE` を設定し、ゲートウェイでの利用制限やプロバイダー側での予算設定を検討してください。ログイン試行回数には制限がありますが、共有キーの利用量にユーザー別の上限はありません。

### 環境変数

ローカル開発には `.env.local`、Docker Compose には [`.env.production.example`](./.env.production.example) をもとに作成した `.env.production`、Vercel にはプロジェクトの環境変数を使います。秘密情報を含むファイルはコミットしないでください。

| 変数 | 用途 |
| --- | --- |
| `DEEPSEEK_API_KEY` | 既定のプロバイダー DeepSeek のサーバーキー |
| `GEMINI_API_KEY` | Gemini のモデルと Gemini TTS に使うサーバーキー |
| `DEEPSEEK_API_URL` / `GEMINI_API_URL` | 空欄の場合は公式 API を使用。変更する場合はサーバー側で `/chat/completions` を含む完全な OpenAI 互換 URL を指定。Gemini TTS は常に Google に直接接続 |
| `EDGE_TTS_URL` | Edge TTS の接続先。既定値は `https://api.howen.ink/api/tts` |
| `CODE` | 共通のアクセス用パスワード。空欄の場合はログイン不要 |
| `AUTH_COOKIE_SECURE` | 既定ではリクエストのプロトコルに従う。リバースプロキシで TLS を終端する場合は `true` に設定すると、ブラウザは HTTPS 経由でのみセッション Cookie を送信 |
| `NEXT_PUBLIC_UMAMI_SRC` / `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | 両方を設定すると Umami によるアクセス解析が有効 |

<details>
<summary>ログイン試行回数、リクエストサイズ、複数インスタンスでの運用</summary>

- `CODE` を設定した場合、セッションの有効期間は 7 日間です。ログイン試行は全利用者の合計で 1 プロセスあたり 60 秒間に 10 回までです。成功した試行や同時リクエストも含みます。超過時は HTTP 429 と `Retry-After` を返します。カウントはプロセスごとに独立し、再起動でリセットされます。複数台で運用する場合は信頼できるゲートウェイで一括して制限し、クライアントからの転送ヘッダーを上書きしてください。
- リクエスト本文の上限は認証が 4 KiB、通常の JSON が 1 MiB、画像認識が 9 MiB です。`imageData` はエンコード後の文字列で最大 8,388,608 文字です。上限超過時は HTTP 413、JSON の形式が不正な場合は HTTP 400 を返します。
- `AUTH_COOKIE_SECURE=false` は意図的に HTTP を使う場合に限って検討してください。HTTP ではパスワードやセッション情報が暗号化されません。

</details>

<details>
<summary>Umami は何を記録しますか？</summary>

このアプリの[カスタムイベント](./app/utils/analytics.ts)は、機能の利用状況、プロバイダー、モデル、処理結果、所要時間などを記録します。原文、訳文、会話、画像、エラーの原文、API キーは含みません。

</details>

### Docker

`howenhowen/japanese-analyzer` イメージは `amd64` と `arm64` に対応しています。リポジトリをクローンし、ルートディレクトリで [Compose ファイル](./docker-compose.hub.yml)用の環境変数ファイルを準備します。

```bash
test -f .env.production || cp .env.production.example .env.production
chmod 600 .env.production
```

`.env.production` を編集し、必要なキーやパスワードを設定します。以下のコマンドでは [v0.6.0](https://github.com/cokice/japanese-analyzer/releases/tag/v0.6.0) を指定しています。

```bash
export DOCKER_IMAGE=howenhowen/japanese-analyzer:v0.6.0
docker compose -f docker-compose.hub.yml pull
docker compose -f docker-compose.hub.yml up -d
```

<http://localhost:3002> を開きます。既定ではホストのポート `3002` が外部に公開されます。同じホストのリバースプロキシを使う場合は、ポートの割り当てを `127.0.0.1:3002:3002` に変更し、プロキシ経由で HTTPS を提供してください。

更新するにはタグを変更し、上の 3 行を再実行します。バージョンを固定するには、Compose ファイルと同じディレクトリの `.env` に `DOCKER_IMAGE=howenhowen/japanese-analyzer:v0.6.0` を記載します。`.env.production` はコンテナ内のアプリ用です。イメージを指定しない場合はブランチのビルドに伴って更新される `latest` が使われます。

<details>
<summary>docker run で直接起動する</summary>

上記の手順で `.env.production` を用意し、次のコマンドを実行します。

```bash
docker run -d \
  --name japanese-analyzer \
  --restart unless-stopped \
  -p 3002:3002 \
  --env-file .env.production \
  howenhowen/japanese-analyzer:v0.6.0
```

</details>

### Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/cokice/japanese-analyzer)

リポジトリをインポートし、プロジェクトの `Settings → Environment Variables` に[環境変数](#環境変数)を設定して再デプロイします。

### AI エージェントでデプロイ

次の依頼文を Claude Code、Codex、Cursor などに送ってください。[デプロイガイド](./docs/agent-deploy.md)には Linux サーバー、Vercel、ローカル環境での手順があります。

```text
https://raw.githubusercontent.com/cokice/japanese-analyzer/master/docs/agent-deploy.md を読み、japanese-analyzer をデプロイしてアクセス先の URL を確認してください。まずデプロイ先とモデルのプロバイダーを確認してください。キーとパスワードは私が環境設定に入力します。チャットで秘密情報の入力を求めたり、値を表示したりしないでください。
```

## 開発

```bash
npm run dev          # 開発サーバー
npm test             # ユニットテストと API テスト
npm run lint         # コードチェック
npx tsc --noEmit     # 型チェック
npm run build        # 本番ビルド
```

不具合や提案は [Issue](https://github.com/cokice/japanese-analyzer/issues) へどうぞ。Pull Request も歓迎します。解析の不具合を報告するときは、プロバイダー・モデル・画面の言語・再現できる入力例を添えてください。API キーは含めないでください。

## 謝辞

[LINUX DO](https://linux.do/) コミュニティの支援に感謝します。

## ライセンス

本プロジェクトは、`mit-final` の後に行われたライセンス変更コミット以降、プロジェクト全体として [GNU AGPL v3（第3版のみ、AGPL-3.0-only）](./LICENSE) のもとで配布されます。

`mit-final`（`fb57ddc`）を含む、すでに MIT で公開されたコードの利用許諾は引き続き有効です。[従来の MIT ライセンス](./LICENSES/MIT-legacy.txt)、[ライセンスとデプロイに関する説明](./LICENSING.md)、[著作権表示](./NOTICE)をご確認ください。

AGPL は商用利用を認めています。対象作品の配布や、変更したバージョンをネットワーク経由で提供する場合は、ライセンスの条件に従い対応するソースコードを提供してください。

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=cokice/japanese-analyzer&type=Date)](https://www.star-history.com/#cokice/japanese-analyzer&Date)
