import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from '../hooks/useLanguage'
import SectionHeader, { sectionShell, sectionDivider, fadeUp } from './SectionHeader'
import { useL } from '../i18n/useL'

interface Publication {
  id: string
  title: string
  type: string
  publisher: string
  date: string
  link: string
  abstract: string
}

const Publications = () => {
  const { t, isLoading } = useTranslation()
  const l = useL()
  if (isLoading) return <section id="publications" className={`${sectionShell} min-h-[300px] bg-[#0A0C10]`} />

  const content = t('publications')
  const pubs: Publication[] = content.publications || []

  return (
    <section id="publications" className={`${sectionShell} bg-[#0A0C10]`}>
      {sectionDivider}
      <SectionHeader eyebrow={l({ fr: 'Recherche', en: 'Research' })} title={content.title} />

      <div className="border-t border-zinc-800/70">
        {pubs.map((pub, i) => {
          const hasLink = pub.link && pub.link !== '#'
          const Tag = hasLink ? motion.a : motion.div
          return (
            <Tag
              key={pub.id}
              {...fadeUp(i * 0.05)}
              {...(hasLink ? { href: pub.link, target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group grid grid-cols-1 md:grid-cols-[160px_minmax(0,1fr)_auto] gap-x-10 gap-y-2 py-8 border-b border-zinc-800/70"
            >
              <div className="text-sm text-gray-500">
                <p className="tabular-nums">{pub.date}</p>
                <p className="text-indigo-400 mt-1">{pub.type}</p>
              </div>
              <div>
                <h3 className="font-inter font-semibold text-white text-lg leading-snug group-hover:text-indigo-200 transition-colors">
                  {pub.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{pub.publisher}</p>
                <p className="text-sm text-gray-400 leading-relaxed mt-3 max-w-[70ch]">{pub.abstract}</p>
              </div>
              {hasLink && (
                <ArrowUpRight className="hidden md:block w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
              )}
            </Tag>
          )
        })}
      </div>
    </section>
  )
}

export default Publications
