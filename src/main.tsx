import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import ProjectDetail from './pages/ProjectDetail.tsx'
import Uses from './pages/Uses.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/project/:slug" element={<ProjectDetail />} />
        <Route path="/uses" element={<Uses />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
