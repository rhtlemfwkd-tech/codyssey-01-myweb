// 중앙 상태 객체: 모든 UI 상태(테마, 메뉴, 프로젝트 API 상태, 선택된 언어 필터)를 한곳에서 관리
const STATE = {
  theme:
    localStorage.getItem('theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  menuOpen: false,
  projectsStatus: 'idle', // 'idle' | 'loading' | 'success' | 'error' | 'empty'
  repos: [],
  selectedLang: 'All',
  errorMessage: '',
};

// 1. 다크 모드 (localStorage 상태 유지)
const themeToggle = document.querySelector('#theme-toggle');
const root = document.documentElement;

const renderTheme = () => {
  if (STATE.theme === 'dark') {
    root.dataset.theme = 'dark';
    themeToggle.textContent = '☀️';
  } else {
    delete root.dataset.theme;
    themeToggle.textContent = '🌙';
  }
};

// 초기 로드 시 localStorage에 저장된 테마 적용
renderTheme();

// 인라인 onclick 대신 addEventListener로 HTML과 JS 책임을 분리
themeToggle.addEventListener('click', () => {
  STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', STATE.theme);
  renderTheme();
});

// 2. 햄버거 메뉴 토글
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

const renderMenu = () => {
  navLinks.classList.toggle('active', STATE.menuOpen);
  menuToggle.setAttribute('aria-expanded', String(STATE.menuOpen));
};

menuToggle.addEventListener('click', () => {
  STATE.menuOpen = !STATE.menuOpen;
  renderMenu();
});

// 이벤트 위임: 각 <a>에 개별 리스너를 달지 않고 공통 부모(.nav-links)에서 한 번에 처리
navLinks.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    STATE.menuOpen = false;
    renderMenu();
  }
});

// 3. 스크롤 이벤트 (헤더 배경 변경 + 맨 위로 버튼)
const header = document.querySelector('.site-header');
const scrollTopBtn = document.querySelector('#scroll-top');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY >= 60);
  scrollTopBtn.classList.toggle('visible', window.scrollY >= 300);
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 4. 스크롤 애니메이션 (Intersection Observer, threshold: 0.2)
const sections = document.querySelectorAll('.section');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.2 }
);

sections.forEach((section) => observer.observe(section));

// 4-1. Hero 타이핑 효과 (보너스)
const heroTitle = document.querySelector('#hero-title');
if (heroTitle) {
  const fullText = heroTitle.textContent;
  heroTitle.textContent = '';
  let idx = 0;
  const typeNext = () => {
    if (idx < fullText.length) {
      heroTitle.textContent += fullText[idx];
      idx += 1;
      setTimeout(typeNext, 45);
    }
  };
  typeNext();
}

// 5. GitHub API 연동 (로딩 / 성공 / 에러 / 빈 4개 상태 + 언어별 필터링)
const projectsContainer = document.querySelector('#projects-container');
const projectFilters = document.querySelector('#project-filters');
const GITHUB_USER = 'rhtlemfwkd-tech';

const renderFilters = () => {
  if (STATE.projectsStatus !== 'success') {
    projectFilters.innerHTML = '';
    return;
  }
  const langs = ['All', ...new Set(STATE.repos.map((r) => r.language || '기타'))];
  projectFilters.innerHTML = langs
    .map(
      (lang) =>
        `<button type="button" class="filter-btn ${STATE.selectedLang === lang ? 'active' : ''}" data-lang="${lang}">${lang}</button>`
    )
    .join('');
};

// 이벤트 위임으로 필터 버튼 클릭 처리
projectFilters.addEventListener('click', (event) => {
  const btn = event.target.closest('.filter-btn');
  if (!btn) return;
  STATE.selectedLang = btn.dataset.lang;
  renderFilters();
  renderProjects();
});

const renderProjects = () => {
  if (STATE.projectsStatus === 'loading') {
    projectsContainer.innerHTML = '<p>프로젝트를 불러오는 중...</p>';
    return;
  }

  if (STATE.projectsStatus === 'error') {
    projectsContainer.innerHTML = `
      <div>
        <p>프로젝트를 불러올 수 없습니다. (${STATE.errorMessage})</p>
        <button type="button" id="retry-btn" class="cta-btn">다시 시도</button>
      </div>
    `;
    document.querySelector('#retry-btn').addEventListener('click', fetchProjects);
    return;
  }

  const filtered =
    STATE.selectedLang === 'All'
      ? STATE.repos
      : STATE.repos.filter((repo) => (repo.language || '기타') === STATE.selectedLang);

  if (STATE.projectsStatus === 'empty' || filtered.length === 0) {
    projectsContainer.innerHTML = '<p>표시할 프로젝트가 없습니다.</p>';
    return;
  }

  // map으로 저장소 데이터를 카드 HTML로 변환 (개인 소유 저장소이므로 안전한 컨텍스트)
  projectsContainer.innerHTML = filtered
    .map(({ name, description, html_url, language, stargazers_count }) => `
      <article class="project-card">
        <h3>${name}</h3>
        <p>${description || '설명이 없습니다.'}</p>
        <div>
          <span>${language || '기타'}</span> · <span>★ ${stargazers_count}</span>
        </div>
        <a href="${html_url}" target="_blank" rel="noopener noreferrer">저장소 보기 →</a>
      </article>
    `)
    .join('');
};

const fetchProjects = async () => {
  STATE.projectsStatus = 'loading';
  STATE.errorMessage = '';
  renderProjects();

  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated`);
    if (!response.ok) {
      throw new Error(`HTTP 오류: ${response.status}`);
    }
    const rawRepos = await response.json();
    // filter로 포크(fork) 저장소를 제외하고 직접 만든 저장소만 선별
    const ownRepos = rawRepos.filter((repo) => !repo.fork).slice(0, 6);

    if (ownRepos.length === 0) {
      STATE.projectsStatus = 'empty';
      STATE.repos = [];
    } else {
      STATE.projectsStatus = 'success';
      STATE.repos = ownRepos;
    }
    renderFilters();
    renderProjects();
  } catch (error) {
    STATE.projectsStatus = 'error';
    STATE.errorMessage = error.message.startsWith('HTTP 오류')
      ? error.message
      : '네트워크 연결을 확인해주세요.';
    renderFilters();
    renderProjects();
  }
};

fetchProjects();

// 6. Contact 폼 유효성 검증 (실시간 input 피드백 + submit 검증)
const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const messageError = document.querySelector('#message-error');
const formStatus = document.querySelector('#form-status');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateName = () => {
  if (nameInput.value.trim() === '') {
    nameError.textContent = '이름을 입력해주세요.';
    return false;
  }
  nameError.textContent = '';
  return true;
};

const validateEmail = () => {
  if (!emailPattern.test(emailInput.value.trim())) {
    emailError.textContent = '올바른 이메일 형식을 입력해주세요.';
    return false;
  }
  emailError.textContent = '';
  return true;
};

const validateMessage = () => {
  if (messageInput.value.trim() === '') {
    messageError.textContent = '메시지를 입력해주세요.';
    return false;
  }
  messageError.textContent = '';
  return true;
};

// 실시간 입력 시 즉시 오류 피드백 제공
nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
messageInput.addEventListener('input', validateMessage);

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.textContent = '';

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isMessageValid = validateMessage();

  if (isNameValid && isEmailValid && isMessageValid) {
    formStatus.textContent = '메시지가 성공적으로 전송되었습니다!';
    contactForm.reset();
  }
});
