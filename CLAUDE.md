# 웹 포트폴리오 프로젝트 계획

## 프로젝트 개요
취업 및 이직을 위한 개인 포트폴리오 웹사이트 제작
- 자기소개 및 경력 소개
- 진행한 프로젝트 포트폴리오
- 기술 스택 및 역량 소개
- 논문 정리 및 연구 활동
- 외부 링크 (GitHub, Notion, 블로그 등)

## ✅ 기술 스택 (확정)

### 코어 프레임워크
- **React 18+** - 최신 기능 활용 (Suspense, Transitions 등)
- **TypeScript** - 타입 안정성 및 개발 생산성
- **Vite** - 빠른 개발 서버, HMR, 최적화된 빌드

### 라우팅
- **React Router v6** - SPA 라우팅 및 네비게이션

### 스타일링
- **Tailwind CSS** - 유틸리티 우선, 빠른 프로토타이핑
- **CSS Modules** (선택적) - 컴포넌트 스타일 격리
- **PostCSS** - CSS 전처리 및 최적화

### 애니메이션 & 인터랙션
- **Framer Motion** - React 기반 고급 애니메이션
  - 페이지 전환 애니메이션
  - 스크롤 트리거 애니메이션
  - 제스처 인터랙션
- **React Spring** (선택적) - 물리 기반 애니메이션
- **Lottie** - JSON 기반 벡터 애니메이션

### 3D & 그래픽 (혁신적 요소)
- **Three.js + React Three Fiber** - 3D 요소 및 인터랙티브 그래픽
  - 히어로 섹션 3D 배경
  - 인터랙티브 3D 오브젝트
  - 파티클 효과
- **React Three Drei** - R3F 헬퍼 컴포넌트

### 상태 관리
- **Zustand** - 가볍고 심플한 상태 관리 (다크모드, UI 상태)
- **React Query / TanStack Query** (선택적) - 서버 상태 관리

### 유틸리티
- **clsx / classnames** - 조건부 클래스 관리
- **react-icons** - 아이콘 라이브러리
- **react-helmet-async** - SEO 메타 태그 관리
- **react-intersection-observer** - 스크롤 기반 애니메이션 트리거

### 개발 도구
- **ESLint** - 코드 품질 검사
- **Prettier** - 코드 포맷팅
- **Husky** - Git hooks
- **lint-staged** - 커밋 전 린팅

### 배포
- **Vercel** - 자동 배포, CDN, 빠른 글로벌 속도
- **GitHub Actions** - CI/CD 파이프라인

### 선택적 추가 라이브러리
- **react-scroll** - 부드러운 스크롤
- **swiper** - 터치 슬라이더
- **react-hot-toast** - 알림 메시지
- **emailjs** - 이메일 폼 (Contact 섹션)

## 주요 기능 및 섹션

### 1. 홈/히어로 섹션
- [ ] 임팩트 있는 첫 화면 디자인
- [ ] 이름, 직무, 간단한 소개
- [ ] 네비게이션 메뉴
- [ ] CTA 버튼 (이력서 다운로드, 연락하기)

### 2. About Me (자기소개)
- [ ] 프로필 사진 및 간단한 자기소개
- [ ] 경력 타임라인
- [ ] 교육 배경
- [ ] 관심 분야 및 가치관
- [ ] 다운로드 가능한 이력서 (PDF)

### 3. Skills (기술 스택)
- [ ] 기술 스택 아이콘 및 레벨 표시
- [ ] 카테고리별 분류 (Frontend, Backend, DevOps, Tools 등)
- [ ] 각 기술에 대한 간단한 설명 또는 경험치
- [ ] 시각적 표현 (프로그레스 바, 차트 등)

### 4. Projects (프로젝트 포트폴리오)
- [ ] 프로젝트 카드 그리드 레이아웃
- [ ] 각 프로젝트별 정보:
  - 프로젝트 이름
  - 간단한 설명
  - 사용 기술 스택
  - 스크린샷/데모 이미지
  - GitHub 링크
  - 라이브 데모 링크 (있는 경우)
  - 상세 페이지 또는 모달
