<div align="center">

<img src="./public/pwa-192x192.png" alt="오늘 뭐 먹지 마스코트" width="128" />

# 오늘 뭐 먹지? — 맞춤 음식 추천 & 맛도감

매일 반복되는 **“오늘 뭐 먹지?”** 고민을 취향에 맞는 추천과 가벼운 놀이로 해결하는  
**모바일 중심 미식 결정 웹 앱(PWA)** 입니다.

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7.0-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/PWA-Installable-EC6809?style=flat-square&logo=pwa&logoColor=white" alt="PWA Ready" />
</p>

<p>
  <a href="#1-소개">소개</a> ·
  <a href="#2-주요-기능">주요 기능</a> ·
  <a href="#3-디자인">디자인</a> ·
  <a href="#4-사용성-테스트-및-개선">테스트 및 개선</a> ·
  <a href="#5-추가-기능">추가 기능</a> ·
  <a href="#6-ai-활용">AI 활용</a> ·
  <a href="#7-향후-개선">향후 개선</a> ·
  <a href="#시작하기">시작하기</a>
</p>

</div>

---

## 1. 소개

기피 음식과 알레르기 조건을 반영해 메뉴를 추천하고, 선택한 메뉴를 **맛도감**에 기록하거나 **주변 맛집 검색**으로 이어 갈 수 있습니다.

| 항목 | 내용 |
| :--- | :--- |
| **서비스명** | 오늘 뭐 먹지? (맞춤 음식 추천 & 맛도감) |
| **목표** | 메뉴 선택에 드는 고민을 줄이고, 추천 과정을 재미있고 간편하게 제공 |
| **주요 사용자 경험** | `취향 설정` → `추천 방식 선택` → `메뉴 확인` → `맛도감 기록 및 맛집 탐색` |
| **플랫폼** | 모바일 중심 반응형 웹 앱, PWA 설치 지원 |

---

## 2. 주요 기능

### 취향 설정 — 3단계 온보딩

1. **기피 음식 및 알레르기:** 선택 항목과 직접 입력, ‘없음’ 옵션 제공
2. **선호 카테고리:** 한식 · 일식 · 양식 · 중식 · 분식 · 샐러드 중 복수 선택
3. **한 끼 우선순위:** 맛 · 새로운 도전 · 가성비 · 간편함 · 든든함 중 최대 3개 선택

### 4가지 메뉴 추천 방식

| 추천 방식 | 설명 |
| :--- | :--- |
| **룰렛** | 메뉴 6개가 회전한 뒤 하나를 추첨 |
| **사다리타기** | 경로 애니메이션으로 결과 확인 |
| **제비뽑기** | 종이 제비를 섞고 개봉하는 연출로 결과 확인 |
| **AI 추천** | 취향 조건을 분석하는 애니메이션과 함께 맞춤 메뉴 제안 |

### 맛도감 및 맛집 탐색

- 추천 메뉴를 확정하면 **날짜 · 아이콘 · `NEW` 배지**와 함께 맛도감에 스탬프 자동 등록
- **주변 맛집 검색** 버튼을 통해 Google Maps로 바로 이동

### 취향 관리 및 PWA

- 취향 화면의 **2×2 요약 카드**에서 기피 음식 · 알레르기 · 카테고리 · 우선순위를 확인하고 수정하거나 초기화
- `localStorage`에 취향과 맛도감 기록 영구 저장
- **Android · 데스크톱** 홈 화면 설치 지원, **iOS Safari** 설치 안내 제공
- 오프라인 캐싱 및 네트워크 연결 상태 안내 제공

---

## 3. 디자인

- **톤앤매너:** 따뜻하고 편안한 크림 배경과 식욕을 돋우는 오렌지 포인트 컬러
- **서체:** `Plus Jakarta Sans`, `Noto Sans KR`
- **마스코트:** 큰 숟가락을 든 요리사 캐릭터를 활용해 친근한 첫인상 구성
- **모션:**
  - 첫 화면에서 캐릭터가 자연스럽게 떠 있는 효과와 별빛 반짝임을 적용
  - 추천 방식 선택 화면 진입 시 캐릭터가 왼쪽에서 약 `0.6초` 동안 등장한 뒤 선택 카드가 나타나도록 구현
- **UI 방향:** 모바일에서 한눈에 이해하고 쉽게 조작할 수 있도록 단순한 화면 구성과 명확한 버튼 사용

