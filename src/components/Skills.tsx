import { motion } from 'framer-motion'
import { Crosshair, Network, Wrench, Code2 } from 'lucide-react'
import { useTranslation } from '../hooks/useLanguage'
import SectionHeader, { sectionShell, sectionDivider, fadeUp } from './SectionHeader'

const Skills = () => {
  const { t, isLoading } = useTranslation()
  if (isLoading) return <section id="skills" className={`${sectionShell} min-h-[400px] bg-[#0A0C10]`} />

  const content = t('skills')
  const c = content?.categories || {}
  const categories = [
    { icon: Crosshair, ...c.offensive },
    { icon: Network, ...c.network },
    { icon: Wrench, ...c.tools },
    { icon: Code2, ...c.development },
  ].filter(cat => cat.title)

  return (
    <section id="skills" className={`${sectionShell} bg-[#0A0C10]`}>
      {sectionDivider}
      <SectionHeader
        eyebrow="Compétences"
        title={content?.title || 'Compétences'}
        intro="Sécurité offensive et défensive, réseau, outillage et développement : les domaines sur lesquels je travaille au quotidien."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.title}
            {...fadeUp(i * 0.06)}
            className="border border-zinc-800/70 bg-white/[0.02] p-6 hover:border-zinc-700 transition-colors"
          >
            <div className="w-10 h-10 flex items-center justify-center border border-indigo-500/30 bg-indigo-500/[0.06] mb-5">
              <cat.icon className="w-[18px] h-[18px] text-indigo-400" />
            </div>
            <h3 className="font-inter font-semibold text-white text-base mb-4">{cat.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {(cat.skills || []).map((s: string) => (
                <li key={s} className="text-xs text-gray-300 border border-zinc-800 px-2.5 py-1 bg-[#0D1117]">
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Skills
