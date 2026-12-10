import { motion } from 'framer-motion'
import { CheckCircle2, Clock } from 'lucide-react'
import { useTranslation } from '../hooks/useLanguage'
import SectionHeader, { sectionShell, sectionDivider, fadeUp } from './SectionHeader'
import { useL } from '../i18n/useL'

interface Cert { title: string; issuer: string; date: string; status?: string; description: string }
interface Degree { title: string; institution: string; period: string; description: string }

const Certifications = () => {
  const { t, isLoading } = useTranslation()
  const l = useL()
  if (isLoading) return <section id="certifications" className={`${sectionShell} min-h-[400px] bg-[#0A0C10]`} />

  const content = t('certifications')
  const certs: Cert[] = content.certifications || []
  const degrees: Degree[] = content.education?.degrees || []

  return (
    <section id="certifications" className={`${sectionShell} bg-[#0A0C10]`}>
      {sectionDivider}
      <SectionHeader
        eyebrow={l({ fr: 'Formation', en: 'Education' })}
        title={content.title}
        intro={l({ fr: "Master cybersécurité en cours à l'ESGI Paris, et les formations techniques qui l'accompagnent.", en: 'Master’s degree in cybersecurity in progress at ESGI Paris, plus the technical training that goes with it.' })}
      />

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)] gap-12 lg:gap-16">
        {/* Certifications & training */}
        <div>
          <h3 className="text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-5">{l({ fr: 'Certifications & formations', en: 'Certifications & training' })}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certs.map((cert, i) => {
              const pending = Boolean(cert.status)
              return (
                <motion.article
                  key={cert.title}
                  {...fadeUp(i * 0.04)}
                  className="border border-zinc-800/70 bg-white/[0.02] p-5 flex flex-col"
                >
                  <p className="text-xs text-gray-500 tabular-nums">{cert.issuer} · {cert.date}</p>
                  <h4 className="font-inter font-semibold text-white text-[15px] leading-snug mt-2">{cert.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed mt-3 flex-1">{cert.description}</p>
                  <p className={`mt-4 inline-flex items-center gap-1.5 text-xs ${pending ? 'text-amber-300/80' : 'text-emerald-400/90'}`}>
                    {pending ? <Clock className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                    {cert.status || content.validationStatus}
                  </p>
                </motion.article>
              )
            })}
          </div>
        </div>

        {/* Education timeline */}
        <div>
          <h3 className="text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-5">{l({ fr: 'Diplômes', en: 'Degrees' })}</h3>
          <ol className="relative border-l border-zinc-800 ml-1.5">
            {degrees.map((d, i) => (
              <motion.li key={d.title + d.period} {...fadeUp(i * 0.05)} className="relative pl-7 pb-8 last:pb-0">
                <span className={`absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full ${i === 0 ? 'bg-indigo-400' : 'bg-zinc-700'}`} />
                <p className="text-xs text-gray-500 tabular-nums">{d.period}</p>
                <h4 className="font-inter font-semibold text-white text-[15px] mt-1">{d.title}</h4>
                <p className="text-sm text-indigo-300/80 mt-0.5">{d.institution}</p>
                <p className="text-sm text-gray-400 leading-relaxed mt-2">{d.description}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default Certifications