| 역할 | 컬러 | 미리보기 |
| :--- | :--- | :---: |
| 배경 (Cream Surface) | `#F9F6EF` | ![#F9F6EF](https://img.shields.io/badge/%20-F9F6EF-F9F6EF?style=flat-square) |
| 메인 포인트 (Primary Orange) | `#EC6809` | ![#EC6809](https://img.shields.io/badge/%20-EC6809-EC6809?style=flat-square) |
| 서브 포인트 (Soft Apricot) | `#FAA264` | ![#FAA264](https://img.shields.io/badge/%20-FAA264-FAA264?style=flat-square) |

---

## 4. 사용성 테스트 및 개선

### 테스트 범위

- 모바일 뷰포트 **`360×640`**, **`375×667`**, **`390×844`** 및 데스크톱 **`1280×720`** 환경 점검
- 취향 설정부터 추천 방식 선택, 메뉴 추천, 맛도감, 홈 복귀까지 전체 흐름을 터치 · 클릭으로 확인
- 개발 프리뷰와 배포 환경의 UI 차이, 한 손 조작 시 하단 버튼 여백, 전환 애니메이션, 오버레이의 터치 간섭을 확인

### 주요 개선 사항

| 개선 항목 | 내용 |
| :--- | :--- |
| **모바일 화면 잘림 및 흔들림** | 앱 컨테이너를 `100dvh` 기준으로 조정하고, 선택 항목이 많은 화면은 세로 스크롤 중심으로 변경 |
| **선택 편의성** | 버튼과 글씨 크기, 하단 여백을 보완해 콘텐츠가 잘리지 않도록 개선 |
| **화면 구성 통일** | 배포 환경에서만 보이던 데스크톱 상단 빠른 메뉴를 제거해 화면 간 헤더 구성을 통일 |
| **전환 오류 방지** | 홈으로 이동할 때 진행 중인 캐릭터 타이머와 오버레이를 정리해 불필요한 연출이 남지 않도록 수정 |
| **버튼 일관성** | 첫 화면과 온보딩의 CTA 버튼 반응을 맞추고, 하단 버튼 사이 간격을 확보 |

---

## 5. 추가 기능

### PWA(Progressive Web App) 적용

- 홈 화면에 설치해 앱처럼 실행할 수 있도록 구성
- 앱 아이콘 세트 제작: `192×192`, `512×512`, Android `maskable`, iOS `apple-touch-icon`, `icon.svg`
- `manifest.webmanifest`와 Service Worker 연동
- 헤더 **앱 설치** 버튼과 하단 **오프라인 안내 배너** 추가
- Workbox 기반 프리캐싱 및 Google Fonts 런타임 캐싱 적용

### 기술 구성

| 구분 | 기술 |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS v4 |
| **상태 및 데이터** | `localStorage`, 카테고리별 메뉴 카탈로그(`foodCatalog`) 필터링 |
| **PWA** | `vite-plugin-pwa`, Workbox |

### 구현 검증

- [x] TypeScript 정적 검사(`tsc --noEmit`) 통과
- [x] Vite 프로덕션 빌드 통과
- [x] Service Worker 등록 및 Manifest 제공 확인
- [x] 모바일 터치 기반 화면 이동 테스트 통과

---

## 6. AI 활용

| 도구 | 활용 내용 |
| :--- | :--- |
| **Google Stitch** | UI 디자인 아이디어 구체화 및 화면 프로토타입 제작 |
| **Google AI Studio** | 앱 구현을 위한 코드 생성 · 수정 및 화면/기능 보완 |
| **생성형 AI** | 기능 아이디어 발상, 구현 방향 정리, 오류 원인 파악 및 해결 방법 탐색 |

> AI가 제안한 결과를 그대로 사용하는 데 그치지 않고, 실제 화면에서 동작과 레이아웃을 확인하며 수정 · 검증하는 과정을 거쳤습니다.

---

## 7. 향후 개선

- [ ] **실시간 주변 맛집 API:** 현재 위치를 바탕으로 영업 여부 · 거리 · 평점을 앱 안에서 확인하고 식당 추천
- [ ] **계정 및 클라우드 동기화:** 여러 기기에서 취향과 맛도감 기록을 이어서 사용할 수 있도록 계정 · 클라우드 DB 연동
- [ ] **함께 정하는 단체 모드:** 친구나 동료와 링크를 공유해 룰렛 · 사다리타기로 메뉴를 함께 선택
- [ ] **AI 추천 고도화:** 날씨 · 시간대 · 최근 먹은 메뉴 기록 등을 반영하는 대화형 메뉴 및 레시피 추천

---

## 시작하기

### 요구 사항

- **Node.js** `22.x` 권장

### 설치 및 실행

```bash
# 1. 저장소 클론
git clone <YOUR_REPOSITORY_URL>
cd <REPOSITORY_FOLDER>

# 2. 의존성 설치
npm install

# 3. 개발 서버 실행 (http://localhost:3000)
npm run dev
```

### 주요 스크립트

| 명령어 | 설명 |
| :--- | :--- |
| `npm run dev` | Vite 개발 서버 실행 (`port: 3000`) |
| `npm run build` | 프로덕션 빌드 생성 (`dist/`) |
| `npm run preview` | 빌드 결과물 로컬 미리보기 |
| `npm run lint` | TypeScript 정적 타입 검사 (`tsc --noEmit`) |

<details>
<summary><b>프로젝트 폴더 구조 보기</b></summary>

```text
├── public/                     # PWA 아이콘 및 파비콘
│   ├── apple-touch-icon.png
│   ├── icon.svg
│   ├── pwa-192x192.png
│   ├── pwa-512x512.png
│   └── pwa-maskable-512x512.png
├── src/
│   ├── assets/images/          # 마스코트 및 음식 카테고리 이미지
│   ├── components/
│   │   ├── AppHeader.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── OnboardingScreens.tsx
│   │   ├── ModeHubScreen.tsx
│   │   ├── RouletteScreen.tsx
│   │   ├── LadderScreen.tsx
│   │   ├── DrawScreen.tsx
│   │   ├── AiRecommendScreen.tsx
│   │   ├── EncyclopediaScreen.tsx
│   │   ├── TastePreferencesScreen.tsx
│   │   ├── PWAInstallButton.tsx
│   │   ├── OfflineIndicator.tsx
│   │   └── SafeImage.tsx
│   ├── data/
│   │   └── foodCatalog.ts      # 카테고리·옵션·메뉴 카탈로그 데이터
│   ├── hooks/
│   │   ├── useOnlineStatus.ts
│   │   └── usePWAInstall.ts
│   ├── types/
│   │   └── food.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

</details>

---

> **프로젝트 요약:** 개인 취향 필터링, 4가지 메뉴 추천 방식, 맛도감 스탬프, Google Maps 연결, PWA 설치 기능을 하나의 흐름으로 연결한 모바일 중심 음식 추천 웹 앱입니다.
