import { useParams, Link } from 'react-router-dom'
import { projects } from '../data/projects'

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const project = projects.find(p => p.slug === slug)

  if (!project) {
    return (
      <div className="detail-page">
        <div className="detail-container">
          <Link to="/" className="detail-back">
            <span className="back-arrow">&larr;</span> back to projects
          </Link>
          <div className="detail-not-found">
            <span className="detail-not-found-code">404</span>
            <p>Project not found.</p>
            <Link to="/" className="btn-primary">Go Home</Link>
          </div>
        </div>
      </div>
    )
  }

  const otherProjects = projects.filter(p => p.id !== project.id).slice(0, 2)

  return (
    <div className="detail-page">
      <nav className="nav" style={{ borderBottomColor: 'rgba(26,26,46,1)' }}>
        <Link to="/" className="nav-logo">
          <span className="slash">/</span>brady.
        </Link>
        <div className="nav-links">
          <Link to="/#projects">Work</Link>
          <Link to="/uses">Uses</Link>
          <Link to="/#about">About</Link>
          <Link to="/#contact">Contact</Link>
        </div>
      </nav>

      <div className="detail-container">
        <Link to="/" className="detail-back">
          <span className="back-arrow">&larr;</span> back to projects
        </Link>

        <div className="detail-path">
          <span className="accent">~</span>/brady/work/<span className="accent">{project.slug}</span>
        </div>

        <div className="detail-hero">
          <div className="detail-hero-icon-wrap">
            <span className="detail-hero-icon">{project.icon}</span>
          </div>
          <div className="detail-hero-info">
            <div className="detail-hero-meta">
              <span className={`project-card-status status-${project.status}`}>
                {project.status}
              </span>
              <span className="detail-year">{project.year}</span>
              <span className="detail-category">{project.category}</span>
            </div>
            <h1 className="detail-title">{project.title}</h1>
            <p className="detail-subtitle">{project.desc}</p>
            <div className="detail-tags">
              {project.tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="detail-grid">
          <div className="detail-main">
            <section className="detail-section">
              <h2 className="detail-section-title">
                <span className="detail-section-marker">#</span> Overview
              </h2>
              <p className="detail-text">{project.longDesc}</p>
            </section>

            <section className="detail-section">
              <h2 className="detail-section-title">
                <span className="detail-section-marker">#</span> Features
              </h2>
              <div className="detail-features">
                {project.features.map((feature, i) => (
                  <div key={i} className="detail-feature">
                    <div className="detail-feature-index">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div>
                      <h3 className="detail-feature-title">{feature.title}</h3>
                      <p className="detail-feature-desc">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="detail-section">
              <h2 className="detail-section-title">
                <span className="detail-section-marker">#</span> Challenges
              </h2>
              <div className="detail-challenge-block">
                <p className="detail-text">{project.challenges}</p>
              </div>
            </section>
          </div>

          <aside className="detail-sidebar">
            <div className="detail-sidebar-card">
              <div className="detail-sidebar-title">$ cat stack.json</div>
              <div className="detail-stack-list">
                {project.stack.map(item => (
                  <div key={item.name} className="detail-stack-item">
                    <span className="detail-stack-dot" />
                    <span className="detail-stack-name">{item.name}</span>
                    <span className="detail-stack-role">{item.role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-sidebar-card">
              <div className="detail-sidebar-title">$ open links</div>
              <div className="detail-links">
                {project.links.map(link => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="detail-link"
                  >
                    <span className="detail-link-label">{link.label}</span>
                    <span className="detail-link-arrow">&rarr;</span>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <section className="detail-section detail-related">
          <h2 className="detail-section-title">
            <span className="detail-section-marker">#</span> Other Projects
          </h2>
          <div className="detail-related-grid">
            {otherProjects.map(p => (
              <Link key={p.id} to={`/project/${p.slug}`} className="project-card">
                <div className="project-card-header">
                  <span className="project-card-title">{p.title}</span>
                  <span className={`project-card-status status-${p.status}`}>
                    {p.status}
                  </span>
                </div>
                <p className="project-card-desc">{p.desc}</p>
                <div className="project-card-tags">
                  {p.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <footer className="footer">
        <p className="footer-text">
          built by brady. · {new Date().getFullYear()} · shipped with TypeScript + Vite
        </p>
      </footer>
    </div>
  )
}
