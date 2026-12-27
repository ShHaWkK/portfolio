import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, Shield, Code2 } from 'lucide-react'
import { useL } from '../i18n/useL'
import type { L } from '../i18n/useL'
import { RECRUITER } from '../config/mode'

const STATS_FREELANCE: { value: L; label: L; color: string }[] = [
  { value: { fr: '4 ans', en: '4 yrs' },   label: { fr: "d'expérience", en: 'of experience' },          color: '#6366F1' },
  { value: { fr: 'Top 5 %', en: 'Top 5%' }, label: { fr: 'pwn.college', en: 'pwn.college' },            color: '#818CF8' },
  { value: { fr: '8+', en: '8+' },          label: { fr: 'clients grands comptes', en: 'major clients' }, color: '#10B981' },
  { value: { fr: '6+', en: '6+' },          label: { fr: 'projets open source', en: 'open-source projects' }, color: '#71717A' },
]

const ROLES_FREELANCE: { icon: typeof Code2; label: L; sub: L; color: string }[] = [
  { icon: Code2,  label: { fr: 'Développeur fullstack', en: 'Fullstack developer' },      sub: { fr: "4 ans d'expérience", en: '4 years of experience' }, color: '#6366F1' },
  { icon: Shield, label: { fr: 'Ingénieur cybersécurité', en: 'Cybersecurity engineer' }, sub: { fr: 'Offensive & défensive', en: 'Offensive & defensive' }, color: '#818CF8' },
]

// Version recruteur (VITE_PROFILE=recruteur) : mêmes blocs, sans la partie freelance
const STATS_RECRUITER: { value: L; label: L; color: string }[] = [
  { value: { fr: '2 ans+', en: '2+ yrs' },   label: { fr: "d'expérience terrain", en: 'hands-on experience' },            color: '#6366F1' },
  { value: { fr: 'Top 5 %', en: 'Top 5%' },  label: { fr: 'pwn.college', en: 'pwn.college' },            color: '#818CF8' },
  { value: { fr: 'M2', en: 'MSc' },           label: { fr: 'Cybersécurité (ESGI)', en: 'Cybersecurity (ESGI)' }, color: '#10B981' },
  { value: { fr: '6+', en: '6+' },            label: { fr: 'projets open source', en: 'open-source projects' }, color: '#71717A' },
]

const ROLES_RECRUITER: { icon: typeof Code2; label: L; sub: L; color: string }[] = [
  { icon: Shield, label: { fr: 'Analyste SOC / DevSecOps', en: 'SOC Analyst / DevSecOps' }, sub: { fr: 'Chez BSRQ MEDIA depuis 2024', en: 'At BSRQ MEDIA since 2024' }, color: '#6366F1' },
  { icon: Code2,  label: { fr: 'Ingénieur cybersécurité', en: 'Cybersecurity engineer' },    sub: { fr: 'Offensive & défensive', en: 'Offensive & defensive' }, color: '#818CF8' },
]

const STATS = RECRUITER ? STATS_RECRUITER : STATS_FREELANCE
const ROLES = RECRUITER ? ROLES_RECRUITER : ROLES_FREELANCE

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay } },
})

