import { motion } from 'framer-motion'
import { Flag, Radar, ShieldCheck, Github, ArrowUpRight } from 'lucide-react'
import { useTranslation } from '../hooks/useLanguage'
import SectionHeader, { sectionShell, sectionDivider, fadeUp } from './SectionHeader'
import { useL } from '../i18n/useL'
import { GITHUB_URL, PWN_COLLEGE_URL, ROOTME_URL } from '../config/profiles'

const LINKS = [
  { label: 'GitHub', value: 'ShHaWkK', href: GITHUB_URL, icon: Github },
  { label: 'pwn.college', value: 'ShHawk', href: PWN_COLLEGE_URL, icon: Flag },
  ...(ROOTME_URL ? [{ label: 'Root-Me', value: 'Root-Me', href: ROOTME_URL, icon: Flag }] : []),
]

const About = () => {
  const { t, isLoading } = useTranslation()
  const l = useL()
  if (isLoading) return <section id="about" className={`${sectionShell} min-h-[400px] bg-[#0D1117]`} />

  const content = t('about')
  const d = content.description || {}
  const paragraphs: string[] = [d.paragraph1, d.paragraph2, d.paragraph3, d.paragraph4].filter(Boolean)

  const specialties = [
    { icon: Flag, ...content.specialties.ctf },
    { icon: Radar, ...content.specialties.honeypot },
    { icon: ShieldCheck, ...content.specialties.security },
  ]

  const facts = [
    { label: l({ fr: 'Rôle', en: 'Role' }), value: content.terminal.role },
    { label: 'Focus', value: content.terminal.focus },
    { label: l({ fr: 'Statut', en: 'Status' }), value: content.terminal.status },
  ]

  return (
    <section id="about" className={`${sectionShell} bg-[#0D1117]`}>
      {sectionDivider}
      <SectionHeader eyebrow={l({ fr: 'Profil', en: 'About' })} title={content.title} />

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-12 lg:gap-16">
        {/* Story */}
        <motion.div {...fadeUp()} className="space-y-5 text-[17px] leading-relaxed text-gray-300 max-w-[68ch] [&_strong]:text-white [&_strong]:font-semibold">
          {paragraphs.map((p, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
          ))}
        </motion.div>

        {/* Facts card */}
        <motion.aside {...fadeUp(0.1)} className="border border-zinc-800/70 bg-white/[0.02] p-6 h-fit">
          <p className="text-white font-semibold text-lg">{content.terminal.name}</p>
          <dl className="mt-5 space-y-4">
            {facts.map(f => (
              <div key={f.label}>
                <dt className="text-[11px] uppercase tracking-[0.15em] text-gray-500">{f.label}</dt>
                <dd className="text-sm text-gray-200 mt-1">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 pt-5 border-t border-zinc-800/70 space-y-2">
            {LINKS.map(l => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors group"
              >
                <l.icon className="w-4 h-4 text-indigo-400" />
                <span className="text-gray-500 w-24">{l.label}</span>
                <span>{l.value}</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>
        </motion.aside>
      </div>

      {/* Specialties */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-800/60 border border-zinc-800/60 mt-16">
        {specialties.map((s, i) => (
          <motion.div key={s.title} {...fadeUp(i * 0.06)} className="bg-[#0D1117] p-7">
            <s.icon className="w-5 h-5 text-indigo-400 mb-5" />
            <h3 className="font-inter font-semibold text-white text-base mb-2">{s.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{s.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default About
