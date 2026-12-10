import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight, ExternalLink, Mail, Globe, Code2,
  ShoppingCart, Shield, Smartphone, Wrench,
  ChevronLeft, ChevronRight, X, Maximize2, CheckCircle2,
} from 'lucide-react'
import { useL, type L } from '../i18n/useL'

const ACCENT = '#818CF8'

//  Services

const SERVICES: { icon: typeof Globe; title: L; featured?: boolean; items: L<string[]> }[] = [
  {
    icon: Globe,
    title: { fr: 'Sites web & vitrines', en: 'Websites & showcases' },
    items: {
      fr: ['Site vitrine premium sur mesure', 'Landing page & page de vente', 'Blog / portfolio', 'SEO technique & performances', 'Responsive mobile-first'],
      en: ['Custom premium showcase website', 'Landing & sales pages', 'Blog / portfolio', 'Technical SEO & performance', 'Mobile-first responsive design'],
    },
  },
  {
    icon: ShoppingCart,
    title: { fr: 'E-commerce', en: 'E-commerce' },
    items: {
      fr: ['Boutique en ligne sur mesure', 'Catalogue produits & filtres', "Panier & tunnel d'achat", 'Paiement (Stripe, PayPal…)', 'Back-office & gestion des stocks'],
      en: ['Custom online store', 'Product catalogue & filters', 'Cart & checkout flow', 'Payments (Stripe, PayPal…)', 'Back office & stock management'],
    },
  },
  {
    icon: Code2,
    title: { fr: 'Applications web', en: 'Web applications' },
    featured: true,
    items: {
      fr: ['Plateforme événementielle', 'Système de réservation (booking)', 'Espace client & tableau de bord', 'Live streaming & quiz interactif', 'Chat & notifications temps réel', 'Application SaaS & multi-tenant'],
      en: ['Event platform', 'Booking system', 'Customer area & dashboard', 'Live streaming & interactive quiz', 'Real-time chat & notifications', 'Multi-tenant SaaS application'],
    },
  },
  {
    icon: Smartphone,
    title: { fr: 'Applications mobiles', en: 'Mobile apps' },
    items: {
      fr: ['Application iOS & Android', 'React Native (cross-platform)', 'Interface utilisateur native', 'Notifications push', 'Synchronisation avec l’API backend'],
      en: ['iOS & Android app', 'React Native (cross-platform)', 'Native user interface', 'Push notifications', 'Backend API sync'],
    },
  },
  {
    icon: Wrench,
    title: { fr: 'Logiciels sur mesure', en: 'Custom software' },
    items: {
      fr: ['CRM & ERP personnalisé', "Outil interne d'entreprise", 'Automatisation de processus', 'Tableaux de bord & reporting', 'Intégration d’API tierces'],
      en: ['Custom CRM & ERP', 'Internal business tools', 'Process automation', 'Dashboards & reporting', 'Third-party API integration'],
    },
  },
  {
    icon: Shield,
    title: { fr: 'Sécurité & conformité web', en: 'Web security & compliance' },
    items: {
      fr: ['Audit de sécurité applicative', 'Mise en conformité RGPD', 'Accompagnement ISO 27001', 'Protection contre les attaques (XSS, SQLi…)', 'Politique de sécurité & cookies'],
      en: ['Application security audit', 'GDPR compliance', 'ISO 27001 support', 'Protection against attacks (XSS, SQLi…)', 'Security & cookie policies'],
    },
  },
]