const Hero = () => {
  const l = useL()
  return (
  <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden py-24">

    {/* Subtle ambient gradient */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ background: 'radial-gradient(ellipse 60% 50% at 20% 50%, rgba(99,102,241,0.04) 0%, transparent 70%)' }}
    />

    {/* Layout: text left + photo right */}
    <div className="relative z-10 flex items-center gap-0 px-8 md:px-14">

      {/* ── Left — text content ── */}
      <div className="flex-1 min-w-0 max-w-2xl">

        {/* Dual-role badges */}
        <motion.div
          variants={fadeUp(0)}
          initial="hidden"
          animate="show"
          className="flex flex-wrap gap-3 mb-10"
        >
          {ROLES.map(r => (
            <div
              key={r.label.fr}
              className="inline-flex items-center gap-2.5 px-4 py-2 border text-sm"
              style={{ borderColor: `${r.color}25`, background: `${r.color}06` }}
            >
              <r.icon className="w-3.5 h-3.5 shrink-0" style={{ color: r.color }} />
              <span className="font-semibold text-white text-xs">{l(r.label)}</span>
              <span
                className="text-[10px] px-1.5 py-0.5"
                style={{ color: r.color, background: `${r.color}12` }}
              >
                {l(r.sub)}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUp(0.1)}
          initial="hidden"
          animate="show"
          className="font-black leading-[0.9] tracking-tight text-white mb-8"
          style={{ fontSize: 'clamp(48px, 7.5vw, 96px)' }}
        >
          {l({ fr: 'Je construis.', en: 'I build.' })}<br />
          {l({ fr: 'Je sécurise.', en: 'I secure.' })}<br />
          <span style={{ color: '#6366F1' }}>{l({ fr: 'Je livre.', en: 'I deliver.' })}</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={fadeUp(0.2)}
          initial="hidden"
          animate="show"
          className="text-zinc-400 text-base leading-relaxed max-w-lg mb-4"
        >
          {RECRUITER ? (
            <>
              {l({ fr: 'Analyste SOC / DevSecOps chez BSRQ MEDIA et en Master 2 Cybersécurité (ESGI), avec', en: 'SOC Analyst / DevSecOps at BSRQ MEDIA and Cybersecurity Master student (ESGI), with' })}{' '}
              <span className="text-white font-semibold">{l({ fr: "plus de 2 ans d'expérience", en: 'over 2 years of experience' })}</span>{' '}
              {l({ fr: 'en détection, réponse aux incidents, réseau et automatisation.', en: 'in detection, incident response, networking and automation.' })}
            </>
          ) : (
            <>
            {l({ fr: 'Développeur fullstack et ingénieur cybersécurité avec', en: 'Fullstack developer and cybersecurity engineer with' })}{' '}
            <span className="text-white font-semibold">{l({ fr: "4 ans d'expérience", en: '4 years of experience' })}</span>{' '}
            {l({ fr: "dans la conception d'applications web complexes — de l'architecture au déploiement.", en: 'building complex web applications — from architecture to deployment.' })}
            </>
          )}
        </motion.p>

        <motion.p
          variants={fadeUp(0.22)}
          initial="hidden"
          animate="show"
          className="text-zinc-500 text-sm leading-relaxed max-w-lg mb-10"
        >
          {RECRUITER ? (
            l({ fr: 'Environnement critique : mission Arianespace (Kourou – métropole) · Disponible en CDI dès septembre 2027', en: 'Critical environment: Arianespace assignment (Kourou – mainland France) · Available for a permanent role from September 2027' })
          ) : (
            <>
            {l({ fr: 'Expertise sécurité offensive · Réalisations via', en: 'Offensive security expertise · Projects delivered via' })}{' '}
            <a
              href="https://ajmtech.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-indigo-300 transition-colors underline underline-offset-4 decoration-white/20"
            >
              ajmtech.fr
            </a>{' '}
            {l({ fr: "pour Givenchy, L'Oréal, Hermès, Prada, Caudalie…", en: "for Givenchy, L'Oréal, Hermès, Prada, Caudalie…" })}
            </>
          )}
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp(0.3)}
          initial="hidden"
          animate="show"
          className="flex flex-wrap gap-3 mb-14"
        >
          <button
            type="button"
            onClick={() => document.getElementById(RECRUITER ? 'experience' : 'showcase')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#09090B] font-semibold text-sm hover:bg-gray-100 transition-colors"
          >
            {RECRUITER ? l({ fr: 'Voir mon parcours', en: 'See my experience' }) : l({ fr: 'Voir mes réalisations', en: 'See my work' })}
            <ArrowRight className="w-4 h-4" />
          </button>
          {!RECRUITER && (
          <a
            href="https://ajmtech.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-indigo-500/40 text-indigo-400 text-sm hover:border-indigo-500 hover:bg-indigo-500/10 transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            ajmtech.fr
          </a>
          )}
          <button
            type="button"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-800 text-zinc-500 text-sm hover:border-zinc-600 hover:text-zinc-300 transition-all"
          >
            {l({ fr: 'Me contacter', en: 'Contact me' })}
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={fadeUp(0.4)}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-zinc-800/30 border border-zinc-800/60 overflow-hidden"
        >
          {STATS.map(s => (
            <div key={s.label.fr} className="bg-[#09090B] px-5 py-5 hover:bg-[#111113] transition-colors">
              <p className="font-black text-2xl mb-1" style={{ color: s.color }}>{l(s.value)}</p>
              <p className="text-[10px] text-zinc-600 leading-snug">{l(s.label)}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Right — photo ── */}
      <motion.div
        initial={{ opacity: 0, x: 32 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex flex-col items-center shrink-0 ml-16 xl:ml-24"
      >
        <div className="relative" style={{ width: 260, height: 340 }}>
          {/* Subtle corner accents */}
          <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-zinc-600/50" />
          <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-zinc-600/50" />
          <div className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-zinc-600/50" />
          <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-zinc-600/50" />

          {/* Photo */}
          <img
            src="/images/face.jpg"
            alt="Alexandre Uzan"
            className="w-full h-full object-cover object-top"
            style={{ filter: 'grayscale(0.15) brightness(0.9) contrast(1.05)' }}
          />

          {/* Bottom fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/50 via-transparent to-transparent" />
        </div>

        <div className="mt-4 text-center">
          <p className="font-semibold text-white text-sm">Alexandre Uzan</p>
          <p className="text-[10px] text-zinc-600 mt-0.5 tracking-wider">
            ESGI · Paris
          </p>
        </div>
      </motion.div>

    </div>
  </section>
  )
}

export default Hero
