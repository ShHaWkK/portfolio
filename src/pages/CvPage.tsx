import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useL } from '../i18n/useL'
import { Sheet, SheetH2 } from '../components/cv/Sheet'
import { CV_PROFILES, CV_SKILLS, CV_JOBS, CV_PROJECTS, CV_EDUCATION, CV_CERTIFICATIONS, CV_LANGUAGES } from '../data/cv'
import { FORMATIONS } from '../data/formations'

const LIST = 'list-disc pl-[1.1em] space-y-0.5 print:space-y-0 marker:text-zinc-500'

// /cv?poste=data|devsecops|cyber|web|fullstack|formateur : une version par type de poste, imprimable en A4.
const CvPage = () => {
  const l = useL()
  const [params, setParams] = useSearchParams()
  const cv = CV_PROFILES.find(p => p.id === params.get('poste')) ?? CV_PROFILES[0]

  useEffect(() => {
    document.title = `CV Alexandre UZAN - ${cv.tab}`
  }, [cv])

  const nav = (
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
      <a href="/formations" className="py-3 text-sm border-b-2 border-transparent text-zinc-400 hover:text-white transition-colors">
        {l({ fr: 'Catalogue de formations', en: 'Training catalogue' })}
      </a>
    </nav>
  )

  return (
    <Sheet title={cv.headline} subtitle={cv.keywords} status={cv.status} pdf={cv.pdf} nav={nav}>
      <SheetH2>Profil</SheetH2>
      <p>{cv.intro}</p>

      <SheetH2>Expérience professionnelle</SheetH2>
      <div className="space-y-3 print:space-y-[4pt]">
        {cv.jobs.map(id => {
          const job = CV_JOBS[id]
          return (
            <section key={id}>
              <div className="flex flex-wrap print:flex-nowrap items-baseline justify-between gap-x-4 break-after-avoid">
                <h3 className="font-normal"><strong>{job.title}</strong>, {job.company}</h3>
                <p className="text-zinc-600 whitespace-nowrap">{job.period}</p>
              </div>
              <ul className={LIST}>
                {job.points.filter(p => p.roles.includes(cv.id)).map(p => <li key={p.text} className="break-inside-avoid">{p.text}</li>)}
              </ul>
            </section>
          )
        })}
      </div>

      {cv.id === 'formateur' && (
        <div className="break-inside-avoid">
          <SheetH2>Formations proposées</SheetH2>
          <ul className={`${LIST} md:columns-2 print:columns-2 gap-x-8`}>
            {FORMATIONS.map(f => <li key={f.title} className="break-inside-avoid">{f.title}, {f.duration}</li>)}
          </ul>
        </div>
      )}

      <div className="break-inside-avoid">
      <SheetH2>Compétences techniques</SheetH2>
      <ul className="space-y-1 print:space-y-[2pt]">
        {cv.skills.map(id => CV_SKILLS[id]).map(s => (
          <li key={s.label} className="break-inside-avoid"><strong>{s.label} :</strong> {s.items}</li>
        ))}
      </ul>
      </div>

      <SheetH2>Projets</SheetH2>
      <ul className={LIST}>
        {cv.projects.map(id => {
          const p = CV_PROJECTS[id]
          return (
            <li key={id} className="break-inside-avoid">
              {p.repo
                ? <a href={p.repo} className="font-bold underline underline-offset-2">{p.name}</a>
                : <strong>{p.name}</strong>} : {p.text}
            </li>
          )
        })}
      </ul>

      <div className="break-inside-avoid">
        <SheetH2>Formation, certifications et langues</SheetH2>
        {CV_EDUCATION.map(e => (
          <div key={e.title} className="mb-1 print:mb-[2pt]">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <p><strong>{e.title}</strong>, {e.school}</p>
              <p className="text-zinc-600">{e.period}</p>
            </div>
            {e.detail && <p>{e.detail}</p>}
          </div>
        ))}
        <p className="mt-1.5 print:mt-[3pt]"><strong>Certifications :</strong> {CV_CERTIFICATIONS}</p>
        <p><strong>Langues :</strong> {CV_LANGUAGES}</p>
      </div>
    </Sheet>
  )
}

export default CvPage
