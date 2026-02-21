# EduPage Studio — 교육 상세페이지 생성 웹서비스 기획문서

> **정옥선 AI 넘버원 × 한국미래AI협회**
> 버전: v1.2 | 작성일: 2026.02.21 | 개발환경: VSCode + Claude Code

---

## 1. 프로젝트 개요

### 1.1 프로젝트명

**EduPage Studio** (교육 상세페이지 스튜디오)

### 1.2 프로젝트 목적

AI 교육 강사가 교육 커리큘럼을 입력하면, Gemini API가 다양한 카피라이팅 문구를 자동 생성하고, 선택된 문구를 기반으로 Nanobanana API가 브랜드 일관성을 갖춘 **세로형 긴 포스터 카드 7장**을 연결성 있게 제작하는 올인원 웹서비스.

### 1.3 핵심 가치 제안

- 교육 상세페이지 제작 시간을 **90% 단축** (수 시간 → 수 분)
- Gemini AI 기반 카피라이팅으로 유형별 3개씩 대안 문구 자동 생성
- Nanobanana API로 한글 오타 없는 세로형 긴 포스터 7장 생성
- 메인카피는 굵고 눈에 띄는 폰트, 설명 문구는 나눔폰트 계열의 간결한 폰트 적용
- 개별/전체 이미지 다운로드 + 카피 텍스트 복사/다운로드 기능

### 1.4 대상 사용자

- AI 교육 강사
- 교육기관 담당자
- 기업 교육팀
- 프리랜서 강사

---

## 1.5 브랜드 아이덴티티 & 컬러 시스템

### 브랜드 에셋

| 에셋 | 파일 | 용도 |
|------|------|------|
| **유튜브 배너** | `banner.png` | 헤더 배경, 레퍼런스 |
| **AI 로고** | `ai-logo.png` | 헤더 로고, 포스터 워터마크 |

> 배너: "정옥선의 A1 — AI First로 일하는 법 / 한국미래AI협회장 / 챗GPT강사 정옥선"
> 로고: 블루→퍼플 그라데이션 "Ai" 3D 레터 + 시안 스피어

### 브랜드 컬러 팔레트

배너와 로고에서 추출한 공식 브랜드 컬러입니다.

#### 메인 컬러 (Primary Palette)

| 이름 | HEX | RGB | 용도 |
|------|-----|-----|------|
| **Brand Blue** | `#384FAD` | rgb(56, 79, 173) | 주요 배경, 버튼, 헤더 |
| **Brand Purple** | `#5357BA` | rgb(83, 87, 186) | 그라데이션 중간, 호버 상태 |
| **Brand Violet** | `#9C6BD6` | rgb(156, 107, 214) | 그라데이션 끝, 보조 강조 |
| **Brand Magenta** | `#A340F2` | rgb(163, 64, 242) | 포인트 강조, 프리미엄 느낌 |

#### 악센트 컬러 (Accent)

| 이름 | HEX | RGB | 용도 |
|------|-----|-----|------|
| **Lime Green** | `#84F34C` | rgb(132, 243, 76) | CTA 버튼, 성공 상태, 핵심 강조 |
| **Sphere Cyan** | `#2EADFA` | rgb(46, 173, 250) | 링크, 아이콘, 인터랙티브 요소 |

#### 베이스 컬러 (Base)

| 이름 | HEX | RGB | 용도 |
|------|-----|-----|------|
| **Navy Dark** | `#151F5A` | rgb(21, 31, 90) | 다크모드 배경, 텍스트 |
| **Deep Navy** | `#1A2C80` | rgb(26, 44, 128) | 다크모드 카드 배경 |
| **Black** | `#0A0A0A` | rgb(10, 10, 10) | 로고 배경 (다크모드 전용) |
| **White** | `#FFFFFF` | rgb(255, 255, 255) | 라이트모드 배경, 텍스트 |
| **Light Gray** | `#F3F4F6` | rgb(243, 244, 246) | 라이트모드 카드 배경 |

### 브랜드 그라데이션

배너와 로고에서 공통으로 사용되는 핵심 그라데이션입니다.

```css
/* 메인 브랜드 그라데이션 (배너 배경) */
--gradient-brand: linear-gradient(135deg, #384FAD 0%, #5357BA 40%, #9C6BD6 100%);

/* 로고 그라데이션 (블루→퍼플→마젠타) */
--gradient-logo: linear-gradient(180deg, #1A2C80 0%, #5534DB 40%, #7F39E9 70%, #A340F2 100%);

/* CTA / 강조 그라데이션 */
--gradient-cta: linear-gradient(135deg, #84F34C 0%, #2EADFA 100%);

/* 스피어 글로우 효과 */
--gradient-sphere: radial-gradient(circle at 40% 40%, #2EADFA 0%, #5357BA 100%);
```

### CSS Variables (완성)

```css
:root {
  /* Brand Primary */
  --brand-blue: #384FAD;
  --brand-purple: #5357BA;
  --brand-violet: #9C6BD6;
  --brand-magenta: #A340F2;
  
  /* Brand Accent */
  --brand-lime: #84F34C;
  --brand-cyan: #2EADFA;
  
  /* Brand Gradients */
  --gradient-brand: linear-gradient(135deg, #384FAD 0%, #5357BA 40%, #9C6BD6 100%);
  --gradient-logo: linear-gradient(180deg, #1A2C80 0%, #5534DB 40%, #7F39E9 70%, #A340F2 100%);
  --gradient-cta: linear-gradient(135deg, #84F34C 0%, #2EADFA 100%);
  
  /* Light Mode */
  --bg-primary: #FFFFFF;
  --bg-secondary: #F3F4F6;
  --bg-card: #FFFFFF;
  --text-primary: #151F5A;
  --text-secondary: #6B7280;
  --border-color: #E5E7EB;
  --warning-bg: #FEF3C7;
  --warning-text: #92400E;
  
  /* Shadows (Light) */
  --shadow-card: 0 2px 8px rgba(21, 31, 90, 0.08);
  --shadow-hover: 0 4px 16px rgba(83, 87, 186, 0.15);
}

[data-theme="dark"] {
  /* Dark Mode */
  --bg-primary: #0A0A0A;
  --bg-secondary: #151F5A;
  --bg-card: #1A2C80;
  --text-primary: #F3F4F6;
  --text-secondary: #9CA3AF;
  --border-color: #2D1587;
  --warning-bg: #78350F;
  --warning-text: #FDE68A;
  
  /* Shadows (Dark) */
  --shadow-card: 0 2px 8px rgba(0, 0, 0, 0.3);
  --shadow-hover: 0 4px 16px rgba(163, 64, 242, 0.2);
}
```

