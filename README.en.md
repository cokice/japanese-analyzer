<p align="center">
  <img src="./public/logo/logo-text.png" alt="Japanese Sentence Analyzer" width="340" />
</p>

<p align="center">
  <b>Read Japanese, one word at a time.</b><br />
  Tap a word to see what it means here. Select a phrase to explore the grammar, or ask a follow-up question.
</p>

<p align="center">
  <a href="https://nihongodemo.howen.ink/">Live demo</a> ·
  <a href="https://doc.howen.ink/">Docs</a> ·
  <a href="#quick-start">Run locally</a> ·
  <a href="#deploy">Deploy</a> ·
  <a href="https://github.com/cokice/japanese-analyzer/releases/latest">Latest release</a>
</p>

<p align="center">
  <a href="./LICENSE"><img alt="License" src="https://img.shields.io/badge/license-AGPL--3.0--only-blue.svg" /></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-black" />
  <img alt="React" src="https://img.shields.io/badge/React-19-61dafb" />
  <a href="https://linux.do/"><img alt="LINUX DO" src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c" /></a>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · English · <a href="README.ko.md">한국어</a> · <a href="README.ja.md">日本語</a>
</p>

![The phrase なければならない selected alongside its meaning, formation, and an example](./docs/images/en/app-home.png)

## Try a sentence

