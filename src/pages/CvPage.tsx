import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowLeft, Download } from 'lucide-react'
import { useL } from '../i18n/useL'
import { CV_PROFILES, CV_SKILLS, CV_JOBS, CV_PROJECTS, CV_EDUCATION, CV_CERTIFICATIONS, CV_INFO } from '../data/cv'
import { GITHUB_URL, LINKEDIN_URL } from '../config/profiles'

const H2 = ({ children }: { children: string }) => (
  <h2 className="text-[15px] font-bold text-indigo-700 border-b border-zinc-300 pb-1 mt-7 mb-3 print:mt-5 print:mb-2 break-after-avoid">{children}</h2>
)

// /cv?poste=data|devsecops|cyber|web|formateur : une version par type de poste, imprimable en A4.
const CvPage = () => {
  const l = useL()
  const [params, setParams] = useSearchParams()
  const cv = CV_PROFILES.find(p => p.id === params.get('poste')) ?? CV_PROFILES[0]

  useEffect(() => {
    document.title = `CV Alexandre UZAN - ${cv.tab}`
  }, [cv])

  return (
    <div className="min-h-screen bg-[#0D1117] print:bg-white">
      <style>{'@page { size: A4; margin: 12mm 15mm; } @media print { html, body { background: #fff !important; } }'}</style>

      <header className="print:hidden border-b border-white/[0.06]">
        <div className="max-w-[860px] mx-auto px-5 py-5 flex flex-wrap items-center gap-4">
          <a href="/" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            {l({ fr: 'Portfolio', en: 'Portfolio' })}
          </a>
          <a
            href={cv.pdf}
            download
            className="ml-auto inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#09090B] text-sm font-semibold hover:bg-gray-100 transition-colors"
          >
            <Download className="w-4 h-4" />
            {l({ fr: 'Télécharger en PDF', en: 'Download PDF (French)' })}
          </a>
        </div>
        <nav aria-label={l({ fr: 'Type de poste', en: 'Type of role' })} className="max-w-[860px] mx-auto px-5 flex flex-wrap gap-x-6">
          {CV_PROFILES.map(p => (
            <button
              key={p.id}
              type="button"
              aria-current={p.id === cv.id ? 'page' : undefined}
              onClick={() => setParams({ poste: p.id }, { replace: true })}
              className={`py-3 text-sm border-b-2 transition-colors ${p.id === cv.id ? 'border-indigo-400 text-white' : 'border-transparent text-zinc-400 hover:text-white'}`}
            >
              {p.tab}
            </button>
          ))}
        </nav>
      </header>

      <main className="py-10 px-3 print:p-0">
        <article lang="fr" className="max-w-[820px] mx-auto bg-white text-zinc-800 font-inter text-[14.5px] leading-[1.5] px-6 py-9 md:px-14 md:py-12 print:max-w-none print:p-0">
          <h1 className="text-[30px] font-black tracking-tight text-zinc-950 leading-none">Alexandre UZAN</h1>
          <p className="text-[16px] font-semibold text-zinc-800 mt-2">{cv.headline}</p>
          <p className="mt-2 text-zinc-600 flex flex-wrap gap-x-4 gap-y-0.5 [&_a]:underline [&_a]:underline-offset-2">
            <span>Paris</span>
            <a href="mailto:auzan@ajmtech.fr">auzan@ajmtech.fr</a>
            <a href={LINKEDIN_URL}>LinkedIn</a>
            <a href={GITHUB_URL}>github.com/ShHaWkK</a>
            <a href="https://ajmtech.fr">ajmtech.fr</a>
          </p>

          <H2>Profil</H2>
          <p>{cv.intro}</p>

          <H2>Compétences</H2>
          <ul className="space-y-1">
            {cv.skills.map(id => CV_SKILLS[id]).map(s => (
              <li key={s.label}><strong className="text-zinc-950">{s.label} :</strong> {s.items}</li>
            ))}
          </ul>

          <H2>Expérience</H2>
          <div className="space-y-5">
            {CV_JOBS.map(job => (
              <section key={job.company + job.period}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 break-after-avoid">
                  <h3 className="font-bold text-zinc-950">{job.title}</h3>
                  <p className="text-zinc-600">{job.period}</p>
                </div>
                <p className="font-medium text-indigo-700 break-after-avoid">{job.company}</p>
                <ul className="list-disc pl-5 mt-1.5 space-y-1 marker:text-zinc-400">
                  {job.points.filter(p => p.roles.includes(cv.id)).map(p => <li key={p.text} className="break-inside-avoid">{p.text}</li>)}
                </ul>
              </section>
            ))}
          </div>

          <H2>Projets sélectionnés</H2>
          <ul className="space-y-1.5">
            {cv.projects.map(id => {
              const p = CV_PROJECTS[id]
              return (
                <li key={id} className="break-inside-avoid">
                  <a href={p.repo} className="font-bold text-zinc-950 underline underline-offset-2">{p.name}</a> ({p.year}) : {p.text}
                </li>
              )
            })}
          </ul>

          <div className="break-inside-avoid">
            <H2>Formation</H2>
            <ul className="space-y-1">
              {CV_EDUCATION.map(e => (
                <li key={e.title}><strong className="text-zinc-950">{e.title} :</strong> {e.period}</li>
              ))}
            </ul>
          </div>

          <div className="break-inside-avoid">
            <H2>Certifications</H2>
            <ul className="list-disc pl-5 space-y-1 marker:text-zinc-400">
              {CV_CERTIFICATIONS.map(c => <li key={c}>{c}</li>)}
            </ul>
          </div>

          <div className="break-inside-avoid">
            <H2>Informations complémentaires</H2>
            <ul className="space-y-1">
              {CV_INFO.map(i => (
                <li key={i.label}><strong className="text-zinc-950">{i.label} :</strong> {i.text}</li>
              ))}
            </ul>
          </div>
        </article>
      </main>
    </div>
  )
}

export default CvPage
