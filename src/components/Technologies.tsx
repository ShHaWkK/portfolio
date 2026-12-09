import { motion } from 'framer-motion'
import SectionHeader, { sectionShell, sectionDivider, fadeUp } from './SectionHeader'
import { useTranslation } from '../hooks/useLanguage'
import {
  siPython,
  siJavascript,
  siTypescript,
  siPhp,
  siGo,
  siCplusplus,
  siGnubash,
  siReact,
  siPostgresql,
  siMysql,
  siSqlite,
  siMicrosoftazure,
  siHeroku,
  siRender,
  siVisualstudiocode,
  siDocker,
  siGit,
  siWireshark,
  siBurpsuite,
  siMetasploit,
  siHtml5,
  siCss3,
  siRust,
  siArchlinux,
  siFedora,
  siKalilinux,
  siApple,
  siWindows,
  siTerraform,
  siAngular,
  siAmazonaws,
  siOracle,
} from 'simple-icons/icons'

const SECTION_LABELS: Record<string, string> = {
  languages: 'Langages',
  frameworks: 'Frameworks',
  databases: 'Bases de données',
  software: 'Outils',
  os: 'Systèmes',
  cloud: 'Cloud & infra',
}

interface Item { name: string }

// Brand colours that are too dark to read on the dark background get a light grey.
const iconFill = (hex: string) => {
  const n = parseInt(hex, 16)
  const lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
  return lum < 0.35 ? '#D4D4D8' : `#${hex}`
}

const Technologies = () => {
  const { t, isLoading } = useTranslation()
  if (isLoading) return <section id="technologies" className={`${sectionShell} min-h-[400px] bg-[#0D1117]`} />

  const content = t('technologies')
  const brandIcons: Record<string, { path: string; hex: string }> = {
    Python: siPython,
    JavaScript: siJavascript,
    TypeScript: siTypescript,
    PHP: siPhp,
    Go: siGo,
    'C/C++': siCplusplus,
    Bash: siGnubash,
    HTML5: siHtml5,
    CSS3: siCss3,
    Rust: siRust,
    React: siReact,
    PostgreSQL: siPostgresql,
    MySQL: siMysql,
    SQLite: siSqlite,
    Azure: siMicrosoftazure,
    Heroku: siHeroku,
    Render: siRender,
    VSCode: siVisualstudiocode,
    Docker: siDocker,
    Git: siGit,
    Wireshark: siWireshark,
    'Burp Suite': siBurpsuite,
    Metasploit: siMetasploit,
    'Arch Linux': siArchlinux,
    'Fedora 42': siFedora,
    'Kali Linux': siKalilinux,
    macOS: siApple,
    Windows: siWindows,
    Terraform: siTerraform,
    Angular:      { ...siAngular,    hex: 'DD0031' },
    AWS:          { ...siAmazonaws,  hex: 'FF9900' },
    'Oracle / PL-SQL': siOracle,
  }

  const sections = Object.entries(content.sections || {}) as [string, { label: string; items: Item[] }][]

  return (
    <section id="technologies" className={`${sectionShell} bg-[#0D1117]`}>
      {sectionDivider}
      <SectionHeader
        eyebrow="Environnement"
        title={content.title}
        intro="Langages, outils et environnements que j'utilise en projet comme en production."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-px bg-zinc-800/60 border border-zinc-800/60">
        {sections.map(([key, sec], i) => (
          <motion.div key={key} {...fadeUp(i * 0.04)} className="bg-[#0D1117] p-6">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-5">
              {SECTION_LABELS[key] || sec.label}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {sec.items.map(item => {
                const brand = brandIcons[item.name]
                return (
                  <li
                    key={item.name}
                    className="inline-flex items-center gap-2 text-sm text-gray-300 border border-zinc-800 bg-white/[0.02] px-3 py-1.5 hover:border-zinc-600 transition-colors"
                  >
                    {brand && (
                      <svg role="img" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" className="shrink-0">
                        <path d={brand.path} fill={iconFill(brand.hex)} />
                      </svg>
                    )}
                    {item.name}
                  </li>
                )
              })}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Technologies
