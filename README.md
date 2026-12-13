<p align="center">
  <img src="./public/logo/logo-text.png" alt="日本語文章解析" width="340" />
</p>

<p align="center">
  <b>日语句子，逐词读懂。</b><br />
  点一个词看它在句中的意思，圈出一段看语法，读不懂的地方继续问。
</p>

<p align="center">
  <a href="https://nihongodemo.howen.ink/">在线体验</a> ·
  <a href="https://doc.howen.ink/">使用文档</a> ·
  <a href="#快速开始">本地运行</a> ·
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
  简体中文 · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.en.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ja.md">日本語</a>
</p>

![圈选「なければならない」，在右侧查看它的含义、构成和例句](./docs/images/app-home.png)

## 用一句话试试

打开[在线体验](https://nihongodemo.howen.ink/)或自己部署的应用，从右上角的地球图标选择「简体中文」，粘贴下面这句话开始解析。

> 明日は大事な試験があるので、今夜は早く寝なければならない。

1. **查词**　点「試験」，看读音「しけん」、它在这里的意思和例句。原文上方可以切换假名和罗马音，彩色下划线标出词性。
2. **看语法**　圈出「なければならない」，看为什么「今夜は早く寝なければならない」是“今晚必须早点睡”。
3. **换个说法**　在电脑右侧切到「助手」，或在手机上打开全屏对话。试着问“跟朋友聊天时怎么说？”一种说法是「今夜は早く寝なきゃ」。

电脑上可以拖选，也可以先点第一个词，再按住 Shift 点最后一个词。手机上长按第一个词，再点最后一个词。也可以从释义里的「选中多个词一起解析」开始。

<details>
<summary>查看深色模式查词和手机全屏对话</summary>

<table>
  <tr>
    <td width="77%"><img src="./docs/images/app-dark.png" alt="深色模式下查看「試験」的读音、含义和例句" /></td>
    <td width="23%"><img src="./docs/images/mobile-chat.png" alt="在手机上追问「寝なければならない」的口语说法" /></td>
  </tr>
</table>

</details>

截图中的释义和对话为示例，实际回答会随模型变化。

## 能做什么

- **圈选和合并**　一次最多选 12 个词，标点不计，不能跨原文的换行符。模型判断选区是一个被拆开的单词时，可以点「合并为一个词」，只影响当前结果。
- **读长文和截图**　粘贴从网页或 Markdown 复制的文字时，自动去掉格式和链接。长文可以分段解析，也可以上传或粘贴截图提取日语。
- **听读音**　朗读整段原文，或点释义旁的喇叭单独听一个词。
- **换语言**　支持简体中文、繁體中文、English、한국어、日本語。翻译和释义使用所选语言。日语模式会用更容易理解的日语改写原文。
- **回顾例句**　「今日一句」按日本时间每天更新。当前浏览器最多保存 50 条解析记录。有分词缓存时，打开记录就能读，想看译文再点「翻译」。缺少缓存的旧记录会重新解析。

## 快速开始

本地运行需要 Node.js 22 和 npm。使用 Docker 或 Vercel 可直接看[部署](#部署)。

```bash
git clone https://github.com/cokice/japanese-analyzer.git
cd japanese-analyzer
npm ci
npm run dev
```

打开 <http://localhost:3000>。页面可以直接启动，解析句子需要所选服务商的 API Key。任选一种配置方式即可。

- **自己试用**　在右上角「设置」中选择模型服务，填入个人 Key，点「保存设置」。
- **由服务器提供**　在项目根目录创建 `.env.local`（可参考 [`.env.example`](./.env.example)），填写 `DEEPSEEK_API_KEY` 或 `GEMINI_API_KEY`，重启开发服务器。已有配置时只需补充相应字段。

> **只配了 Gemini？** 新浏览器默认选中 DeepSeek。请先打开「设置」→「模型服务」，选择 Gemini，点「保存设置」，再解析上面的例句。看到分词和注音就说明解析已成功。

在可信局域网用手机测试时，可用 `npm run dev -- --hostname 0.0.0.0` 启动，再在手机上打开 `http://电脑的局域网IP:3000`。

## 模型

| 用途 | 默认 | 可选 |
| --- | --- | --- |
| 解析、翻译、释义和对话 | DeepSeek `deepseek-flash` | Gemini `gemini-flash-latest` 或 `gemini-flash-lite-latest` |
| 图片识别 | 跟随所选文本模型，需要上游支持图片输入 | — |
| 原文朗读 | Edge TTS | Gemini TTS，需要 Gemini Key |
| 释义中的发音 | Edge TTS | — |

**服务器 Key** 保存在服务端，不下发给浏览器。能访问应用的访客可以共享它的额度。「今日一句」使用服务器 Key 生成，未配置或生成失败时显示内置例句。

**个人 Key** 保存在当前浏览器的 `localStorage`，同一服务商优先使用个人 Key。请求会经应用服务器转发给配置的上游服务。请只在信任的站点填写个人 Key。清空解析历史后，个人 Key 仍在，需在「设置」中单独清空并保存。

解析、翻译、对话和识图会把相关内容发送给模型服务。使用 Edge TTS 时，服务器会把朗读文本发送到 `EDGE_TTS_URL` 指定的服务。

## 部署

**公开部署前**，建议启用 HTTPS，设置访问密码 `CODE`，并在网关限制调用频率或在模型服务商处设置预算。应用会限制登录尝试次数，当前没有为访客分别设置共享 Key 的调用额度。

### 环境变量

本地开发用 `.env.local`，Docker Compose 用 [`.env.production.example`](./.env.production.example) 生成的 `.env.production`，Vercel 用项目环境变量。不要提交填有密钥的文件。

| 变量 | 用途 |
| --- | --- |
| `DEEPSEEK_API_KEY` | 默认服务商 DeepSeek 的服务器 Key |
| `GEMINI_API_KEY` | Gemini 模型和 Gemini TTS 的服务器 Key |
| `DEEPSEEK_API_URL` / `GEMINI_API_URL` | 留空用官方接口。自定义时由服务端填写完整的 OpenAI 兼容地址，含 `/chat/completions`。Gemini TTS 直接请求 Google，不受此项影响 |
| `EDGE_TTS_URL` | Edge TTS 上游，默认 `https://api.howen.ink/api/tts` |
| `CODE` | 共享访问密码，留空则无需登录 |
| `AUTH_COOKIE_SECURE` | 默认按请求协议设置。若由反向代理处理 HTTPS，可设为 `true`，强制浏览器只通过 HTTPS 发送会话 Cookie |
| `NEXT_PUBLIC_UMAMI_SRC` / `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | 两项都填写时启用 Umami 统计 |

<details>
<summary>登录、请求大小与多实例部署</summary>

- 设置 `CODE` 后，会话有效期为 7 天。每个进程每 60 秒共接受 10 次登录尝试，成功登录和并发请求也计入。超限返回 HTTP 429 和 `Retry-After`。重启会清空计数，多副本各自计数。多实例部署建议在受信任的入口统一限流，并由入口覆盖客户端传入的转发头。
- 认证请求体上限为 4 KiB，普通 JSON 为 1 MiB，图片识别为 9 MiB。其中 `imageData` 最多为 8,388,608 个字符，按编码后的字符串计算。超限返回 HTTP 413，JSON 格式错误返回 HTTP 400。
- 仅在明确需要 HTTP 时才考虑 `AUTH_COOKIE_SECURE=false`。HTTP 无法加密传输密码和会话。

</details>

<details>
<summary>Umami 统计哪些数据？</summary>

本项目的[自定义事件](./app/utils/analytics.ts)记录功能使用、服务商、模型、请求结果和耗时等信息，不包含原文、译文、聊天内容、图片、原始错误信息或 API Key。

</details>

### Docker

镜像 `howenhowen/japanese-analyzer` 支持 `amd64` 和 `arm64`。克隆仓库后，在项目根目录为 [Docker Compose](./docker-compose.hub.yml) 准备环境变量文件。

```bash
test -f .env.production || cp .env.production.example .env.production
chmod 600 .env.production
```

编辑 `.env.production`，按需设置 Key 和访问密码。以下命令固定使用已发布的 [v0.6.0](https://github.com/cokice/japanese-analyzer/releases/tag/v0.6.0)。

```bash
export DOCKER_IMAGE=howenhowen/japanese-analyzer:v0.6.0
docker compose -f docker-compose.hub.yml pull
docker compose -f docker-compose.hub.yml up -d
```

本机打开 <http://localhost:3002>。Compose 默认会将主机的 `3002` 端口对外映射。使用同机反向代理时，建议将端口映射改成 `127.0.0.1:3002:3002`，由代理对外提供 HTTPS。

升级时把版本号改成目标标签，再执行上面三行。要长期固定版本，可将 `DOCKER_IMAGE=howenhowen/japanese-analyzer:v0.6.0` 写入 Compose 文件同目录的 `.env`。`.env.production` 供容器内应用读取。未指定镜像时默认使用 `latest`，它会随分支构建更新。

<details>
<summary>直接使用 docker run</summary>

先按上面的步骤准备 `.env.production`，再运行以下命令。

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

导入仓库后，在项目的 `Settings → Environment Variables` 中填好[环境变量](#环境变量)，再重新部署。

### 让 AI Agent 部署

把下面的提示发给 Claude Code、Codex 或 Cursor。详见[部署指南](./docs/agent-deploy.md)，支持 Linux 服务器、Vercel 和本机。

```text
请阅读 https://raw.githubusercontent.com/cokice/japanese-analyzer/master/docs/agent-deploy.md ，帮我部署 japanese-analyzer 并验证访问地址。先确认部署位置和模型服务商。密钥和访问密码由我在环境配置中填写，请不要让我把它们发到对话里，也不要输出它们的值。
```

## 开发

```bash
npm run dev          # 开发服务器
npm test             # 单元与接口测试
npm run lint         # 代码检查
npx tsc --noEmit     # 类型检查
npm run build        # 生产构建
```

反馈问题或建议请提 [Issue](https://github.com/cokice/japanese-analyzer/issues)，欢迎 Pull Request。报告解析问题时，附上服务商、模型、界面语言和能复现的原文即可，不要贴 API Key。

## 致谢

感谢 [LINUX DO](https://linux.do/) 社区的支持与推广。

## 许可证

自 `mit-final` 之后的许可证切换提交起，本项目采用 [AGPL-3.0-only](./LICENSE)。`mit-final`（`fb57ddc`）及更早以 MIT 发布的代码仍保留 MIT 授权，见 [历史 MIT 许可证](./LICENSES/MIT-legacy.txt) 与 [授权范围说明](./LICENSING.md)，版权声明见 [NOTICE](./NOTICE)。

AGPL 允许商业使用。分发本项目或修改后通过网络提供服务时，需要按许可证提供对应源码。

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=cokice/japanese-analyzer&type=Date)](https://www.star-history.com/#cokice/japanese-analyzer&Date)
