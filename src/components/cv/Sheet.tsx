import type { ReactNode } from 'react'
import { ArrowLeft, Download } from 'lucide-react'
import '@fontsource/carlito/latin-400.css'
import '@fontsource/carlito/latin-700.css'
import { useL } from '../../i18n/useL'
import { GITHUB_URL, LINKEDIN_URL } from '../../config/profiles'

export const SheetH2 = ({ children }: { children: ReactNode }) => (
  <h2 className="text-[1.18em] font-bold text-[#1F3864] border-b border-[#1F3864] pb-0.5 mt-5 mb-2 print:mt-[9pt] print:mb-[3pt] break-after-avoid">{children}</h2>
)

interface SheetProps {
  title: string
  subtitle?: string
  status?: string
  pdf: string
  nav?: ReactNode
  children: ReactNode
}

// Feuille A4 partagée par /cv et /formations : lisible à l'écran, imprimable telle quelle.
export const Sheet = ({ title, subtitle, status, pdf, nav, children }: SheetProps) => {
  const l = useL()
  return (
    <div className="min-h-screen bg-[#0D1117] print:bg-white">
      <style>{'@page { size: A4; margin: 12mm 15mm; } @media print { html, body { background: #fff !important; } }'}</style>

      <header className="print:hidden border-b border-white/[0.06]">
        <div className="max-w-[860px] mx-auto px-5 py-5 flex flex-wrap items-center gap-4">
          <a href="/" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Portfolio
          </a>
          <a
            href={pdf}
            download
            className="ml-auto inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#09090B] text-sm font-semibold hover:bg-gray-100 transition-colors"
          >
            <Download className="w-4 h-4" />
            {l({ fr: 'Télécharger en PDF', en: 'Download PDF (French)' })}
          </a>
        </div>
        {nav}
      </header>

      <main className="py-10 px-3 print:p-0">
        <article
          lang="fr"
          style={{ fontFamily: 'Carlito, Calibri, sans-serif' }}
          className="max-w-[820px] mx-auto bg-white text-zinc-900 text-[16px] leading-[1.42] [&_:is(h1,h2,h3)]:![font-family:inherit] print:text-[11pt] print:leading-[1.27] px-6 py-9 md:px-14 md:py-12 print:max-w-none print:p-0"
        >
          <div className="flex items-start gap-5">
            <div className="flex-1 min-w-0">
              <h1 className="text-[1.75em] font-bold text-[#1F3864] leading-tight">Alexandre UZAN</h1>
              <p className="text-[1.18em] font-bold leading-snug">{title}</p>
              {subtitle && <p className="text-zinc-600">{subtitle}</p>}
              <p className="flex flex-wrap gap-x-3 [&_a]:text-[#1F4E9E] [&_a]:underline [&_a]:underline-offset-2">
                <span>Paris</span>
                <span data-cv-phone hidden />
                <a data-cv-email href="mailto:auzan@ajmtech.fr">auzan@ajmtech.fr</a>
                <a href={LINKEDIN_URL}>LinkedIn</a>
                <a href={GITHUB_URL}>github.com/ShHaWkK</a>
                <a href="https://portfolio-shhawks-projects.vercel.app">Portfolio</a>
              </p>
              {status && <p className="font-bold">{status}</p>}
            </div>
            <img src="/images/cv-photo.jpg" alt="Alexandre Uzan" width={96} height={96} className="w-20 h-20 md:w-24 md:h-24 print:w-[22mm] print:h-[22mm] object-cover shrink-0" />
          </div>
          {children}
        </article>
      </main>
    </div>
  )
}
