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

## 주요 기능

- **다크 모드:** CSS 변수(`:root`, `[data-theme="dark"]`) 기반 테마 전환, `prefers-color-scheme` 감지 및 `localStorage` 상태 유지
- **반응형 내비게이션:** 모바일 퍼스트 레이아웃(`768px` / `1024px`) 및 햄버거 메뉴 토글
- **스크롤 인터랙션:** 헤더 스타일 전환(`60px`), 맨 위로 이동 버튼(`300px`), 섹션 등장 애니메이션(`IntersectionObserver`)
- **GitHub API 연동:** `rhgo1749` 공개 저장소(포크 제외) 조회, 언어별 필터링, 로딩·성공·에러(재시도)·빈 상태 처리
- **Contact 폼 검증:** 실시간 입력 피드백 및 제출 시 이름·이메일 형식·메시지 공백 검사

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