const STACK: { label: L; items: string[] }[] = [
  { label: { fr: 'Frontend', en: 'Frontend' },       items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
  { label: { fr: 'Backend', en: 'Backend' },         items: ['Node.js', 'Express', 'API REST / GraphQL', 'WebSocket', 'PostgreSQL', 'MongoDB'] },
  { label: { fr: 'Mobile', en: 'Mobile' },           items: ['React Native', 'Expo', 'iOS', 'Android'] },
  { label: { fr: 'Sécurité', en: 'Security' },       items: ['RGPD', 'ISO 27001', 'OWASP', 'Audit', 'Pentest web'] },
  { label: { fr: 'Déploiement', en: 'Deployment' },  items: ['Vercel', 'Docker', 'Nginx', 'CI/CD', 'AWS / VPS'] },
]

const PROCESS: { n: string; title: L; desc: L }[] = [
  { n: '01', title: { fr: 'Cadrage', en: 'Scoping' },
    desc: { fr: 'On discute de votre besoin, vos objectifs et contraintes. Devis détaillé sous 48 h.', en: 'We discuss your needs, goals and constraints. Detailed quote within 48 h.' } },
  { n: '02', title: { fr: 'Design', en: 'Design' },
    desc: { fr: 'Maquettes et prototypes interactifs pour valider chaque écran avant le développement.', en: 'Mock-ups and interactive prototypes to approve every screen before development.' } },
  { n: '03', title: { fr: 'Développement', en: 'Development' },
    desc: { fr: 'Développement itératif avec accès à une démo en continu et des points réguliers.', en: 'Iterative development with a live demo and regular check-ins.' } },
  { n: '04', title: { fr: 'Livraison', en: 'Delivery' },
    desc: { fr: 'Tests complets, optimisations, mise en production et transfert du projet.', en: 'Full testing, optimisation, production deployment and project handover.' } },
]

//  Clients

const CLIENTS: { id: string; label: string; type: L; accent: string; href?: string; images: string[] }[] = [
  {
    id: 'givenchy', label: 'Givenchy × Kenzo', type: { fr: 'Plateforme événementielle', en: 'Event platform' }, accent: '#C9A96E',
    images: [
      '/images/showcase/givenchy/givenchy1.png',
      '/images/showcase/givenchy/givenchy2.png',
      '/images/showcase/givenchy/givenchy3.png',
      '/images/showcase/givenchy/givenchy4.png',
    ],
  },
  {
    id: 'oreal', label: "L'Oréal", type: { fr: 'E-commerce beauté', en: 'Beauty e-commerce' }, accent: '#FF2D55',
    images: [
      '/images/showcase/oreal/accueil_oreal.png',
      '/images/showcase/oreal/catalog.png',
      '/images/showcase/oreal/filter.png',
      '/images/showcase/oreal/product.png',
      '/images/showcase/oreal/newsletter.png',
    ],
  },
  {
    id: 'hermes', label: 'Hermès', type: { fr: 'Expérience digitale', en: 'Digital experience' }, accent: '#E07B39',
    images: ['/images/showcase/hermes/login.png', '/images/showcase/hermes/quizz.png'],
  },
  {
    id: 'rabanne', label: 'Rabanne', type: { fr: 'Expérience immersive', en: 'Immersive experience' }, accent: '#F5A623',
    images: [
      '/images/showcase/rabanne/rabanne0.png',
      '/images/showcase/rabanne/rabanne1.png',
      '/images/showcase/rabanne/rabanne2.png',
      '/images/showcase/rabanne/rabanne3.png',
    ],
  },
  {
    id: 'carolina', label: 'Carolina Herrera', type: { fr: 'Plateforme événementielle', en: 'Event platform' }, accent: '#DB2777',
    images: [
      '/images/showcase/carolina/accueil.png',
      '/images/showcase/carolina/login.png',
      '/images/showcase/carolina/chat_and_live.png',
      '/images/showcase/carolina/quizz.png',
      '/images/showcase/carolina/quizz2.png',
      '/images/showcase/carolina/answer_quiz.png',
    ],
  },
  {
    id: 'caudalie', label: 'Caudalie', type: { fr: 'Application iOS', en: 'iOS app' }, accent: '#7C3AED',
    images: [
      '/images/showcase/caudalie/accueil.png',
      '/images/showcase/caudalie/chat.png',
      '/images/showcase/caudalie/chat2.png',
    ],
  },
  {
    id: 'issva', label: 'ISSVA', type: { fr: 'Plateforme de conférences', en: 'Conference platform' }, accent: '#5E8EFF',
    images: [
      '/images/showcase/issva/accueil.png',
      '/images/showcase/issva/live.png',
      '/images/showcase/issva/login.png',
      '/images/showcase/issva/sessions.png',
    ],
  },
  {
    id: 'atee', label: 'ATEE', type: { fr: 'Congrès digitaux', en: 'Digital conferences' }, accent: '#0D9488',
    images: [
      '/images/showcase/atee/accueil.png',
      '/images/showcase/atee/replay.png',
      '/images/showcase/atee/pdf.png',
    ],
  },
  {
    id: 'wallets', label: 'Wallets', type: { fr: 'SaaS de cartes de fidélité digitales', en: 'Digital loyalty card SaaS' }, accent: '#9A4DFF',
    href: 'https://wallet-poc-tau.vercel.app',
    images: [
      '/images/showcase/wallets/accueil.png',
      '/images/showcase/wallets/besoin.png',
      '/images/showcase/wallets/dasboard-client.png',
      '/images/showcase/wallets/subscribe.png',
    ],
  },
  {
    id: 'first-conseil', label: 'First Conseil', type: { fr: 'Site vitrine ESN', en: 'IT consultancy website' }, accent: '#E63312',
    href: 'https://www.first-conseil.com',
    images: [],
  },
]

//  Lightbox 

const Lightbox = ({ images, idx: init, onClose }: { images: string[]; idx: number; onClose: () => void }) => {
  const l = useL()
  const [idx, setIdx] = useState(init)
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      <button type="button" aria-label={l({ fr: 'Fermer', en: 'Close' })} onClick={onClose}
        className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center border border-white/10 text-gray-400 hover:text-white transition-colors">
        <X className="w-4 h-4" />
      </button>
      <button type="button" aria-label={l({ fr: 'Précédent', en: 'Previous' })}
        onClick={e => { e.stopPropagation(); setIdx(i => (i - 1 + images.length) % images.length) }}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-white/10 text-gray-300 hover:text-white transition-colors">
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button type="button" aria-label={l({ fr: 'Suivant', en: 'Next' })}
        onClick={e => { e.stopPropagation(); setIdx(i => (i + 1) % images.length) }}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-white/10 text-gray-300 hover:text-white transition-colors">
        <ChevronRight className="w-5 h-5" />
      </button>
      <AnimatePresence mode="wait">
        <motion.img key={idx} src={images[idx]}
          initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
          className="max-w-[86vw] max-h-[85vh] object-contain"
          onClick={e => e.stopPropagation()}
          onError={e => { e.currentTarget.src = '/images/showcase/placeholder.svg' }} />
      </AnimatePresence>
      <div className="absolute bottom-4 inset-x-0 flex justify-center gap-1.5">
        {images.map((_, i) => (
          <button key={i} type="button" aria-label={`Image ${i + 1}`}
            onClick={e => { e.stopPropagation(); setIdx(i) }}
            className="w-1.5 h-1.5 rounded-full transition-all"
            style={{ background: i === idx ? '#fff' : 'rgba(255,255,255,0.2)' }} />
        ))}
      </div>
    </motion.div>
  )
}

