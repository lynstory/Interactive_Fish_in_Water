# Pond — Interactive Fish in Water (복제본)

`https://prototype-in-figma-frame-2043684750-1.replit.app/` 페이지를 시각·기능 모두 1:1로 복제한 정적 사이트입니다. 마우스에 반응하는 WebGL 물결과, 경로를 따라 헤엄치며 커서를 피하는 코이 물고기 2마리가 핵심 인터랙션입니다.

## 실행 방법

절대경로(`/css`, `/js`, `/figmaAssets`)와 WebGL을 쓰므로 **반드시 HTTP 서버로 서빙**해야 합니다. `index.html`을 `file://`로 바로 열면 물결 효과가 동작하지 않습니다.

```bash
# 방법 1) Python (설치돼 있음)
python -m http.server 8000

# 방법 2) Node
npx serve .
```

그 후 브라우저에서 `http://localhost:8000/` 접속.

## 동작 (인터랙션)

- **물결**: 마우스 이동/클릭 시 물 표면에 WebGL 물결이 퍼짐 (jquery.ripples)
- **코이 물고기 2마리**: SVG 경로를 따라 무한 유영, 세그먼트 지연으로 헤엄치는 몸짓
- **커서 회피**: 마우스가 가까이 가면 물고기가 반대 방향으로 도망
- **물고기 물결 / 버스트**: 물고기 머리 위치에 주기적 물결 + 8~16초마다 물결 폭발
- **깊이 효과**: 머리의 화면 Y위치에 따라 블러·투명도 변화
- **빛 시머 / 엣지 글로우**: 은은한 반사광 드리프트와 화면 가장자리 비네트

## 파일 구조

```
├── index.html          전체 마크업 + 인라인 스타일(헤더/히어로/반응형)
├── css/koi.css         코이 물고기 스타일·애니메이션
├── js/pond.js          jquery.ripples 초기화
├── js/koi.js           물고기 생성·유영·커서 회피·물결
├── figmaAssets/        pond-bg.png, logo.png, arrow-right.svg
├── SPEC.md             원본 분석 명세
├── PROGRESS.md         진행 기록
├── Roadmap.md          작업 지침서
└── reference/          원본 소스 백업 + 검수 스크린샷
```

## 외부 의존성 (CDN)

- jQuery 3.7.1 — code.jquery.com
- jquery.ripples 0.6.3 — cdn.jsdelivr.net (WebGL 물결)
- Google Fonts — Instrument Sans, Instrument Serif

오프라인 환경에서는 위 3개를 로컬로 vendor 해야 합니다(현재는 원본과 동일하게 CDN 사용).

## 대체한 자산

- 없음. `pond-bg.png`, `logo.png`, `arrow-right.svg` 모두 원본을 그대로 사용했습니다(사용자가 디자인 소유 확인). 원본 소스 4개 파일과 자산 3개 모두 원본과 **바이트 단위로 동일**함을 확인했습니다.

## 원본과의 알려진 차이점

- 없음(1:1 복제). 모든 네비/CTA 링크는 원본과 동일하게 `href="#"`(실제 라우팅 없는 프로토타입)입니다.
- WebGL 미지원 브라우저에서는 물결이 비활성화되지만, 정적 UI는 정상 표시됩니다(원본과 동일한 폴백).
