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

## 주요 기능 및 구현 의도

- **다크 모드:** CSS 변수(`:root`, `[data-theme="dark"]`)로 테마 값을 한곳에서 관리해 속성 하나만 바꿔도 전체 색상이 전환되도록 했고, `prefers-color-scheme` 감지와 `localStorage` 저장으로 새로고침 후에도 사용자 설정이 유지되게 했습니다.
- **반응형 내비게이션:** 모바일 화면을 기본으로 먼저 스타일을 잡은 뒤 넓은 화면(`768px` / `1024px`)으로 점진 확장해 불필요한 스타일 덮어쓰기를 줄였고, 좁은 화면에서 메뉴가 가려지지 않도록 햄버거 토글을 두었습니다.
- **스크롤 인터랙션:** 스크롤 시 헤더 배경(`60px`)과 맨 위로 버튼(`300px`)을 전환해 긴 페이지에서도 탐색 편의성을 높이고, `IntersectionObserver`(`threshold: 0.2`)로 화면에 들어온 섹션만 부드럽게 나타나도록 했습니다.
- **GitHub API 연동:** `rhgo1749` 공개 저장소(포크 제외)를 비동기로 불러와 언어별 필터링을 제공하고, 로딩·성공·에러(재시도)·빈 상태 4가지를 분리해 네트워크 상황에 따라 화면이 멈추지 않게 했습니다.
- **Contact 폼 검증:** 기본 브라우저 검증(`novalidate`) 대신 JS로 실시간 입력 피드백과 제출 검증(`preventDefault`)을 구현해 사용자가 잘못된 입력을 즉시 고칠 수 있게 했습니다.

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
