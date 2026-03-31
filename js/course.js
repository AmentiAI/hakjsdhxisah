// ============================================================
// COURSE PAGE — Individual course rendering
// ============================================================

function getCourseId() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
}

function getCourse(id) {
  return FINAL_COURSES.find(c => c.id === id);
}

function getPrevNext(course) {
  const idx = FINAL_COURSES.indexOf(course);
  const prev = idx > 0 ? FINAL_COURSES[idx - 1] : null;
  const next = idx < FINAL_COURSES.length - 1 ? FINAL_COURSES[idx + 1] : null;
  return { prev, next };
}

function renderCourse(course) {
  if (!course) {
    document.body.innerHTML = `
      <nav class="nav">
        <a class="nav-brand" href="index.html">
          <div class="logo-icon">💰</div> Affiliate Mastery
        </a>
      </nav>
      <div class="course-page" style="text-align:center; padding: 5rem 2rem;">
        <h1 style="font-size:3rem">404</h1>
        <p>Course not found.</p>
        <a href="index.html" class="nav-cta" style="display:inline-block; margin-top:1rem;">← Back to Courses</a>
      </div>`;
    return;
  }

  document.title = `${course.title} — Affiliate Mastery`;

  const { prev, next } = getPrevNext(course);
  const tierClass = course.tier === 'S' ? 'tier-s' : course.tier === 'A' ? 'tier-a' : 'tier-b';
  const tierLabel = course.tier === 'S' ? '🏆 S-Tier' : course.tier === 'A' ? '⭐ A-Tier' : '✓ B-Tier';

  // Build modules HTML
  let modulesHTML = '';
  if (course.modules && course.modules.length) {
    course.modules.forEach((mod, mi) => {
      let lessonsHTML = '';
      if (mod.lessons) {
        mod.lessons.forEach((lesson, li) => {
          lessonsHTML += `
            <div class="lesson">
              <div class="lesson-header">
                <span class="lesson-icon">▶</span>
                <span class="lesson-title">Lesson ${li + 1}: ${lesson.title}</span>
              </div>
              <div class="lesson-content">
                <p>${lesson.content}</p>
              </div>
            </div>`;
        });
      }

      modulesHTML += `
        <div class="module" id="module-${mi}">
          <div class="module-header" onclick="toggleModule(${mi})">
            <div class="module-num">${mi + 1}</div>
            <div class="module-title">${mod.title}</div>
            <div class="module-meta">${mod.lessons ? mod.lessons.length : 0} lessons</div>
            <div class="module-chevron">▼</div>
          </div>
          <div class="module-body">
            ${lessonsHTML}
          </div>
        </div>`;
    });
  }

  // Build getting started steps
  let stepsHTML = '';
  if (course.gettingStarted && course.gettingStarted.length) {
    course.gettingStarted.forEach((step, i) => {
      stepsHTML += `
        <div class="step">
          <div class="step-num">${i + 1}</div>
          <div class="step-content">
            <strong>${step.title}</strong>
            <p>${step.desc}</p>
          </div>
        </div>`;
    });
  }

  // Build pro tips
  let tipsHTML = '';
  if (course.proTips && course.proTips.length) {
    tipsHTML = course.proTips.map(t => `<li>${t}</li>`).join('');
  }

  // Nav between courses
  let prevHTML = prev ? `
    <a class="course-nav-btn" href="course.html?id=${prev.id}">
      <div class="dir">← Previous</div>
      <div class="ctitle">${prev.title}</div>
    </a>` : '<div></div>';

  let nextHTML = next ? `
    <a class="course-nav-btn next" href="course.html?id=${next.id}">
      <div class="dir">Next →</div>
      <div class="ctitle">${next.title}</div>
    </a>` : '<div></div>';

  const page = document.getElementById('course-page');
  page.innerHTML = `
    <div class="course-breadcrumb">
      <a href="index.html">← All Courses</a>
      <span>/</span>
      <span>${course.category}</span>
      <span>/</span>
      <span>${course.title}</span>
    </div>

    <div class="course-hero">
      <div class="course-category-tag">${course.categoryIcon || ''} ${course.category}</div>
      <h1>${course.title}</h1>
      <div class="course-meta-row">
        <div class="meta-pill meta-commission">💰 ${course.commission}</div>
        <div class="meta-pill meta-value">⚡ ${course.valueDriver}</div>
        <div class="meta-pill meta-rank">#${course.rank} of 100 &nbsp;<span class="tier-badge ${tierClass}" style="position:static;">${tierLabel}</span></div>
      </div>
      <p class="course-overview">${course.overview}</p>
    </div>

    <!-- Video Section -->
    <div class="video-section">
      <h2 class="content-section" style="margin-bottom:1rem;">
        <span>🎬</span> Course Video
      </h2>
      <div class="video-placeholder" id="video-placeholder-${course.id}" onclick="expandVideo(this, '${course.id}')">
        <div class="play-icon">▶</div>
        <p><strong>Add Your Video Here</strong></p>
        <p class="vid-label">Click to add a YouTube or Vimeo embed URL for this course</p>
      </div>
    </div>

    <!-- Info Cards -->
    <div class="info-grid">
      <div class="info-card">
        <div class="ic-label">Commission Range</div>
        <div class="ic-value green">${course.commission}</div>
      </div>
      <div class="info-card">
        <div class="ic-label">Value Driver</div>
        <div class="ic-value purple">${course.valueDriver}</div>
      </div>
      <div class="info-card">
        <div class="ic-label">Target Audience</div>
        <div class="ic-value">${course.targetAudience || 'Content creators & affiliate marketers'}</div>
      </div>
      <div class="info-card">
        <div class="ic-label">Niche Tier</div>
        <div class="ic-value gold">${tierLabel}</div>
      </div>
    </div>

    <!-- Course Modules -->
    <div class="content-section">
      <h2>
        <span class="section-num">📚</span>
        Course Modules
      </h2>
      ${modulesHTML || '<p style="color:var(--muted)">Content coming soon.</p>'}
    </div>

    <!-- Getting Started -->
    <div class="content-section">
      <h2>
        <span class="section-num">🚀</span>
        Getting Started
      </h2>
      <div class="steps">
        ${stepsHTML || '<p style="color:var(--muted)">Steps coming soon.</p>'}
      </div>
    </div>

    <!-- Pro Tips -->
    <div class="content-section">
      <h2>
        <span class="section-num">⚡</span>
        Pro Tips
      </h2>
      <div class="pro-tips">
        <h3>⚡ Expert Insights</h3>
        <ul>${tipsHTML}</ul>
      </div>
    </div>

    <!-- Course Navigation -->
    <div class="course-nav">
      ${prevHTML}
      ${nextHTML}
    </div>
  `;

  // Auto-open first module
  setTimeout(() => {
    const firstMod = document.getElementById('module-0');
    if (firstMod) firstMod.classList.add('open');
  }, 100);
}

