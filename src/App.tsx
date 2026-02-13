import { useState, useEffect, useRef } from 'react'
import './App.css'

const projects = [
  {
    id: 1,
    title: 'ShortStayInvestor',
    desc: 'Property investment analysis platform',
    tags: ['TypeScript', 'Next.js', 'Prisma'],
    status: 'active' as const,
    category: 'Web Apps',
    icon: '📊',
  },
  {
    id: 2,
    title: 'Performance Reports',
    desc: 'Automated report generation & PDF generation',
    tags: ['React', 'Node.js', 'PDF'],
    status: 'shipped' as const,
    category: 'Tools',
    icon: '📄',
  },
  {
    id: 3,
    title: 'Taper',
    desc: 'Find your perfect taper fade haircut',
    tags: ['React Native', 'Expo', 'ML'],
    status: 'building' as const,
    category: 'Web Apps',
    icon: '✂️',
  },
  {
    id: 4,
    title: 'PolyBot',
    desc: 'Prediction market analysis & analytics tools',
    tags: ['Python', 'FastAPI', 'ML'],
    status: 'shipped' as const,
    category: 'Tools',
    icon: '🤖',
  },
]

const sidebarItems = [
  { label: 'All Projects', count: projects.length },
  { label: 'Web Apps', count: projects.filter(p => p.category === 'Web Apps').length },
  { label: 'Tools', count: projects.filter(p => p.category === 'Tools').length },
]

const filters = ['All', 'TypeScript', 'React', 'Node.js', 'Python']

const stack = [
  { name: 'TypeScript', detail: 'primary' },
  { name: 'Node.js', detail: 'runtime' },
  { name: 'Effect-TS', detail: 'fp library' },
  { name: 'Next.js', detail: 'framework' },
  { name: 'React Native', detail: 'mobile' },
  { name: 'Python', detail: 'scripting' },
  { name: 'PostgreSQL', detail: 'database' },
  { name: 'Prisma', detail: 'ORM' },
]

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}

