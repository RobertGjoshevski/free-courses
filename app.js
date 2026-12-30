(function () {
  const LANG_KEY = 'rgsoft_lang';

  const TRANSLATIONS = {
    en: {
      pageTitle: 'RGsoft Free Courses — Practical Career & Tech Learning Hub',
      pageDesc:
        'Free, interactive, hands-on courses by RGsoft. Learn practical career skills with simulators, quizzes, and printable certificates — 100% free, no login required.',
      brandSub: 'Free Courses',
      navCourses: 'Courses',
      navHowItWorks: 'How It Works',
      heroBadge: '100% Free · Interactive · No Sign-Up Required',
      heroTitleStart: 'Learn Real-World Skills with',
      heroTitleBrand: 'RGsoft Free Courses',
      heroSubtitle:
        'Hands-on, self-paced courses packed with real simulators, practical tools, quizzes, and printable certificates. Your progress saves automatically right in your browser.',
      heroBrowse: 'Browse All Courses',
      metricLiveCourse: 'Live Course',
      metricLiveCourses: 'Live Courses',
      metricLessons: 'Interactive Lessons',
      metricLabs: 'Hands-On Simulators',
      metricFree: 'Forever Free',
      catalogEyebrow: 'Course Catalog',
      catalogTitle: 'Choose a Course to Start Learning',
      searchPlaceholder: 'Search courses...',
      allCategory: 'All',
      emptyText: 'No courses match your search yet.',
      emptyBtn: 'Show All Courses',
      featuresEyebrow: 'Built for Learners',
      featuresTitle: 'Designed to Help You Actually Practice',
      feat1Title: 'Interactive Simulators & Labs',
      feat1Desc:
        'Go beyond slides and videos. Practice with real calculators, live decision scenarios, and interactive tools inside every module.',
      feat2Title: 'Optional Cloud Sync & Progress',
      feat2Desc:
        'Jump right in without creating an account, or sign in with your email to sync completed lessons, bookmarks, notes, and exam scores across every device.',
      feat3Title: 'Final Exam & Certificate',
      feat3Desc:
        'Test your mastery with module quizzes and a comprehensive final exam, then download or print your personalized Certificate of Completion.',
      suggestTag: 'Growing Library',
      suggestTitle: 'More Free Courses Are Coming Soon',
      suggestDesc:
        'We are actively expanding the RGsoft Free Courses library across logistics, software, and practical business skills. Want to suggest the next course topic?',
      suggestCta: 'Suggest a Course',
      suggestVisit: 'Visit RGsoft.org',
      footerTitle: 'RGsoft Free Courses',
      footerBuiltBy: 'Built by',
      footerTagline: 'Practical learning made accessible',
      footerCourseLink: 'Truck Dispatching',
      footerPlcLink: 'PLC TIA Portal',
      footerMkIdLink: 'Macedonian (ID/Bali)',
      footerIdBaliLink: 'Indonesian & Balinese (MK)',
      footerMainSite: 'Main Website',
      statusAvailable: 'Available Now',
      statusSoon: 'Coming Soon',
      statModules: 'Modules',
      statLessons: 'Lessons',
      statLabs: 'Simulators',
      statExam: 'Exam',
      progressCertified: 'Certified · Course Completed',
      progressSaved: 'Your Saved Progress',
      lessonsUnit: 'lessons',
      openPrefix: 'Open',
      continuePrefix: 'Continue',
      reviewPrefix: 'Review',
      certifiedSuffix: '(Certified)',
      continueCourse: 'Continue Course',
      openAriaPrefix: 'Open',
      authSignIn: 'Sign In',
      authBadge: 'Cloud Progress Sync',
      authTitleSignIn: 'Sign In to Sync Progress',
      authTitleSignUp: 'Create a Free Account',
      authSubtitle: 'Optional — keep learning as a guest, or sign in to save and resume across devices.',
      authTabSignIn: 'Sign In',
      authTabSignUp: 'Create Account',
      authEmailLabel: 'Email',
      authPasswordLabel: 'Password',
      authSubmitSignIn: 'Sign In',
      authSubmitSignUp: 'Create Account',
      authSyncedBadge: 'Connected · Cloud Sync Active',
      authAccountTitle: 'Your Account',
      authAccountDesc: 'Your progress across all RGsoft Free Courses syncs automatically when you study.',
      authSyncNow: 'Refresh Progress from Cloud',
      authSignOut: 'Sign Out',
      authCheckEmail: 'Account created! Please check your email to confirm your address, then sign in.',
      authWorking: 'Please wait...',
      authSyncedMsg: 'Progress refreshed from cloud.',
    },
    mk: {
      pageTitle: 'RGsoft Бесплатни Курсеви — Практична Платформа за Учење',
      pageDesc:
        'Бесплатни, интерактивни и практични курсеви од RGsoft. Учете корисни вештини со симулатори, квизови и сертификати за печатење — 100% бесплатно, без регистрација.',
      brandSub: 'Бесплатни курсеви',
      navCourses: 'Курсеви',
      navHowItWorks: 'Како функционира',
      heroBadge: '100% Бесплатно · Интерактивно · Без регистрација',
      heroTitleStart: 'Стекнете практични вештини со',
      heroTitleBrand: 'RGsoft Бесплатни Курсеви',
      heroSubtitle:
        'Практични курсеви со сопствено темпо, полни со вистински симулатори, корисни алатки, квизови и сертификати за печатење. Вашиот напредок се зачувува автоматски во прелистувачот.',
      heroBrowse: 'Разгледај ги сите курсеви',
      metricLiveCourse: 'Активен курс',
      metricLiveCourses: 'Активни курсеви',
      metricLessons: 'Интерактивни лекции',
      metricLabs: 'Симулатори за вежбање',
      metricFree: 'Засекогаш бесплатно',
      catalogEyebrow: 'Каталог на курсеви',
      catalogTitle: 'Изберете курс и започнете со учење',
      searchPlaceholder: 'Пребарај курсеви...',
      allCategory: 'Сите',
      emptyText: 'Сè уште нема курсеви што одговараат на пребарувањето.',
      emptyBtn: 'Прикажи ги сите курсеви',
      featuresEyebrow: 'Создадено за ученици',
      featuresTitle: 'Дизајнирано за вистинска пракса',
      feat1Title: 'Интерактивни симулатори и вежби',
      feat1Desc:
        'Повеќе од обични слајдови и видеа. Вежбајте со вистински калкулатори, реални сценарија и интерактивни алатки во секој модул.',
      feat2Title: 'Опционална синхронизација во облак',
      feat2Desc:
        'Започнете веднаш без да креирате сметка, или најавете се со е-пошта за да ги синхронизирате лекциите, обележувачите, белешките и резултатите на секој уред.',
      feat3Title: 'Завршен испит и сертификат',
      feat3Desc:
        'Проверете го знаењето со квизови по модули и завршен испит, а потоа преземете или испечатете персонализиран сертификат.',
      suggestTag: 'Библиотеката расте',
      suggestTitle: 'Наскоро доаѓаат уште бесплатни курсеви',
      suggestDesc:
        'Активно ја прошируваме библиотеката на RGsoft Бесплатни Курсеви со теми од логистика, софтвер и практични бизнис вештини. Сакате да предложите следна тема?',
      suggestCta: 'Предложи курс',
      suggestVisit: 'Посети го RGsoft.org',
      footerTitle: 'RGsoft Бесплатни Курсеви',
      footerBuiltBy: 'Изработено од',
      footerTagline: 'Практично учење достапно за сите',
      footerCourseLink: 'Диспечирање камиони',
      footerPlcLink: 'PLC TIA Portal',
      footerMkIdLink: 'Македонски (ID/Bali)',
      footerIdBaliLink: 'Индонезиски и Балиски (МК)',
      footerMainSite: 'Главна веб-страница',
      statusAvailable: 'Достапно сега',
      statusSoon: 'Наскоро',
      statModules: 'Модули',
      statLessons: 'Лекции',
      statLabs: 'Симулатори',
      statExam: 'Испит',
      progressCertified: 'Сертифицирано · Курсот е завршен',
      progressSaved: 'Вашиот зачуван напредок',
      lessonsUnit: 'лекции',
      openPrefix: 'Отвори',
      continuePrefix: 'Продолжи со',
      reviewPrefix: 'Повтори',
      certifiedSuffix: '(Сертифицирано)',
      continueCourse: 'Продолжи со курсот',
      openAriaPrefix: 'Отвори',
      authSignIn: 'Најави се',
      authBadge: 'Синхронизација во облак',
      authTitleSignIn: 'Најавете се за синхронизација',
      authTitleSignUp: 'Креирајте бесплатна сметка',
      authSubtitle: 'Опционално — учете како гостин, или најавете се за зачувување на напредокот на сите уреди.',
      authTabSignIn: 'Најава',
      authTabSignUp: 'Нова сметка',
      authEmailLabel: 'Е-пошта',
      authPasswordLabel: 'Лозинка',
      authSubmitSignIn: 'Најави се',
      authSubmitSignUp: 'Креирај сметка',
      authSyncedBadge: 'Поврзано · Синхронизацијата е активна',
      authAccountTitle: 'Вашата сметка',
      authAccountDesc: 'Вашиот напредок во сите RGsoft Бесплатни Курсеви се синхронизира автоматски.',
      authSyncNow: 'Освежи напредок од облак',
      authSignOut: 'Одјави се',
      authCheckEmail: 'Сметката е креирана! Проверете ја е-поштата за потврда, па најавете се.',
      authWorking: 'Ве молиме почекајте...',
      authSyncedMsg: 'Напредокот е освежен од облак.',
    },
  };

  function getSavedLang() {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      return saved === 'mk' ? 'mk' : 'en';
    } catch {
      return 'en';
    }
  }

  let currentLang = getSavedLang();
  const courses = Array.isArray(window.RGSOFT_COURSES) ? window.RGSOFT_COURSES : [];
  const grid = document.getElementById('courses-grid');
  const filtersEl = document.getElementById('category-filters');
  const searchInput = document.getElementById('course-search');
  const emptyState = document.getElementById('empty-state');
  const clearFiltersBtn = document.getElementById('clear-filters-btn');
  const heroPrimaryCta = document.getElementById('hero-primary-cta');
  const langToggleBtn = document.getElementById('lang-toggle');

  let activeCategory = 'All';
  let searchQuery = '';

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
  }

  function localizedCourse(course) {
    const overrides = currentLang === 'mk' && course.i18n && course.i18n.mk ? course.i18n.mk : null;
    if (!overrides) return course;
    return { ...course, ...overrides };
  }

  function applyStaticTranslations() {
    document.documentElement.lang = currentLang;
    document.title = t('pageTitle');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('pageDesc'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    if (langToggleBtn) {
      langToggleBtn.querySelectorAll('.lang-opt').forEach((opt) => {
        opt.classList.toggle('active', opt.getAttribute('data-lang') === currentLang);
      });
    }
  }

  function setLanguage(lang) {
    currentLang = lang === 'mk' ? 'mk' : 'en';
    try {
      window.localStorage.setItem(LANG_KEY, currentLang);
    } catch {
      // Ignore storage errors
    }
    applyStaticTranslations();
    updateHubMetrics();
    renderCategoryFilters();
    renderCourses();
  }

  function readCourseProgress(course) {
    if (!course.storageKey || !course.stats || !course.stats.lessons) {
      return null;
    }
    try {
      const raw = window.localStorage.getItem(course.storageKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      const completed = Array.isArray(parsed.completedLessons) ? parsed.completedLessons.length : 0;
      const total = course.stats.lessons;
      const percent = Math.min(100, Math.round((completed / total) * 100));
      const passedExam = Boolean(parsed.finalExam && parsed.finalExam.passed);
      if (completed === 0 && !passedExam) return null;
      return { completed, total, percent, passedExam };
    } catch {
      return null;
    }
  }

  function updateHubMetrics() {
    const liveCourses = courses.filter((c) => c.status === 'live');
    const totalLessons = liveCourses.reduce((sum, c) => sum + ((c.stats && c.stats.lessons) || 0), 0);
    const totalLabs = liveCourses.reduce((sum, c) => sum + ((c.stats && c.stats.labs) || 0), 0);

    const liveEl = document.getElementById('metric-live-courses');
    const lessonsEl = document.getElementById('metric-total-lessons');
    const labsEl = document.getElementById('metric-total-labs');

    if (liveEl) {
      liveEl.textContent = String(liveCourses.length);
      const label = liveEl.nextElementSibling;
      if (label) {
        label.textContent = liveCourses.length === 1 ? t('metricLiveCourse') : t('metricLiveCourses');
      }
    }
    if (lessonsEl) lessonsEl.textContent = String(totalLessons);
    if (labsEl) labsEl.textContent = String(totalLabs);

    // Personalize Hero CTA if learner already started the featured course
    if (heroPrimaryCta && liveCourses.length > 0) {
      const featured = localizedCourse(liveCourses[0]);
      const prog = readCourseProgress(liveCourses[0]);
      heroPrimaryCta.setAttribute('href', featured.url);
      const span = heroPrimaryCta.querySelector('span');
      if (span) {
        if (prog && prog.passedExam) {
          span.textContent = `${t('reviewPrefix')} ${featured.title} ${t('certifiedSuffix')}`;
        } else if (prog && prog.percent > 0) {
          span.textContent = `${t('continuePrefix')} ${featured.title} (${prog.percent}%)`;
        } else {
          span.textContent = `${t('openPrefix')} ${featured.title}`;
        }
      }
    }
  }

  function getCategories() {
    const unique = new Map();
    unique.set('All', t('allCategory'));
    courses.forEach((c) => {
      if (c.category) {
        const loc = localizedCourse(c);
        unique.set(c.category, loc.category);
      }
    });
    return Array.from(unique.entries());
  }

  function renderCategoryFilters() {
    if (!filtersEl) return;
    const categories = getCategories();
    filtersEl.innerHTML = '';

    categories.forEach(([value, label]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-pill${value === activeCategory ? ' active' : ''}`;
      btn.textContent = label;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', value === activeCategory ? 'true' : 'false');
      btn.addEventListener('click', () => {
        activeCategory = value;
        renderCategoryFilters();
        renderCourses();
      });
      filtersEl.appendChild(btn);
    });
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function createCourseCard(rawCourse) {
    const course = localizedCourse(rawCourse);
    const isLive = course.status === 'live';
    const prog = isLive ? readCourseProgress(rawCourse) : null;

    const card = document.createElement('article');
    card.className = `course-card${isLive ? ' is-live' : ' is-upcoming'}`;

    const mediaHtml = course.coverImage
      ? `
        <a href="${escapeHtml(course.url)}" class="course-media" aria-label="${escapeHtml(t('openAriaPrefix'))} ${escapeHtml(course.title)}">
          <img src="${escapeHtml(course.coverImage)}" alt="${escapeHtml(course.title)} cover" loading="eager" />
          <div class="course-media-overlay"></div>
          <div class="course-badges">
            <span class="status-badge status-live">
              <span class="status-dot"></span>${escapeHtml(t('statusAvailable'))}
            </span>
            <span class="level-badge">${escapeHtml(course.level)}</span>
          </div>
        </a>
      `
      : `
        <div class="course-media upcoming-media">
          <div class="upcoming-pattern" aria-hidden="true">
            <div class="upcoming-ring"></div>
            <img src="./assets/rgsoft-logo.png" alt="" class="upcoming-logo" />
          </div>
          <div class="course-badges">
            <span class="status-badge status-soon">${escapeHtml(t('statusSoon'))}</span>
            <span class="level-badge">${escapeHtml(course.level)}</span>
          </div>
        </div>
      `;

    const statsHtml =
      isLive && course.stats
        ? `
          <div class="course-stats">
            <div class="stat-pill"><strong>${course.stats.modules}</strong> ${escapeHtml(t('statModules'))}</div>
            <div class="stat-pill"><strong>${course.stats.lessons}</strong> ${escapeHtml(t('statLessons'))}</div>
            <div class="stat-pill"><strong>${course.stats.labs}</strong> ${escapeHtml(t('statLabs'))}</div>
            <div class="stat-pill"><strong>${course.stats.examQuestions}Q</strong> ${escapeHtml(t('statExam'))}</div>
          </div>
        `
        : '';

    const progressHtml = prog
      ? `
        <div class="progress-block">
          <div class="progress-top">
            <span>${escapeHtml(prog.passedExam ? t('progressCertified') : t('progressSaved'))}</span>
            <strong>${prog.percent}% (${prog.completed}/${prog.total} ${escapeHtml(t('lessonsUnit'))})</strong>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${prog.percent}%"></div>
          </div>
        </div>
      `
      : '';

    const highlightsHtml = Array.isArray(course.highlights)
      ? `<ul class="highlights-list">${course.highlights
          .map(
            (item) => `
              <li>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>${escapeHtml(item)}</span>
              </li>
            `
          )
          .join('')}</ul>`
      : '';

    const buttonText = isLive
      ? prog && prog.percent > 0
        ? `${t('continueCourse')} (${prog.percent}%)`
        : course.ctaLabel || t('openPrefix')
      : course.ctaLabel || 'Request a Topic';

    const buttonClass = isLive ? 'btn btn-primary btn-block' : 'btn btn-secondary btn-block';

    card.innerHTML = `
      ${mediaHtml}
      <div class="course-body">
        <div class="course-category">${escapeHtml(course.category)}</div>
        <h3 class="course-title">${escapeHtml(course.title)}</h3>
        <p class="course-subtitle">${escapeHtml(course.subtitle)}</p>
        <p class="course-desc">${escapeHtml(course.description)}</p>
        ${statsHtml}
        ${highlightsHtml}
        ${progressHtml}
        <div class="course-footer">
          <a href="${escapeHtml(course.url)}" class="${buttonClass}">
            <span>${escapeHtml(buttonText)}</span>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    `;

    return card;
  }

  function renderCourses() {
    if (!grid) return;
    const q = searchQuery.trim().toLowerCase();

    const filtered = courses.filter((rawCourse) => {
      const matchesCategory = activeCategory === 'All' || rawCourse.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const loc = localizedCourse(rawCourse);
      const haystack = [
        rawCourse.title,
        rawCourse.subtitle,
        rawCourse.category,
        rawCourse.description,
        ...(rawCourse.highlights || []),
        loc.title,
        loc.subtitle,
        loc.category,
        loc.description,
        ...(loc.highlights || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    grid.innerHTML = '';

    if (filtered.length === 0) {
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;
    filtered.forEach((course) => grid.appendChild(createCourseCard(course)));
  }

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      searchQuery = event.target.value || '';
      renderCourses();
    });
  }

  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', () => {
      activeCategory = 'All';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      renderCategoryFilters();
      renderCourses();
    });
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      setLanguage(currentLang === 'en' ? 'mk' : 'en');
    });
  }

  applyStaticTranslations();
  updateHubMetrics();
  renderCategoryFilters();
  renderCourses();

  // ---- Optional Supabase Authentication & Cloud Progress Sync ----
  const sbConfig = window.RGSOFT_SUPABASE;
  const supabaseClient =
    window.supabase && sbConfig && sbConfig.url && sbConfig.publishableKey
      ? window.supabase.createClient(sbConfig.url, sbConfig.publishableKey)
      : null;

  const authTriggerBtn = document.getElementById('auth-trigger-btn');
  const authBtnLabel = document.getElementById('auth-btn-label');
  const authStatusDot = document.getElementById('auth-status-dot');
  const authModal = document.getElementById('auth-modal');
  const authModalClose = document.getElementById('auth-modal-close');
  const authSignedOutView = document.getElementById('auth-signed-out-view');
  const authSignedInView = document.getElementById('auth-signed-in-view');
  const authModalTitle = document.getElementById('auth-modal-title');
  const authTabSignIn = document.getElementById('auth-tab-signin');
  const authTabSignUp = document.getElementById('auth-tab-signup');
  const authForm = document.getElementById('auth-form');
  const authEmailInput = document.getElementById('auth-email');
  const authPasswordInput = document.getElementById('auth-password');
  const authSubmitBtn = document.getElementById('auth-submit-btn');
  const authMessage = document.getElementById('auth-message');
  const authAccountEmail = document.getElementById('auth-account-email');
  const authSyncSummary = document.getElementById('auth-sync-summary');
  const authSyncNowBtn = document.getElementById('auth-sync-now-btn');
  const authSignOutBtn = document.getElementById('auth-signout-btn');

  let authMode = 'signin';
  let currentUser = null;

  function showAuthMessage(el, text, isSuccess) {
    if (!el) return;
    if (!text) {
      el.hidden = true;
      el.textContent = '';
      return;
    }
    el.textContent = text;
    el.classList.toggle('is-success', Boolean(isSuccess));
    el.hidden = false;
  }

  function setAuthMode(mode) {
    authMode = mode === 'signup' ? 'signup' : 'signin';
    if (authTabSignIn) {
      authTabSignIn.classList.toggle('active', authMode === 'signin');
      authTabSignIn.setAttribute('aria-selected', authMode === 'signin' ? 'true' : 'false');
    }
    if (authTabSignUp) {
      authTabSignUp.classList.toggle('active', authMode === 'signup');
      authTabSignUp.setAttribute('aria-selected', authMode === 'signup' ? 'true' : 'false');
    }
    if (authModalTitle) {
      authModalTitle.textContent = t(authMode === 'signup' ? 'authTitleSignUp' : 'authTitleSignIn');
    }
    if (authSubmitBtn) {
      const span = authSubmitBtn.querySelector('span');
      if (span) span.textContent = t(authMode === 'signup' ? 'authSubmitSignUp' : 'authSubmitSignIn');
    }
    if (authPasswordInput) {
      authPasswordInput.setAttribute('autocomplete', authMode === 'signup' ? 'new-password' : 'current-password');
    }
    showAuthMessage(authMessage, '');
  }

  function updateAuthUI() {
    if (!authTriggerBtn) return;
    if (currentUser) {
      authTriggerBtn.classList.add('is-signed-in');
      if (authStatusDot) authStatusDot.hidden = false;
      const shortName = (currentUser.email || '').split('@')[0] || t('authAccountTitle');
      if (authBtnLabel) authBtnLabel.textContent = shortName.slice(0, 18);
      if (authSignedOutView) authSignedOutView.hidden = true;
      if (authSignedInView) authSignedInView.hidden = false;
      if (authAccountEmail) authAccountEmail.textContent = currentUser.email || '';
    } else {
      authTriggerBtn.classList.remove('is-signed-in');
      if (authStatusDot) authStatusDot.hidden = true;
      if (authBtnLabel) authBtnLabel.textContent = t('authSignIn');
      if (authSignedOutView) authSignedOutView.hidden = false;
      if (authSignedInView) authSignedInView.hidden = true;
    }
  }

  function openAuthModal() {
    if (!authModal) return;
    showAuthMessage(authMessage, '');
    showAuthMessage(authSyncSummary, '');
    updateAuthUI();
    authModal.hidden = false;
    if (!currentUser && authEmailInput) {
      setTimeout(() => authEmailInput.focus(), 40);
    }
  }

  function closeAuthModal() {
    if (!authModal) return;
    authModal.hidden = true;
  }

  function mergeHubProgress(localObj, remoteObj) {
    const local = localObj && typeof localObj === 'object' ? localObj : {};
    const remote = remoteObj && typeof remoteObj === 'object' ? remoteObj : {};
    const completedSet = new Set([
      ...(Array.isArray(local.completedLessons) ? local.completedLessons : []),
      ...(Array.isArray(remote.completedLessons) ? remote.completedLessons : []),
    ]);
    const bookmarkSet = new Set([
      ...(Array.isArray(local.bookmarkedLessons) ? local.bookmarkedLessons : []),
      ...(Array.isArray(remote.bookmarkedLessons) ? remote.bookmarkedLessons : []),
    ]);
    const moduleQuizzes = { ...(remote.moduleQuizzes || {}) };
    Object.entries(local.moduleQuizzes || {}).forEach(([modId, lq]) => {
      const rq = moduleQuizzes[modId];
      if (!rq || (lq.bestPercent || 0) >= (rq.bestPercent || 0)) {
        moduleQuizzes[modId] = {
          ...rq,
          ...lq,
          bestPercent: Math.max(lq.bestPercent || 0, rq ? rq.bestPercent || 0 : 0),
          passed: Boolean(lq.passed || (rq && rq.passed)),
          attempts: Math.max(lq.attempts || 0, rq ? rq.attempts || 0 : 0),
        };
      }
    });
    let finalExam = remote.finalExam || local.finalExam || null;
    if (local.finalExam && remote.finalExam) {
      if (local.finalExam.passed && !remote.finalExam.passed) finalExam = local.finalExam;
      else if (remote.finalExam.passed && !local.finalExam.passed) finalExam = remote.finalExam;
      else if ((local.finalExam.percent || 0) > (remote.finalExam.percent || 0)) finalExam = local.finalExam;
    }
    const hasVocabLocal =
      (Array.isArray(local.starredVocab) && local.starredVocab.length > 0) ||
      (Array.isArray(local.masteredVocab) && local.masteredVocab.length > 0) ||
      Boolean(local.vocabStats && typeof local.vocabStats === 'object' && Object.keys(local.vocabStats).length > 0);
    const hasVocabRemote =
      (Array.isArray(remote.starredVocab) && remote.starredVocab.length > 0) ||
      (Array.isArray(remote.masteredVocab) && remote.masteredVocab.length > 0) ||
      Boolean(remote.vocabStats && typeof remote.vocabStats === 'object' && Object.keys(remote.vocabStats).length > 0);

    const extraVocabFields = {};
    if (hasVocabLocal || hasVocabRemote) {
      extraVocabFields.starredVocab = Array.from(
        new Set([
          ...(Array.isArray(remote.starredVocab) ? remote.starredVocab : []),
          ...(Array.isArray(local.starredVocab) ? local.starredVocab : []),
        ])
      );
      extraVocabFields.masteredVocab = Array.from(
        new Set([
          ...(Array.isArray(remote.masteredVocab) ? remote.masteredVocab : []),
          ...(Array.isArray(local.masteredVocab) ? local.masteredVocab : []),
        ])
      );
      const mergedStats = { ...(remote.vocabStats && typeof remote.vocabStats === 'object' ? remote.vocabStats : {}) };
      const localStats = local.vocabStats && typeof local.vocabStats === 'object' ? local.vocabStats : {};
      Object.entries(localStats).forEach(([vocabId, ls]) => {
        const rs = mergedStats[vocabId];
        if (!rs || String(ls && ls.lastSeen || '') >= String(rs && rs.lastSeen || '')) {
          mergedStats[vocabId] = ls;
        }
      });
      extraVocabFields.vocabStats = mergedStats;
    }

    return {
      ...remote,
      ...local,
      studentName: local.studentName || remote.studentName || '',
      completedLessons: Array.from(completedSet),
      bookmarkedLessons: Array.from(bookmarkSet),
      moduleQuizzes,
      notes: { ...(remote.notes || {}), ...(local.notes || {}) },
      finalExam,
      ...extraVocabFields,
    };
  }

  async function syncHubProgressFromCloud() {
    if (!supabaseClient || !currentUser) return false;
    const { data, error } = await supabaseClient
      .from('course_progress')
      .select('course_id, progress')
      .eq('user_id', currentUser.id);
    if (error || !Array.isArray(data)) return false;

    const remoteMap = new Map(data.map((row) => [row.course_id, row.progress]));

    for (const course of courses) {
      if (course.status !== 'live' || !course.storageKey) continue;
      const remoteProg = remoteMap.get(course.id);
      let localProg = null;
      try {
        const raw = window.localStorage.getItem(course.storageKey);
        if (raw) localProg = JSON.parse(raw);
      } catch {
        localProg = null;
      }

      if (remoteProg) {
        const merged = mergeHubProgress(localProg, remoteProg);
        try {
          window.localStorage.setItem(course.storageKey, JSON.stringify(merged));
        } catch {
          // Ignore storage quota errors
        }
      } else if (
        localProg &&
        ((Array.isArray(localProg.completedLessons) && localProg.completedLessons.length > 0) ||
          (Array.isArray(localProg.bookmarkedLessons) && localProg.bookmarkedLessons.length > 0) ||
          (localProg.moduleQuizzes && Object.keys(localProg.moduleQuizzes).length > 0) ||
          (localProg.notes && Object.values(localProg.notes).some((n) => String(n || '').trim().length > 0)) ||
          (Array.isArray(localProg.starredVocab) && localProg.starredVocab.length > 0) ||
          (Array.isArray(localProg.masteredVocab) && localProg.masteredVocab.length > 0) ||
          (localProg.vocabStats && Object.keys(localProg.vocabStats).length > 0) ||
          localProg.finalExam)
      ) {
        await supabaseClient.from('course_progress').upsert({
          user_id: currentUser.id,
          course_id: course.id,
          progress: localProg,
        });
      }
    }

    updateHubMetrics();
    renderCourses();
    return true;
  }

  if (supabaseClient) {
    if (authTriggerBtn) authTriggerBtn.addEventListener('click', openAuthModal);
    if (authModalClose) authModalClose.addEventListener('click', closeAuthModal);
    if (authModal) {
      authModal.addEventListener('click', (e) => {
        if (e.target === authModal) closeAuthModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && authModal && !authModal.hidden) closeAuthModal();
    });
    if (authTabSignIn) authTabSignIn.addEventListener('click', () => setAuthMode('signin'));
    if (authTabSignUp) authTabSignUp.addEventListener('click', () => setAuthMode('signup'));

    if (authForm) {
      authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = (authEmailInput && authEmailInput.value.trim()) || '';
        const password = (authPasswordInput && authPasswordInput.value) || '';
        if (!email || password.length < 6) {
          showAuthMessage(authMessage, 'Please enter a valid email and a password of at least 6 characters.', false);
          return;
        }
        if (authSubmitBtn) authSubmitBtn.disabled = true;
        showAuthMessage(authMessage, t('authWorking'), true);
        try {
          if (authMode === 'signup') {
            const { data, error } = await supabaseClient.auth.signUp({
              email,
              password,
              options: {
                emailRedirectTo: `${window.location.origin}${window.location.pathname}`,
              },
            });
            if (error) throw error;
            if (!data.session) {
              showAuthMessage(authMessage, t('authCheckEmail'), true);
            } else {
              currentUser = data.session.user;
              updateAuthUI();
              await syncHubProgressFromCloud();
              closeAuthModal();
            }
          } else {
            const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
            if (error) throw error;
            currentUser = data.user;
            updateAuthUI();
            await syncHubProgressFromCloud();
            closeAuthModal();
          }
        } catch (err) {
          showAuthMessage(authMessage, err && err.message ? err.message : 'Authentication failed.', false);
        } finally {
          if (authSubmitBtn) authSubmitBtn.disabled = false;
        }
      });
    }

    if (authSyncNowBtn) {
      authSyncNowBtn.addEventListener('click', async () => {
        authSyncNowBtn.disabled = true;
        const ok = await syncHubProgressFromCloud();
        authSyncNowBtn.disabled = false;
        showAuthMessage(authSyncSummary, ok ? t('authSyncedMsg') : 'Could not refresh progress.', ok);
      });
    }

    if (authSignOutBtn) {
      authSignOutBtn.addEventListener('click', async () => {
        await supabaseClient.auth.signOut();
        currentUser = null;
        updateAuthUI();
        closeAuthModal();
      });
    }

    supabaseClient.auth.getSession().then(({ data }) => {
      currentUser = data && data.session ? data.session.user : null;
      updateAuthUI();
      if (currentUser) syncHubProgressFromCloud();
    });

    supabaseClient.auth.onAuthStateChange((_event, session) => {
      currentUser = session ? session.user : null;
      updateAuthUI();
      if (currentUser) syncHubProgressFromCloud();
    });
  } else if (authTriggerBtn) {
    authTriggerBtn.hidden = true;
  }
})();