- [ ] 필터링 기능 (기술별, 카테고리별)
- [ ] 프로젝트 검색 기능

### 5. Research/Papers (논문 및 연구)
- [ ] 논문 정리 목록
- [ ] 각 논문별 정보:
  - 논문 제목
  - 저자, 학회/저널
  - 발표/게재 날짜
  - 요약 및 핵심 내용
  - 논문 링크 (PDF, DOI 등)
  - 개인 정리 노션 링크
- [ ] 태그 및 카테고리 (ML, AI, Web 등)
- [ ] 검색 및 필터링 기능

### 6. Blog/Activity (선택사항)
- [ ] 블로그 포스트 목록
- [ ] 기술 블로그 링크 통합
- [ ] 학습 노트 및 TIL

### 7. Contact (연락처)
- [ ] 이메일 주소
- [ ] 소셜 미디어 링크 (GitHub, LinkedIn, Notion 등)
- [ ] 연락 폼 (선택사항)
- [ ] 위치 정보 (선택사항)

## 🎨 혁신적 디자인 방향

### 디자인 철학: "미래지향적 미니멀리즘"
**컨셉**: 깔끔함과 혁신의 조화 - 기술력을 시각적으로 표현하는 인터랙티브 경험

### 핵심 디자인 요소

#### 1. 다크모드 기반 디자인
- **다크 테마 우선**: 현대적이고 프로페셔널한 느낌
- **라이트 모드 토글**: 사용자 선택권 제공
- **부드러운 전환**: 테마 전환 시 애니메이션

#### 2. 컬러 팔레트
```
Primary (액센트):
- Cyber Blue: #00D9FF (전기적인 파란색)
- Neon Purple: #9D4EDD (생동감 있는 보라색)
- Electric Green: #06FFA5 (테크 느낌의 초록색)

Background:
- Deep Dark: #0A0E27 (메인 배경)
- Dark Navy: #151A33 (카드/섹션 배경)
- Midnight Blue: #1E2447 (보조 배경)

Text:
- Pure White: #FFFFFF (메인 텍스트)
- Light Gray: #B8C5D6 (보조 텍스트)
- Muted Gray: #6B7A99 (설명 텍스트)

Gradients:
- Hero Gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%)
- Accent Gradient: linear-gradient(to right, #00D9FF, #9D4EDD)
- Card Gradient: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0))
```

#### 3. 타이포그래피
```
Display (히어로, 제목):
- Inter / Space Grotesk / Poppins (Bold/Black)
- 크고 대담한 타이포그래피
- 그라디언트 텍스트 효과

Heading:
- Inter / DM Sans (Semi-Bold)
- 명확한 위계 구조

Body:
- Inter / Open Sans (Regular/Medium)
- 가독성 우선

Code/Mono:
- JetBrains Mono / Fira Code
- 기술 스택 표시, 코드 스니펫
```

#### 4. 혁신적 인터랙션 요소

**a. 3D 히어로 섹션**
- Three.js 기반 3D 배경 (회전하는 기하학적 형태 또는 파티클)
- 마우스 움직임에 반응하는 패럴랙스
- 부드러운 파티클 애니메이션

**b. Glassmorphism (유리 형태)**
- 반투명 카드 디자인
- 배경 블러 효과 (backdrop-filter: blur)
- 미묘한 테두리 하이라이트

**c. 마이크로 인터랙션**
- 버튼 호버 시 파동 효과
- 카드 호버 시 3D 틸트 효과
- 스크롤 진행률 표시 바
- 커서 주변 빛 효과 (custom cursor trail)

**d. 스크롤 기반 애니메이션**
- Framer Motion의 scroll-triggered animations
- 섹션 진입 시 fade-in + slide-up
- 패럴랙스 스크롤링 (다층 레이어)
- 프로그레스 인디케이터

**e. 홀로그램 효과**
- 프로젝트 카드에 홀로그램 스타일 그라디언트
- 마우스 위치에 따른 반사광 효과
- 이미지 호버 시 글리치/스캔 라인 효과

#### 5. 레이아웃 구조

