import { Link } from 'react-router-dom'

export default function Nav({ back }) {
  return (
    <nav className="nav">
      <Link className="nav-brand" to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="logo-icon">💰</div>
        Affiliate Mastery
      </Link>
      <ul className="nav-links">
        {back
          ? <li><Link to="/">← All Courses</Link></li>
          : <>
              <li><a href="#courses">Courses</a></li>
              <li><a href="#finance">Finance</a></li>
              <li><a href="#saas">SaaS</a></li>
              <li><a href="#health">Health</a></li>
            </>
        }
      </ul>
      {!back && <Link to="/" className="nav-cta" style={{ fontSize: '0.9rem', padding: '8px 20px', background: 'var(--accent)', color: '#fff', borderRadius: '20px', fontWeight: 600 }}>Browse All →</Link>}
    </nav>
  )
}
