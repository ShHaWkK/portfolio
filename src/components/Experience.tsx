import { motion } from 'framer-motion'
import { useTranslation } from '../hooks/useLanguage'
import SectionHeader, { sectionShell, sectionDivider, fadeUp } from './SectionHeader'
import { useL } from '../i18n/useL'
import { RECRUITER } from '../config/mode'

interface Exp {
  role: string
  company: string
  period: string
  description: string[]
}

const Experience = () => {
  const { t, isLoading } = useTranslation()
  const l = useL()
  const content = t('experience')
  if (isLoading || !content) return <section id="experience" className={`${sectionShell} min-h-[400px] bg-[#0D1117]`} />

  const experiences: Exp[] = content.experiences || []

  return (
    <section id="experience" className={`${sectionShell} bg-[#0D1117]`}>
      {sectionDivider}
      <SectionHeader
        eyebrow={l({ fr: 'Parcours', en: 'Career' })}
        title={content.title || 'Expérience'}
        intro={RECRUITER
          ? l({ fr: 'Alternance chez BSRQ Media depuis 2024 : administration systèmes et réseaux, puis SOC et DevSecOps ; formateur pour des organismes certifiés Qualiopi.', en: 'Work-study at BSRQ Media since 2024: systems and network administration, then SOC and DevSecOps; trainer for Qualiopi-certified training organisations.' })
          : l({ fr: 'Alternance chez BSRQ Media depuis 2024 : administration systèmes et réseaux, puis SOC et développement des plateformes événementielles.', en: 'Work-study at BSRQ Media since 2024: systems and network administration, then SOC and development of event platforms.' })}
      />

      <ol className="border-t border-zinc-800/70">
        {experiences.map((exp, i) => (
          <motion.li
            key={`${exp.company}-${exp.period}`}
            {...fadeUp(i * 0.04)}
            className="grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)] gap-x-10 gap-y-3 py-9 border-b border-zinc-800/70"
          >
            <div>
              <p className="text-sm text-gray-400 tabular-nums">{exp.period}</p>
              <p className="text-sm text-indigo-400 mt-1">{exp.company}</p>
            </div>
            <div>
              <h3 className="font-inter font-semibold text-white text-lg md:text-xl leading-snug mb-4">{exp.role}</h3>
              <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-2.5">
                {exp.description.map(item => (
                  <li key={item} className="relative pl-4 text-sm text-gray-400 leading-relaxed">
                    <span className="absolute left-0 top-[9px] w-1.5 h-px bg-zinc-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}

export default Experience
