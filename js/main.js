// 1. 다크 모드 (localStorage 상태 유지)
const themeToggle = document.querySelector('#theme-toggle');
const root = document.documentElement;

const applyTheme = (theme) => {
  if (theme === 'dark') {
    root.dataset.theme = 'dark';
    themeToggle.textContent = '☀️';
  } else {
    delete root.dataset.theme;
    themeToggle.textContent = '🌙';
  }
};

const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', nextTheme);
  applyTheme(nextTheme);
});

// 2. 햄버거 메뉴 토글
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('active');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// 3. 스크롤 이벤트 (헤더 배경 변경 + 맨 위로 버튼)
const header = document.querySelector('.site-header');
const scrollTopBtn = document.querySelector('#scroll-top');

window.addEventListener('scroll', () => {
  if (window.scrollY >= 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  if (window.scrollY >= 300) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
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

// 5. GitHub API 연동 (로딩 / 성공 / 에러 / 빈 4개 상태)
const projectsContainer = document.querySelector('#projects-container');
const GITHUB_USER = 'rhtlemfwkd-tech';

const renderProjectsState = (state, data = []) => {
  if (state === 'loading') {
    projectsContainer.innerHTML = '<p>프로젝트를 불러오는 중...</p>';
    return;
  }

  if (state === 'error') {
    projectsContainer.innerHTML = `
      <div>
        <p>프로젝트를 불러올 수 없습니다.</p>
        <button type="button" id="retry-btn" class="cta-btn">다시 시도</button>
      </div>
    `;
    document.querySelector('#retry-btn').addEventListener('click', fetchProjects);
    return;
  }

  if (state === 'empty' || data.length === 0) {
    projectsContainer.innerHTML = '<p>표시할 프로젝트가 없습니다.</p>';
    return;
  }

  projectsContainer.innerHTML = data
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
  renderProjectsState('loading');
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const repos = await response.json();
    if (repos.length === 0) {
      renderProjectsState('empty');
      return;
    }
    renderProjectsState('success', repos.slice(0, 6));
  } catch (error) {
    renderProjectsState('error');
  }
};

fetchProjects();

// 6. Contact 폼 유효성 검증
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const nameInput = document.querySelector('#name');
  const emailInput = document.querySelector('#email');
  const messageInput = document.querySelector('#message');

  const nameError = document.querySelector('#name-error');
  const emailError = document.querySelector('#email-error');
  const messageError = document.querySelector('#message-error');

  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
  formStatus.textContent = '';

  let isValid = true;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (nameInput.value.trim() === '') {
    nameError.textContent = '이름을 입력해주세요.';
    isValid = false;
  }

  if (!emailPattern.test(emailInput.value.trim())) {
    emailError.textContent = '올바른 이메일 형식을 입력해주세요.';
    isValid = false;
  }

  if (messageInput.value.trim() === '') {
    messageError.textContent = '메시지를 입력해주세요.';
    isValid = false;
  }

  if (isValid) {
    formStatus.textContent = '메시지가 성공적으로 전송되었습니다!';
    contactForm.reset();
  }
});
