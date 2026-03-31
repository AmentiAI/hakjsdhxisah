import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Nav from '../components/Nav.jsx'
import { getCourse, getPrevNext } from '../../js/data.js'

const TIER_CLASS = { S: 'tier-s', A: 'tier-a', B: 'tier-b' }
const TIER_LABEL = { S: '🏆 S-Tier', A: '⭐ A-Tier', B: '✓ B-Tier' }

function VideoSection({ courseId }) {
  const [embedSrc, setEmbedSrc] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('courseVideos') || '{}')
    return saved[courseId] ? parseUrl(saved[courseId]) : null
  })

  function parseUrl(url) {
    const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/)
    const vi = url.match(/vimeo\.com\/(\d+)/)
    if (yt) return `https://www.youtube.com/embed/${yt[1]}`
    if (vi) return `https://player.vimeo.com/video/${vi[1]}`
    return null
  }

  function handleClick() {
    const url = window.prompt(
      'Paste a YouTube or Vimeo URL for this course:\n\nExample: https://www.youtube.com/watch?v=VIDEO_ID'
    )
    if (!url?.trim()) return
    const src = parseUrl(url.trim())
    if (!src) { alert('Could not parse URL. Use a YouTube or Vimeo link.'); return }
    const saved = JSON.parse(localStorage.getItem('courseVideos') || '{}')
    saved[courseId] = url.trim()
    localStorage.setItem('courseVideos', JSON.stringify(saved))
    setEmbedSrc(src)
  }

  function handleRemove() {
    const saved = JSON.parse(localStorage.getItem('courseVideos') || '{}')
    delete saved[courseId]
    localStorage.setItem('courseVideos', JSON.stringify(saved))
    setEmbedSrc(null)
  }

  return (
    <div className="video-section">
      <h2 style={{ marginBottom: '1rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
        🎬 Course Video
      </h2>
      {embedSrc ? (
        <div>
          <div className="video-embed">
            <iframe src={embedSrc} frameBorder="0" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen title="Course video" />
          </div>
          <button
            onClick={handleRemove}
            style={{ marginTop: '0.75rem', background: 'none', border: '1px solid var(--border)', color: 'var(--muted)', padding: '6px 14px', borderRadius: 6, cursor: 'pointer', fontSize: '0.8rem' }}
          >✕ Remove video</button>
        </div>
      ) : (
        <div className="video-placeholder" onClick={handleClick}>
          <div className="play-icon">▶</div>
          <p><strong>Add Your Video Here</strong></p>
          <p className="vid-label">Click to paste a YouTube or Vimeo URL for this course</p>
        </div>
      )}
    </div>
  )
}

function Module({ mod, index, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className={`module${open ? ' open' : ''}`}>
      <div className="module-header" onClick={() => setOpen(o => !o)}>
        <div className="module-num">{index + 1}</div>
        <div className="module-title">{mod.title}</div>
        <div className="module-meta">{mod.lessons?.length || 0} lessons</div>
        <div className="module-chevron">▼</div>
      </div>
      {open && (
        <div className="module-body">
          {mod.lessons?.map((lesson, li) => (
            <div className="lesson" key={li}>
              <div className="lesson-header">
                <span className="lesson-icon">▶</span>
                <span className="lesson-title">Lesson {li + 1}: {lesson.title}</span>
              </div>
              <div className="lesson-content">
                <p>{lesson.content}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function CoursePage() {
  const { id } = useParams()
  const course = getCourse(id)
  const { prev, next } = getPrevNext(id)

  useEffect(() => {
    if (course) document.title = `${course.title} — Affiliate Mastery`
    window.scrollTo(0, 0)
  }, [id, course])

  if (!course) {
    return (
      <>
        <Nav back />
        <div className="course-page" style={{ textAlign: 'center', padding: '5rem 2rem' }}>
          <h1 style={{ fontSize: '3rem' }}>404</h1>
          <p style={{ color: 'var(--muted)' }}>Course not found.</p>
          <Link to="/" style={{ display: 'inline-block', marginTop: '1rem', background: 'var(--accent)', color: '#fff', padding: '10px 24px', borderRadius: 20, fontWeight: 600 }}>← Back to Courses</Link>
        </div>
      </>
    )
  }

  return (
    <>
      <Nav back />
      <div className="course-page">
        {/* Breadcrumb */}
        <div className="course-breadcrumb">
          <Link to="/">← All Courses</Link>
          <span>/</span>
          <span>{course.category}</span>
          <span>/</span>
          <span>{course.title}</span>
        </div>

        {/* Hero */}
        <div className="course-hero">
          <div className="course-category-tag">{course.categoryIcon} {course.category}</div>
          <h1>{course.title}</h1>
          <div className="course-meta-row">
            <div className="meta-pill meta-commission">💰 {course.commission}</div>
            <div className="meta-pill meta-value">⚡ {course.valueDriver}</div>
            <div className="meta-pill meta-rank">
              #{course.rank} of 100 &nbsp;
              <span className={`tier-badge ${TIER_CLASS[course.tier]}`} style={{ position: 'static' }}>
                {TIER_LABEL[course.tier]}
              </span>
            </div>
          </div>
          <p className="course-overview">{course.overview}</p>
        </div>

        {/* Video */}
        <VideoSection courseId={course.id} />

        {/* Info Cards */}
        <div className="info-grid">
          <div className="info-card">
            <div className="ic-label">Commission Range</div>
            <div className="ic-value green">{course.commission}</div>
          </div>
          <div className="info-card">
            <div className="ic-label">Value Driver</div>
            <div className="ic-value purple">{course.valueDriver}</div>
          </div>
          <div className="info-card">
            <div className="ic-label">Target Audience</div>
            <div className="ic-value">{course.targetAudience || 'Content creators & affiliate marketers'}</div>
          </div>
          <div className="info-card">
            <div className="ic-label">Niche Tier</div>
            <div className="ic-value gold">{TIER_LABEL[course.tier]}</div>
          </div>
        </div>

        {/* Modules */}
        <div className="content-section">
          <h2>
            <span className="section-num">📚</span>
            Course Modules
          </h2>
          {course.modules?.length
            ? course.modules.map((mod, mi) => (
                <Module key={mi} mod={mod} index={mi} defaultOpen={mi === 0} />
              ))
            : <p style={{ color: 'var(--muted)' }}>Content coming soon.</p>
          }
        </div>

        {/* Getting Started */}
        {course.gettingStarted?.length > 0 && (
          <div className="content-section">
            <h2>
              <span className="section-num">🚀</span>
              Getting Started
            </h2>
            <div className="steps">
              {course.gettingStarted.map((step, i) => (
                <div className="step" key={i}>
                  <div className="step-num">{i + 1}</div>
                  <div className="step-content">
                    <strong>{step.title}</strong>
                    <p>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pro Tips */}
        {course.proTips?.length > 0 && (
          <div className="content-section">
            <h2>
              <span className="section-num">⚡</span>
              Pro Tips
            </h2>
            <div className="pro-tips">
              <h3>⚡ Expert Insights</h3>
              <ul>
                {course.proTips.map((tip, i) => <li key={i}>{tip}</li>)}
              </ul>
            </div>
          </div>
        )}

        {/* Prev / Next */}
        <div className="course-nav">
          {prev
            ? <Link className="course-nav-btn" to={`/course/${prev.id}`}>
                <div className="dir">← Previous</div>
                <div className="ctitle">{prev.title}</div>
              </Link>
            : <div />
          }
          {next
            ? <Link className="course-nav-btn next" to={`/course/${next.id}`}>
                <div className="dir">Next →</div>
                <div className="ctitle">{next.title}</div>
              </Link>
            : <div />
          }
        </div>
      </div>

      <footer className="footer">
        <p>Affiliate Mastery — <Link to="/">← Back to all 100 niches</Link></p>
      </footer>
    </>
  )
}