//  ImageGrid 

const ImageGrid = ({ images, accent, href, label, onOpen }: { images: string[]; accent?: string; href?: string; label?: string; onOpen: (i: number) => void }) => {
  const l = useL()
  const n = images.length

  if (n === 0) return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className="flex items-center justify-center gap-3 py-16 border-y border-gray-800/60 hover:bg-white/[0.02] transition-colors group">
      <span className="text-sm" style={{ color: accent }}>{l({ fr: `Voir ${label} en ligne`, en: `Visit ${label}` })}</span>
      <ExternalLink className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity" style={{ color: accent }} />
    </a>
  )

  const cell = (src: string, i: number, cls = '') => (
    <div key={i} className={`overflow-hidden cursor-zoom-in group relative ${cls}`} onClick={() => onOpen(i)}>
      <img src={src} alt={l({ fr: `Capture ${i + 1}`, en: `Screenshot ${i + 1}` })}
        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
        onError={e => { e.currentTarget.src = '/images/showcase/placeholder.svg' }} />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
        <Maximize2 className="w-4 h-4 text-white opacity-0 group-hover:opacity-70 transition-opacity" />
      </div>
    </div>
  )

  if (n === 1) return <div style={{ height: 440 }}>{cell(images[0], 0, 'w-full h-full')}</div>
  if (n === 2) return <div className="grid grid-cols-2 gap-[3px]" style={{ height: 380 }}>{images.map((s, i) => cell(s, i, 'h-full'))}</div>
  if (n === 3) return (
    <div className="grid grid-cols-2 gap-[3px]" style={{ gridTemplateRows: 'repeat(2, 220px)' }}>
      {cell(images[0], 0, 'row-span-2')}
      {cell(images[1], 1)}
      {cell(images[2], 2)}
    </div>
  )
  if (n === 4) return (
    <div className="flex flex-col gap-[3px]">
      <div style={{ height: 320 }}>{cell(images[0], 0, 'w-full h-full')}</div>
      <div className="grid grid-cols-3 gap-[3px]" style={{ height: 180 }}>
        {images.slice(1).map((s, i) => cell(s, i + 1, 'h-full'))}
      </div>
    </div>
  )
  if (n === 5) return (
    <div className="flex flex-col gap-[3px]">
      <div style={{ height: 300 }}>{cell(images[0], 0, 'w-full h-full')}</div>
      <div className="grid grid-cols-4 gap-[3px]" style={{ height: 160 }}>
        {images.slice(1).map((s, i) => cell(s, i + 1, 'h-full'))}
      </div>
    </div>
  )
  return (
    <div className="grid grid-cols-3 gap-[3px]">
      {images.map((s, i) => cell(s, i, 'h-[200px] md:h-[240px]'))}
    </div>
  )
}

