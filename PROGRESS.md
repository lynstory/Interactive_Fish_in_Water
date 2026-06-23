# PROGRESS

- [x] Phase 0 — 셋업
- [x] Phase 1 — 캡처 & 분석 → SPEC.md
- [x] Phase 2 — 스캐폴딩 (토큰/폰트/빌드)
- [x] Phase 3 — 정적 레이아웃 (섹션별)
- [x] Phase 4 — 기능/인터랙션
- [x] Phase 5 — 검수 & 마무리

## 현재 위치
완료. 모든 Phase 종료.

## 검수 결과
- 로컬 서버(python http.server)로 7개 라우트 모두 HTTP 200 + 올바른 MIME 확인.
- 원본 대비: index.html / koi.css / pond.js / koi.js 4개 파일 **바이트 단위 동일(diff IDENTICAL)**.
- 자산 3개(pond-bg/logo/arrow-right) **sha256 체크섬 일치**.
- Edge 헤드리스 스크린샷 렌더 확인(reference/screenshot-clone.png): 헤더/히어로/버튼/물 배경/물결 정상.
- README.md 작성 완료.

## 메모 / 결정 사항
- 원본은 순수 HTML/CSS/JS 정적 사이트 → React/Vite 미사용, 1:1 복제.
- 자산 3개 모두 원본 다운로드 사용(사용자 확인). jQuery+jquery.ripples CDN 유지.
- 절대경로 사용 → 프로젝트 루트를 웹 루트로 서빙 필요. WebGL 위해 file:// 금지.