function Nav({ activeSection }: { activeSection: string }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="nav" style={scrolled ? { borderBottomColor: 'rgba(26,26,46,1)' } : undefined}>
      <a href="#hero" className="nav-logo">
        <span className="slash">/</span>brady.
      </a>
      <div className="nav-links">
        <a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>Work</a>
        <a href="#about" className={activeSection === 'about' ? 'active' : ''}>About</a>
        <a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact</a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-path">
        <span className="tilde">~</span>/brady/portfolio
      </div>
      <h1 className="hero-name">Brady.</h1>
      <p className="hero-tagline">I build software that solves real problems.</p>
      <div className="hero-stack">
        <div className="prompt">
          $ <span className="cmd">brady</span> --stack
        </div>
        <div className="output">
          <span>TypeScript</span> · Node.js · Effect-TS · NextJS
        </div>
        <div className="prompt">
          $ <span className="cmd">brady</span> --info
        </div>
        <div className="output">
          developer · builder · problem-solver
        </div>
      </div>
      <div className="hero-ctas">
        <a href="#projects" className="btn-primary">View Projects</a>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-outline">GitHub</a>
      </div>
      <div className="featured-label">Featured Projects</div>
      <div className="featured-grid">
        {projects.slice(0, 3).map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: typeof projects[0] }) {
  return (
    <div className="project-card">
      <div className="project-card-header">
        <span className="project-card-title">{project.title}</span>
        <span className={`project-card-status status-${project.status}`}>
          {project.status}
        </span>
      </div>
      <p className="project-card-desc">{project.desc}</p>
      <div className="project-card-tags">
        {project.tags.map(tag => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
    </div>
  )
}

function ProjectsSection() {
  const ref = useFadeIn()
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeSidebar, setActiveSidebar] = useState('All Projects')

  const filteredProjects = projects.filter(p => {
    const matchesSidebar = activeSidebar === 'All Projects' || p.category === activeSidebar
    const matchesFilter = activeFilter === 'All' || p.tags.includes(activeFilter)
    return matchesSidebar && matchesFilter
  })

  return (
    <div className="section-surface">
      <section id="projects" className="section fade-in" ref={ref}>
        <div className="section-header">
          <div className="section-path">
            <span className="accent">~</span>/brady/work
          </div>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">Things I've shipped, sold, and built.</p>
        </div>

        <div className="projects-layout">
          <aside className="projects-sidebar">
            {sidebarItems.map((item, i) => (
              <div
                key={item.label}
                className={`sidebar-item ${activeSidebar === item.label ? 'active' : ''}`}
                onClick={() => setActiveSidebar(item.label)}
              >
                <span className="sidebar-number">{String(i + 1).padStart(2, '0')}</span>
                {item.label}
              </div>
            ))}
          </aside>

          <div>
            <div className="filter-tags">
              {filters.map(f => (
                <button
                  key={f}
                  className={`filter-tag ${activeFilter === f ? 'active' : ''}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="projects-grid">
              {filteredProjects.map(project => (
                <div key={project.id} className="project-card-full">
                  <div className="project-card-thumb">
                    <span className="project-card-thumb-icon">{project.icon}</span>
                  </div>
                  <div className="project-card-body">
                    <div className="project-card-header">
                      <span className="project-card-title">{project.title}</span>
                      <span className={`project-card-status status-${project.status}`}>
                        {project.status}
                      </span>
                    </div>
                    <p className="project-card-desc">{project.desc}</p>
                    <div className="project-card-tags">
                      {project.tags.map(tag => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="code-block">
              <span className="comment">// how brady writes code</span><br />
              <span className="keyword">import</span> {'{ '}<span className="function">pipe</span>{', '}<span className="function">Effect</span>{' }'} <span className="keyword">from</span> <span className="string">"effect"</span><br />
              <br />
              <span className="keyword">const</span> <span className="function">buildProject</span> = <span className="accent">pipe</span>(<br />
              &nbsp;&nbsp;requirements,<br />
              &nbsp;&nbsp;<span className="function">A.map</span>(design),<br />
              &nbsp;&nbsp;<span className="function">A.flatMap</span>(implement),<br />
              &nbsp;&nbsp;<span className="function">Effect.tap</span>(ship)<br />
              )
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function AboutSection() {
  const ref = useFadeIn()

  return (
    <section id="about" className="section fade-in" ref={ref}>
      <div className="section-header">
        <div className="section-path">
          <span className="accent">~</span>/brady/about
        </div>
        <h2 className="section-title">About</h2>
      </div>
      <div className="about-content">
        <div className="about-text">
          <p>
            <strong>I'm a developer who cares about craft.</strong> I build things
            that work well, look clean, and solve real problems for real people.
          </p>
          <p>
            My approach is functional-first. I reach for TypeScript and Effect-TS
            because I believe in type safety and composability. When something can
            be a pure function, it should be.
          </p>
          <p>
            I ship fast but not recklessly. Every project starts with
            understanding the problem, then building the simplest thing that
            could work, then iterating.
          </p>
        </div>
        <div className="about-stack">
          <div className="about-stack-title">$ brady --stack --verbose</div>
          <div className="stack-list">
            {stack.map(item => (
              <div key={item.name} className="stack-item">
                <span className="stack-item-dot" />
                <span className="stack-item-name">{item.name}</span>
                <span className="stack-item-detail">{item.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const ref = useFadeIn()

  return (
    <div className="section-surface">
      <section id="contact" className="section fade-in" ref={ref}>
        <div className="section-header">
          <div className="section-path">
            <span className="accent">~</span>/brady/contact
          </div>
          <h2 className="section-title">Contact</h2>
        </div>
        <div className="contact-content">
          <p className="contact-text">
            Got a project in mind? Want to work together? Reach out through any of
            the channels below.
          </p>
          <div className="contact-links">
            <a href="mailto:hello@brady.dev" className="contact-link">
              <span className="contact-link-label">email</span>
              <span className="contact-link-value">hello@brady.dev</span>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span className="contact-link-label">github</span>
              <span className="contact-link-value">github.com/brady</span>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span className="contact-link-label">twitter</span>
              <span className="contact-link-value">@bradydev</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-text">
        built by brady. · {new Date().getFullYear()} · shipped with TypeScript + Vite
      </p>
    </footer>
  )
}

function App() {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const sections = ['projects', 'about', 'contact']
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3 }
    )

    sections.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="app">
      <Nav activeSection={activeSection} />
      <Hero />
      <ProjectsSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  )
}

export default App