//  Page

const WebPage = () => {
  const l = useL()
  const [lb, setLb]               = useState<{ images: string[]; idx: number } | null>(null)
  const [activeClient, setActive] = useState(0)
  const client = CLIENTS[activeClient]

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const nav: [string, L][] = [
    ['services-web', { fr: 'Services', en: 'Services' }],
    ['realisations-web', { fr: 'Réalisations', en: 'Work' }],
    ['process-web', { fr: 'Méthode', en: 'Process' }],
    ['contact-web', { fr: 'Contact', en: 'Contact' }],
  ]

  const stats: { v: L; l: L }[] = [
    { v: { fr: '8+', en: '8+' },          l: { fr: 'clients grands comptes', en: 'major brand clients' } },
    { v: { fr: '4 ans', en: '4 years' },  l: { fr: 'd’expérience fullstack', en: 'fullstack experience' } },
    { v: { fr: '100 %', en: '100%' },     l: { fr: 'projets livrés', en: 'projects delivered' } },
    { v: { fr: 'Remote', en: 'Remote' },  l: { fr: 'Paris & partout', en: 'Paris & anywhere' } },
  ]

  const facts: { label: L; value: L }[] = [
    { label: { fr: 'Réponse', en: 'Reply' }, value: { fr: '< 24 h', en: '< 24 h' } },
    { label: { fr: 'Devis', en: 'Quote' },   value: { fr: 'Gratuit', en: 'Free' } },
    { label: { fr: 'Zone', en: 'Area' },     value: { fr: 'Paris & remote', en: 'Paris & remote' } },
  ]

  const eyebrow = 'text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-3 font-medium'

  return (
    <div className="min-h-screen bg-[#07090D] text-white">
      <AnimatePresence>{lb && <Lightbox images={lb.images} idx={lb.idx} onClose={() => setLb(null)} />}</AnimatePresence>

      {/*  Header  */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#07090D]/90 backdrop-blur-md border-b border-white/[0.05]">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-white transition-colors">
              <ChevronLeft className="w-3.5 h-3.5" /> Portfolio
            </a>
            <span className="text-gray-800">·</span>
            <span className="font-semibold text-white text-sm">Alexandre Uzan</span>
            <span className="text-[10px] text-indigo-300 border border-indigo-500/30 px-2 py-0.5 ml-1 hidden sm:inline">
              {l({ fr: 'Dev web & mobile', en: 'Web & mobile dev' })}
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-5 text-xs text-gray-500">
            {nav.map(([id, label]) => (
              <button key={id} type="button" onClick={() => scrollTo(id)} className="hover:text-white transition-colors">{l(label)}</button>
            ))}
          </nav>
          <button type="button" onClick={() => scrollTo('contact-web')}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-[#07090D] font-semibold text-xs hover:bg-gray-100 transition-colors">
            {l({ fr: 'Discuter du projet', en: 'Discuss your project' })} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/*  Hero  */}
      <section className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <p className="text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-6 font-medium">
            {l({ fr: 'Développeur fullstack · 4 ans d’expérience · Paris / remote', en: 'Fullstack developer · 4 years of experience · Paris / remote' })}
          </p>
          <h1 className="font-black text-white leading-[0.9] tracking-tight mb-6"
            style={{ fontSize: 'clamp(40px, 6.5vw, 82px)' }}>
            {l({ fr: 'Sites, apps, logiciels —', en: 'Websites, apps, software —' })}<br />
            <span style={{ color: ACCENT }}>{l({ fr: 'tout ce dont votre entreprise a besoin.', en: 'everything your business needs.' })}</span>
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mb-8">
            {l({
              fr: 'Du site vitrine à la plateforme e-commerce complexe, en passant par les applications mobiles, les logiciels sur mesure et la mise en conformité',
              en: 'From showcase websites to complex e-commerce platforms, including mobile apps, custom software and',
            })}{' '}
            <strong className="text-white">{l({ fr: 'RGPD / ISO 27001', en: 'GDPR / ISO 27001 compliance' })}</strong>.{' '}
            {l({ fr: 'Clients :', en: 'Clients:' })} Givenchy, L'Oréal, Hermès, Rabanne, Carolina Herrera, Caudalie…
          </p>

          <div className="flex flex-wrap gap-3 mb-12">
            <button type="button" onClick={() => scrollTo('services-web')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#07090D] font-semibold text-sm hover:bg-gray-100 transition-colors">
              {l({ fr: 'Voir les services', en: 'See services' })} <ArrowRight className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => scrollTo('realisations-web')}
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-700 text-gray-300 text-sm hover:border-gray-500 hover:text-white transition-all">
              {l({ fr: 'Voir les réalisations', en: 'See my work' })}
            </button>
          </div>

          {/* Key figures */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-gray-800/30 border border-gray-800/60 overflow-hidden">
            {stats.map((s, i) => (
              <div key={i} className="bg-[#0D1117] px-5 py-5">
                <p className={`font-black text-2xl mb-1 ${i === 0 ? 'text-indigo-300' : 'text-white'}`}>{l(s.v)}</p>
                <p className="text-[11px] text-gray-500 leading-snug">{l(s.l)}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/*  Services  */}
      <section id="services-web" className="py-20 border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className={eyebrow}>{l({ fr: 'Ce que je fais', en: 'What I do' })}</p>
            <h2 className="font-black text-white leading-none tracking-tight mb-3"
              style={{ fontSize: 'clamp(30px, 4vw, 52px)' }}>
              {l({ fr: 'Services', en: 'Services' })}
            </h2>
            <p className="text-gray-500 text-sm mb-12 max-w-lg">
              {l({ fr: 'De la conception à la mise en ligne — une expertise complète pour tous vos projets digitaux.', en: 'From design to launch — end-to-end expertise for all your digital projects.' })}
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.map((s, i) => (
              <motion.div key={s.title.fr}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className={`relative flex flex-col p-6 border transition-colors duration-200 ${
                  s.featured
                    ? 'border-indigo-500/40 bg-indigo-500/5 hover:border-indigo-500/60'
                    : 'border-gray-800/60 bg-[#080B10] hover:border-gray-700'
                }`}
              >
                {s.featured && <div className="absolute top-0 inset-x-0 h-[2px]" style={{ background: ACCENT }} />}
                <div className="w-9 h-9 flex items-center justify-center border border-indigo-500/30 bg-indigo-500/10 mb-4">
                  <s.icon className="w-4 h-4 text-indigo-300" />
                </div>
                <h3 className="font-bold text-white text-sm mb-4">{l(s.title)}</h3>
                <ul className="space-y-2 flex-1">
                  {l(s.items).map(it => (
                    <li key={it} className="flex items-start gap-2 text-xs text-gray-400">
                      <CheckCircle2 className="w-3 h-3 shrink-0 mt-[1px] text-indigo-400" />
                      {it}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Stack */}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="mt-8 border border-gray-800/60 p-6">
            <p className="text-[11px] text-gray-500 tracking-[0.2em] uppercase mb-5">{l({ fr: 'Stack technique', en: 'Tech stack' })}</p>
            <div className="grid sm:grid-cols-3 lg:grid-cols-5 gap-6">
              {STACK.map(cat => (
                <div key={cat.label.fr}>
                  <p className="text-[11px] text-indigo-400 tracking-[0.15em] uppercase mb-3">{l(cat.label)}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map(it => (
                      <span key={it} className="text-[11px] text-gray-400 border border-gray-800/80 px-2 py-1">
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/*  Work  */}
      <section id="realisations-web" className="py-20 border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className={eyebrow}>{l({ fr: 'Références', en: 'References' })}</p>
            <h2 className="font-black text-white leading-none tracking-tight mb-12"
              style={{ fontSize: 'clamp(30px, 4vw, 52px)' }}>
              {l({ fr: 'Ils m’ont fait confiance', en: 'They trusted me' })}
            </h2>
          </motion.div>

          {/* Client tabs — scrollable */}
          <div className="flex overflow-x-auto border-b border-gray-800/40 gap-0 mb-0">
            {CLIENTS.map((c, i) => (
              <button key={c.id} type="button" onClick={() => setActive(i)}
                className={`relative flex items-center gap-2 pb-3 pt-1 pr-6 text-xs whitespace-nowrap transition-colors duration-200 ${
                  i === activeClient ? 'text-white' : 'text-gray-600 hover:text-gray-400'
                }`}>
                <span className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: c.accent, opacity: i === activeClient ? 1 : 0.3 }} />
                {c.label}
                {i === activeClient && (
                  <motion.div layoutId="web-tab" className="absolute bottom-0 left-0 right-6 h-[2px]"
                    style={{ background: c.accent }}
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }} />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={client.id}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}>
              <div className="py-5 flex items-center justify-between">
                <div>
                  <h3 className="font-black text-white text-2xl md:text-3xl">{client.label}</h3>
                  <p className="text-xs mt-1" style={{ color: client.accent }}>{l(client.type)}</p>
                </div>
                {client.href ? (
                  <a href={client.href} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] border px-2 py-1 transition-colors"
                    style={{ color: client.accent, borderColor: `${client.accent}50` }}>
                    {l({ fr: 'Voir le site', en: 'Visit website' })} <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-[11px] text-gray-600 border border-gray-800 px-2 py-1">{l({ fr: 'Confidentiel', en: 'Confidential' })}</span>
                )}
              </div>
              <ImageGrid images={client.images} accent={client.accent} href={client.href} label={client.label}
                onOpen={i => setLb({ images: client.images, idx: i })} />
            </motion.div>
          </AnimatePresence>

          {/* Dots navigation */}
          <div className="flex justify-center gap-2 mt-6">
            {CLIENTS.map((c, i) => (
              <button key={c.id} type="button" aria-label={c.label} onClick={() => setActive(i)}
                className="w-6 h-6 flex items-center justify-center">
                <span className="block rounded-full transition-all duration-300"
                  style={{ width: i === activeClient ? 20 : 6, height: 3, borderRadius: 2,
                    background: i === activeClient ? c.accent : '#374151' }} />
              </button>
            ))}
          </div>

          <div className="mt-6 text-center">
            <a href="/#showcase" className="inline-flex items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors">
              {l({ fr: 'Voir toutes les captures sur le portfolio', en: 'See all screenshots on the portfolio' })} <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/*  Process  */}
      <section id="process-web" className="py-20 border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className={eyebrow}>{l({ fr: 'Comment ça se passe', en: 'How it works' })}</p>
            <h2 className="font-black text-white leading-none tracking-tight mb-12"
              style={{ fontSize: 'clamp(30px, 4vw, 52px)' }}>
              {l({ fr: 'Méthode de travail', en: 'How we work together' })}
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROCESS.map((p, i) => (
              <motion.div key={p.n}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="p-5 border border-gray-800/60 bg-[#080B10]">
                <span className="font-black text-5xl text-gray-800/40 block mb-3 leading-none">{p.n}</span>
                <h4 className="font-bold text-white text-sm mb-2">{l(p.title)}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{l(p.desc)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/*  Contact  */}
      <section id="contact-web" className="py-20 border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <p className={eyebrow}>{l({ fr: 'Démarrer un projet', en: 'Start a project' })}</p>
              <h2 className="font-black text-white leading-none tracking-tight mb-4"
                style={{ fontSize: 'clamp(30px, 4vw, 52px)' }}>
                {l({ fr: 'Vous avez un projet ?', en: 'Have a project in mind?' })}
              </h2>
              <p className="text-gray-400 text-base leading-relaxed mb-8">
                {l({
                  fr: 'Décrivez-moi votre besoin et je vous réponds sous 24 h avec une estimation et mes disponibilités. Devis gratuit, sans engagement.',
                  en: 'Tell me what you need and I’ll get back to you within 24 hours with an estimate and my availability. Free quote, no commitment.',
                })}
              </p>
              <div className="flex flex-wrap gap-3 mb-10">
                <a href="mailto:contact@ajmtech.fr"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#07090D] font-semibold text-sm hover:bg-gray-100 transition-colors">
                  <Mail className="w-4 h-4" /> contact@ajmtech.fr
                </a>
                <a href="https://ajmtech.fr" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-indigo-500/40 text-indigo-300 text-sm hover:bg-indigo-500/10 transition-all">
                  <Globe className="w-4 h-4" /> ajmtech.fr <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="grid sm:grid-cols-3 gap-6 pt-8 border-t border-gray-800/60">
                {facts.map(f => (
                  <div key={f.label.fr}>
                    <p className="text-[11px] text-gray-600 uppercase tracking-[0.15em] mb-1">{l(f.label)}</p>
                    <p className="font-bold text-white text-sm">{l(f.value)}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/*  Footer  */}
      <footer className="border-t border-white/[0.05] py-6">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between gap-4 flex-wrap">
          <p className="text-[11px] text-gray-600">
            © {new Date().getFullYear()} Alexandre Uzan —{' '}
            <a href="https://ajmtech.fr" className="hover:text-gray-400 transition-colors">ajmtech.fr</a>
          </p>
          <a href="/" className="text-[11px] text-gray-600 hover:text-white transition-colors flex items-center gap-1.5">
            <Code2 className="w-3 h-3" /> {l({ fr: 'Portfolio complet', en: 'Full portfolio' })}
          </a>
        </div>
      </footer>
    </div>
  )
}

export default WebPage
