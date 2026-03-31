import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import Nav from '../components/Nav.jsx'
import { FINAL_COURSES, CATEGORIES } from '../../js/data.js'

const TIER_CLASS = { S: 'tier-s', A: 'tier-a', B: 'tier-b' }
const TIER_LABEL = { S: '🏆 S-Tier', A: '⭐ A-Tier', B: '✓ B-Tier' }

function CourseCard({ course }) {
  return (
    <Link className="course-card" to={`/course/${course.id}`}>
      <span className={`tier-badge ${TIER_CLASS[course.tier]}`}>{TIER_LABEL[course.tier]}</span>
      <div className="card-rank">#{course.rank} of 100</div>
      <div className="card-title">{course.title}</div>
      <div className="card-commission">💰 {course.commission}</div>
      <div className="card-value">{course.valueDriver}</div>
      <div className="card-arrow">View Course →</div>
    </Link>
  )
}

export default function Home() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const sTier = FINAL_COURSES.filter(c => c.tier === 'S').length

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim()
    return FINAL_COURSES.filter(c => {
      const matchCat = activeCategory === 'all' || c.category === activeCategory
      const matchSearch = !q ||
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.commission.toLowerCase().includes(q) ||
        (c.overview || '').toLowerCase().includes(q)
      return matchCat && matchSearch
    })
  }, [search, activeCategory])

  const byCat = useMemo(() => {
    const map = {}
    filtered.forEach(c => {
      if (!map[c.category]) map[c.category] = []
      map[c.category].push(c)
    })
    return map
  }, [filtered])

  return (
    <>
      <Nav />

      {/* Hero */}
      <section className="hero">
        <div className="hero-badge">🏆 Complete Affiliate Mastery Library</div>
        <h1>100 High-Paying<br />Affiliate Niches</h1>
        <p>In-depth courses for every niche — from $200 CPA forex to $5,000 second passport commissions.<br />Add your videos, follow the strategies, build passive income.</p>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="num">{FINAL_COURSES.length}</div>
            <div className="label">Total Courses</div>
          </div>
          <div className="hero-stat">
            <div className="num">{sTier}</div>
            <div className="label">S-Tier Niches</div>
          </div>
          <div className="hero-stat">
            <div className="num">{CATEGORIES.length}</div>
            <div className="label">Categories</div>
          </div>
          <div className="hero-stat">
            <div className="num">$0</div>
            <div className="label">Cost to Start</div>
          </div>
        </div>
      </section>

      {/* Search */}
      <div className="controls" id="courses">
        <div className="search-wrap">
          <span className="icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search niches, commissions, categories..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            autoComplete="off"
          />
        </div>
      </div>

      {/* Category Filters */}
      <div className="controls" style={{ paddingTop: 0 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          <button
            className={`filter-btn${activeCategory === 'all' ? ' active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >All Niches</button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.name}
              className={`filter-btn${activeCategory === cat.name ? ' active' : ''}`}
              onClick={() => setActiveCategory(cat.name)}
            >{cat.icon} {cat.name}</button>
          ))}
        </div>
      </div>

      {/* Course Grid */}
      <div id="courses-container">
        {filtered.length === 0 ? (
          <div className="no-results">
            <div className="big">🔍</div>
            <h3>No courses found</h3>
            <p>Try a different search term or filter.</p>
          </div>
        ) : (
          CATEGORIES
            .filter(cat => byCat[cat.name]?.length)
            .map(cat => (
              <div className="section" key={cat.name}>
                <div className="section-header">
                  <div className="section-icon" style={{ background: cat.color + '22', color: cat.color }}>
                    {cat.icon}
                  </div>
                  <h2>{cat.name}</h2>
                  <span className="section-count">{byCat[cat.name].length} course{byCat[cat.name].length !== 1 ? 's' : ''}</span>
                </div>
                <div className="course-grid">
                  {byCat[cat.name].map(course => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              </div>
            ))
        )}
      </div>

      <footer className="footer">
        <p>Affiliate Mastery — 100 High-Paying Niches &nbsp;·&nbsp; Click any course to add your video &nbsp;·&nbsp; Built for affiliate marketers</p>
      </footer>
    </>
  )
}
