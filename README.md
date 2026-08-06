# MomentIn (모먼트인) 프런트엔드

React + Vite + TypeScript로 작성된 웨딩/이벤트용 싱글 페이지 애플리케이션 프런트엔드입니다. 호스트와 게스트가 이벤트 페이지를 생성·관리하고, 초대 QR 생성/표시, 라이브 화면(대시보드/갤러리/RSVP)과 실시간 소켓 기능을 통해 행사 진행을 지원합니다.

---

## 한 줄 요약

웨딩/이벤트 서비스를 위한 React + TypeScript SPA — 이벤트 생성·관리, QR 초대 생성/보기, 라이브 대시보드와 실시간 상호작용을 제공하는 프런트엔드.

---

## 주요 기능

- 이벤트/초대 생성 및 편집(Create / Editor)
- 대시보드 및 라이브 화면(LiveScreen) — 소켓 기반 실시간 업데이트 지원
- QR 코드 생성 및 표시 (QR, showQR, QRview)
- 갤러리, RSVP(참석자 응답) 페이지
- 관리 페이지(Manage), 템플릿/초대 템플릿 관리(Templates)
- 데모 모드: 백엔드 없이 동작하는 demo.ts 기반 폴백 데이터
- 반응형 UI / 페이지별 CSS 분리
- Cloudflare Workers 배포 설정 (wrangler.jsonc)

---

## 사용된 기술

- 언어: TypeScript, CSS, HTML  
- 프레임워크 / 런타임: React 19 + Vite  
- 주요 라이브러리: react-router-dom (라우팅), tailwindcss (스타일 보조), socket.io-client (실시간), framer-motion (애니메이션), zustand (경량 상태관리), qrcode / react-qr-code (QR 코드)

(언어 비중: TypeScript가 대다수, CSS가 소량 포함됨.)

---

## 저장소 구조 (요약)

```text
.
├─ index.html
├─ package.json
├─ vite.config.ts
├─ tsconfig.json
├─ wrangler.jsonc        # Cloudflare Workers 배포 설정
├─ public/               # 정적 자산 (favicon, icons 등)
└─ src/
   ├─ main.tsx           # React 진입점 — App을 BrowserRouter로 마운트
   ├─ App.tsx            # 라우트 및 페이지 흐름 정의
   ├─ api.ts             # 백엔드 REST + socket 설정과 헬퍼
   ├─ demo.ts            # 데모 / 폴백 데이터
   ├─ types.ts           # 공유 TypeScript 타입
   ├─ utils.ts           # 유틸 함수들
   ├─ styles.css         # 전역 스타일
   ├─ vite-env.d.ts
   ├─ components/
   │  ├─ landing/        # 랜딩 페이지 섹션(Hero, Features, Reviews 등)
   │  ├─ common/         # NavBar, KakaoMap, KakaoLoginModal, PageTransition 등 재사용 컴포넌트
   │  └─ admin/          # 관리자 전용 컴포넌트
   ├─ pages/
   │  ├─ HomePage.tsx
   │  ├─ LandingPage.tsx
   │  ├─ DashboardPage.tsx
   │  ├─ CreatePage.tsx
   │  ├─ EditorPage.tsx
   │  ├─ GalleryPage.tsx
   │  ├─ ManagePage.tsx
   │  ├─ LiveScreenPage.tsx
   │  ├─ QR.tsx
   │  ├─ showQR.tsx
   │  ├─ QRview.tsx
   │  ├─ RsvpPage.tsx
   │  └─ WeddingPage.tsx
   ├─ store/             # zustand 스토어 (앱 상태)
   └─ utils/             # 보조 유틸 디렉터리
```

How it fits together:
- main.tsx가 BrowserRouter로 App을 감싸고 App.tsx에서 경로에 따라 src/pages의 페이지를 렌더합니다.  
- src/api.ts에 API 기본 URL(VITE_API_URL)과 소켓 엔드포인트(VITE_SOCKET_URL)를 중앙화하여 모든 페이지/컴포넌트에서 재사용합니다.  
- demo.ts는 백엔드가 없을 때 UI 동작을 확인하기 위한 샘플 데이터를 제공합니다.  
- 페이지들은 components/*의 재사용 컴포넌트를 조합해 UI를 구성하고, 일부 페이지는 페이지별 CSS 파일을 사용합니다.  
- wrangler.jsonc가 있어 Cloudflare Workers로 배포할 수 있는 설정을 포함합니다.

---

## 핵심 구현 포인트

- 라우팅 및 페이지 흐름: src/App.tsx — 인증 흐름(로그인 콜백 포함)과 주요 라우트(대시보드, 라이브, 에디터, 갤러리 등) 정의.
- API & 실시간: src/api.ts — REST 호출과 socket.io-client 초기화 및 이벤트 헨들러 위치.
- 데모/폴백 데이터: src/demo.ts — 백엔드 미연결 시 UI 시연용 데이터 제공.
- 페이지별 구현:
  - EditorPage.tsx — 이벤트/초대 편집 UI
  - CreatePage.tsx — 새 이벤트/초대 생성 워크플로우
  - DashboardPage.tsx / LiveScreenPage.tsx — 실시간 데이터 반영 및 라이브 화면 렌더링
  - showQR.tsx / QR.tsx / QRview.tsx — QR 생성/표시 및 공유 흐름
- 상태관리: src/store (zustand) — 전역/도메인 상태 저장 및 액션 정의
- 랜딩 컴포넌트: src/components/landing/* — 홈페이지 소개 섹션들(프레젠테이션 구성)
- 배포: wrangler.jsonc + vite.config.ts — Vite 설정과 Cloudflare Workers 빌드·배포 연계

---

## 실행 방법

Node.js (권장 LTS) 설치 후:

```bash
git clone https://github.com/2026-Moment-In/Moment-In-Frontend.git
cd Moment-In-Frontend
npm install
npm run dev
```

필요한 환경 변수(.env.local 사용 권장):
```bash
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URL=http://localhost:3000/live
VITE_DEMO_USER_ID=00000000-0000-0000-0000-000000000001
```

빌드 / 미리보기:
```bash
npm run build   # tsc -b && vite build
npm run preview # vite preview --host 0.0.0.0
```

배포:
- wrangler.jsonc를 확인하고 Cloudflare Workers로 배포(프로젝트에 wrangler 사용 설정 필요).

---

## 주의

- .env(.local)에 올바른 VITE_API_URL / VITE_SOCKET_URL을 설정하지 않으면 일부 기능(실시간 업데이트, 백엔드 연동)이 동작하지 않습니다.  
- 데모 유저 ID(VITE_DEMO_USER_ID)를 설정하면 demo.ts 기반 동작을 확인할 수 있습니다.  
- wrangler 설정으로 Cloudflare Workers에 배포할 경우 Wrangler 설치 및 Cloudflare 계정 인증이 필요합니다.

---

## 개발 메모

- Socket.io-client를 사용해 라이브 업데이트(예: 실시간 참석자 상태, 라이브 갤러리 업데이트)를 처리합니다. api.ts를 확인하세요.  
- 데모 데이터(demo.ts)로 오프라인 개발 및 UI 검증이 가능합니다.  
- 대부분 코드가 TypeScript로 작성되어 있어 타입 정의(types.ts)를 먼저 확인하면 컴포넌트/스토어 구조 파악이 빠릅니다.  
- 랜딩 페이지 구성은 components/landing/*의 작은 섹션 컴포넌트를 조합해 만들어져 있어 재사용 및 수정이 용이합니다.
