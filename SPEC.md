# SPEC — 원본 페이지 분석 명세

## 메타
- 원본 URL: https://prototype-in-figma-frame-2043684750-1.replit.app/
- 분석 일시: 2026-06-22
- 추정 스택 / SPA 여부: **순수 HTML/CSS/JS 정적 사이트 (React/Vue/Next 아님).** index.html에 전체 마크업과 인라인 `<style>`이 그대로 들어있고, 인터랙션은 jQuery + jquery.ripples(WebGL) + 커스텀 스크립트로 구현됨.
- 선택한 구현 스택 + 근거: **빌드 도구 없는 정적 사이트로 1:1 복제.** 원본이 정적이므로 Roadmap §2 단서대로 React/Vite 도입은 불필요한 복잡도. 모든 원본 소스를 확보해 그대로 재현.

## 디자인 토큰
- 색상
  - 배경(페이지): `#fff` (실제로는 `pond-bg.png` 물 텍스처가 덮음)
  - 텍스트(히어로/네비): `#fff`, 서브타이틀 `rgba(255,255,255,0.75)`
  - CTA 다크 버튼: `#111` (hover `#222`), 텍스트 흰색
  - 시작 버튼(헤더 Contact): 배경 `#fff`, 텍스트 `#141414`
  - 글래스 표면: `rgba(255,255,255,0.12~0.14)` + border `rgba(255,255,255,0.2~0.22)` + `backdrop-filter: blur(12px)`
  - 강조 닷: `#4fc3f7` (glow `rgba(79,195,247,0.8)`)
  - 엣지 글로우: `#c8e8f8`
  - 코이 물고기: `orangered` 세그먼트 + `rgba(255,120,80,..)` 지느러미 + 붉은/살구 drop-shadow glow
- 타이포
  - 폰트: **Instrument Sans** (400/500/600), **Instrument Serif** (italic) — Google Fonts
  - 히어로 line1: Instrument Sans 500, 72px/76px, letter-spacing -4px
  - 히어로 line2: Instrument Serif italic, 72px/76px, letter-spacing -1.5px
  - 서브타이틀: 20px, line-height 1.55
  - 네비/버튼: 14~15px, 500
  - 배지: 11px, 500, uppercase, letter-spacing 0.06em
- 간격 스케일: 헤더 padding `6px 6px 6px 14px`, ui-inner `24px 48px 0 24px`, hero gap `20px`, actions gap `12px`
- 모서리 반경: pill `99px`, 원형 닷/arrow-circle `50%`
- 그림자: 코이 다중 drop-shadow, 닷 box-shadow glow
- 브레이크포인트: `max-width: 900px`, `max-width: 640px`, `min-width: 1400px`

## 레이아웃 (섹션별)
1. **물 배경 (.water, z1)** — 고정 풀스크린, `pond-bg.png` cover. WebGL 물결 캔버스가 여기에 입혀짐.
2. **엣지 글로우 (.glow-edge, z2)** — radial mask로 화면 가장자리만 옅은 하늘색 비네트.
3. **코이 물고기 (.fish, z10)** — JS로 body에 2마리 주입(인라인 CSS 캔버스 위).
4. **시머 (.shimmer, z5)** — 빛 반사 드리프트 애니메이션.
5. **UI 오버레이 (.ui-overlay, z20, pointer-events:none)**
   - **헤더 pill (.site-header)** — 로고 + 네비(About/Portfolio/Services/Blog) + Contact 버튼. 상단 중앙 정렬, 글래스.
   - **히어로 (.hero)** — 배지("1 project slot for June") + 2줄 헤딩(Sans+Serif italic) + 서브타이틀 + CTA 2개(Start a project[다크+화살표], View our work[고스트]). 좌측 정렬, 세로 중앙.
   - 반응형: 900px에서 폰트 축소, 640px에서 네비 숨김, 1400px+에서 hero margin-top 증가.

## 자산 목록
| 자산 | 종류 | 출처/URL | 분류 | 처리 방침 |
|------|------|----------|------|-----------|
| pond-bg.png | png 2800×2000, 3.9MB | /figmaAssets/pond-bg.png | 소유 디자인의 일부 (물 텍스처) | **원본 그대로 사용** (사용자 확인) |
| logo.png | png 72×36, 723B | /figmaAssets/logo.png | 소유 워드마크 | 그대로 사용 |
| arrow-right.svg | svg 29×29, 261B | /figmaAssets/arrow-right.svg | 일반 아이콘 | 그대로 사용 |
| Instrument Sans/Serif | 웹폰트 | Google Fonts | 공개 OFL | CDN 링크 그대로 |
| jQuery 3.7.1 | js | code.jquery.com | 공개 라이브러리 | CDN 그대로 |
| jquery.ripples 0.6.3 | js | cdn.jsdelivr.net | 공개 라이브러리(WebGL) | CDN 그대로 |

## 기능 / 인터랙션
| 요소 | 트리거 | 기대 동작 | 비고 |
|------|--------|-----------|------|
| 물 배경 | mousemove/click | WebGL 물결 파동 생성·확산 | pond.js, jquery.ripples (resolution 512, dropRadius 20, perturbance 0.03, interactive) |
| 코이 물고기(2) | 자동 | SVG offset-path 따라 무한 유영, 세그먼트 지연으로 헤엄치는 몸체 | koi.js buildFish + koi.css fishAnim. duration 12~22s 랜덤 |
| 물고기 지느러미 | 자동 | 꼬리/옆지느러미 흔들림 | backFlip/sideFlip 키프레임 |
| 깊이 효과 | 자동(rAF) | 머리 Y위치 기반 블러/투명도 변화 | trackDepth |
| 물고기 물결 | 자동(주기) | 물고기 머리 위치에 주기적 작은 물결 drop | startFishRipples 250~900ms |
| 버스트 물결 | 자동(주기) | 8~16s마다 머리 주변 3~5개 물결 폭발 | startBurstRipples |
| 커서 회피 | mousemove | 마우스가 170px 내 접근 시 물고기가 반대로 도망(lerp) | initCursorAvoidance |
| 시머 | 자동 | 빛 반사 드리프트 12s | shimmerDrift |
| 네비/버튼 링크 | hover/click | hover 시 opacity/배경 변화, href="#" (실제 페이지 이동 없음) | 정적 프로토타입 |

## 알려진 제약 / 미해결
- 모든 네비/CTA 링크는 `href="#"`로 원본도 실제 라우팅이 없는 프로토타입 — 동일하게 유지.
- jquery.ripples는 WebGL 필요. WebGL 미지원/`file://` 환경에선 물결이 비활성(코드에 try/catch 폴백 있음). → 반드시 http 서버로 서빙.
- 절대경로(`/css`, `/js`, `/figmaAssets`) 사용 → 프로젝트 루트를 웹 루트로 서빙해야 함.
