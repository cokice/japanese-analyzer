<p align="center">
  <img src="./public/logo/logo-text.png" alt="일본어 문장 분석기" width="340" />
</p>

<p align="center">
  <b>일본어 문장, 한 단어씩 읽기.</b><br />
  단어를 눌러 문장 속 뜻을 확인하고, 여러 단어를 선택해 문법을 살펴보세요. 궁금한 점은 바로 이어서 질문할 수 있어요.
</p>

<p align="center">
  <a href="https://nihongodemo.howen.ink/">온라인 체험</a> ·
  <a href="https://doc.howen.ink/">문서</a> ·
  <a href="#빠른-시작">로컬 실행</a> ·
  <a href="#배포">배포</a> ·
  <a href="https://github.com/cokice/japanese-analyzer/releases/latest">최신 릴리스</a>
</p>

<p align="center">
  <a href="./LICENSE"><img alt="License" src="https://img.shields.io/badge/license-AGPL--3.0--only-blue.svg" /></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-black" />
  <img alt="React" src="https://img.shields.io/badge/React-19-61dafb" />
  <a href="https://linux.do/"><img alt="LINUX DO" src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c" /></a>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.en.md">English</a> · 한국어 · <a href="README.ja.md">日本語</a>
</p>

![なければならない를 선택해 오른쪽에서 뜻과 구성, 예문을 확인하는 화면](./docs/images/ko/app-home.png)

## 예문으로 시작하기