### 컬러 적용 규칙

| UI 요소 | 라이트 모드 | 다크 모드 |
|---------|-----------|----------|
| **헤더 배경** | `--gradient-brand` | `--gradient-brand` (동일) |
| **CTA 버튼** | `--brand-lime` (#84F34C) | `--brand-lime` (#84F34C) |
| **일반 버튼** | `--brand-blue` (#384FAD) | `--brand-purple` (#5357BA) |
| **링크/아이콘** | `--brand-cyan` (#2EADFA) | `--brand-cyan` (#2EADFA) |
| **카드 보더 호버** | `--brand-violet` | `--brand-magenta` |
| **선택된 카피 하이라이트** | `#EDE9FE` (violet-100) | `#2D1587` (deep purple) |
| **텍스트 제목** | `--brand-blue` | `#F3F4F6` (white) |
| **텍스트 본문** | `--text-primary` (#151F5A) | `--text-primary` (#F3F4F6) |
| **경고 배너** | amber 배경 | amber-dark 배경 |
| **포스터 기본 테마** | `--gradient-brand` 기반 | `--gradient-brand` 기반 |

---

## 2. 시스템 아키텍처

### 2.1 기술 스택

| 계층 | 기술 | 비고 |
|------|------|------|
| **Frontend** | React 18 + TypeScript | Vite 빌드, Tailwind CSS |
| **상태관리** | Zustand | 가볍고 직관적인 전역 상태 관리 |
| **Backend** | Node.js + Express | API 서버 / 프록시 |
| **카피 생성 AI** | **Gemini API (Google)** | 카피라이팅 문구 생성 (유형별 3안) |
| **포스터 생성** | **Nanobanana API** | 세로형 긴 포스터 이미지 생성 (한글 지원) |
| **i18n** | react-i18next | 한국어/영어 다국어 지원 |
| **테마** | CSS Variables + Context | 밝은/어두운 모드 전환 |

> ⚠️ **v1.0에서는 저장 기능을 포함하지 않습니다.** 생성된 결과물은 다운로드하지 않으면 사라집니다.

### 2.2 아키텍처 다이어그램

```
사용자 브라우저 (React SPA)
│
├── 📤 입력 패널 (커리큘럼 + 이미지 업로드)
├── 📝 카피 패널 (Gemini 생성 문구 선택 + 커스텀 입력)
└── 🎨 포스터 패널 (Nanobanana 포스터 미리보기 + 다운로드)
│
▼
Express API Server (프록시)
├── Gemini API → 카피라이팅 생성 (유형별 3안)
├── Nanobanana API → 세로형 긴 포스터 이미지 생성
└── 이미지 업로드 처리 (임시 저장)
```

### 2.3 폴더 구조

```
edupage-studio/
├── client/                       # React Frontend
│   ├── src/
│   │   ├── components/           # 공통 UI 컴포넌트
│   │   │   ├── Header.tsx        # 브랜드 헤더 + 경고 배너
│   │   │   ├── ThemeToggle.tsx   # 밝은/어두운 모드 토글
│   │   │   ├── LanguageSwitch.tsx # KR/EN 전환
│   │   │   ├── ColorPicker.tsx   # 브랜드 컬러 선택기
│   │   │   ├── ImageUploader.tsx # 드래그&드롭 이미지 업로드
│   │   │   ├── UsageGuide.tsx    # ❗ 토글 사용설명서
│   │   │   ├── CopyCard.tsx      # 카피 선택/편집 카드
│   │   │   ├── PosterCard.tsx    # 포스터 미리보기 카드
│   │   │   ├── DownloadBar.tsx   # 개별/전체 다운로드 바
│   │   │   └── CopyTextButton.tsx # 텍스트 복사 버튼
│   │   ├── panels/               # 3컬럼 패널 컴포넌트
│   │   │   ├── InputPanel.tsx    # 좌측: 입력 패널
│   │   │   ├── CopyPanel.tsx     # 중앙: 카피라이팅 패널
│   │   │   └── PosterPanel.tsx   # 우측: 포스터 패널
│   │   ├── stores/               # Zustand 상태
│   │   │   ├── curriculumStore.ts
│   │   │   ├── copyStore.ts
│   │   │   ├── posterStore.ts
│   │   │   └── themeStore.ts
│   │   ├── hooks/                # 커스텀 훅
│   │   │   ├── useGemini.ts      # Gemini API 호출
│   │   │   ├── useNanobanana.ts  # Nanobanana API 호출
│   │   │   └── useDownload.ts    # 다운로드 유틸
│   │   ├── i18n/                 # 다국어 파일
│   │   │   ├── ko.json
│   │   │   └── en.json
│   │   ├── themes/               # 테마 설정
│   │   │   ├── light.css
│   │   │   └── dark.css
│   │   ├── types/                # TypeScript 타입 정의
│   │   ├── utils/
│   │   │   ├── downloadUtils.ts  # 이미지/텍스트 다운로드 헬퍼
│   │   │   └── clipboardUtils.ts # 클립보드 복사 헬퍼
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/
│   │   ├── banner.png            # 정옥선의 A1 유튜브 배너
│   │   └── ai-logo.png           # 한국미래AI협회 Ai 로고
│   ├── index.html
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── vite.config.ts
├── server/                       # Express Backend
│   ├── routes/
│   │   ├── copy.ts               # Gemini 카피 생성 API
│   │   ├── poster.ts             # Nanobanana 포스터 생성 API
│   │   ├── image.ts              # 이미지 업로드 API (임시)
│   │   └── export.ts             # 다운로드 API
│   ├── services/
│   │   ├── geminiService.ts      # Gemini API 연동
│   │   ├── nanobananaService.ts  # Nanobanana API 연동
│   │   └── exportService.ts      # 파일 내보내기
│   ├── prompts/                  # AI 프롬프트 템플릿
│   │   ├── copywriting.ts        # 카피라이팅 생성 프롬프트
│   │   └── posterInstruction.ts  # 포스터 생성 지시 프롬프트
│   ├── app.ts
│   └── server.ts
├── shared/                       # 공유 타입/상수
│   ├── types.ts
│   └── constants.ts
├── .env                          # 환경변수 (GEMINI_API_KEY, NANOBANANA_API_KEY)
├── package.json
├── tsconfig.json
└── README.md
```

---

## 3. 화면 설계 (UI/UX)

### 3.1 전체 레이아웃

#### ⓪ 상단 경고 배너 (Warning Banner)

화면 최상단에 항상 표시되는 경고 메시지:

```
⚠️ 생성된 결과물은 저장되지 않습니다. 반드시 다운로드해 주세요! 다운로드하지 않으면 사라집니다.
```

- 배경: 밝은 모드 `#FEF3C7` (amber-100), 어두운 모드 `#78350F` (amber-900)
- 아이콘: ⚠️ 경고 아이콘
- X 버튼으로 접을 수 있으나, 새로고침 시 다시 표시
- 다운로드 완료 전까지 계속 노출

#### ① 상단 헤더 (Header Bar)

| 요소 | 설명 |
|------|------|
| **좌측 브랜드** | "정옥선 AI 넘버원" 텍스트 + "한국미래AI협회" 텍스트 + Ai 로고 이미지 (`ai-logo.png`) |
| **헤더 배경** | 브랜드 그라데이션 (`--gradient-brand`: #384FAD → #5357BA → #9C6BD6) |
| **❗ 사용설명서** | ❗ 이모지 버튼 클릭 시 토글로 사용설명서 표시/숨김 |
| **테마 토글** | ☀️/🌙 아이콘 토글 (밝은모드 ↔ 어두운모드) |
| **언어 전환** | KR / EN 드롭다운 또는 토글 버튼 |

#### ② 사용설명서 (Usage Guide — 토글)

❗ 버튼 클릭 시 헤더 아래에 슬라이드 다운으로 표시되는 사용설명서 영역:

```
┌─────────────────────────────────────────────────────────┐
│ ❗ 사용설명서                                    [접기 ▲] │
│─────────────────────────────────────────────────────────│
│                                                         │
│ 📌 Step 1. 좌측에서 교육 정보를 입력하세요               │
│    - 교육 제목, 대상, 커리큘럼 내용을 작성합니다          │
│    - 브랜드 컬러를 선택하고 로고/이미지를 업로드하세요     │
│                                                         │
│ 📌 Step 2. [✨ 카피 생성] 버튼을 누르세요                │
│    - 7가지 유형별로 각 3개의 카피 문구가 생성됩니다        │
│    - 마음에 드는 문구를 선택하거나 직접 입력할 수 있습니다  │
│                                                         │
│ 📌 Step 3. 카피를 확정하고 [🎨 포스터 생성]을 누르세요    │
│    - Nanobanana AI가 세로형 포스터 7장을 생성합니다       │
│    - 각 포스터를 개별 또는 전체 다운로드할 수 있습니다     │
│                                                         │
│ 📌 Step 4. 텍스트 복사 & 이미지 다운로드                 │
│    - 각 포스터의 카피 텍스트를 복사 버튼으로 복사하세요    │
│    - ⚠️ 다운로드하지 않으면 결과물이 사라집니다!          │
│                                                         │
│ 💡 Tip: 카피를 직접 수정하거나 추가 입력도 가능합니다     │
│ 💡 Tip: 포스터가 마음에 안 들면 개별 재생성할 수 있습니다  │
└─────────────────────────────────────────────────────────┘
```

- 기본 상태: **접힌 상태** (첫 방문 시에만 자동 펼침)
- 애니메이션: 부드러운 슬라이드 다운/업
- localStorage로 "한번 본 적 있음" 상태 기억

#### ③ 3단 패널 레이아웃

| 패널 | 비율 | 역할 |
|------|------|------|
| **좌측** | 30% (~380px) | 입력 패널: 커리큘럼 입력 + 이미지 업로드 |
| **중앙** | 35% (~450px) | 1차 출력: Gemini 카피 문구 (유형별 3안) + 커스텀 입력 |
| **우측** | 35% (~450px) | 2차 출력: Nanobanana 포스터 미리보기 + 다운로드/복사 |

패널 사이에 **리사이즈 가능한 구분선** 배치.

### 3.2 좌측 패널 — 입력 (InputPanel)

#### A. 교육 정보 입력

- **교육 제목**: 텍스트 필드
- **교육 대상**: 드롭다운 (기업, 공공기관, 학교, 일반인, 직접입력)
- **교육 시간**: 숫자 + 단위 선택 (시간/일/주)
- **커리큘럼 내용**: 리치 텍스트 에디터 — 모듈/세션별 구분 가능
- **교육 핵심 키워드**: 태그 입력, 최대 10개
- **강사 정보**: 이름, 소속, 간단 프로필

#### B. 브랜드 설정

- **브랜드 컬러 선택**: Primary / Secondary / Accent 컬러 피커
  - 기본값: Brand Blue (#384FAD) / Brand Purple (#5357BA) / Lime Green (#84F34C)
- **프리셋 컬러 테마**: 
  - **정옥선 AI (기본)**: #384FAD → #5357BA → #9C6BD6 + #84F34C
  - 테크 블루, 교육 그린, 비즈니스 네이비, 크리에이티브 코랄 등
- **로고 이미지 업로드**: 포스터에 삽입될 브랜드 로고 (기본: Ai 로고)

#### C. 이미지 업로드 영역

- **드래그 앤 드롭** 이미지 업로드 (최대 10장)
- 각 이미지별 입력 필드:
  - **이미지 설명** (textarea): 이 이미지가 무엇인지 설명
  - **사용 위치 지정** (드롭다운): 커버, 강사 소개, 커리큘럼, 혜택, 후기, 직접입력
- 이미지 **순서 변경** (드래그로 순서 변경 가능)
- 업로드된 이미지 썸네일 미리보기 + 삭제 버튼

#### D. 생성 옵션

- **카피 문구 톤 선택**: 전문적, 친근한, 열정적, 신뢰감, 혁신적
- **포스터 스타일**: 미니멀, 비즈니스, 크리에이티브, 교육특화
- **[✨ 카피 생성]** 버튼 → 중앙 패널로 결과 출력

### 3.3 중앙 패널 — 카피라이팅 출력 (CopyPanel)

#### 카드별 카피 문구 생성 (Gemini API)

7가지 유형별로 각각 **3개의 대안 문구**를 Gemini API가 생성합니다.

| 카드 # | 카드 유형 | 생성 카피 내용 | 대안 수 |
|--------|----------|---------------|---------|
| 1 | **커버 / 타이틀** | 교육명, 메인 헤드라인, 서브카피, CTA 문구 | 3개 |
| 2 | **문제 제기 / Why** | 교육이 필요한 이유, 현재 문제점, 공감 문구 | 3개 |
| 3 | **강사 소개** | 강사 경력, 전문성, 신뢰 문구 | 3개 |
| 4 | **커리큘럼 요약** | 모듈별 핵심 내용 요약, 학습 포인트 | 3개 |
| 5 | **기대효과 / 혜택** | 교육 후 변화, 습득 스킬, 성과 수치 | 3개 |
| 6 | **수강 후기 / 신뢰** | 후기 형태 문구, 수료 통계, 기관 로고 | 3개 |
| 7 | **CTA / 등록 안내** | 등록 방법, 일정, 가격, 최종 CTA | 3개 |

#### 카피 선택 + 커스텀 입력 UI

각 카드(유형)별 UI 구조:

```
┌─────────────────────────────────────────┐
│ 카드 1: 커버 / 타이틀                    │
│─────────────────────────────────────────│
│                                         │
│ ○ 안 A: "AI 시대, 당신의 경쟁력을..."    │  ← 라디오 선택
│ ○ 안 B: "지금 시작하지 않으면..."         │  ← 라디오 선택
│ ○ 안 C: "실무에 바로 쓰는 AI 교육"       │  ← 라디오 선택
│                                         │
│ ──── 또는 직접 입력 ────                 │
│ ○ 직접 입력:                             │
│ ┌─────────────────────────────────┐     │
│ │ 사용자가 원하는 카피를 직접 작성... │     │  ← textarea
│ └─────────────────────────────────┘     │
│                                         │
│         [🔄 다른 문구 생성]               │  ← 해당 카드만 재생성
│                                         │
└─────────────────────────────────────────┘
```

주요 기능:
- **라디오 버튼**으로 3개 중 1개 선택 (선택 시 파란색 하이라이트)
- **"직접 입력" 옵션**: 4번째 라디오로 사용자가 직접 카피 문구와 내용을 입력
- 선택된 문구를 **인라인 편집** 가능 (선택 후 클릭하면 편집 모드)
- **"🔄 다른 문구 생성"** 버튼: 해당 카드만 Gemini API로 재생성
- 7개 카드 전체 선택/입력 완료 후 **[🎨 포스터 생성]** 버튼 활성화

### 3.4 우측 패널 — 포스터 출력 (PosterPanel)

#### 포스터 미리보기

- Nanobanana API로 생성된 **세로형 긴 포스터 7장**을 스크롤로 연속 표시
- 각 카드는 일관된 **브랜드 컬러, 타이포그래피** 유지
- 업로드한 이미지가 지정된 위치에 자동 배치
- 카드 간 시각적 연결성

#### 개별 포스터 카드 UI 구조

```
┌─────────────────────────────────────────┐
│ 포스터 1/7: 커버                     🔄  │  ← 재생성 버튼
│─────────────────────────────────────────│
│                                         │
│  ┌───────────────────────────────────┐  │
│  │                                   │  │
│  │     [Nanobanana 포스터 이미지]     │  │  ← 세로형 긴 포스터
│  │                                   │  │
│  │                                   │  │
│  └───────────────────────────────────┘  │
│                                         │
│  ┌─ 수정 요청 ───────────────────────┐  │
│  │ 배경색을 더 밝게 해줘...           │  │  ← 자연어 수정
│  └────────────────────── [적용] ──────┘  │
│                                         │
│  ── 텍스트 복사 ──                       │
│  메인카피: "AI 시대, 당신의..."  [📋]    │  ← 복사 버튼
│  설명문구: "실무에 바로 적용..."  [📋]    │  ← 복사 버튼
│  전체 텍스트                     [📋]    │  ← 전체 복사
│                                         │
│  ── 다운로드 ──                          │
│  [📥 이미지 다운로드] [📄 텍스트 다운로드] │  ← 개별 다운로드
│                                         │
└─────────────────────────────────────────┘
```

#### 하단 전체 다운로드 바 (DownloadBar)

포스터 패널 하단에 고정되는 다운로드 바:

```
┌─────────────────────────────────────────────────────────┐
│  ⚠️ 다운로드하지 않으면 사라집니다!                        │
│                                                         │
│  [📥 전체 이미지 다운로드 (ZIP)]  [📄 전체 텍스트 다운로드]  │
│  [📥 개별 선택 다운로드]                                   │
└─────────────────────────────────────────────────────────┘
```

다운로드 옵션 정리:

| 기능 | 형식 | 설명 |
|------|------|------|
| **이미지 개별 다운로드** | PNG | 각 포스터 카드별 이미지 다운로드 |
| **이미지 전체 다운로드** | ZIP (7개 PNG) | 7장 모두 ZIP으로 일괄 다운로드 |
| **텍스트 개별 복사** | 클립보드 | 각 카드의 메인카피/설명/전체 복사 |
| **텍스트 개별 다운로드** | TXT | 각 카드의 텍스트만 TXT 파일로 |
| **텍스트 전체 다운로드** | TXT | 7장 전체 카피 텍스트 하나의 TXT로 |
| **개별 선택 다운로드** | ZIP | 체크박스로 원하는 카드만 선택 후 다운로드 |

---

## 4. AI 프롬프트 설계

### 4.1 카피라이팅 생성 — Gemini API

Gemini API를 활용하여 교육 커리큘럼 데이터를 기반으로 7가지 유형 × 3개 대안 = 총 21개 카피 문구를 생성합니다.

#### 프롬프트 구조

1. **시스템 프롬프트**: 교육 마케팅 카피라이터 역할 부여
2. **커리큘럼 컨텍스트**: 사용자 입력 데이터 전달
3. **카드별 요구사항**: 7가지 유형 각각의 목적과 톤 지정, 각 3개 대안 요청
4. **출력 형식**: 구조화된 JSON 반환

#### Gemini 프롬프트 예시

```
당신은 교육 마케팅 전문 카피라이터입니다.

아래 교육 커리큘럼을 기반으로 교육 상세페이지용 카피를 작성하세요.
총 7가지 유형의 카드에 대해 각각 3개의 대안 문구를 생성합니다.

[교육 정보]
- 제목: {title}
- 대상: {target}
- 시간: {duration}
- 커리큘럼: {curriculum}
- 키워드: {keywords}
- 강사: {instructor}

[톤/스타일]
{selected_tone}

[카드 유형별 요구사항]
카드1 (커버): 강렬한 헤드라인 + 서브카피 + CTA → 3개 안
카드2 (문제제기): 공감형 문제 제기 → 3개 안
카드3 (강사소개): 전문성/신뢰 전달 → 3개 안
카드4 (커리큘럼): 모듈별 핵심 요약 → 3개 안
카드5 (기대효과): 구체적 변화/수치 → 3개 안
카드6 (후기/신뢰): 수강생 관점 추천 → 3개 안
카드7 (CTA): 등록 유도 마무리 → 3개 안

[출력 형식 — 반드시 JSON]
{
  "cards": [
    {
      "cardNumber": 1,
      "cardType": "커버/타이틀",
      "variants": [
        {
          "id": "1a",
          "mainCopy": "메인 헤드라인",
          "subCopy": "서브 카피",
          "bodyCopy": "설명 문구",
          "cta": "CTA 문구"
        },
        { "id": "1b", ... },
        { "id": "1c", ... }
      ]
    },
    ...
  ]
}

각 문구는 한국어로, 오타 없이, 교육 상세페이지에 적합한 전문적 문체로 작성하세요.
메인카피는 짧고 임팩트 있게, 설명문구는 구체적이고 신뢰감 있게 작성하세요.
```

#### 프롬프트 템플릿 파일

```typescript
// server/prompts/copywriting.ts

export const CARD_REQUIREMENTS = {
  card1_cover: {
    type: "커버/타이틀",
    instruction: "강렬한 헤드라인과 교육의 핵심 가치를 한 줄로. 서브카피로 부연 설명. CTA로 행동 유도.",
    fields: ["mainCopy", "subCopy", "bodyCopy", "cta"]
  },
  card2_problem: {
    type: "문제제기/Why",
    instruction: "대상 학습자의 현재 고민과 문제를 공감적으로 제시. '이런 고민 있으시죠?' 형태.",
    fields: ["mainCopy", "subCopy", "bodyCopy"]
  },
  card3_instructor: {
    type: "강사소개",
    instruction: "강사의 전문성과 경험을 신뢰감 있게 전달. 핵심 이력 강조.",
    fields: ["mainCopy", "subCopy", "bodyCopy"]
  },
  card4_curriculum: {
    type: "커리큘럼요약",
    instruction: "모듈/세션별 핵심 학습 포인트를 간결하게 요약. 번호 리스트 형태.",
    fields: ["mainCopy", "subCopy", "bodyCopy"]
  },
  card5_benefits: {
    type: "기대효과/혜택",
    instruction: "교육 후 구체적인 변화와 성과를 수치나 비교로 표현.",
    fields: ["mainCopy", "subCopy", "bodyCopy"]
  },
  card6_testimonials: {
    type: "후기/신뢰",
    instruction: "수강생 관점의 추천 문구. 실제 후기 느낌으로. 수료 통계 포함.",
    fields: ["mainCopy", "subCopy", "bodyCopy"]
  },
  card7_cta: {
    type: "CTA/등록안내",
    instruction: "등록을 유도하는 강력한 마무리. 일정, 혜택, 긴급성 포함.",
    fields: ["mainCopy", "subCopy", "bodyCopy", "cta"]
  }
};
```

### 4.2 포스터 생성 — Nanobanana API

선택/확정된 카피와 브랜드 설정을 Nanobanana API에 전달하여 세로형 긴 포스터를 생성합니다.

#### Nanobanana API 호출 시 핵심 지시사항

```typescript
// server/prompts/posterInstruction.ts

export function buildPosterPrompt(card: CardData, brand: BrandSettings) {
  return {
    // 포스터 사양
    format: "세로형 긴 형태 (9:16 비율, 1080x1920px)",
    
    // 한글 품질
    textQuality: {
      language: "한국어",
      noTypos: true,    // 한글 오타 없이 정확하게
      proofread: true   // 맞춤법 검증
    },
    
    // 폰트 지시
    typography: {
      mainCopy: {
        style: "굵고 눈에 띄는 폰트 (Bold, Impact 계열)",
        description: "제목/헤드라인용. 시선을 사로잡는 큰 크기. 웨이트: Bold~Black",
        examples: "Pretendard Black, Noto Sans KR Black, 여기어때 잘난체, 배민 한나체 등"
      },
      subCopy: {
        style: "나눔폰트 계열의 간결하고 잘 읽히는 폰트",
        description: "설명문/본문용. 가독성 최우선. 적절한 자간과 행간",
        examples: "나눔스퀘어, 나눔고딕, Pretendard Regular, Noto Sans KR Regular 등"
      },
      cta: {
        style: "메인카피와 동일 계열이되 약간 작은 사이즈",
        description: "행동 유도 문구. 버튼형 또는 강조 처리"
      }
    },
    
    // 브랜드 설정 (from 정옥선 AI 넘버원 브랜드 에셋)
    brand: {
      primaryColor: brand.primaryColor || "#384FAD",    // Brand Blue
      secondaryColor: brand.secondaryColor || "#5357BA", // Brand Purple
      accentColor: brand.accentColor || "#84F34C",       // Lime Green (CTA)
      violetColor: "#9C6BD6",                            // Brand Violet
      cyanColor: "#2EADFA",                              // Sphere Cyan
      gradient: "linear-gradient(135deg, #384FAD, #5357BA, #9C6BD6)",
      logo: brand.logoUrl  // ai-logo.png
    },
    
    // 카드별 콘텐츠
    content: {
      mainCopy: card.selectedMainCopy,
      subCopy: card.selectedSubCopy,
      bodyCopy: card.selectedBodyCopy,
      cta: card.selectedCta,
      images: card.assignedImages
    },
    
    // 연결성
    seriesInfo: {
      cardNumber: card.cardNumber,
      totalCards: 7,
      previousCardColors: card.previousColors  // 그라데이션 연결용
    }
  };
}
```

#### 폰트 규칙 요약

| 텍스트 유형 | 폰트 스타일 | 크기 (상대) | 예시 |
|------------|-----------|-----------|------|
| **메인 카피** | 굵고 눈에 띄는 (Bold~Black) | 가장 큼 (48~72pt 상당) | Pretendard Black, 잘난체 |
| **서브 카피** | 중간 굵기 (Medium~SemiBold) | 중간 (24~36pt 상당) | 나눔스퀘어 Bold |
| **설명 문구** | 간결하고 잘 읽히는 (Regular) | 작음 (16~20pt 상당) | 나눔고딕, Pretendard Regular |
| **CTA 문구** | 굵음 + 강조색 (Bold) | 중간 (28~40pt 상당) | 메인카피 계열 |

### 4.3 재생성 수정 프롬프트

사용자의 자연어 수정 요청을 Nanobanana API에 전달하여 특정 포스터만 재생성합니다.

```
현재 포스터 정보:
- 카드 번호: {cardNumber}
- 메인카피: {mainCopy}
- 브랜드 컬러: {colors}

사용자 수정 요청:
"{userEditRequest}"

위 요청을 반영하여 동일한 세로형 긴 포스터를 재생성하세요.
한글 오타 없이, 기존 브랜드 컬러와 폰트 스타일을 유지하세요.
```

---

## 5. 포스터 디자인 시스템

### 5.1 카드 사양

| 속성 | 값 |
|------|-----|
| **카드 형태** | 세로형 긴 형태 (9:16 비율) |
| **카드 크기** | 1080 × 1920px |
| **카드 수** | 7장 (연결형 시리즈) |
| **해상도** | 고해상도 (Nanobanana API 기본 출력) |
| **출력 형식** | PNG (개별), ZIP (일괄) |
| **텍스트 품질** | 한글 오타 없음, 맞춤법 정확 |

### 5.2 브랜드 일관성 규칙

- 7장 전체에 **브랜드 그라데이션** 팔레트 적용 (#384FAD → #5357BA → #9C6BD6)
- **메인카피 폰트**: 굵고 눈에 띄는 폰트로 일관 유지 (White 또는 Lime Green)
- **설명문구 폰트**: 나눔폰트 계열의 간결한 폰트로 일관 유지
- 카드 상단 또는 하단에 일관된 **Ai 로고** 배치
- **카드 번호** 표시 (1/7, 2/7 ... 또는 진행 바) — Cyan (#2EADFA) 컬러
- 배경 그라데이션의 **자연스러운 흐름** (카드 간 색상 연결: Blue → Purple → Violet)
- CTA 요소에는 **Lime Green** (#84F34C) 강조색 사용

### 5.3 7장 카드 연결성 전략

1. **시각적 연결**: 브랜드 그라데이션 흐름으로 카드 간 색상 전환
   - 카드 1~2: Brand Blue (#384FAD) 중심
   - 카드 3~4: Brand Purple (#5357BA) 중심
   - 카드 5~6: Brand Violet (#9C6BD6) 중심
   - 카드 7: Magenta (#A340F2) + Lime Green CTA 강조
2. **콘텐츠 연결**: 이전 카드에서 제기한 질문에 다음 카드가 답하는 구조
3. **CTA 연결**: 마지막 카드의 CTA가 첫 카드의 메시지를 반복 강화
4. **폰트 연결**: 7장 모두 동일한 폰트 세트 (메인: Bold + 설명: 나눔계열) 사용
5. **로고 연결**: 모든 카드 하단에 Ai 로고 + "정옥선 AI 넘버원" 워터마크

---

## 6. 테마 및 다국어 지원

### 6.1 밝은/어두운 모드

> 브랜드 컬러 시스템은 **1.5 브랜드 아이덴티티 & 컬러 시스템** 참조

| 요소 | 밝은 모드 | 어두운 모드 |
|------|----------|------------|
| **배경** | `#FFFFFF` / `#F3F4F6` | `#0A0A0A` / `#151F5A` |
| **텍스트** | `#151F5A` (Navy) | `#F3F4F6` (Light) |
| **카드 배경** | `#FFFFFF` (그림자 강조) | `#1A2C80` (보더 강조) |
| **헤더** | `gradient-brand` 그라데이션 | `gradient-brand` 동일 |
| **CTA 버튼** | `#84F34C` (Lime) | `#84F34C` (Lime) |
| **일반 버튼** | `#384FAD` (Brand Blue) | `#5357BA` (Brand Purple) |
| **링크/아이콘** | `#2EADFA` (Cyan) | `#2EADFA` (Cyan) |
| **보더/구분선** | `#E5E7EB` | `#2D1587` |
| **경고 배너** | `#FEF3C7` (amber-100) | `#78350F` (amber-900) |

```css
/* themes/variables.css — 전체 CSS 변수는 1.5 브랜드 섹션 참조 */
:root {
  --bg-primary: #FFFFFF;
  --bg-secondary: #F3F4F6;
  --bg-card: #FFFFFF;
  --text-primary: #151F5A;
  --brand-blue: #384FAD;
  --brand-lime: #84F34C;
  --brand-cyan: #2EADFA;
  --gradient-brand: linear-gradient(135deg, #384FAD 0%, #5357BA 40%, #9C6BD6 100%);
}

[data-theme="dark"] {
  --bg-primary: #0A0A0A;
  --bg-secondary: #151F5A;
  --bg-card: #1A2C80;
  --text-primary: #F3F4F6;
}
```

### 6.2 다국어 지원 (i18n)

- 지원 언어: **한국어** (기본), **English**
- `react-i18next` 라이브러리 활용
- Gemini API 프롬프트도 선택 언어에 따라 해당 언어로 카피 생성

```json
// i18n/ko.json (예시)
{
  "warning": {
    "banner": "⚠️ 생성된 결과물은 저장되지 않습니다. 반드시 다운로드해 주세요! 다운로드하지 않으면 사라집니다."
  },
  "header": {
    "brand": "정옥선 AI 넘버원",
    "org": "한국미래AI협회",
    "guide": "❗ 사용설명서"
  },
  "guide": {
    "step1": "좌측에서 교육 정보를 입력하세요",
    "step2": "[✨ 카피 생성] 버튼을 누르세요",
    "step3": "카피를 확정하고 [🎨 포스터 생성]을 누르세요",
    "step4": "텍스트 복사 & 이미지 다운로드"
  },
  "input": {
    "title": "교육 제목",
    "target": "교육 대상",
    "curriculum": "커리큘럼 내용",
    "generateCopy": "✨ 카피 생성"
  },
  "copy": {
    "card1": "커버 / 타이틀",
    "variantA": "안 A",
    "variantB": "안 B",
    "variantC": "안 C",
    "customInput": "직접 입력",
    "customPlaceholder": "원하는 카피를 직접 작성하세요...",
    "regenerate": "🔄 다른 문구 생성",
    "generatePoster": "🎨 포스터 생성"
  },
  "poster": {
    "regenerateCard": "🔄 재생성",
    "editRequest": "수정 요청 입력...",
    "editApply": "적용",
    "copyText": "텍스트 복사",
    "copyAll": "전체 복사",
    "copied": "복사됨!",
    "downloadImage": "📥 이미지 다운로드",
    "downloadText": "📄 텍스트 다운로드",
    "downloadAllImages": "📥 전체 이미지 다운로드 (ZIP)",
    "downloadAllTexts": "📄 전체 텍스트 다운로드",
    "downloadSelected": "📥 선택 다운로드"
  }
}
```

---

## 7. API 설계

### 7.1 주요 엔드포인트

| Method | Endpoint | AI | 설명 |
|--------|----------|-----|------|
| `POST` | `/api/copy/generate` | Gemini | 커리큘럼 기반 카피 생성 (7유형 × 3안 = 21개) |
| `POST` | `/api/copy/regenerate` | Gemini | 특정 카드의 카피 3개만 재생성 |
| `POST` | `/api/poster/generate` | Nanobanana | 확정 카피로 세로형 포스터 7장 생성 |
| `POST` | `/api/poster/:cardNum/regenerate` | Nanobanana | 특정 카드 포스터만 재생성 |
| `POST` | `/api/poster/:cardNum/edit` | Nanobanana | 자연어 수정 요청으로 포스터 재생성 |
| `POST` | `/api/image/upload` | — | 사용자 이미지 임시 업로드 |
| `GET` | `/api/download/image/:cardNum` | — | 개별 포스터 이미지 다운로드 (PNG) |
| `GET` | `/api/download/images/all` | — | 전체 포스터 ZIP 다운로드 |
| `GET` | `/api/download/text/:cardNum` | — | 개별 카피 텍스트 다운로드 (TXT) |
| `GET` | `/api/download/texts/all` | — | 전체 카피 텍스트 다운로드 (TXT) |
| `POST` | `/api/download/images/selected` | — | 선택한 카드만 ZIP 다운로드 |

### 7.2 주요 데이터 타입

```typescript
// shared/types.ts

interface CurriculumInput {
  title: string;
  target: '기업' | '공공기관' | '학교' | '일반인' | string;
  duration: { value: number; unit: '시간' | '일' | '주' };
  content: string;
  keywords: string[];
  instructor: {
    name: string;
    organization: string;
    profile: string;
  };
}

interface BrandSettings {
  primaryColor: string;     // default: #384FAD (Brand Blue)
  secondaryColor: string;   // default: #5357BA (Brand Purple)
  accentColor: string;      // default: #84F34C (Lime Green)
  violetColor?: string;     // default: #9C6BD6 (Brand Violet)
  cyanColor?: string;       // default: #2EADFA (Sphere Cyan)
  presetTheme?: string;     // 프리셋 테마명
  logoUrl?: string;         // ai-logo.png
}

interface UploadedImage {
  id: string;
  url: string;
  description: string;
  placement: 'cover' | 'instructor' | 'curriculum' | 'benefits' | 'testimonials' | string;
  order: number;
}

interface CopyVariant {
  id: string;
  mainCopy: string;     // 메인 카피 (굵은 폰트용)
  subCopy: string;      // 서브 카피
  bodyCopy?: string;    // 설명 문구 (간결한 폰트용)
  cta?: string;         // CTA 문구
}

interface CardCopy {
  cardNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  cardType: string;
  variants: CopyVariant[];        // Gemini 생성 3개
  selectedVariantId?: string;     // 선택된 안
  isCustom: boolean;              // 직접 입력 여부
  customText?: CopyVariant;       // 사용자 직접 입력 문구
}

interface PosterCard {
  cardNumber: number;
  imageUrl: string;               // Nanobanana 생성 이미지 URL
  imageBlob?: Blob;               // 다운로드용 바이너리
  textContent: {                  // 복사/다운로드용 텍스트
    mainCopy: string;
    subCopy: string;
    bodyCopy: string;
    cta?: string;
  };
}

interface GenerateOptions {
  tone: '전문적' | '친근한' | '열정적' | '신뢰감' | '혁신적';
  style: '미니멀' | '비즈니스' | '크리에이티브' | '교육특화';
  language: 'ko' | 'en';
}
```

### 7.3 데이터 흐름

```
1. 사용자: 커리큘럼 + 브랜드 설정 + 이미지 입력
                    │
                    ▼
2. POST /api/copy/generate
   → Gemini API가 7유형 × 3안 = 21개 카피 생성
                    │
                    ▼
3. 사용자: 각 카드별 카피 선택 또는 직접 입력
                    │
                    ▼
4. POST /api/poster/generate
   → Nanobanana API가 세로형 긴 포스터 7장 생성
   → 한글 오타 없이, 메인=굵은폰트, 설명=나눔계열
                    │
                    ▼
5. 사용자: 포스터 확인 → 수정 요청 또는 재생성
                    │
                    ▼
6. 📥 다운로드 (개별/전체 이미지 + 텍스트 복사/다운로드)
   ⚠️ 다운로드하지 않으면 결과물 소멸!
```

---

## 8. 개발 로드맵

> ℹ️ v1.0에서는 **저장 기능 미포함**. 모든 결과물은 세션 내에서만 유지.

### Phase 1: 기초 구축 (1~2주)

- [ ] 프로젝트 세팅: Vite + React + TypeScript + Tailwind
- [ ] 3단 레이아웃 기본 구조 구현 (리사이즈 가능)
- [ ] 상단 경고 배너 ("다운로드하지 않으면 사라집니다")
- [ ] 헤더 컴포넌트 (브랜드, ❗ 사용설명서, 테마 토글, 언어 전환)
- [ ] ❗ 토글 사용설명서 컴포넌트 (UsageGuide)
- [ ] 다크/라이트 모드 CSS Variables 설정
- [ ] i18n 기본 구조 및 한국어/영어 번역 파일

### Phase 2: 입력 패널 (1~2주)

- [ ] 커리큘럼 입력 폼 구현 (리치 텍스트 에디터)
- [ ] 브랜드 컬러 피커 + 프리셋 테마
- [ ] 이미지 업로드 (드래그&드롭 + 설명/위치 입력)
- [ ] 입력 데이터 유효성 검증
- [ ] Zustand 상태 관리 연동

### Phase 3: AI 카피 생성 — Gemini (1~2주)

- [ ] Express 서버 + **Gemini API** 연동
- [ ] 카피라이팅 프롬프트 엔지니어링 (7유형 × 3안)
- [ ] 카피 선택 UI (라디오 3개 + **직접 입력** 옵션)
- [ ] 인라인 편집 기능
- [ ] 카드별 재생성 기능

### Phase 4: 포스터 생성 — Nanobanana (2~3주)

- [ ] **Nanobanana API** 연동
- [ ] 세로형 긴 포스터 생성 (9:16 비율)
- [ ] 한글 오타 없는 텍스트 전달 검증
- [ ] 폰트 지시: 메인=굵은폰트 / 설명=나눔계열
- [ ] 브랜드 컬러 + 이미지 전달
- [ ] 7장 연결성 (그라데이션, 번호, 컬러 흐름)
- [ ] 카드별 재생성 / 자연어 수정 기능

### Phase 5: 다운로드 & 복사 기능 (1~2주)

- [ ] 포스터 이미지 **개별 다운로드** (PNG)
- [ ] 포스터 이미지 **전체 다운로드** (ZIP)
- [ ] 포스터 이미지 **선택 다운로드** (체크박스 + ZIP)
- [ ] 카피 텍스트 **복사 버튼** (메인카피/설명/전체)
- [ ] 카피 텍스트 **개별 다운로드** (TXT)
- [ ] 카피 텍스트 **전체 다운로드** (TXT)
- [ ] 하단 다운로드 바 (DownloadBar) 구현

### Phase 6: 최적화 및 런칭 (1주)

- [ ] 성능 최적화 (로딩, API 응답 대기 UI)
- [ ] 반응형 디자인 점검
- [ ] 에러 핸들링 및 사용자 피드백 UI
- [ ] 배포 준비 (Vercel / Railway 등)

---

## 9. Claude Code 개발 가이드

### 9.1 개발 환경 세팅

```bash
$ claude

> "React + TypeScript + Vite 프로젝트를 생성하고, 
   Tailwind CSS와 react-i18next를 설정해줘. 
   3단 레이아웃의 기본 구조를 만들어줘."
```

### 9.2 단계별 Claude Code 프롬프트 전략

1. **큰 구조부터 요청**: 전체 레이아웃 → 각 패널 → 세부 컴포넌트
2. **하나의 기능에 집중**: 명확하고 구체적인 태스크 단위로 요청
3. **컨텍스트 유지**: 기존 코드 파일을 참조하며 점진적으로 확장
4. **테스트 우선**: 각 기능별 동작 확인 후 다음 단계로 이동
5. **API 키 관리**: `.env` 파일에 GEMINI_API_KEY, NANOBANANA_API_KEY 별도 관리

### 9.3 주요 Claude Code 태스크 목록

| # | 태스크 | 예상 프롬프트 |
|---|--------|-------------|
| 1 | 프로젝트 초기 세팅 | "Vite + React + TS + Tailwind + i18n 세팅" |
| 2 | 경고 배너 + 헤더 | "상단 경고 배너 + 브랜드 헤더 + 테마토글 + 언어전환" |
| 3 | ❗ 사용설명서 토글 | "❗ 버튼 클릭 시 슬라이드 다운 사용설명서" |
| 4 | 3단 레이아웃 | "리사이즈 가능한 3패널 레이아웃" |
| 5 | 입력 폼 | "커리큘럼 입력 + 컬러피커 + 이미지 업로드" |
| 6 | Gemini 카피 생성 | "Gemini API로 7유형 × 3안 카피 생성" |
| 7 | 카피 선택 UI | "라디오 3안 + 직접입력 + 인라인 편집" |
| 8 | Nanobanana 포스터 | "Nanobanana API로 세로형 긴 포스터 7장 생성" |
| 9 | 재생성/수정 | "자연어 수정 + 카드별 재생성" |
| 10 | 텍스트 복사 | "각 포스터 카피 텍스트 복사 버튼 (메인/설명/전체)" |
| 11 | 다운로드 기능 | "개별/전체/선택 이미지+텍스트 다운로드" |
| 12 | 다크모드 + i18n | "CSS 변수 테마 + 한영 전환 완성" |

### 9.4 Claude Code 사용 팁

```bash
# Gemini API 연동 예시
> "server/services/geminiService.ts를 만들어줘.
   Gemini API에 커리큘럼 데이터를 보내서
   7유형 × 3안의 카피를 JSON으로 받아오는 서비스.
   프롬프트는 server/prompts/copywriting.ts 참고."

# Nanobanana 포스터 생성 예시
> "server/services/nanobananaService.ts를 만들어줘.
   확정된 카피와 브랜드 설정을 Nanobanana API에 보내서
   세로형 긴 포스터를 생성하는 서비스.
   메인카피는 굵은 폰트, 설명은 나눔폰트 계열로 지시해."

# 다운로드 기능 예시
> "client/src/utils/downloadUtils.ts를 만들어줘.
   개별 PNG 다운로드, 전체 ZIP 다운로드(JSZip),
   텍스트 TXT 다운로드, 클립보드 복사 기능."
```

---

## 10. 추가 고려사항

### 10.1 성능

- 포스터 렌더링 시 **로딩 인디케이터** (프로그레스 바 + 카드 순차 노출)
- 이미지 업로드 시 **클라이언트 측 리사이즈** (최대 2MB 제한)
- Gemini API **스트리밍 응답**으로 카피 생성 과정 실시간 표시
- Nanobanana API 응답 대기 중 **스켈레톤 UI** 표시

### 10.2 사용자 경험

- **❗ 토글 사용설명서**: 첫 방문 시 자동 펼침, 이후 접힌 상태 유지
- **샘플 데이터**: "예시 커리큘럼으로 시작하기" 버튼
- **경고 배너**: 다운로드 전까지 상단 고정 노출
- **복사 피드백**: 복사 버튼 클릭 시 "복사됨!" 토스트 메시지
- **다운로드 확인**: ZIP 다운로드 시 포함된 파일 목록 표시

### 10.3 데이터 보존 정책 (v1.0)

- ❌ 서버 저장 기능 없음
- ❌ 사용자 계정 없음
- ⚠️ 브라우저 새로고침 시 모든 데이터 소멸
- ⚠️ 경고 배너로 다운로드 필수 안내
- 향후 v2.0에서 저장 기능 추가 예정

### 10.4 보안

- API 키 서버 측 관리 (환경변수, `.env`)
  - `GEMINI_API_KEY`: Google Gemini API 키
  - `NANOBANANA_API_KEY`: Nanobanana API 키
- 이미지 업로드 파일 형식 검증 (JPG, PNG, WebP만 허용)
- XSS 방지 (사용자 입력 텍스트 새니타이징)
- Rate limiting (API 호출 빈도 제한)
- 임시 업로드 이미지 자동 삭제 (1시간 후)

### 10.5 향후 확장 계획

- **v1.1**: 프로젝트 저장/불러오기 기능 추가
- **v1.2**: 다양한 포스터 사이즈 지원 (정사각형, 가로형)
- **v1.3**: 커스텀 폰트 업로드
- **v2.0**: 사용자 계정 + 클라우드 저장 + 팀 공유

---

## 부록 A: .env 설정

```bash
# .env
GEMINI_API_KEY=your_gemini_api_key_here
NANOBANANA_API_KEY=your_nanobanana_api_key_here
PORT=3001
NODE_ENV=development
```

## 부록 B: 브랜드 컬러 퀵 레퍼런스

```
Brand Blue     #384FAD  ██  메인 배경/버튼
Brand Purple   #5357BA  ██  그라데이션 중간
Brand Violet   #9C6BD6  ██  그라데이션 끝
Brand Magenta  #A340F2  ██  포인트 강조
Lime Green     #84F34C  ██  CTA/성공
Sphere Cyan    #2EADFA  ██  링크/아이콘
Navy Dark      #151F5A  ██  다크모드 배경
Deep Navy      #1A2C80  ██  다크모드 카드
```

---

> **정옥선 AI 넘버원 × 한국미래AI협회 © 2026**
