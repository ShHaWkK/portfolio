import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { RECRUITER } from './config/mode'
import './App.css'
import { LanguageProvider } from './hooks/useLanguage'

import Sidebar        from './components/Sidebar'
import Hero           from './components/Hero'
import About          from './components/About'
import Skills         from './components/Skills'
import Experience     from './components/Experience'
import WebServices      from './components/WebServices'
import LanguageStack    from './components/LanguageStack'
import WebRealisations  from './components/WebRealisations'
import Showcase         from './components/Showcase'
import Projects         from './components/Projects'
import Blog           from './components/Blog'
import Certifications from './components/Certifications'
import Publications   from './components/Publications'
import Contact        from './components/Contact'
import Footer         from './components/Footer'
import WebPage        from './pages/WebPage'
import RealisationsPage from './pages/RealisationsPage'

function PortfolioPage() {
  useEffect(() => {
    document.documentElement.classList.add('dark')
  }, [])

  return (
    <div className="flex min-h-screen bg-[#0D1117] transition-colors duration-300">
      <Sidebar />

      <div className="flex-1 md:ml-[220px] min-w-0">
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <LanguageStack />
          {!RECRUITER && <WebRealisations />}
          {!RECRUITER && <WebServices />}
          {!RECRUITER && <Showcase />}
          <Projects />
          <Blog />
          <Certifications />
          {!RECRUITER && <Publications />}
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"    element={<PortfolioPage />} />
          {RECRUITER ? (
            <Route path="*" element={<Navigate to="/" replace />} />
          ) : (
            <>
              <Route path="/web" element={<WebPage />} />
              <Route path="/realisations" element={<RealisationsPage />} />
              <Route path="/projects" element={<RealisationsPage />} />
            </>
          )}
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App
