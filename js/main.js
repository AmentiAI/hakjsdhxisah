// ============================================================
// MAIN PAGE — Course listing, search, filter
// ============================================================

let activeCategory = 'all';
let searchQuery = '';

function init() {
  renderFilterButtons();
  renderCourses();
  setupSearch();
}

function renderFilterButtons() {
  const wrap = document.getElementById('filter-buttons');
  if (!wrap) return;

  const all = document.createElement('button');
  all.className = 'filter-btn active';
  all.dataset.cat = 'all';
  all.textContent = 'All Niches';
  all.onclick = () => setCategory('all');
  wrap.appendChild(all);

  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn';
    btn.dataset.cat = cat.name;
    btn.innerHTML = `${cat.icon} ${cat.name}`;
    btn.onclick = () => setCategory(cat.name);
    wrap.appendChild(btn);
  });
}

function setCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === cat);
  });
  renderCourses();
}

function setupSearch() {
  const input = document.getElementById('search-input');
  if (!input) return;
  input.addEventListener('input', e => {
    searchQuery = e.target.value.toLowerCase().trim();
    renderCourses();
  });
}

function getFilteredCourses() {
  return FINAL_COURSES.filter(c => {
    const matchesCat = activeCategory === 'all' || c.category === activeCategory;
    const matchesSearch = !searchQuery ||
      c.title.toLowerCase().includes(searchQuery) ||
      c.category.toLowerCase().includes(searchQuery) ||
      c.commission.toLowerCase().includes(searchQuery) ||
      (c.overview || '').toLowerCase().includes(searchQuery);
    return matchesCat && matchesSearch;
  });
}

function renderCourses() {
  const container = document.getElementById('courses-container');
  if (!container) return;
  container.innerHTML = '';

  const filtered = getFilteredCourses();

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <div class="big">🔍</div>
        <h3>No courses found</h3>
        <p>Try a different search term or category filter.</p>
      </div>`;
    return;
  }

  // Group by category
  const byCat = {};
  filtered.forEach(c => {
    if (!byCat[c.category]) byCat[c.category] = [];
    byCat[c.category].push(c);
  });

  // Render each category
  CATEGORIES.forEach(catDef => {
    const courses = byCat[catDef.name];
    if (!courses || courses.length === 0) return;

    const section = document.createElement('div');
    section.className = 'section';

    section.innerHTML = `
      <div class="section-header">
        <div class="section-icon" style="background: ${catDef.color}22; color: ${catDef.color};">
          ${catDef.icon}
        </div>
        <h2>${catDef.name}</h2>
        <span class="section-count">${courses.length} course${courses.length !== 1 ? 's' : ''}</span>
      </div>
      <div class="course-grid" id="grid-${catDef.name.replace(/\s+/g, '-')}"></div>
    `;

    container.appendChild(section);

    const grid = section.querySelector('.course-grid');
    courses.forEach(course => {
      grid.appendChild(createCourseCard(course));
    });
  });
}

function createCourseCard(course) {
  const a = document.createElement('a');
  a.className = 'course-card';
  a.href = `course.html?id=${course.id}`;

  const tierClass = course.tier === 'S' ? 'tier-s' : course.tier === 'A' ? 'tier-a' : 'tier-b';
  const tierLabel = course.tier === 'S' ? '🏆 S-Tier' : course.tier === 'A' ? '⭐ A-Tier' : '✓ B-Tier';

  a.innerHTML = `
    <span class="tier-badge ${tierClass}">${tierLabel}</span>
    <div class="card-rank">#${course.rank} of 100</div>
    <div class="card-title">${course.title}</div>
    <div class="card-commission">💰 ${course.commission}</div>
    <div class="card-value">${course.valueDriver}</div>
    <div class="card-arrow">View Course →</div>
  `;

  return a;
}

// Stats for hero
function renderStats() {
  const statsEl = document.getElementById('hero-stats');
  if (!statsEl) return;
  const sTier = FINAL_COURSES.filter(c => c.tier === 'S').length;
  const aTier = FINAL_COURSES.filter(c => c.tier === 'A').length;
  statsEl.innerHTML = `
    <div class="hero-stat">
      <div class="num">${FINAL_COURSES.length}</div>
      <div class="label">Total Courses</div>
    </div>
    <div class="hero-stat">
      <div class="num">${sTier}</div>
      <div class="label">S-Tier Niches</div>
    </div>
    <div class="hero-stat">
      <div class="num">${CATEGORIES.length}</div>
      <div class="label">Categories</div>
    </div>
    <div class="hero-stat">
      <div class="num">$0</div>
      <div class="label">Cost to Start</div>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  renderStats();
  init();
});
