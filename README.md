# Portfolio Website (`codyssey-01-myweb`)

외부 프레임워크나 라이브러리 없이 순수 HTML, CSS, JavaScript만으로 구현한 반응형 개인 포트폴리오 웹사이트입니다.

## 배포 URL

- **GitHub 저장소:** https://github.com/rhtlemfwkd-tech/codyssey-01-myweb
- **GitHub Pages:** https://rhtlemfwkd-tech.github.io/codyssey-01-myweb/

## 스크린샷

| 구분 | 화면 |
| --- | --- |
| 데스크톱 | ![데스크톱 화면](images/screenshot-desktop.png) |
| 모바일 | ![모바일 화면](images/screenshot-mobile.png) |
| 다크 모드 | ![다크 모드 화면](images/screenshot-dark.png) |

## 구현 상세 (HTML / CSS / JS)

### 1. HTML (`index.html`) — 시맨틱 구조와 접근성
- **시맨틱 태그 분리:** `<div>` 남용을 피하고 `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`로 문서의 역할과 계층을 명확히 나누어 브라우저·검색엔진·스크린리더가 구조를 파악할 수 있게 했습니다.
- **스크립트 지연 로드 (`defer`):** `<script src="js/main.js" defer>`를 사용해 HTML 파싱이 모두 끝난 뒤 JS가 실행되도록 하여 DOM 선택(`querySelector`) 시 `null` 참조 오류를 방지했습니다.
- **접근성 및 폼 제어:** `<label for="...">`로 입력 필드를 연결하고, `aria-expanded`·`aria-label`로 보조기기 안내를 보강했으며, `<form id="contact-form" novalidate>`로 브라우저 기본 말풍선 대신 JS 커스텀 검증이 동작하도록 구성했습니다.

### 2. CSS (`css/style.css`) — 디자인 토큰과 반응형 레이아웃
- **CSS 변수 기반 다크 모드:** `:root`에 라이트 테마 색상·폰트·간격을 정의하고 `[data-theme="dark"]`에서 변수 값만 덮어쓰도록 설계해, `<html>`의 `data-theme` 속성 전환만으로 전체 UI 테마가 일괄 변경됩니다.
- **Flexbox vs Grid 적재적소 배치:** 로고와 메뉴를 한 줄로 정렬하는 내비게이션(`.navbar`)에는 1차원 정렬에 유리한 **Flexbox**를, 카드 개수에 맞춰 열 수가 자동 조절되어야 하는 프로젝트 목록(`.projects-grid`)에는 `repeat(auto-fit, minmax(260px, 1fr))` **CSS Grid**를 적용했습니다.
- **모바일 퍼스트 (`768px` / `1024px`):** 좁은 모바일 화면을 기본 스타일로 작성하고 `@media (min-width: ...)`로 태블릿(`768px`: 가로 메뉴 전환, About 가로 배치)과 데스크톱(`1024px`: 섹션 여백 확대)을 점진적으로 확장해 불필요한 스타일 덮어쓰기를 줄였습니다.

### 3. JavaScript (`js/main.js`) — 중앙 `STATE`와 비동기·이벤트 제어
- **중앙 `STATE` → `render()` 흐름:** `theme`, `menuOpen`, `projectsStatus`, `repos`, `selectedLang`, `errorMessage`를 하나의 `STATE` 객체에서 관리하고, 상태 변경 시 전담 렌더 함수(`renderTheme`, `renderMenu`, `renderFilters`, `renderProjects`)가 DOM을 갱신하도록 분리했습니다.
- **다크 모드 & 시스템 설정 감지:** `localStorage`에 저장된 테마가 있으면 우선 적용하고, 없을 경우 `window.matchMedia('(prefers-color-scheme: dark)').matches`로 기기의 다크 모드 설정을 자동 반영합니다.
- **이벤트 위임 (Event Delegation):** `.nav-links`와 `#project-filters` 내부의 각 버튼/링크마다 리스너를 달지 않고 공통 부모에 한 번만 `addEventListener`를 등록해 메모리를 절약하고 동적 요소에도 대응했습니다.
- **스크롤 인터랙션:** `scrollY >= 60`에서 헤더 스타일을 전환하고 `scrollY >= 300`에서 맨 위로 버튼을 노출하며, `IntersectionObserver`(`threshold: 0.2`)로 화면에 진입한 섹션만 부드럽게 나타나도록 처리했습니다.
- **GitHub API 연동 & 언어 필터:** `async/await`와 `try/catch`로 `rhgo1749` 공개 저장소(포크 제외)를 불러와 **로딩 / 성공 / 에러(HTTP·네트워크 오류 구분 + 재시도 버튼) / 빈 상태**를 분기하고, `filter()`·`map()`으로 언어별 필터링과 카드 렌더링을 수행합니다.
- **Contact 폼 검증:** `input` 이벤트로 이름·이메일 형식·메시지 공백을 실시간으로 검사하고, `submit` 시 `event.preventDefault()`로 새로고침을 막은 뒤 최종 검증을 통과하면 완료 메시지를 표시합니다.

## 프로젝트 구조

```text
codyssey-01-myweb/
├── index.html          # 시맨틱 HTML5 구조 (Hero, About, Skills, Projects, Contact, Footer)
├── css/
│   └── style.css       # 반응형 레이아웃(Flexbox / Grid) 및 다크 모드 스타일
├── js/
│   └── main.js         # 중앙 STATE 관리, DOM 제어, GitHub API 연동, 폼 검증
├── images/
│   ├── profile.svg
│   ├── screenshot-desktop.png
│   ├── screenshot-mobile.png
│   └── screenshot-dark.png
└── README.md
```