Open the [live demo](https://nihongodemo.howen.ink/) or your own instance. Use the globe menu to select **English**, then paste this sentence and run the analysis.

> 明日は大事な試験があるので、今夜は早く寝なければならない。

1. **Look up a word.** Select 試験 to see its reading (しけん), meaning, and an example. Switch between furigana and romaji above the text. The colored underlines show parts of speech.
2. **Explore a phrase.** Select なければならない to see why 今夜は早く寝なければならない means “I have to go to bed early tonight.”
3. **Ask a follow-up.** Open **Assistant** in the right sidebar or the full-screen chat on your phone. Try asking “How would I say this to a friend?” One option is 今夜は早く寝なきゃ.

On desktop, drag across the words, or click the first word and Shift-click the last. On a phone, press and hold the first word, then tap the last. You can also choose **Select more words together** in a definition.

<details>
<summary>See a word in dark mode and a full-screen chat on mobile</summary>

<table>
  <tr>
    <td width="77%"><img src="./docs/images/en/app-dark.png" alt="Reading, meaning, and example for 試験 in dark mode" /></td>
    <td width="23%"><img src="./docs/images/en/mobile-chat.png" alt="Asking how to say 寝なければならない in casual conversation" /></td>
  </tr>
</table>

</details>

The screenshots use sample definitions and replies. Actual responses vary by model.

## What it does

- **Select and merge words.** Select up to 12 words, excluding punctuation, within one line of the source text. If the model identifies a single word that was split up, choose **Merge into one word** to fix the current result.
- **Read passages and screenshots.** The app handles long text in sections and strips formatting and links from pasted web or Markdown text. Upload or paste an image to extract Japanese text.
- **Listen.** Play the entire passage or use the speaker icon in a definition to hear a single word.
- **Choose your language.** The interface, definitions, and translations support English, Simplified Chinese, Traditional Chinese, Korean, and Japanese. Japanese mode rewrites the text in simpler Japanese.
- **Review past sentences.** The **Sentence of the day** changes at midnight in Japan. Your browser keeps up to 50 analyses. Cached word breaks reopen immediately. Choose **Translate** for a translation. Older entries without cached results run again.

## Quick start

Install Node.js 22 and npm to run locally. For Docker or Vercel, skip to [Deploy](#deploy).

```bash
git clone https://github.com/cokice/japanese-analyzer.git
cd japanese-analyzer
npm ci
npm run dev
```

Open <http://localhost:3000>. You can start the app without a key. To analyze a sentence, supply a key for the selected provider in one of two ways.

- **Personal key.** Open **Settings** in the upper right, choose a provider, enter your API key, and select **Save settings**.
- **Shared server key.** Create or update `.env.local` in the project root using [`.env.example`](./.env.example) as a reference. Set `DEEPSEEK_API_KEY` or `GEMINI_API_KEY` and restart the dev server.

> **Only configured Gemini?** The default is DeepSeek. Go to **Settings → AI provider**, choose **Gemini**, and select **Save settings**. Analyze the sentence above and check that you see word breaks and readings.

To test on a phone on a trusted local network, start the server with `npm run dev -- --hostname 0.0.0.0` and open `http://<computer-LAN-IP>:3000` on your phone.

## Models

| Feature | Default | Alternative |
| --- | --- | --- |
| Analysis, translation, definitions, and chat | DeepSeek `deepseek-flash` | Gemini `gemini-flash-latest` or `gemini-flash-lite-latest` |
| Image recognition | Uses the selected text model, which must support image input | — |
| Read a passage aloud | Edge TTS | Gemini TTS with a Gemini key |
| Pronunciation in definitions | Edge TTS | — |

**Server keys** stay on the server. Anyone with access to the app can use the shared quota. The daily sentence uses a server key and falls back to built-in examples if no key is set or generation fails.

**Personal keys** are stored in the browser’s `localStorage` and take precedence over the matching server key. The app server forwards requests with your key to its configured provider endpoint. Only enter keys on sites you trust. Clearing history leaves your key in place. To remove it, clear the field in **Settings** and save.

Analysis, translation, chat, and image recognition send the relevant content to the model provider. For Edge TTS, the server sends the text to the service configured by `EDGE_TTS_URL`.

## Deploy

**Before exposing the app publicly**, enable HTTPS, set an access password with `CODE`, and consider a gateway rate limit or a provider spending cap. The app limits sign-in attempts. Visitors share the server key without individual usage limits.

### Environment variables

Use `.env.local` for development, `.env.production` based on [`.env.production.example`](./.env.production.example) for Docker Compose, or project environment variables on Vercel. Never commit secrets.

| Variable | Purpose |
| --- | --- |
| `DEEPSEEK_API_KEY` | Server key for DeepSeek, the default provider |
| `GEMINI_API_KEY` | Server key for Gemini models and Gemini TTS |
| `DEEPSEEK_API_URL` / `GEMINI_API_URL` | Leave blank for official endpoints. To override, set the full OpenAI-compatible URL on the server, including `/chat/completions`. Gemini TTS always connects directly to Google |
| `EDGE_TTS_URL` | Edge TTS endpoint. Defaults to `https://api.howen.ink/api/tts` |
| `CODE` | Shared access password. Leave blank to allow access without signing in |
| `AUTH_COOKIE_SECURE` | Follows the request protocol by default. Set to `true` behind a reverse proxy that terminates TLS to send the session cookie only over HTTPS |
| `NEXT_PUBLIC_UMAMI_SRC` / `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | Set both to enable Umami analytics |

<details>
<summary>Sign-in limits, request sizes, and multiple instances</summary>

- With `CODE` set, sessions last 7 days. Each process accepts up to 10 sign-in attempts per 60 seconds across all visitors, including successful and concurrent attempts. Excess attempts return HTTP 429 with `Retry-After`. Each replica counts separately and resets on restart. For multiple replicas, enforce a shared limit at a trusted gateway and overwrite incoming forwarding headers there.
- Request bodies are limited to 4 KiB for authentication, 1 MiB for regular JSON, and 9 MiB for image recognition. The encoded `imageData` string is limited to 8,388,608 characters. Oversized requests return HTTP 413 and malformed JSON returns HTTP 400.
- Use `AUTH_COOKIE_SECURE=false` only for intentional HTTP deployments. HTTP exposes passwords and sessions in transit.

</details>

<details>
<summary>What does Umami track?</summary>

The app’s [custom events](./app/utils/analytics.ts) track feature usage, providers, models, outcomes, and timing. They exclude source text, translations, chats, images, raw errors, and API keys.

</details>

### Docker

The `howenhowen/japanese-analyzer` image supports `amd64` and `arm64`. Clone the repository and run the following in its root to prepare the environment file for [Docker Compose](./docker-compose.hub.yml).

```bash
test -f .env.production || cp .env.production.example .env.production
chmod 600 .env.production
```

Edit `.env.production` to set keys and a password as needed. These commands pin the image to [v0.6.0](https://github.com/cokice/japanese-analyzer/releases/tag/v0.6.0).

```bash
export DOCKER_IMAGE=howenhowen/japanese-analyzer:v0.6.0
docker compose -f docker-compose.hub.yml pull
docker compose -f docker-compose.hub.yml up -d
```

Open <http://localhost:3002>. Compose publishes port `3002` on all host interfaces by default. For a reverse proxy on the same host, bind to `127.0.0.1:3002:3002` and serve HTTPS through the proxy.

To upgrade, change the tag and rerun the three commands. To persist the pin, put `DOCKER_IMAGE=howenhowen/japanese-analyzer:v0.6.0` in `.env` next to the Compose file. The container reads `.env.production` for app settings. Without an image override, Compose uses `latest`, which can change with branch builds.

<details>
<summary>Run directly with docker run</summary>

Prepare `.env.production` as above, then run the following command.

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

Import the repository, add the [environment variables](#environment-variables) under **Settings → Environment Variables**, and redeploy.

### Deploy with an AI agent

Send this prompt to Claude Code, Codex, or Cursor. The [deployment guide](./docs/agent-deploy.md) covers Linux servers, Vercel, and local setups.

```text
Read https://raw.githubusercontent.com/cokice/japanese-analyzer/master/docs/agent-deploy.md and help me deploy japanese-analyzer. Confirm the target and model provider first, then verify the deployed URL. I’ll enter keys and the access password in the environment settings. Don’t ask me to paste secrets into chat or print their values.
```

## Development

```bash
npm run dev          # dev server
npm test             # unit and API tests
npm run lint         # lint
npx tsc --noEmit     # type check
npm run build        # production build
```

Report bugs or ideas in [Issues](https://github.com/cokice/japanese-analyzer/issues). Pull requests are welcome. For analysis problems, include the provider, model, interface language, and a reproducible example. Omit your API key.

## Acknowledgments

Thanks to the [LINUX DO](https://linux.do/) community for its support.

## License

Starting with the license-transition commit after `mit-final`, the project as a whole is distributed under the [GNU AGPL v3 only (AGPL-3.0-only)](./LICENSE).

Code previously released under MIT, including `mit-final` (`fb57ddc`), retains its existing MIT grant. See the [legacy MIT license](./LICENSES/MIT-legacy.txt), [licensing and deployment notes](./LICENSING.md), and [copyright notices](./NOTICE).

Commercial use is permitted. When distributing covered works or offering a modified version over a network, provide the corresponding source as required by the license.

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=cokice/japanese-analyzer&type=Date)](https://www.star-history.com/#cokice/japanese-analyzer&Date)
