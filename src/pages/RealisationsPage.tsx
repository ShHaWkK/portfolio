import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, Mail } from 'lucide-react'
import Showcase from '../components/Showcase'
import WebServices from '../components/WebServices'
import LangToggle from '../components/LangToggle'
import { useL } from '../i18n/useL'

// Direct link for clients: alexandre-uzan.fr/realisations
// Opens straight on the client work, without the rest of the portfolio.
const RealisationsPage = () => {
  const l = useL()

  useEffect(() => {
    document.documentElement.classList.add('dark')
    document.title = l({ fr: 'Réalisations web — Alexandre Uzan', en: 'Web projects — Alexandre Uzan' })
  }, [l])

  return (
    <div className="min-h-screen bg-[#0D1117] text-white">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-[#0D1117]/90 backdrop-blur border-b border-white/[0.05]">
        <div className="px-6 md:px-14 h-16 flex items-center gap-4">
          <a href="/" className="flex items-center gap-3 min-w-0">
            <img src="/images/face.jpg" alt="" className="w-8 h-8 rounded-full object-cover object-top border border-zinc-700" />
            <span className="font-semibold text-sm truncate">Alexandre UZAN</span>
          </a>
          <span className="hidden sm:inline text-xs text-zinc-500">
            {l({ fr: 'Développeur fullstack · 4 ans d’expérience', en: 'Fullstack developer · 4 years of experience' })}
          </span>
          <div className="ml-auto flex items-center gap-3">
            <LangToggle />
            <a
              href="/#contact"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-white text-[#09090B] text-xs font-semibold hover:bg-gray-100 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              {l({ fr: 'Me contacter', en: 'Contact me' })}
            </a>
          </div>
        </div>
      </header>

      {/* Intro */}
      <section className="px-6 md:px-14 pt-16 pb-10">
        <p className="text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-3 font-medium">
          {l({ fr: 'Réalisations web', en: 'Web projects' })}
        </p>
        <h1 className="font-black tracking-tight leading-[0.95]" style={{ fontSize: 'clamp(36px, 6vw, 72px)' }}>
          {l({ fr: 'Des plateformes livrées pour de grandes marques.', en: 'Platforms delivered for major brands.' })}
        </h1>
        <p className="text-zinc-400 mt-5 max-w-2xl leading-relaxed">
          {l({
            fr: 'Plateformes événementielles, live streaming, réservation, back-offices : une sélection de projets réalisés pour des maisons du luxe, des entreprises et des organismes de formation.',
            en: 'Event platforms, live streaming, booking, back offices: a selection of projects built for luxury houses, companies and training organisations.',
          })}
        </p>
        <div className="flex flex-wrap gap-3 mt-8">
          <a href="#showcase" className="inline-flex items-center gap-2 px-5 py-2.5 border border-zinc-700 text-sm text-zinc-200 hover:border-zinc-500 transition-colors">
            {l({ fr: 'Voir les projets', en: 'See the projects' })}
            <ArrowRight className="w-4 h-4" />
          </a>
          <a href="/" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm text-zinc-500 hover:text-zinc-200 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            {l({ fr: 'Portfolio complet', en: 'Full portfolio' })}
          </a>
        </div>
      </section>

      <Showcase />
      <WebServices />

      <footer className="px-6 md:px-14 py-10 border-t border-white/[0.05] flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-600">
        <p>© {new Date().getFullYear()} Alexandre UZAN</p>
        <a href="/#contact" className="text-zinc-400 hover:text-white transition-colors">
          {l({ fr: 'Un projet ? Parlons-en →', en: 'Have a project? Let’s talk →' })}
        </a>
      </footer>
    </div>
  )
}

export default RealisationsPage