[온라인 체험](https://nihongodemo.howen.ink/)이나 직접 배포한 사이트를 열고 오른쪽 위의 지구본 아이콘을 눌러 **한국어**를 선택하세요. 아래 문장을 붙여 넣고 분석해 보세요.

> 明日は大事な試験があるので、今夜は早く寝なければならない。

1. **단어 찾기**　「試験」을 누르면 발음(しけん)과 문장 속 뜻, 예문을 볼 수 있어요. 원문 위에서 후리가나와 로마자를 전환할 수 있고, 밑줄 색으로 품사를 구분할 수 있어요.
2. **문법 알아보기**　「なければならない」를 한꺼번에 선택하면 「今夜は早く寝なければならない」가 왜 ‘오늘 밤에는 일찍 자야 한다’는 뜻인지 알 수 있어요.
3. **다른 표현 물어보기**　컴퓨터에서는 오른쪽의 **도우미** 탭을, 휴대폰에서는 전체 화면 채팅을 열어 보세요. “친구한테는 어떻게 말해요?”라고 물어보면 「今夜は早く寝なきゃ」 같은 표현을 배울 수 있어요.

컴퓨터에서는 드래그하거나 첫 단어를 클릭한 뒤 Shift 키를 누른 채 마지막 단어를 클릭하세요. 휴대폰에서는 첫 단어를 길게 누른 뒤 마지막 단어를 누르세요. 단어 설명에서 **여러 단어 함께 선택**을 눌러도 됩니다.

<details>
<summary>다크 모드의 단어 풀이와 휴대폰 전체 화면 채팅 보기</summary>

<table>
  <tr>
    <td width="77%"><img src="./docs/images/ko/app-dark.png" alt="다크 모드에서 확인한 試験의 발음, 뜻과 예문" /></td>
    <td width="23%"><img src="./docs/images/ko/mobile-chat.png" alt="휴대폰에서 寝なければならない의 구어체 표현을 묻는 화면" /></td>
  </tr>
</table>

</details>

스크린샷의 풀이와 대화는 예시입니다. 실제 답변은 모델에 따라 달라질 수 있습니다.

## 무엇을 할 수 있나요

- **여러 단어 선택과 합치기**　문장 부호를 제외하고 한 번에 최대 12개 단어를 선택할 수 있습니다. 원문의 줄바꿈을 넘어갈 수는 없습니다. 모델이 한 단어가 나뉜 것으로 판단하면 **한 단어로 합치기**로 현재 결과만 수정할 수 있습니다.
- **긴 글과 이미지 읽기**　긴 글은 나누어 분석합니다. 웹 페이지나 Markdown에서 복사한 글을 붙여 넣으면 서식과 링크가 자동으로 제거됩니다. 스크린샷을 올리거나 붙여 넣어 일본어를 추출할 수도 있습니다.
- **발음 듣기**　원문 전체를 듣거나 단어 설명 옆의 스피커 아이콘을 눌러 한 단어만 들을 수 있습니다.
- **언어 바꾸기**　화면, 번역, 풀이에 한국어, 중국어 간체와 번체, 영어, 일본어를 지원합니다. 일본어를 선택하면 원문을 쉬운 일본어로 풀어 줍니다.
- **복습하기**　‘오늘의 문장’은 일본 시간으로 자정마다 바뀝니다. 브라우저에 분석 기록이 최대 50개 저장됩니다. 단어 구분 정보가 저장되어 있으면 바로 읽을 수 있고, 번역이 필요할 때 **번역**을 누르면 됩니다. 캐시가 없는 이전 기록은 다시 분석합니다.

## 빠른 시작

로컬에서 실행하려면 Node.js 22와 npm이 필요합니다. Docker나 Vercel을 사용한다면 [배포](#배포)로 이동하세요.

```bash
git clone https://github.com/cokice/japanese-analyzer.git
cd japanese-analyzer
npm ci
npm run dev
```

<http://localhost:3000>을 여세요. 키 없이도 앱을 실행할 수 있습니다. 문장을 분석하려면 다음 두 가지 방법 중 하나로 선택한 제공업체의 API 키를 설정하세요.

- **개인 키 사용**　오른쪽 위 **설정**에서 제공업체를 선택하고 개인 키를 입력한 뒤 **설정 저장**을 누르세요.
- **서버 키 공유**　[`.env.example`](./.env.example)을 참고해 프로젝트 루트에 `.env.local`을 만들거나 기존 파일을 편집하세요. `DEEPSEEK_API_KEY` 또는 `GEMINI_API_KEY`를 설정하고 개발 서버를 다시 시작하세요.

> **Gemini만 설정하셨나요?** 기본값은 DeepSeek입니다. **설정 → AI 제공업체**에서 Gemini를 선택한 뒤 **설정 저장**을 누르세요. 위 예문을 분석했을 때 단어가 구분되고 후리가나가 표시되면 성공입니다.

신뢰할 수 있는 로컬 네트워크에서 휴대폰으로 테스트하려면 `npm run dev -- --hostname 0.0.0.0`으로 실행하고 휴대폰에서 `http://<컴퓨터의-로컬-IP>:3000`을 여세요.

## 모델

| 기능 | 기본값 | 다른 옵션 |
| --- | --- | --- |
| 분석, 번역, 단어 풀이, 채팅 | DeepSeek `deepseek-flash` | Gemini `gemini-flash-latest` 또는 `gemini-flash-lite-latest` |
| 이미지 인식 | 선택한 텍스트 모델 사용. 이미지 입력 지원 필요 | — |
| 원문 읽어 주기 | Edge TTS | Gemini TTS 사용 시 Gemini 키 필요 |
| 단어 풀이에서 발음 듣기 | Edge TTS | — |

**서버 키**는 서버에만 저장되며 브라우저로 전송되지 않습니다. 앱에 접근할 수 있는 모든 방문자가 사용 한도를 공유합니다. 오늘의 문장도 서버 키로 생성합니다. 키가 없거나 생성에 실패하면 내장 예문을 표시합니다.

**개인 키**는 브라우저의 `localStorage`에 저장되며 같은 제공업체의 서버 키보다 우선합니다. 앱 서버가 설정된 서비스 주소로 요청과 키를 전달하므로 신뢰하는 사이트에서만 키를 입력하세요. 분석 기록을 삭제해도 키는 남습니다. 키를 지우려면 **설정**에서 입력란을 비우고 저장하세요.

분석, 번역, 채팅, 이미지 인식에 필요한 내용은 모델 제공업체에 전송됩니다. Edge TTS를 사용할 때는 서버가 읽을 텍스트를 `EDGE_TTS_URL`에 지정된 서비스로 보냅니다.

## 배포

**외부에 공개하기 전에** HTTPS를 활성화하고 `CODE`로 접속 비밀번호를 설정하세요. 게이트웨이에서 요청 빈도를 제한하거나 모델 제공업체에서 예산을 설정하는 것도 좋습니다. 로그인 시도 횟수에는 제한이 있지만 공유 키에는 방문자별 사용 한도가 없습니다.

### 환경 변수

로컬 개발에는 `.env.local`을, Docker Compose에는 [`.env.production.example`](./.env.production.example)을 바탕으로 만든 `.env.production`을 사용합니다. Vercel에서는 프로젝트 환경 변수를 설정합니다. 비밀 정보가 담긴 파일은 커밋하지 마세요.

| 변수 | 용도 |
| --- | --- |
| `DEEPSEEK_API_KEY` | 기본 제공업체인 DeepSeek의 서버 키 |
| `GEMINI_API_KEY` | Gemini 모델과 Gemini TTS용 서버 키 |
| `DEEPSEEK_API_URL` / `GEMINI_API_URL` | 비워 두면 공식 API를 사용합니다. 변경하려면 서버에 `/chat/completions`를 포함한 전체 OpenAI 호환 URL을 지정하세요. Gemini TTS는 항상 Google에 직접 연결합니다 |
| `EDGE_TTS_URL` | Edge TTS 서비스 주소. 기본값은 `https://api.howen.ink/api/tts` |
| `CODE` | 공용 접속 비밀번호. 비워 두면 로그인 없이 접속 가능 |
| `AUTH_COOKIE_SECURE` | 기본적으로 요청 프로토콜을 따릅니다. 리버스 프록시에서 TLS를 종료하는 경우 `true`로 설정하면 브라우저가 HTTPS에서만 세션 쿠키를 보냅니다 |
| `NEXT_PUBLIC_UMAMI_SRC` / `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | 두 항목을 모두 설정하면 Umami 통계 활성화 |

<details>
<summary>로그인 시도 횟수, 요청 크기 제한 및 다중 인스턴스 배포</summary>

- `CODE`를 설정하면 세션이 7일간 유지됩니다. 프로세스마다 모든 방문자를 합쳐 60초 동안 최대 10회의 로그인 시도를 허용합니다. 로그인 성공과 동시 요청도 집계합니다. 한도를 초과하면 HTTP 429와 `Retry-After`를 반환합니다. 각 인스턴스는 별도로 집계하며 재시작하면 초기화됩니다. 여러 인스턴스를 사용한다면 신뢰할 수 있는 게이트웨이에서 통합 한도를 적용하고 클라이언트가 보낸 전달 헤더를 덮어쓰세요.
- 요청 본문은 인증 시 4 KiB, 일반 JSON은 1 MiB, 이미지 인식은 9 MiB까지 허용합니다. `imageData`는 인코딩된 문자열 기준 최대 8,388,608자입니다. 크기 초과 시 HTTP 413, 잘못된 JSON에는 HTTP 400을 반환합니다.
- HTTP가 꼭 필요한 경우에만 `AUTH_COOKIE_SECURE=false`를 고려하세요. HTTP에서는 비밀번호와 세션 정보가 암호화되지 않은 채 전송됩니다.

</details>

<details>
<summary>Umami는 어떤 정보를 기록하나요?</summary>

이 앱의 [사용자 지정 이벤트](./app/utils/analytics.ts)는 기능 사용 여부, 제공업체, 모델, 요청 결과, 소요 시간 등을 기록합니다. 원문, 번역문, 대화 내용, 이미지, 오류 원문, API 키는 포함하지 않습니다.

</details>

### Docker

`howenhowen/japanese-analyzer` 이미지는 `amd64`와 `arm64`를 지원합니다. 저장소를 복제하고 프로젝트 루트에서 [Compose 파일](./docker-compose.hub.yml)에 필요한 환경 변수 파일을 준비하세요.

```bash
test -f .env.production || cp .env.production.example .env.production
chmod 600 .env.production
```

필요에 따라 `.env.production`에 키와 비밀번호를 설정하세요. 아래 명령은 [v0.6.0](https://github.com/cokice/japanese-analyzer/releases/tag/v0.6.0) 버전을 고정해서 사용합니다.

```bash
export DOCKER_IMAGE=howenhowen/japanese-analyzer:v0.6.0
docker compose -f docker-compose.hub.yml pull
docker compose -f docker-compose.hub.yml up -d
```

<http://localhost:3002>를 여세요. 기본적으로 Compose가 호스트의 `3002` 포트를 외부에 공개합니다. 같은 호스트에서 리버스 프록시를 사용한다면 포트 매핑을 `127.0.0.1:3002:3002`로 바꾸고 프록시를 통해 HTTPS를 제공하세요.

업데이트하려면 태그를 원하는 버전으로 바꾼 뒤 위 세 줄을 다시 실행하세요. 버전을 계속 고정하려면 Compose 파일과 같은 디렉터리의 `.env`에 `DOCKER_IMAGE=howenhowen/japanese-analyzer:v0.6.0`을 추가하세요. `.env.production`은 컨테이너 안의 앱이 읽습니다. 이미지를 지정하지 않으면 브랜치 빌드에 따라 바뀌는 `latest`를 사용합니다.

<details>
<summary>docker run으로 직접 실행하기</summary>

위의 안내에 따라 `.env.production`을 준비한 뒤 다음 명령을 실행하세요.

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

저장소를 가져온 뒤 프로젝트의 `Settings → Environment Variables`에 [환경 변수](#환경-변수)를 추가하고 다시 배포하세요.

### AI 에이전트로 배포

Claude Code, Codex 또는 Cursor에 다음 요청을 보내세요. [배포 가이드](./docs/agent-deploy.md)는 Linux 서버, Vercel 및 로컬 환경을 다룹니다.

```text
https://raw.githubusercontent.com/cokice/japanese-analyzer/master/docs/agent-deploy.md 문서를 읽고 japanese-analyzer를 배포한 뒤 접속 주소를 확인해 주세요. 먼저 배포할 위치와 모델 제공업체를 확인해 주세요. 키와 비밀번호는 제가 환경 설정에 직접 입력할 테니 채팅에 붙여 넣으라고 요청하거나 값을 출력하지 마세요.
```

## 개발

```bash
npm run dev          # 개발 서버
npm test             # 단위 및 API 테스트
npm run lint         # 코드 검사
npx tsc --noEmit     # 타입 검사
npm run build        # 프로덕션 빌드
```

버그나 제안은 [Issue](https://github.com/cokice/japanese-analyzer/issues)로 알려 주세요. Pull Request도 환영합니다. 분석 문제를 신고할 때는 제공 업체, 모델, 화면 언어, 재현 가능한 예문을 함께 적어 주시고 API 키는 넣지 마세요.

## 감사의 말

[LINUX DO](https://linux.do/) 커뮤니티의 지원에 감사드립니다.

## 라이선스

이 프로젝트는 `mit-final` 이후 라이선스 전환 커밋부터 프로젝트 전체에 [GNU AGPL v3 전용(AGPL-3.0-only)](./LICENSE)을 적용하여 배포합니다.

`mit-final`(`fb57ddc`)을 포함하여 이미 MIT로 공개된 코드에는 기존 MIT 이용 허가가 계속 유효합니다. [기존 MIT 라이선스](./LICENSES/MIT-legacy.txt), [라이선스 및 배포 안내](./LICENSING.md), [저작권 고지](./NOTICE)를 확인하세요.

AGPL은 상업적 이용을 허용합니다. 적용 대상 저작물을 배포하거나 수정한 버전을 네트워크로 제공하는 경우, 라이선스 조건에 따라 해당 소스 코드를 제공해야 합니다.

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=cokice/japanese-analyzer&type=Date)](https://www.star-history.com/#cokice/japanese-analyzer&Date)
