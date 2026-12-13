<p align="center">
  <img src="./public/logo/logo-text.png" alt="日本語文章解析" width="340" />
</p>

<p align="center">
  <b>日文句子，逐詞讀懂。</b><br />
  點一下單字，看它在句中的意思。圈選片語看文法，還有疑問就接著問。
</p>

<p align="center">
  <a href="https://nihongodemo.howen.ink/">線上體驗</a> ·
  <a href="https://doc.howen.ink/">使用說明</a> ·
  <a href="#快速開始">本機執行</a> ·
  <a href="#部署">部署</a> ·
  <a href="https://github.com/cokice/japanese-analyzer/releases/latest">最新版本</a>
</p>

<p align="center">
  <a href="./LICENSE"><img alt="License" src="https://img.shields.io/badge/license-AGPL--3.0--only-blue.svg" /></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-black" />
  <img alt="React" src="https://img.shields.io/badge/React-19-61dafb" />
  <a href="https://linux.do/"><img alt="LINUX DO" src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c" /></a>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · 繁體中文 · <a href="README.en.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ja.md">日本語</a>
</p>

![圈選「なければならない」，在右側查看意思、組成方式和例句](./docs/images/zh-TW/app-home.png)

## 試著讀懂這一句

打開[線上體驗](https://nihongodemo.howen.ink/)或自己架設的網站，點右上角的地球圖示選「繁體中文」，貼上這句話開始解析。

> 明日は大事な試験があるので、今夜は早く寝なければならない。

1. **查單字**　點「試験」，查看讀音「しけん」、在這裡的意思和例句。原文上方可以切換假名和羅馬字，彩色底線標出詞性。
2. **看文法**　圈選「なければならない」，看看為什麼「今夜は早く寝なければならない」是「今晚得早點睡」。
3. **換個說法**　在電腦上切換到右側的「助手」，或在手機上開啟全螢幕對話。試著問「跟朋友聊天時會怎麼說？」其中一種說法是「今夜は早く寝なきゃ」。

在電腦上可以用滑鼠拖曳選取，也可以先點第一個詞，再按住 Shift 點最後一個詞。在手機上長按第一個詞，再點最後一個詞。也可以從釋義中的「選取多個詞一起解析」開始。

<details>
<summary>查看深色模式的查詢結果與手機上的全螢幕對話</summary>

<table>
  <tr>
    <td width="77%"><img src="./docs/images/zh-TW/app-dark.png" alt="在深色模式下查看「試験」的讀音、意思和例句" /></td>
    <td width="23%"><img src="./docs/images/zh-TW/mobile-chat.png" alt="在手機上詢問「寝なければならない」的口語說法" /></td>
  </tr>
</table>

</details>

截圖中的釋義和對話為範例，實際回答會因模型而異。

## 能做什麼

- **圈選和合併**　一次最多選 12 個詞，不計標點，範圍不能跨越原文的換行處。若模型判斷選取的範圍是被拆開的單字，可以點「合併為一個詞」，只會影響這次的結果。
- **閱讀長文與截圖**　貼上從網頁或 Markdown 複製的文字時，會自動移除格式和連結。長文可分段解析，也可以上傳或貼上截圖擷取日文。
- **聽發音**　可以朗讀整段原文，也可以點釋義旁的喇叭，單獨聽一個詞的發音。
- **切換語言**　介面、翻譯和釋義支援繁體中文、簡體中文、英文、韓文和日文。選擇日文時，會用更容易理解的日文改寫原文。
- **複習例句**　「今日一句」每天在日本時間午夜更新。瀏覽器最多保留 50 筆解析紀錄。有斷詞快取時，打開就能閱讀，需要譯文再點「翻譯」。沒有快取的舊紀錄會重新解析。

## 快速開始

在本機執行需要 Node.js 22 和 npm。使用 Docker 或 Vercel 可直接看[部署](#部署)。

```bash
git clone https://github.com/cokice/japanese-analyzer.git
cd japanese-analyzer
npm ci
npm run dev
```

開啟 <http://localhost:3000>。啟動網站不需要金鑰，解析句子時則需要所選服務商的 API 金鑰。以下兩種設定方式擇一即可。

- **個人使用**　在右上角的「設定」選擇模型服務，輸入個人金鑰，點「儲存設定」。
- **伺服器共用**　參考 [`.env.example`](./.env.example)，在專案根目錄建立或編輯 `.env.local`。填入 `DEEPSEEK_API_KEY` 或 `GEMINI_API_KEY`，再重新啟動開發伺服器。

> **只設定了 Gemini？** 預設服務商是 DeepSeek。請先到「設定」→「模型服務」選擇 Gemini，點「儲存設定」，再解析上面的例句。看到斷詞和假名標音就表示解析成功。

在可信任的區域網路中用手機測試時，請用 `npm run dev -- --hostname 0.0.0.0` 啟動，再用手機開啟 `http://電腦的區域網路IP:3000`。

## 模型

| 用途 | 預設 | 其他選項 |
| --- | --- | --- |
| 解析、翻譯、釋義和對話 | DeepSeek `deepseek-flash` | Gemini `gemini-flash-latest` 或 `gemini-flash-lite-latest` |
| 圖片辨識 | 使用所選的文字模型，服務商需支援圖片輸入 | — |
| 朗讀原文 | Edge TTS | Gemini TTS，需有 Gemini 金鑰 |
| 釋義中的發音 | Edge TTS | — |

**伺服器金鑰** 只保存在伺服器，不會傳到瀏覽器。所有能使用網站的訪客都能共用額度。「今日一句」使用伺服器金鑰產生，未設定或產生失敗時會顯示內建例句。

**個人金鑰** 保存在瀏覽器的 `localStorage`，同一服務商會優先使用個人金鑰。網站伺服器會將請求和金鑰轉送到設定好的上游服務。請只在信任的網站輸入金鑰。清除解析紀錄後金鑰仍會保留，要移除請到「設定」清空欄位並儲存。

解析、翻譯、對話和圖片辨識會將相關內容傳給模型服務商。使用 Edge TTS 時，伺服器會將朗讀文字傳給 `EDGE_TTS_URL` 指定的服務。

## 部署

**對外開放前**，建議啟用 HTTPS、設定存取密碼 `CODE`，並在閘道限制請求頻率，或在模型服務商的後台設定預算。應用程式會限制登入嘗試次數，目前沒有針對個別訪客限制共用金鑰的用量。

### 環境變數

本機開發使用 `.env.local`，Docker Compose 使用依照 [`.env.production.example`](./.env.production.example) 建立的 `.env.production`，Vercel 使用專案環境變數。請勿將含有金鑰的檔案提交到版本庫。

| 變數 | 用途 |
| --- | --- |
| `DEEPSEEK_API_KEY` | 預設服務商 DeepSeek 的伺服器金鑰 |
| `GEMINI_API_KEY` | Gemini 模型和 Gemini TTS 的伺服器金鑰 |
| `DEEPSEEK_API_URL` / `GEMINI_API_URL` | 留空使用官方端點。如要自訂，請在伺服器填入完整的 OpenAI 相容網址，包含 `/chat/completions`。Gemini TTS 直接連線到 Google，不受此設定影響 |
| `EDGE_TTS_URL` | Edge TTS 上游網址，預設為 `https://api.howen.ink/api/tts` |
| `CODE` | 共用存取密碼，留空則不需登入 |
| `AUTH_COOKIE_SECURE` | 預設依請求的通訊協定決定。若由反向代理處理 HTTPS，可設為 `true`，讓瀏覽器只透過 HTTPS 傳送工作階段 Cookie |
| `NEXT_PUBLIC_UMAMI_SRC` / `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | 兩項都填寫時啟用 Umami 統計 |

<details>
<summary>登入、請求大小與多執行個體部署</summary>

- 設定 `CODE` 後，登入工作階段的有效期限為 7 天。每個行程每 60 秒共接受 10 次登入嘗試，成功登入和同時送出的請求都算在內。超過上限會回傳 HTTP 429 和 `Retry-After`。重新啟動會將計數歸零，各執行個體分開計算。建議在可信任的閘道統一限流，並覆寫用戶端傳入的轉送標頭。
- 驗證請求的本文上限為 4 KiB，一般 JSON 為 1 MiB，圖片辨識為 9 MiB。`imageData` 編碼後的字串上限為 8,388,608 個字元。超過上限會回傳 HTTP 413，JSON 格式錯誤則回傳 HTTP 400。
- 只有確定需要使用 HTTP 時才考慮 `AUTH_COOKIE_SECURE=false`。HTTP 無法加密傳輸密碼和工作階段資訊。

</details>

<details>
<summary>Umami 會記錄哪些資料？</summary>

本專案的[自訂事件](./app/utils/analytics.ts)會記錄功能使用情形、服務商、模型、請求結果和耗時，不包含原文、譯文、聊天內容、圖片、原始錯誤訊息或 API 金鑰。

</details>

### Docker

`howenhowen/japanese-analyzer` 映像檔支援 `amd64` 和 `arm64`。複製儲存庫後，在專案根目錄準備 [Compose 檔案](./docker-compose.hub.yml)所需的環境變數。

```bash
test -f .env.production || cp .env.production.example .env.production
chmod 600 .env.production
```

編輯 `.env.production`，視需要設定金鑰和存取密碼。以下指令會固定使用 [v0.6.0](https://github.com/cokice/japanese-analyzer/releases/tag/v0.6.0)。

```bash
export DOCKER_IMAGE=howenhowen/japanese-analyzer:v0.6.0
docker compose -f docker-compose.hub.yml pull
docker compose -f docker-compose.hub.yml up -d
```

在本機開啟 <http://localhost:3002>。Compose 預設會對外開放主機的 `3002` 連接埠。若反向代理在同一台主機上，建議將連接埠對應改成 `127.0.0.1:3002:3002`，再由代理對外提供 HTTPS。

升級時改成目標版本的標籤，再執行上面三行。要持續固定版本，可在 Compose 檔案同一目錄的 `.env` 寫入 `DOCKER_IMAGE=howenhowen/japanese-analyzer:v0.6.0`。`.env.production` 供容器內的應用程式讀取。未指定映像檔時會使用 `latest`，這個標籤會隨分支建置更新。

<details>
<summary>直接使用 docker run</summary>

依照上述步驟準備 `.env.production`，再執行以下指令。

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

匯入儲存庫後，到專案的 `Settings → Environment Variables` 填入[環境變數](#環境變數)，再重新部署。

### 讓 AI Agent 部署

把以下提示傳給 Claude Code、Codex 或 Cursor。[部署指南](./docs/agent-deploy.md)涵蓋 Linux 伺服器、Vercel 和本機。

```text
請閱讀 https://raw.githubusercontent.com/cokice/japanese-analyzer/master/docs/agent-deploy.md ，協助我部署 japanese-analyzer 並驗證網址。先確認部署位置和模型服務商。我會自行在環境設定中填入金鑰和存取密碼，請勿要求我把機密資料貼在對話中，也不要輸出這些值。
```

## 開發

```bash
npm run dev          # 開發伺服器
npm test             # 單元與介面測試
npm run lint         # 程式碼檢查
npx tsc --noEmit     # 型別檢查
npm run build        # 正式環境建置
```

回報問題或建議請開 [Issue](https://github.com/cokice/japanese-analyzer/issues)，歡迎 Pull Request。回報解析問題時，附上服務商、模型、介面語言和可重現的原文即可，請勿附上 API 金鑰。

## 致謝

感謝 [LINUX DO](https://linux.do/) 社群的支持。

## 授權

本專案自 `mit-final` 之後的授權切換提交起，整體採用 [GNU AGPL v3，僅第 3 版（AGPL-3.0-only）](./LICENSE)。

`mit-final`（`fb57ddc`）及先前以 MIT 發布的程式碼仍保留原有 MIT 授權，詳見 [歷史 MIT 授權條款](./LICENSES/MIT-legacy.txt)、[授權範圍與部署說明](./LICENSING.md)及 [版權聲明](./NOTICE)。

AGPL 允許商業使用。散布適用作品，或修改後透過網路提供服務時，請依授權條款提供對應原始碼。

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=cokice/japanese-analyzer&type=Date)](https://www.star-history.com/#cokice/japanese-analyzer&Date)
