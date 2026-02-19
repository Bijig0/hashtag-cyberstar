export interface Project {
  id: number
  slug: string
  title: string
  desc: string
  tags: string[]
  status: 'active' | 'shipped' | 'building'
  category: 'Web Apps' | 'Tools'
  icon: string
  longDesc: string
  features: { title: string; desc: string }[]
  challenges: string
  stack: { name: string; role: string }[]
  links: { label: string; url: string }[]
  year: string
}

export const projects: Project[] = [
  {
    id: 1,
    slug: 'shortstayinvestor',
    title: 'ShortStayInvestor',
    desc: 'Property investment analysis platform',
    tags: ['TypeScript', 'Next.js', 'Prisma'],
    status: 'active',
    category: 'Web Apps',
    icon: '📊',
    longDesc:
      'A full-stack platform that helps property investors evaluate short-term rental opportunities. Users can model occupancy rates, compare properties across markets, and forecast ROI with real market data. Built with a functional-first TypeScript stack and backed by a PostgreSQL database via Prisma.',
    features: [
      {
        title: 'ROI Calculator',
        desc: 'Model returns based on purchase price, financing terms, occupancy projections, and running costs.',
      },
      {
        title: 'Market Comparison',
        desc: 'Side-by-side comparison of properties across different markets with normalised metrics.',
      },
      {
        title: 'Yield Forecasting',
        desc: 'Forecast gross and net yields over 1-10 year horizons with adjustable assumptions.',
      },
      {
        title: 'Data Pipeline',
        desc: 'Automated ingestion of market data from multiple sources, cleaned and stored for analysis.',
      },
    ],
    challenges:
      'The trickiest part was building a flexible financial model that handles different tax jurisdictions and financing structures without becoming a configuration nightmare. Solved it with a composable Effect-TS pipeline that lets each calculation step be independently tested and swapped.',
    stack: [
      { name: 'TypeScript', role: 'Language' },
      { name: 'Next.js', role: 'Framework' },
      { name: 'Prisma', role: 'ORM' },
      { name: 'PostgreSQL', role: 'Database' },
      { name: 'Effect-TS', role: 'FP Library' },
      { name: 'Vercel', role: 'Deployment' },
    ],
    links: [
      { label: 'Live Site', url: 'https://shortstayinvestor.com' },
      { label: 'GitHub', url: '#' },
    ],
    year: '2025',
  },
  {
    id: 2,
    slug: 'performance-reports',
    title: 'Performance Reports',
    desc: 'Automated report generation & PDF generation',
    tags: ['React', 'Node.js', 'PDF'],
    status: 'shipped',
    category: 'Tools',
    icon: '📄',
    longDesc:
      'An internal tool that automates the generation of performance reports for client-facing teams. Users define templates, connect data sources, and schedule automated PDF exports. Replaced a manual process that took hours per week with a single click.',
    features: [
      {
        title: 'Template Builder',
        desc: 'Drag-and-drop report template editor with live preview and conditional sections.',
      },
      {
        title: 'Auto Generation',
        desc: 'Scheduled report runs that pull fresh data, populate templates, and distribute via email.',
      },
      {
        title: 'PDF Export',
        desc: 'Pixel-perfect PDF rendering with custom headers, footers, charts, and branding.',
      },
      {
        title: 'Data Visualisation',
        desc: 'Embedded charts and tables that render consistently across screen and print.',
      },
    ],
    challenges:
      'Getting PDFs to render identically across environments was the biggest pain point. Headless Chrome rendering had subtle font and layout differences between dev and production. Fixed it by containerising the renderer with pinned font packages and running visual regression tests in CI.',
    stack: [
      { name: 'React', role: 'Frontend' },
      { name: 'Node.js', role: 'Backend' },
      { name: 'Puppeteer', role: 'PDF Rendering' },
      { name: 'PostgreSQL', role: 'Database' },
      { name: 'Docker', role: 'Containerisation' },
      { name: 'AWS S3', role: 'Storage' },
    ],
    links: [
      { label: 'KwikCompanies', url: 'https://kwikcompanies.com' },
      { label: 'GitHub', url: '#' },
    ],
    year: '2024',
  },
  {
    id: 3,
    slug: 'taper',
    title: 'Taper',
    desc: 'Find your perfect taper fade haircut',
    tags: ['React Native', 'Expo', 'ML'],
    status: 'building',
    category: 'Web Apps',
    icon: '✂️',
    longDesc:
      'A mobile app that uses machine learning to help users find their ideal taper fade style. Upload a photo, and the app analyses face shape, hair texture, and personal style to recommend cuts. Connects users with barbers who specialise in the recommended styles.',
    features: [
      {
        title: 'AI Style Matching',
        desc: 'Face shape and hair texture analysis to recommend the best taper fade variations.',
      },
      {
        title: 'Photo Try-On',
        desc: 'See how different styles would look on your own photo before committing to a cut.',
      },
      {
        title: 'Barber Finder',
        desc: 'Location-based search for barbers who specialise in specific fade styles.',
      },
      {
        title: 'Style Gallery',
        desc: 'Curated gallery of taper fade variations with save and share functionality.',
      },
    ],
    challenges:
      'Training a model that works reliably across different skin tones, hair types, and lighting conditions required a lot of data augmentation and careful evaluation. Currently iterating on the try-on feature to make it feel less like a filter and more like a realistic preview.',
    stack: [
      { name: 'React Native', role: 'Mobile Framework' },
      { name: 'Expo', role: 'Dev Platform' },
      { name: 'TensorFlow Lite', role: 'On-Device ML' },
      { name: 'Python', role: 'Model Training' },
      { name: 'FastAPI', role: 'Backend API' },
      { name: 'Supabase', role: 'Database & Auth' },
    ],
    links: [
      { label: 'Live Site', url: 'https://taperau.com' },
      { label: 'GitHub', url: '#' },
    ],
    year: '2025',
  },
  {
    id: 4,
    slug: 'polybot',
    title: 'PolyBot',
    desc: 'Prediction market analysis & analytics tools',
    tags: ['Python', 'FastAPI', 'ML'],
    status: 'shipped',
    category: 'Tools',
    icon: '🤖',
    longDesc:
      'A suite of analytics tools for prediction market traders. Scans markets for mispriced contracts, tracks portfolio performance, and provides probability-calibrated alerts. Built with Python and FastAPI for speed, with a React dashboard for visualisation.',
    features: [
      {
        title: 'Market Scanner',
        desc: 'Real-time scanning of prediction markets for arbitrage and mispricing opportunities.',
      },
      {
        title: 'Probability Engine',
        desc: 'Custom probability models that compare market prices against calibrated forecasts.',
      },
      {
        title: 'Portfolio Tracker',
        desc: 'Track positions, P&L, and exposure across multiple prediction market platforms.',
      },
      {
        title: 'Smart Alerts',
        desc: 'Configurable alerts based on price movements, probability shifts, and custom conditions.',
      },
    ],
    challenges:
      'The main challenge was building probability models that stay calibrated over time as market dynamics shift. Implemented an online learning approach that re-calibrates against resolved markets, with a feedback loop that flags when model confidence drops below threshold.',
    stack: [
      { name: 'Python', role: 'Core Logic' },
      { name: 'FastAPI', role: 'API Layer' },
      { name: 'scikit-learn', role: 'ML Models' },
      { name: 'React', role: 'Dashboard' },
      { name: 'Redis', role: 'Caching' },
      { name: 'PostgreSQL', role: 'Database' },
    ],
    links: [
      { label: 'Live Demo', url: '#' },
      { label: 'GitHub', url: '#' },
    ],
    year: '2024',
  },
]
