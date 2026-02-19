import { Link } from 'react-router-dom'

const categories = [
  {
    title: 'Editor & Terminal',
    command: '$ brew list --cask | grep -E "editor|term"',
    items: [
      { name: 'VS Code', detail: 'Primary editor. Vim keybindings, minimal extensions, Monokai Pro theme.' },
      { name: 'Cursor', detail: 'AI-assisted editor for rapid prototyping and exploring unfamiliar codebases.' },
      { name: 'Warp', detail: 'Terminal of choice. Fast, GPU-rendered, with built-in AI completions.' },
      { name: 'Neovim', detail: 'For quick config edits and server-side work over SSH.' },
    ],
  },
  {
    title: 'Languages & Runtimes',
    command: '$ asdf list',
    items: [
      { name: 'TypeScript', detail: 'Primary language. Strict mode, no any, Effect-TS for complex domains.' },
      { name: 'Python', detail: 'Data pipelines, ML experiments, and quick scripting.' },
      { name: 'Node.js', detail: 'Runtime for most backend work. Currently on v22 LTS.' },
      { name: 'Bun', detail: 'For tooling scripts and projects where startup time matters.' },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    command: '$ cat package.json | jq ".dependencies"',
    items: [
      { name: 'Next.js', detail: 'Go-to for full-stack web apps. App router, server components.' },
      { name: 'React Native + Expo', detail: 'Cross-platform mobile. Expo for managed workflow and OTA updates.' },
      { name: 'Effect-TS', detail: 'Functional effect system for composable, type-safe error handling.' },
      { name: 'Prisma', detail: 'ORM of choice. Type-safe queries, migrations, and introspection.' },
      { name: 'FastAPI', detail: 'Python API framework for ML-adjacent services and quick backends.' },
    ],
  },
  {
    title: 'Infrastructure',
    command: '$ terraform state list',
    items: [
      { name: 'Vercel', detail: 'Primary deployment for web apps. Preview deploys on every PR.' },
      { name: 'Supabase', detail: 'Auth, database, and realtime for projects that need it fast.' },
      { name: 'PostgreSQL', detail: 'Default database. Prefer it over everything else.' },
      { name: 'Redis', detail: 'Caching, rate limiting, and job queues.' },
      { name: 'Docker', detail: 'Containerisation for anything that needs environment parity.' },
    ],
  },
  {
    title: 'Hardware',
    command: '$ system_profiler SPHardwareDataType',
    items: [
      { name: 'MacBook Pro 16"', detail: 'M3 Pro, 36GB RAM. Main development machine.' },
      { name: 'LG 27" 4K', detail: 'External monitor. Single screen, no ultrawide needed.' },
      { name: 'Keychron K2', detail: 'Mechanical keyboard. Brown switches, wireless.' },
      { name: 'AirPods Pro', detail: 'Noise cancelling for deep focus sessions.' },
    ],
  },
  {
    title: 'Apps & Workflow',
    command: '$ ls ~/Applications',
    items: [
      { name: 'Arc', detail: 'Browser. Spaces and profiles keep work and personal separate.' },
      { name: 'Raycast', detail: 'Launcher, clipboard history, snippets, window management — replaces 5 apps.' },
      { name: 'Notion', detail: 'Project planning, specs, and documentation.' },
      { name: 'Figma', detail: 'Design reference and quick mockups before building.' },
      { name: 'Linear', detail: 'Issue tracking when working with teams.' },
    ],
  },
]

export default function Uses() {
  return (
    <div className="detail-page">
      <nav className="nav" style={{ borderBottomColor: 'rgba(26,26,46,1)' }}>
        <Link to="/" className="nav-logo">
          <span className="slash">/</span>brady.
        </Link>
        <div className="nav-links">
          <Link to="/#projects">Work</Link>
          <Link to="/uses" className="active">Uses</Link>
          <Link to="/#contact">Contact</Link>
        </div>
      </nav>

      <div className="detail-container">
        <Link to="/" className="detail-back">
          <span className="back-arrow">&larr;</span> back home
        </Link>

        <div className="detail-path">
          <span className="accent">~</span>/brady/<span className="accent">uses</span>
        </div>

        <div className="uses-header">
          <h1 className="detail-title">Uses</h1>
          <p className="detail-subtitle">
            The tools, hardware, and software I use daily to build things.
          </p>
        </div>

        <div className="uses-terminal-intro">
          <div className="prompt">
            $ <span className="cmd">brady</span> --setup --verbose
          </div>
          <div className="output">
            dumping full development environment...
          </div>
        </div>

        <div className="uses-grid">
          {categories.map(cat => (
            <section key={cat.title} className="uses-category">
              <div className="uses-category-command">{cat.command}</div>
              <h2 className="uses-category-title">{cat.title}</h2>
              <div className="uses-items">
                {cat.items.map(item => (
                  <div key={item.name} className="uses-item">
                    <div className="uses-item-dot" />
                    <div>
                      <span className="uses-item-name">{item.name}</span>
                      <p className="uses-item-detail">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <footer className="footer">
        <p className="footer-text">
          built by brady. · {new Date().getFullYear()} · shipped with TypeScript + Vite
        </p>
      </footer>
    </div>
  )
}
