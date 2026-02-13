(function () {
  'use strict';

  const LESSONS = window.LESSONS || {};
  const LEVELS = ['a1', 'a2', 'b1', 'b2'];
  const TOTAL_SECTIONS = 7;
  const THEME_KEY = 'english-manual-theme';
  const LEVEL_KEY = 'english-manual-level';

  let currentLevel = localStorage.getItem(LEVEL_KEY) || 'a1';
  let currentLessonIndex = 0;
  let currentSection = 0;

  const levelTag = document.querySelector('.level-tag');
  const lessonHeading = document.querySelector('.lesson-heading');
  const lessonNav = document.querySelector('.lesson-nav');
  const sectionNav = document.querySelector('.section-nav');
  const sectionsContainer = document.querySelector('.sections');
  const contentHeader = document.querySelector('.content-header');
  const prevBtn = document.querySelector('.pagination-btn.prev');
  const nextBtn = document.querySelector('.pagination-btn.next');
  const currentLabel = document.querySelector('.current-section');

  function getTheme() {
    return localStorage.getItem(THEME_KEY) || 'dark';
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.querySelector('.theme-switcher');
    if (btn) {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute('title', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
  }

  document.documentElement.setAttribute('data-theme', getTheme());
  setTheme(getTheme());
  document.querySelector('.theme-switcher')?.addEventListener('click', function () {
    setTheme(getTheme() === 'dark' ? 'light' : 'dark');
  });

  function getLessonsForLevel(level) {
    return LESSONS[level] || [];
  }

  function renderLevelBadges() {
    const container = document.querySelector('.level-badges');
    if (!container) return;
    container.innerHTML = LEVELS.map(function (level) {
      const label = level.toUpperCase();
      const active = level === currentLevel ? ' active' : '';
      return '<span class="level-badge level-' + level + active + '" data-level="' + level + '">' + label + '</span>';
    }).join('');
    container.querySelectorAll('.level-badge').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const level = btn.getAttribute('data-level');
        if (level && LESSONS[level]) {
          currentLevel = level;
          currentLessonIndex = 0;
          localStorage.setItem(LEVEL_KEY, level);
          document.querySelectorAll('.level-badge').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          renderLessonList();
          renderLessonContent();
          goToSection(0);
        }
      });
    });
  }

  function renderLessonList() {
    const lessons = getLessonsForLevel(currentLevel);
    if (!lessonNav) return;
    const navLabel = lessonNav.querySelector('.nav-label');
    lessonNav.innerHTML = (navLabel ? navLabel.outerHTML : '') + '<div class="lesson-list"></div>';
    const listEl = lessonNav.querySelector('.lesson-list');
    lessons.forEach(function (lesson, index) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lesson-item' + (index === currentLessonIndex ? ' active' : '');
      btn.setAttribute('data-lesson-index', String(index));
      btn.innerHTML = '<span class="lesson-num">' + (index + 1) + '</span><span class="lesson-title">' + escapeHtml(lesson.title) + '</span>';
      btn.addEventListener('click', function () {
        currentLessonIndex = index;
        lessonNav.querySelectorAll('.lesson-item').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        renderLessonContent();
        goToSection(0);
        btn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
      listEl.appendChild(btn);
    });
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function renderLessonContent() {
    const lessons = getLessonsForLevel(currentLevel);
    const lesson = lessons[currentLessonIndex];
    if (!lesson || !levelTag || !lessonHeading || !sectionsContainer) return;

    const levelLabel = currentLevel.toUpperCase();
    levelTag.textContent = levelLabel;
    levelTag.className = 'level-tag level-' + currentLevel;
    lessonHeading.textContent = 'Lesson ' + (currentLessonIndex + 1) + '. ' + lesson.title;

    sectionsContainer.innerHTML = buildSectionPanels(lesson);
    goToSection(currentSection);
  }

  function buildSectionPanels(lesson) {
    const read = lesson.read || {};
    const speaking = lesson.speaking || {};
    const listen = lesson.listen || {};
    const gr = lesson.grammarRule || {};
    const ge = lesson.grammarExercises || {};
    const writing = lesson.writing || {};
    const homework = lesson.homework || {};

    let html = '';

    html += '<section class="panel active" data-section="0"><h3 class="panel-title">Read and answer the questions</h3>';
    html += '<div class="reading-block"><h4>' + escapeHtml(read.title || '') + '</h4><p>' + escapeHtml(read.text || '') + '</p></div>';
    html += '<div class="questions-block"><h4>Questions</h4><ul class="questions-list">';
    (read.questions || []).forEach(function (q) { html += '<li>' + escapeHtml(q) + '</li>'; });
    html += '</ul><div class="answer-inputs">';
    (read.questions || []).forEach(function () { html += '<label><input type="text" placeholder="Your answer..." /></label>'; });
    html += '</div></div></section>';

    html += '<section class="panel" data-section="1"><h3 class="panel-title">Speaking task</h3>';
    html += '<p class="panel-desc">' + escapeHtml(speaking.description || '') + '</p>';
    html += '<div class="task-card"><div class="audio-placeholder"><span>🔊</span><p>' + escapeHtml(speaking.audioLabel || '') + '</p></div>';
    html += '<div class="record-placeholder"><span>🎤</span><p>' + escapeHtml(speaking.recordLabel || '') + '</p></div></div></section>';

    html += '<section class="panel" data-section="2"><h3 class="panel-title">Listen to and do tasks</h3>';
    html += '<p class="panel-desc">' + escapeHtml(listen.description || '') + '</p>';
    html += '<div class="task-card"><div class="audio-placeholder"><span>🔊</span><p>' + escapeHtml(listen.audioLabel || '') + '</p></div>';
    html += '<ol class="task-list">';
    (listen.tasks || []).forEach(function (t) { html += '<li>' + escapeHtml(t) + '</li>'; });
    html += '</ol></div></section>';

    html += '<section class="panel" data-section="3"><h3 class="panel-title">Grammar Rule</h3>';
    html += '<div class="grammar-rule-block"><h4>' + escapeHtml(gr.title || '') + '</h4>';
    (gr.lines || []).forEach(function (line) { html += '<p>' + escapeHtml(line) + '</p>'; });
    if (gr.example) html += '<p class="example">Example: <em>' + escapeHtml(gr.example) + '</em></p>';
    html += '</div></section>';

    html += '<section class="panel" data-section="4"><h3 class="panel-title">Grammar exercises</h3>';
    html += '<p class="panel-desc">' + escapeHtml(ge.description || '') + '</p><ol class="exercise-list">';
    (ge.exercises || []).forEach(function (ex) {
      html += '<li>' + escapeHtml(ex.sentence) + ' <input type="text" placeholder="' + escapeHtml(ex.placeholder || '') + '" class="gap-fill" /></li>';
    });
    html += '</ol></section>';

    html += '<section class="panel" data-section="5"><h3 class="panel-title">Writing task</h3>';
    html += '<p class="panel-desc">' + escapeHtml(writing.description || '') + '</p>';
    html += '<textarea class="writing-area" rows="6" placeholder="' + escapeHtml(writing.placeholder || '') + '"></textarea></section>';

    html += '<section class="panel" data-section="6"><h3 class="panel-title">Homework</h3>';
    html += '<p class="panel-desc">' + escapeHtml(homework.description || '') + '</p><ul class="homework-list">';
    (homework.items || []).forEach(function (item) { html += '<li>' + escapeHtml(item) + '</li>'; });
    html += '</ul></section>';

    return html;
  }

  function goToSection(index) {
    if (index < 0 || index >= TOTAL_SECTIONS) return;
    currentSection = index;

    const panels = sectionsContainer.querySelectorAll('.panel');
    const sectionItems = sectionNav.querySelectorAll('.section-item');
    panels.forEach(function (panel, i) {
      panel.classList.toggle('active', i === index);
    });
    sectionItems.forEach(function (item, i) {
      item.classList.toggle('active', i === index);
      item.setAttribute('aria-current', i === index ? 'page' : null);
    });

    if (currentLabel) currentLabel.textContent = index + 1;
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === TOTAL_SECTIONS - 1;
  }

  sectionNav.querySelectorAll('.section-item').forEach(function (item, index) {
    item.addEventListener('click', function () { goToSection(index); });
  });

  if (prevBtn) prevBtn.addEventListener('click', function () { goToSection(currentSection - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { goToSection(currentSection + 1); });

  renderLevelBadges();
  renderLessonList();
  renderLessonContent();
  goToSection(0);
})();
