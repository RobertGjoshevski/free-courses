(function () {
  const courses = Array.isArray(window.RGSOFT_COURSES) ? window.RGSOFT_COURSES : [];
  const grid = document.getElementById('courses-grid');
  const filtersEl = document.getElementById('category-filters');
  const searchInput = document.getElementById('course-search');
  const emptyState = document.getElementById('empty-state');
  const clearFiltersBtn = document.getElementById('clear-filters-btn');
  const heroPrimaryCta = document.getElementById('hero-primary-cta');

  let activeCategory = 'All';
  let searchQuery = '';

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
      if (label) label.textContent = liveCourses.length === 1 ? 'Live Course' : 'Live Courses';
    }
    if (lessonsEl) lessonsEl.textContent = String(totalLessons);
    if (labsEl) labsEl.textContent = String(totalLabs);

    // Personalize Hero CTA if learner already started the featured course
    if (heroPrimaryCta && liveCourses.length > 0) {
      const featured = liveCourses[0];
      const prog = readCourseProgress(featured);
      heroPrimaryCta.setAttribute('href', featured.url);
      const span = heroPrimaryCta.querySelector('span');
      if (span) {
        if (prog && prog.passedExam) {
          span.textContent = `Review ${featured.title} (Certified)`;
        } else if (prog && prog.percent > 0) {
          span.textContent = `Continue ${featured.title} (${prog.percent}%)`;
        } else {
          span.textContent = `Open ${featured.title}`;
        }
      }
    }
  }

  function getCategories() {
    const unique = new Set(['All']);
    courses.forEach((c) => {
      if (c.category) unique.add(c.category);
    });
    return Array.from(unique);
  }

  function renderCategoryFilters() {
    if (!filtersEl) return;
    const categories = getCategories();
    filtersEl.innerHTML = '';

    categories.forEach((category) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-pill${category === activeCategory ? ' active' : ''}`;
      btn.textContent = category;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', category === activeCategory ? 'true' : 'false');
      btn.addEventListener('click', () => {
        activeCategory = category;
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

  function createCourseCard(course) {
    const isLive = course.status === 'live';
    const prog = isLive ? readCourseProgress(course) : null;

    const card = document.createElement('article');
    card.className = `course-card${isLive ? ' is-live' : ' is-upcoming'}`;

    const mediaHtml = course.coverImage
      ? `
        <a href="${escapeHtml(course.url)}" class="course-media" aria-label="Open ${escapeHtml(course.title)}">
          <img src="${escapeHtml(course.coverImage)}" alt="${escapeHtml(course.title)} cover" loading="eager" />
          <div class="course-media-overlay"></div>
          <div class="course-badges">
            <span class="status-badge status-live">
              <span class="status-dot"></span>Available Now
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
            <span class="status-badge status-soon">Coming Soon</span>
            <span class="level-badge">${escapeHtml(course.level)}</span>
          </div>
        </div>
      `;

    const statsHtml =
      isLive && course.stats
        ? `
          <div class="course-stats">
            <div class="stat-pill"><strong>${course.stats.modules}</strong> Modules</div>
            <div class="stat-pill"><strong>${course.stats.lessons}</strong> Lessons</div>
            <div class="stat-pill"><strong>${course.stats.labs}</strong> Simulators</div>
            <div class="stat-pill"><strong>${course.stats.examQuestions}Q</strong> Exam</div>
          </div>
        `
        : '';

    const progressHtml = prog
      ? `
        <div class="progress-block">
          <div class="progress-top">
            <span>${prog.passedExam ? 'Certified · Course Completed' : 'Your Saved Progress'}</span>
            <strong>${prog.percent}% (${prog.completed}/${prog.total} lessons)</strong>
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
        ? `Continue Course (${prog.percent}%)`
        : course.ctaLabel || 'Open Course'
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

    const filtered = courses.filter((course) => {
      const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        course.title,
        course.subtitle,
        course.category,
        course.description,
        ...(course.highlights || []),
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

  updateHubMetrics();
  renderCategoryFilters();
  renderCourses();
})();