**내비게이션**
- 고정된 투명 헤더 (스크롤 시 배경 추가)
- 햄버거 메뉴 (모바일)
- 풀스크린 메뉴 애니메이션
- 활성 섹션 하이라이트

**섹션 구성**
- 풀 뷰포트 히어로 섹션
- 각 섹션 간 충분한 여백 (공간감)
- Bento Box 레이아웃 (카드 그리드)
- 비대칭 레이아웃 (시각적 흥미)

**카드 디자인**
- Glassmorphism 효과
- 부드러운 그림자
- 호버 시 살짝 떠오르는 효과 (transform: translateY)
- 내부 글로우 효과

#### 6. 애니메이션 전략

**페이지 로드**
1. 로고/이름 애니메이션 (타이핑 효과 또는 fade-in)
2. 히어로 3D 요소 등장
3. 순차적 요소 fade-in (stagger animation)

**스크롤 애니메이션**
- 각 섹션 진입: 0.3s delay로 순차 등장
- 프로젝트 카드: 격자 패턴으로 순차 등장
- 스킬 바: 진입 시 채워지는 애니메이션
- 숫자 카운터: 화면에 보이면 0부터 카운트업

**상호작용 애니메이션**
- 버튼: scale + glow 효과
- 링크: 언더라인 slide 효과
- 이미지: zoom + 밝기 조정
- 아이콘: rotate + bounce

#### 7. 반응형 디자인

**브레이크포인트**
```
- Mobile: 320px ~ 639px
- Tablet: 640px ~ 1023px
- Desktop: 1024px ~ 1279px
- Large Desktop: 1280px+
```

**모바일 최적화**
- 터치 제스처 지원
- 간소화된 3D 효과 (성능 고려)
- 햄버거 메뉴
- 스택형 레이아웃

**데스크톱 경험**
- 풍부한 인터랙션
- 멀티 컬럼 레이아웃
- 마우스 트래킹 효과
- 고급 3D 그래픽

#### 8. 특별한 디테일

**로딩 경험**
- 커스텀 로딩 애니메이션 (3D 스피너 또는 파티클)
- 스켈레톤 UI
- 프로그레스 바

**스크롤 경험**
- 부드러운 스크롤 (smooth scroll)
- 스크롤 진행률 표시
- "맨 위로" 버튼 (3D 아이콘)

**커서 효과** (데스크톱)
- 커스텀 커서 (선택적)
- 인터랙티브 요소에 호버 시 커서 변화
- 커서 트레일 효과 (파티클 또는 원)

