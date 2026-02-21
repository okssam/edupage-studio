# EduPage Studio

> **정옥선 AI 넘버원 × 한국미래AI협회**  
> AI 교육 강사를 위한 교육 상세페이지 자동 생성 웹서비스

## 🚀 빠른 시작

### 1. API 키 설정

`.env` 파일을 열어 API 키를 입력하세요:

```bash
GEMINI_API_KEY=여기에_Gemini_API_키를_입력하세요
NANOBANANA_API_KEY=여기에_Nanobanana_API_키를_입력하세요
```

- **Gemini API 키**: [Google AI Studio](https://aistudio.google.com/app/apikey)에서 발급
- **Nanobanana API 키**: Nanobanana 서비스에서 발급

### 2. 실행

**방법 A: 배치 파일 실행 (추천)**
```
start.bat 더블클릭
```

**방법 B: 수동 실행**

터미널 1 (서버):
```bash
cd server
node server.js
```

터미널 2 (클라이언트):
```bash
cd client
npm run dev
```

### 3. 브라우저 접속

```
http://localhost:5173
```

---

## 📋 사용 방법

1. **좌측 패널**: 교육 제목, 대상, 커리큘럼, 강사 정보, 브랜드 설정 입력
2. **[✨ 카피 생성]** 클릭: Gemini AI가 7개 카드 × 3개 대안 = 21개 문구 생성
3. **중앙 패널**: 각 카드별 원하는 카피 선택 또는 직접 입력
4. **[🎨 포스터 생성]** 클릭: Nanobanana AI가 세로형 포스터 7장 생성
5. **우측 패널**: 포스터 확인 후 이미지/텍스트 다운로드

> ⚠️ **중요**: 생성된 결과물은 저장되지 않습니다. 반드시 다운로드해 주세요!

---

## 🎨 브랜드 컬러

| 컬러 | HEX | 용도 |
|------|-----|------|
| Brand Blue | #384FAD | 주 배경/버튼 |
| Brand Purple | #5357BA | 그라데이션 |
| Brand Violet | #9C6BD6 | 보조 강조 |
| Lime Green | #84F34C | CTA 버튼 |
| Sphere Cyan | #2EADFA | 링크/아이콘 |

---

## 📁 폴더 구조

```
Edupage_Studio_anti_260221/
├── client/           # React + Vite + TypeScript 프론트엔드
│   └── src/
│       ├── components/   # 공통 컴포넌트
│       ├── panels/       # 3패널 컴포넌트
│       ├── stores/       # Zustand 상태 관리
│       ├── i18n/         # 한국어/영어 번역
│       └── ...
├── server/           # Express 백엔드
│   ├── routes/       # API 라우터
│   ├── services/     # Gemini, Nanobanana 서비스
│   └── prompts/      # AI 프롬프트 템플릿
├── shared/           # 공유 타입 정의
├── .env              # API 키 (⚠️ 절대 공유 금지!)
├── start.bat         # 실행 배치 파일
└── EduPage_Studio_기획문서_v1.2.md
```

---

© 2026 정옥선 AI 넘버원 × 한국미래AI협회
