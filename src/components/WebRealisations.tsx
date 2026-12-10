import { motion } from 'framer-motion'
import { Lock, Globe } from 'lucide-react'
import { useL } from '../i18n/useL'
import type { L } from '../i18n/useL'

interface Realisation {
  brand:       string
  logo:        string
  accent:      string
  type:        L
  year:        string
  description: L
  stack:       string[]
  featured?:   boolean
}

const REALISATIONS: Realisation[] = [
  {
    brand:       'Givenchy',
    logo:        '/images/logos/givenchy.svg',
    accent:      '#C9A96E',
    type:        { fr: 'Plateforme événementielle', en: 'Event platform' },
    year:        '2024',
    description: {
      fr: 'Paris Fashion Week — invitations digitales, live streaming, espace presse accrédité, gestion des flux en temps réel.',
      en: 'Paris Fashion Week — digital invitations, live streaming, accredited press area, real-time flow management.',
    },
    stack:       ['Next.js', 'TypeScript', 'Tailwind', 'WebSocket', 'Framer Motion'],
    featured:    true,
  },
  {
    brand:       "L'Oréal",
    logo:        '/images/logos/loreal.svg',
    accent:      '#FF4D8D',
    type:        { fr: 'Portail marketing B2B', en: 'B2B marketing portal' },
    year:        '2024',
    description: {
      fr: 'Outil interne de gestion des campagnes et assets médias pour les équipes marketing mondiales.',
      en: 'Internal tool for managing campaigns and media assets for global marketing teams.',
    },
    stack:       ['React', 'Node.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    brand:       'Prada',
    logo:        '/images/logos/prada.svg',
    accent:      '#C8B89A',
    type:        { fr: 'Site vitrine & CMS headless', en: 'Corporate site & headless CMS' },
    year:        '2024',
    description: {
      fr: 'Architecture Jamstack, Core Web Vitals 95+, internationalisation 8 régions, déploiement edge.',
      en: 'Jamstack architecture, Core Web Vitals 95+, internationalisation across 8 regions, edge deployment.',
    },
    stack:       ['Next.js', 'Prismic', 'TypeScript', 'Tailwind'],
  },
  {
    brand:       'Valentino',
    logo:        '/images/logos/valentino.svg',
    accent:      '#B5121B',
    type:        { fr: 'E-commerce collection capsule', en: 'Capsule collection e-commerce' },
    year:        '2023',
    description: {
      fr: 'Boutique éphémère pour collection limitée — checkout Stripe, réservations, CMS produits.',
      en: 'Pop-up store for a limited collection — Stripe checkout, reservations, product CMS.',
    },
    stack:       ['Next.js', 'Stripe', 'Sanity', 'TypeScript'],
  },
  {
    brand:       'Carolina Herrera',
    logo:        '/images/logos/carolina-herrera.svg',
    accent:      '#DB2777',
    type:        { fr: 'Expérience digitale interactive', en: 'Interactive digital experience' },
    year:        '2024',
    description: {
      fr: 'Lancement de collection — animations GSAP, parallax cinematique, formulaire d\'invitation VIP.',
      en: 'Collection launch — GSAP animations, cinematic parallax, VIP invitation form.',
    },
    stack:       ['React', 'GSAP', 'TypeScript', 'SCSS'],
  },
  {
    brand:       'Caudalie',
    logo:        '/images/logos/caudalie.svg',
    accent:      '#7C3AED',
    type:        { fr: 'Refonte e-commerce', en: 'E-commerce redesign' },
    year:        '2024',
    description: {
      fr: 'Migration headless Shopify, optimisation conversion, Lighthouse 90+, SEO technique complet.',
      en: 'Headless Shopify migration, conversion optimisation, Lighthouse 90+, full technical SEO.',
    },
    stack:       ['Next.js', 'Shopify', 'TypeScript', 'Tailwind'],
  },
]

const fade = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1], delay } },
})

const Card = ({ r, i }: { r: Realisation; i: number }) => {
  const l = useL()
  return (
  <motion.article
    variants={fade(i * 0.06)}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: '-60px' }}
    className="group relative flex flex-col bg-[#0D1117] border border-gray-800/50 hover:border-gray-700/80 transition-colors duration-300 overflow-hidden"
  >
    {/* Brand-colour stripe */}
    <div className="h-[3px] w-full shrink-0" style={{ background: r.accent }} />

    <div className="flex flex-col flex-1 p-5 gap-4">

      {/* Logo + year */}
      <div className="flex items-center justify-between">
        <img
          src={r.logo}
          alt={r.brand}
          className="h-5 w-auto object-contain opacity-50 group-hover:opacity-90 transition-opacity duration-300"
          onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
        />
        <span className="font-code text-[10px] text-gray-800">{r.year}</span>
      </div>

      {/* Type + description */}
      <div className="flex flex-col gap-1.5">
        <span
          className="font-code text-[10px] font-semibold tracking-widest uppercase"
          style={{ color: r.accent }}
        >
          {l(r.type)}
        </span>
        <p className="text-xs text-gray-500 leading-relaxed">
          {l(r.description)}
        </p>
      </div>

      {/* Stack chips */}
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {r.stack.map(s => (
          <span
            key={s}
            className="font-code text-[10px] px-2 py-0.5 bg-gray-900/80 border border-gray-800/80 text-gray-600 group-hover:text-gray-500 transition-colors"
          >
            {s}
          </span>
        ))}
      </div>

      {/* NDA */}
      <div className="flex items-center gap-1.5 pt-3 border-t border-gray-800/50">
        <Lock className="w-2.5 h-2.5 text-gray-800" />
        <span className="font-code text-[9px] text-gray-800">{l({ fr: 'NDA — aperçu sur demande', en: 'NDA — preview on request' })}</span>
      </div>
    </div>

    {/* Hover glow — brand colour bleeds into the dark bg */}
    <div
      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
      style={{ background: `radial-gradient(ellipse 80% 50% at 50% 0%, ${r.accent}10 0%, transparent 70%)` }}
    />
  </motion.article>
  )
}

const WebRealisations = () => {
  const l = useL()
  return (
  <section id="realisations" className="bg-background relative py-20">
    {/* Separator */}
    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent" />

    <div className="container">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10"
      >
        <p className="text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-3 font-medium">{l({ fr: 'Réalisations', en: 'Projects' })}</p>
        <h2 className="font-inter font-black text-white leading-none tracking-tight" style={{ fontSize: 'clamp(32px, 5vw, 60px)' }}>
          {l({ fr: 'Réalisations web', en: 'Web projects' })}
        </h2>
        <p className="text-gray-500 mt-3 text-sm max-w-md">
          {l({
            fr: 'Projets clients — Luxe & Digital. Chaque réalisation sous accord de confidentialité.',
            en: 'Client projects — Luxury & Digital. Every project is under a non-disclosure agreement.',
          })}
        </p>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {REALISATIONS.map((r, i) => <Card key={r.brand} r={r} i={i} />)}
      </div>

      {/* Footer note */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="mt-8 flex items-center gap-2 text-gray-800 font-code text-[11px]"
      >
        <Globe className="w-3 h-3" />
        <span>
          {l({
            fr: "Toutes les réalisations sont confidentielles. Captures et références disponibles lors d'un entretien.",
            en: 'All projects are confidential. Screenshots and references available during an interview.',
          })}
        </span>
      </motion.div>
    </div>
  </section>
  )
}

export default WebRealisations