### 참고 영감 사이트
- [Awwwards](https://www.awwwards.com/) - 트렌디한 웹 디자인
- [Vercel 홈페이지](https://vercel.com) - 미니멀 + 3D
- [Stripe 홈페이지](https://stripe.com) - 그라디언트 + 애니메이션
- [Apple 제품 페이지](https://www.apple.com) - 프리미엄 인터랙션
- [Bruno Simon Portfolio](https://bruno-simon.com/) - 3D 인터랙티브
- [Lusion](https://lusion.co/) - 혁신적 웹 경험

## 개발 단계

### Phase 1: 기획 및 설계
- [ ] 기술 스택 최종 결정
- [ ] 와이어프레임 작성
- [ ] 디자인 시스템 정의
- [ ] 콘텐츠 작성 및 준비

### Phase 2: 개발 환경 설정
- [ ] 프로젝트 초기 설정
- [ ] 개발 환경 구축
- [ ] Git 브랜치 전략 수립
- [ ] 폴더 구조 설계

### Phase 3: 핵심 기능 개발
- [ ] 레이아웃 및 네비게이션
- [ ] 홈/히어로 섹션
- [ ] About Me 섹션
- [ ] Skills 섹션
- [ ] Projects 섹션
- [ ] Research/Papers 섹션
- [ ] Contact 섹션

### Phase 4: 인터랙션 및 애니메이션
- [ ] 페이지 전환 애니메이션
- [ ] 스크롤 애니메이션
- [ ] 호버 효과
- [ ] 로딩 상태 처리

### Phase 5: 최적화 및 SEO
- [ ] 이미지 최적화
- [ ] 코드 스플리팅
- [ ] 번들 사이즈 최적화
- [ ] SEO 메타 태그 설정
- [ ] Open Graph 설정
- [ ] sitemap.xml 생성
- [ ] robots.txt 설정

### Phase 6: 테스트 및 배포
- [ ] 크로스 브라우저 테스트
- [ ] 반응형 테스트
- [ ] 성능 테스트 (Lighthouse)
- [ ] 접근성 테스트
- [ ] 배포 환경 설정
- [ ] 도메인 연결 (선택사항)
- [ ] Analytics 설정 (Google Analytics 등)

### Phase 7: 유지보수 및 업데이트
- [ ] 콘텐츠 업데이트 프로세스
- [ ] 버그 수정
- [ ] 기능 개선
- [ ] 성능 모니터링

## 콘텐츠 준비 체크리스트

### 개인 정보
- [ ] 프로필 사진 (고해상도)
- [ ] 이력서 (PDF)
- [ ] 자기소개 텍스트
- [ ] 경력 정보
- [ ] 교육 배경

### 프로젝트 자료
- [ ] 각 프로젝트 설명문
- [ ] 프로젝트 스크린샷/썸네일
- [ ] GitHub 저장소 링크
- [ ] 라이브 데모 링크
- [ ] 사용 기술 스택 정리

### 기술 정보
- [ ] 기술 스택 목록
- [ ] 각 기술 숙련도
- [ ] 기술 아이콘/로고

### 논문 및 연구
- [ ] 논문 목록
- [ ] 논문 요약문
- [ ] 논문 PDF 또는 링크
- [ ] 노션 정리 링크

### 외부 링크
- [ ] GitHub 프로필
- [ ] LinkedIn 프로필
- [ ] Notion 페이지
- [ ] 기술 블로그
- [ ] 기타 SNS

## 참고 사항

### 포트폴리오 사이트 영감
- Awwwards
- Dribbble
- Behance
- 다른 개발자 포트폴리오

### 성능 목표
- Lighthouse 점수: 90+ (모든 항목)
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s

### 브라우저 지원
- Chrome (최신 2개 버전)
- Firefox (최신 2개 버전)
- Safari (최신 2개 버전)
- Edge (최신 2개 버전)

## 📁 프로젝트 폴더 구조

```
web-portfolio/
├── public/
│   ├── images/          # 이미지 파일
│   │   ├── projects/    # 프로젝트 스크린샷
│   │   ├── profile/     # 프로필 사진
│   │   └── icons/       # 아이콘, 로고
│   ├── resume/          # 이력서 PDF
│   └── models/          # 3D 모델 (선택적)
│
├── src/
│   ├── assets/          # 정적 자산
│   │   ├── fonts/       # 커스텀 폰트
│   │   └── lottie/      # Lottie 애니메이션 JSON
│   │
│   ├── components/      # 재사용 가능한 컴포넌트
│   │   ├── common/      # 공통 컴포넌트
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Loader.tsx
│   │   │   └── ScrollProgress.tsx
│   │   ├── layout/      # 레이아웃 컴포넌트
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navigation.tsx
│   │   │   └── ScrollToTop.tsx
│   │   └── ui/          # UI 컴포넌트
│   │       ├── AnimatedText.tsx
│   │       ├── GlassCard.tsx
│   │       └── GradientText.tsx
│   │
│   ├── sections/        # 페이지 섹션
│   │   ├── Hero/
│   │   │   ├── Hero.tsx
│   │   │   ├── HeroCanvas.tsx  # 3D 배경
│   │   │   └── HeroContent.tsx
│   │   ├── About/
│   │   │   ├── About.tsx
│   │   │   ├── Timeline.tsx
│   │   │   └── Stats.tsx
│   │   ├── Skills/
│   │   │   ├── Skills.tsx
│   │   │   ├── SkillCard.tsx
│   │   │   └── SkillBar.tsx
│   │   ├── Projects/
│   │   │   ├── Projects.tsx
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── ProjectFilter.tsx
│   │   │   └── ProjectModal.tsx
│   │   ├── Research/
│   │   │   ├── Research.tsx
│   │   │   ├── PaperCard.tsx
│   │   │   └── PaperFilter.tsx
│   │   └── Contact/
│   │       ├── Contact.tsx
│   │       ├── ContactForm.tsx
│   │       └── SocialLinks.tsx
│   │
│   ├── pages/           # 페이지 컴포넌트
│   │   └── Home.tsx
│   │
│   ├── hooks/           # 커스텀 훅
│   │   ├── useScrollProgress.ts
│   │   ├── useIntersectionObserver.ts
│   │   ├── useTheme.ts
│   │   └── useMousePosition.ts
│   │
│   ├── store/           # 상태 관리 (Zustand)
│   │   ├── themeStore.ts
│   │   └── uiStore.ts
│   │
│   ├── data/            # 정적 데이터
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   ├── papers.ts
│   │   └── personal.ts
│   │
│   ├── utils/           # 유틸리티 함수
│   │   ├── animations.ts
│   │   ├── constants.ts
│   │   └── helpers.ts
│   │
│   ├── styles/          # 글로벌 스타일
│   │   ├── globals.css
│   │   └── animations.css
│   │
│   ├── types/           # TypeScript 타입 정의
│   │   ├── index.ts
│   │   ├── project.ts
│   │   └── skill.ts
│   │
│   ├── App.tsx          # 메인 App 컴포넌트
│   ├── main.tsx         # 진입점
│   └── vite-env.d.ts    # Vite 타입 정의
│
├── .eslintrc.cjs        # ESLint 설정
├── .prettierrc          # Prettier 설정
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js    # PostCSS 설정
├── tailwind.config.js   # Tailwind 설정
├── tsconfig.json        # TypeScript 설정
├── vite.config.ts       # Vite 설정
├── CLAUDE.md            # 프로젝트 계획 (이 파일)
└── README.md
```

## 🚀 초기 설정 단계

### 1. Vite + React + TypeScript 프로젝트 생성
```bash
npm create vite@latest . -- --template react-ts
```

### 2. 필수 패키지 설치
```bash
# 코어 라이브러리
npm install react-router-dom

# 스타일링
npm install -D tailwindcss postcss autoprefixer
npm install clsx

# 애니메이션
npm install framer-motion

# 3D 그래픽
npm install three @react-three/fiber @react-three/drei

# 상태 관리
npm install zustand

# 유틸리티
npm install react-icons react-helmet-async react-intersection-observer

# 개발 도구
npm install -D @typescript-eslint/eslint-plugin @typescript-eslint/parser
npm install -D eslint eslint-config-prettier eslint-plugin-react
npm install -D prettier
npm install -D husky lint-staged
```

### 3. Tailwind CSS 설정
```bash
npx tailwindcss init -p
```

### 4. ESLint & Prettier 설정
- .eslintrc.cjs 생성
- .prettierrc 생성
- .prettierignore 생성

### 5. Git Hooks 설정
```bash
npx husky install
npx husky add .husky/pre-commit "npx lint-staged"
```

### 6. package.json scripts 설정
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "format": "prettier --write \"src/**/*.{ts,tsx,css,md}\""
  }
}
```

## 📝 다음 단계

### ✅ 완료
- [x] 기술 스택 확정 (React + Vite + TypeScript)
- [x] 디자인 방향 설정 (미래지향적 미니멀리즘)
- [x] 컬러 팔레트 정의
- [x] 프로젝트 구조 설계

### 🎯 진행 예정
1. **프로젝트 초기 설정** - Vite 프로젝트 생성 및 패키지 설치
2. **기본 구조 구축** - 폴더 구조 및 라우팅 설정
3. **디자인 시스템** - Tailwind 설정 및 공통 컴포넌트
4. **히어로 섹션** - 3D 배경 및 메인 화면
5. **각 섹션 개발** - About, Skills, Projects, Research, Contact
6. **애니메이션 추가** - Framer Motion 통합
7. **최적화 및 배포** - 성능 최적화 및 Vercel 배포
