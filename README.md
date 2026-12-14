# Portfolio Website (`codyssey-01-myweb`)

외부 라이브러리 없이 순수 HTML, CSS, JavaScript만으로 구현한 반응형 포트폴리오 웹사이트입니다.  
사용자 이벤트 → 상태 변경 → DOM 업데이트로 이어지는 웹의 기본 동작 원리를 직접 구현하는 데 초점을 맞췄습니다.

## 배포 URL

- **GitHub Pages:** https://rhtlemfwkd-tech.github.io/codyssey-01-myweb/

## 프로젝트 구조

```text
codyssey-01-myweb/
├── index.html          # 시맨틱 HTML5 구조 (Hero, About, Skills, Projects, Contact, Footer)
├── css/
│   └── style.css       # CSS 변수(:root / [data-theme="dark"]), Flexbox, Grid, 모바일 퍼스트 반응형
├── js/
│   └── main.js         # DOM 조작, 이벤트 처리, GitHub API 연동, 폼 검증
├── images/
│   └── profile.svg     # 기본 프로필 아바타
└── README.md
```

## 구현 기능 및 동작 기준

1. **시맨틱 마크업 & 반응형 레이아웃**
   - `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 구조 사용
   - 모바일 퍼스트 설계 (브레이크포인트: `768px` 태블릿, `1024px` 데스크톱)
   - 네비게이션은 `Flexbox`, 프로젝트 카드는 `CSS Grid (auto-fit, minmax(260px, 1fr))` 적용
2. **다크 모드 (`localStorage` 상태 유지)**
   - CSS 변수(`:root`, `[data-theme="dark"]`) 기반 테마 전환
   - `localStorage`에 선택값을 저장해 새로고침 후에도 유지
3. **모바일 햄버거 메뉴**
   - `768px` 미만 화면에서 햄버거 버튼 노출 및 `.active` 클래스 토글
   - 메뉴 링크 클릭 시 자동으로 메뉴 닫힘
4. **스크롤 인터랙션 기준값**
   - **네비게이션 스타일 변경:** `window.scrollY >= 60` (`60px` 이상 스크롤 시 헤더 배경/그림자 적용)
   - **맨 위로 버튼 노출:** `window.scrollY >= 300` (`300px` 이상 스크롤 시 버튼 표시)
   - **섹션 등장 애니메이션:** `IntersectionObserver` (`threshold: 0.2`)
5. **GitHub API 연동 (`Projects` 섹션)**
   - 엔드포인트: `https://api.github.com/users/rhtlemfwkd-tech/repos?sort=updated`
   - `async/await` + `try/catch`로 **로딩 / 성공 / 에러(재시도 버튼) / 빈 상태** 4가지 UI 처리
6. **Contact 폼 유효성 검증**
   - `novalidate` + `event.preventDefault()`로 기본 제출을 막고, 이름·이메일 형식·메시지 공백 여부를 검사해 필드별 에러 메시지 출력
