import { motion } from 'framer-motion'
import { ArrowRight, Code2, ShoppingCart, Zap, Globe, CheckCircle2 } from 'lucide-react'
import { useL } from '../i18n/useL'
import type { L } from '../i18n/useL'

const SERVICES: {
  icon: typeof Globe
  title: L
  description: L
  features: L<string[]>
  price: L
  color: string
  featured?: boolean
}[] = [
  {
    icon: Globe,
    title: { fr: 'Site vitrine & Landing page', en: 'Showcase site & landing page' },
    description: {
      fr: 'Design sur mesure, animations fluides, SEO optimisé, formulaire de contact. Livré en 2–3 semaines.',
      en: 'Custom design, smooth animations, optimised SEO, contact form. Delivered in 2–3 weeks.',
    },
    features: {
      fr: ['Design custom', 'Responsive mobile', 'SEO & performances', 'Formulaire contact'],
      en: ['Custom design', 'Mobile responsive', 'SEO & performance', 'Contact form'],
    },
    price: { fr: 'Sur devis', en: 'Custom quote' },
    color: '#6366F1',
  },
  {
    icon: ShoppingCart,
    title: { fr: 'Application web complexe', en: 'Complex web application' },
    description: {
      fr: "Plateforme événementielle, e-commerce, espace client, live streaming, quiz interactif — comme pour L'Oréal, Givenchy, Hermès.",
      en: "Event platforms, e-commerce, customer areas, live streaming, interactive quizzes — as built for L'Oréal, Givenchy, Hermès.",
    },
    features: {
      fr: ['Architecture sur mesure', 'Auth & back-office', 'Temps réel (WebSocket)', 'Déploiement inclus'],
      en: ['Tailored architecture', 'Auth & back-office', 'Real time (WebSocket)', 'Deployment included'],
    },
    price: { fr: 'Sur devis', en: 'Custom quote' },
    color: '#818CF8',
    featured: true,
  },
  {
    icon: Zap,
    title: { fr: 'Maintenance & évolution', en: 'Maintenance & evolution' },
    description: {
      fr: 'Nouvelles fonctionnalités, corrections de bugs, montée de version, optimisations de performance.',
      en: 'New features, bug fixes, version upgrades, performance optimisation.',
    },
    features: {
      fr: ['Réponse < 24h', 'Rapport mensuel', 'Flexible & sans engagement', 'Suivi dédié'],
      en: ['Reply within 24h', 'Monthly report', 'Flexible, no commitment', 'Dedicated follow-up'],
    },
    price: { fr: 'Sur devis', en: 'Custom quote' },
    color: '#10B981',
  },
]

const STACK: { label: L; items: string[] }[] = [
  { label: { fr: 'Frontend', en: 'Frontend' },        items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
  { label: { fr: 'Backend', en: 'Backend' },          items: ['Node.js', 'Express', 'API REST', 'WebSocket', 'PostgreSQL'] },
  { label: { fr: 'Déploiement', en: 'Deployment' },   items: ['Vercel', 'Docker', 'Nginx', 'CI/CD', 'Git'] },
]

const fade = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay } },
})

const WebServices = () => {
  const l = useL()
  return (
  <section id="services" className="bg-[#0D1117] relative">
    {/* Top border accent */}
    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

    <div className="px-8 md:px-14 py-20">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mb-14"
      >
        <p className="text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-3 font-medium">
          Services
        </p>
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <h2
              className="font-black text-white leading-none tracking-tight"
              style={{ fontSize: 'clamp(32px, 5vw, 60px)' }}
            >
              {l({ fr: 'Services web', en: 'Web services' })}
            </h2>
            <p className="text-gray-500 mt-3 text-sm max-w-lg">
              {l({
                fr: 'Développeur fullstack disponible pour vos projets web — du site vitrine à la plateforme complexe. Basé à Paris, disponible en remote.',
                en: 'Fullstack developer available for your web projects — from showcase sites to complex platforms. Based in Paris, available remotely.',
              })}
            </p>
          </div>
          <a
            href="/realisations"
            className="inline-flex items-center gap-2 text-xs text-indigo-400 border border-indigo-500/30 px-4 py-2 hover:bg-indigo-500/10 transition-colors shrink-0"
          >
            <Code2 className="w-3.5 h-3.5" />
            {l({ fr: 'Page dédiée clients', en: 'Client page' })}
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </motion.div>

      {/* Service cards */}
      <div className="grid md:grid-cols-3 gap-4 mb-14">
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.title.fr}
            variants={fade(i * 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`relative flex flex-col p-6 border transition-colors duration-200 ${
              s.featured
                ? 'border-indigo-500/30 bg-indigo-500/5'
                : 'border-zinc-800/60 bg-[#0C0C0E] hover:border-zinc-700'
            }`}
          >
            {s.featured && (
              <div className="absolute top-0 inset-x-0 h-[2px]" style={{ background: s.color }} />
            )}
            {s.featured && (
              <span className="absolute top-3 right-3 font-code text-[9px] uppercase tracking-widest px-2 py-0.5"
                style={{ color: s.color, background: `${s.color}15`, border: `1px solid ${s.color}25` }}>
                {l({ fr: 'Populaire', en: 'Popular' })}
              </span>
            )}

            <div className="mb-4">
              <div className="w-9 h-9 flex items-center justify-center border mb-4"
                style={{ borderColor: `${s.color}30`, background: `${s.color}10` }}>
                <s.icon className="w-4 h-4" style={{ color: s.color }} />
              </div>
              <h3 className="font-bold text-white text-sm mb-2">{l(s.title)}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{l(s.description)}</p>
            </div>

            <ul className="space-y-2 mb-6 flex-1">
              {l(s.features).map(f => (
                <li key={f} className="flex items-center gap-2 text-xs text-gray-400">
                  <CheckCircle2 className="w-3 h-3 shrink-0" style={{ color: s.color }} />
                  {f}
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-gray-800/60">
              <p className="font-black text-white text-lg">{l(s.price)}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Stack */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="border border-gray-800/60 p-6 mb-10"
      >
        <p className="text-[10px] text-zinc-600 tracking-widest uppercase mb-5 font-medium">{l({ fr: 'Stack technique', en: 'Tech stack' })}</p>
        <div className="grid sm:grid-cols-3 gap-6">
          {STACK.map(cat => (
            <div key={cat.label.fr}>
              <p className="text-[10px] text-indigo-400/80 tracking-widest uppercase mb-3 font-medium">{l(cat.label)}</p>
              <div className="flex flex-wrap gap-2">
                {cat.items.map(item => (
                  <span key={item} className="text-[10px] text-zinc-400 border border-zinc-800/80 px-2 py-1">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="flex flex-wrap items-center gap-4"
      >
        <button
          type="button"
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#07090D] font-semibold text-sm hover:bg-gray-100 transition-colors"
        >
          {l({ fr: 'Discuter de votre projet', en: 'Discuss your project' })}
          <ArrowRight className="w-4 h-4" />
        </button>
        <a
          href="/realisations"
          className="inline-flex items-center gap-2 px-6 py-3 border border-gray-800 text-gray-400 text-sm hover:border-gray-600 hover:text-white transition-all"
        >
          {l({ fr: 'Voir les réalisations', en: 'View projects' })}
          <ArrowRight className="w-4 h-4" />
        </a>
        <span className="text-xs text-zinc-700 ml-auto hidden md:block">
          {l({ fr: 'Disponible · Réponse sous 24h', en: 'Available · Reply within 24h' })}
        </span>
      </motion.div>
    </div>
  </section>
  )
}

export default WebServices
