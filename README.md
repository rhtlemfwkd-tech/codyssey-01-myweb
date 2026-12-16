# Portfolio Website (`codyssey-01-myweb`)

외부 라이브러리 없이 순수 HTML, CSS, JavaScript만으로 구현한 반응형 포트폴리오 웹사이트입니다.  
중앙 `STATE` 객체를 기반으로 **사용자 이벤트 → 상태 변경 → DOM 업데이트**로 이어지는 웹의 기본 동작 원리를 직접 구현했습니다.

## 배포 URL

- **GitHub 저장소:** https://github.com/rhtlemfwkd-tech/codyssey-01-myweb
- **GitHub Pages:** https://rhtlemfwkd-tech.github.io/codyssey-01-myweb/

## 스크린샷

| 구분 | 화면 |
| --- | --- |
| 데스크톱 | ![데스크톱 화면](images/screenshot-desktop.png) |
| 모바일 | ![모바일 화면](images/screenshot-mobile.png) |
| 다크 모드 | ![다크 모드 화면](images/screenshot-dark.png) |

## 프로젝트 구조

```text
codyssey-01-myweb/
├── index.html          # 시맨틱 HTML5 구조 (Hero, About, Skills, Projects, Contact, Footer)
├── css/
│   └── style.css       # CSS 변수(:root / [data-theme="dark"]), Flexbox, Grid, 모바일 퍼스트 반응형
├── js/
│   └── main.js         # 중앙 STATE 객체, DOM 조작, 이벤트 처리, GitHub API 연동, 폼 검증
├── images/
│   └── profile.svg     # 기본 프로필 아바타
└── README.md
```

## 설계 의도 및 기술 선택 근거

### 1. 시맨틱 HTML 태그 선택 이유
`<div>`만으로 레이아웃을 구성하면 브라우저·검색엔진·스크린리더가 문서 구조를 파악할 수 없으므로 역할에 맞는 시맨틱 태그를 사용했습니다.
- `<header>`: 페이지 상단 도입부와 내비게이션 영역 구분
- `<nav>`: 주요 섹션 이동 링크 묶음(접근성 `aria-label` 포함)
- `<main>`: 문서의 핵심 본문 영역(페이지당 1개)
- `<section>`: Hero, About, Skills, Projects, Contact 등 주제별 구획 분리
- `<article>`: 독립적으로 재사용 가능한 개별 GitHub 프로젝트 카드
- `<footer>`: 저작권 및 외부 GitHub 링크 등 바닥글 정보

### 2. Flexbox vs Grid 레이아웃 선택 근거
- **네비게이션 (`Flexbox`):** 로고(왼쪽)와 메뉴 목록(오른쪽)을 **1차원(한 줄)**으로 정렬하고 화면 크기에 따라 가로/세로 방향만 전환하면 되므로 Flexbox를 선택했습니다.
- **프로젝트 카드 (`CSS Grid`):** 카드 개수에 맞춰 행과 열을 **2차원 격자**로 자동 배치해야 하므로 `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`를 적용해 미디어쿼리 없이도 화면 폭에 따라 열 수가 자동 조절되도록 했습니다.

### 3. 모바일 퍼스트(Mobile-First) 설계 이유
- **점진적 확장:** 좁은 모바일 화면을 기본 스타일로 먼저 작성하고, 화면이 넓어질 때만 `@media (min-width: ...)`로 레이아웃을 확장하면 불필요한 스타일 덮어쓰기를 줄일 수 있습니다.
- **브레이크포인트:**
  - `768px` (태블릿): 햄버거 버튼을 숨기고 가로 내비게이션을 노출하며, About 섹션을 가로 배치로 전환
  - `1024px` (데스크톱): 섹션 상하 여백을 넓혀 가독성 확보

### 4. `addEventListener` 및 이벤트 위임 사용 이유
- **인라인 이벤트 회피:** HTML에 `onclick="..."` 같은 인라인 이벤트를 쓰면 구조(HTML)와 동작(JS)이 섞여 유지보수가 어려워집니다. `addEventListener`로 이벤트를 분리해 한 요소에 여러 리스너를 깔끔하게 연결했습니다.
- **이벤트 위임 (Event Delegation):** 내비게이션 메뉴(`.nav-links`)의 각 `<a>` 링크마다 개별 리스너를 등록하는 대신, 공통 부모인 `.nav-links`에 클릭 리스너를 한 번만 등록하고 `event.target.closest('a')`로 대상을 판별했습니다. 이를 통해 리스너 수를 줄여 메모리를 절약하고, 메뉴 항목이 동적으로 늘어나도 추가 등록 없이 동작합니다.

### 5. 중앙 `STATE` 객체 기반 상태 → 렌더링 흐름
```text
사용자 이벤트 (click / input / submit / fetch 응답)
   ↓
STATE 객체 갱신 (STATE.theme, STATE.menuOpen, STATE.projectsStatus, STATE.repos)
   ↓
전담 렌더 함수 호출 (renderTheme / renderMenu / renderProjects) → DOM 업데이트
```

## 구현 기능 및 동작 기준

1. **다크 모드 (`localStorage` 상태 유지)**
   - CSS 변수(`:root`, `[data-theme="dark"]`)로 색상·폰트·간격을 중앙 관리
   - 초기 로드 시 `localStorage.getItem('theme')`을 읽어 `STATE.theme`에 반영하고, 토글 시 저장
2. **모바일 햄버거 메뉴**
   - `768px` 미만 화면에서 햄버거 버튼 노출 및 `STATE.menuOpen` 토글(`.active` 클래스)
   - 메뉴 링크 클릭 시 자동으로 메뉴 닫힘
3. **스크롤 인터랙션 기준값**
   - **네비게이션 스타일 변경:** `window.scrollY >= 60` (`60px` 이상 스크롤 시 헤더 배경/그림자 적용)
   - **맨 위로 버튼 노출:** `window.scrollY >= 300` (`300px` 이상 스크롤 시 버튼 표시)
   - **섹션 등장 애니메이션:** `IntersectionObserver` (`threshold: 0.2`)
4. **GitHub API 연동 (`Projects` 섹션)**
   - 엔드포인트: `https://api.github.com/users/rhgo1749/repos?sort=updated`
   - `filter()`로 포크(`fork`) 저장소를 제외한 뒤 `map()`으로 카드 HTML 생성
   - `async/await` + `try/catch`로 **로딩 / 성공 / 에러(HTTP·네트워크 오류 구분 + 재시도 버튼) / 빈 상태** 4가지 UI 처리
5. **Contact 폼 유효성 검증**
   - `novalidate` + `event.preventDefault()`로 기본 제출을 막고, `input` 이벤트로 실시간 오류 피드백 제공
   - `submit` 시 이름·이메일 형식·메시지 공백 여부를 최종 검사해 필드별 에러 또는 성공 메시지 출력