function toggleModule(idx) {
  const mod = document.getElementById(`module-${idx}`);
  if (mod) mod.classList.toggle('open');
}

function expandVideo(el, courseId) {
  const url = prompt(
    `Paste a YouTube URL for the "${courseId}" course.\n\nExample: https://www.youtube.com/watch?v=VIDEO_ID\n\nLeave blank to cancel.`
  );
  if (!url || !url.trim()) return;

  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  const viMatch = url.match(/vimeo\.com\/(\d+)/);

  let embedSrc = '';
  if (ytMatch) {
    embedSrc = `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1`;
  } else if (viMatch) {
    embedSrc = `https://player.vimeo.com/video/${viMatch[1]}?autoplay=1`;
  } else {
    alert('Could not parse URL. Please use a YouTube or Vimeo URL.');
    return;
  }

  const wrapper = el.parentElement;
  wrapper.innerHTML = `
    <div class="video-embed">
      <iframe src="${embedSrc}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
    </div>`;

  // Save to localStorage for persistence
  const saved = JSON.parse(localStorage.getItem('courseVideos') || '{}');
  saved[courseId] = url;
  localStorage.setItem('courseVideos', JSON.stringify(saved));
}

function loadSavedVideo(courseId) {
  const saved = JSON.parse(localStorage.getItem('courseVideos') || '{}');
  const url = saved[courseId];
  if (!url) return;

  const placeholder = document.getElementById(`video-placeholder-${courseId}`);
  if (!placeholder) return;

  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  const viMatch = url.match(/vimeo\.com\/(\d+)/);

  let embedSrc = '';
  if (ytMatch) embedSrc = `https://www.youtube.com/embed/${ytMatch[1]}`;
  else if (viMatch) embedSrc = `https://player.vimeo.com/video/${viMatch[1]}`;

  if (embedSrc) {
    placeholder.parentElement.innerHTML = `
      <div class="video-embed">
        <iframe src="${embedSrc}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
      </div>`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const id = getCourseId();
  const course = getCourse(id);
  renderCourse(course);
  if (course) loadSavedVideo(course.id);
});
