import { Github, Linkedin, Flag, Globe, ArrowUpRight } from 'lucide-react'
import { useTranslation } from '../hooks/useLanguage'
import { useL } from '../i18n/useL'
import type { L } from '../i18n/useL'
import { GITHUB_URL, PWN_COLLEGE_URL, ROOTME_URL, LINKEDIN_URL } from '../config/profiles'
import { RECRUITER } from '../config/mode'

const NAV_ALL: { label: L; href: string }[] = [
  { label: { fr: 'Profil', en: 'About' }, href: '#about' },
  { label: { fr: 'Parcours', en: 'Career' }, href: '#experience' },
  { label: { fr: 'Réalisations', en: 'Client work' }, href: '#showcase' },
  { label: { fr: 'Projets', en: 'Projects' }, href: '#projects' },
  { label: { fr: 'Blog & veille CVE', en: 'Blog & CVE watch' }, href: '#blog' },
  { label: { fr: 'Contact', en: 'Contact' }, href: '#contact' },
]

// Version recruteur : sans les réalisations clients
const NAV = RECRUITER ? NAV_ALL.filter(n => n.href !== '#showcase') : NAV_ALL

const LINKS = [
  { label: 'GitHub', href: GITHUB_URL, icon: Github },
  { label: 'LinkedIn', href: LINKEDIN_URL, icon: Linkedin },
  { label: 'pwn.college', href: PWN_COLLEGE_URL, icon: Flag },
  ...(ROOTME_URL ? [{ label: 'Root-Me', href: ROOTME_URL, icon: Flag }] : []),
  ...(RECRUITER ? [] : [{ label: 'ajmtech.fr', href: 'https://ajmtech.fr', icon: Globe }]),
]

const Footer = () => {
  const year = new Date().getFullYear()
  const { t, isLoading } = useTranslation()
  const l = useL()
  const copyright = isLoading ? `© ${year} Alexandre UZAN.` : t('common').footer.copyright(year)

  return (
    <footer className="relative bg-[#0A0C10] px-8 md:px-14 pt-16 pb-10">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] gap-10">
        <div>
          <p className="font-inter font-black text-white text-2xl tracking-tight">Alexandre UZAN</p>
          <p className="text-sm text-gray-500 mt-2 max-w-sm leading-relaxed">
            {RECRUITER
              ? l({ fr: 'Analyste SOC / DevSecOps, Master 2 Cybersécurité, basé à Paris. Disponible en CDI dès septembre 2027.', en: 'SOC Analyst / DevSecOps, Cybersecurity Master student based in Paris. Available for a permanent role from September 2027.' })
              : l({ fr: 'Ingénieur cybersécurité et développeur fullstack, basé à Paris. Plateformes web sur mesure via ajmtech.fr.', en: 'Cybersecurity engineer and fullstack developer based in Paris. Custom web platforms via ajmtech.fr.' })}
          </p>
        </div>

        <nav aria-label={l({ fr: 'Pied de page', en: 'Footer' })}>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gray-600 mb-4">Navigation</p>
          <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6">
            {NAV.map(n => (
              <li key={n.href}>
                <a href={n.href} className="text-sm text-gray-400 hover:text-white transition-colors">{l(n.label)}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gray-600 mb-4">{l({ fr: 'Ailleurs', en: 'Elsewhere' })}</p>
          <ul className="space-y-2.5">
            {LINKS.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <link.icon className="w-4 h-4 text-gray-600 group-hover:text-indigo-400 transition-colors" />
                  {link.label}
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-60 transition-opacity" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14 pt-6 border-t border-zinc-800/70 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-600">
        <p>{copyright}</p>
        <p>{l({ fr: 'Conçu et développé par Alexandre Uzan', en: 'Designed and built by Alexandre Uzan' })}</p>
      </div>
    </footer>
  )
}

export default Footer
