import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ExternalLink, Lock } from 'lucide-react'
import { useL } from '../i18n/useL'
import { PROJECTS } from '../data/clientProjects'
import type { ClientProject } from '../data/clientProjects'

const Lightbox = ({
  project,
  startIndex,
  onClose,
}: {
  project: ClientProject
  startIndex: number
  onClose: () => void
}) => {
  const l = useL()
  const [idx, setIdx] = useState(startIndex)
  const images = project.images

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft')  setIdx(i => (i - 1 + images.length) % images.length)
      if (e.key === 'ArrowRight') setIdx(i => (i + 1) % images.length)
    }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [images.length, onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Top accent */}
      <div className="absolute top-0 inset-x-0 h-[2px]" style={{ background: project.accent }} />

      {/* Header */}
      <div className="absolute top-0 inset-x-0 h-14 flex items-center justify-between px-6">
        <span className="font-code text-xs text-gray-500">
          <span style={{ color: project.accent }}>{project.client}</span>
          <span className="mx-2 opacity-30">/</span>
          {String(idx + 1).padStart(2, '0')} {l({ fr: 'sur', en: 'of' })} {String(images.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          aria-label={l({ fr: 'Fermer', en: 'Close' })}
          onClick={onClose}
          className="w-9 h-9 flex items-center justify-center border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Prev */}
      <button
        type="button"
        aria-label={l({ fr: 'Précédent', en: 'Previous' })}
        onClick={e => { e.stopPropagation(); setIdx(i => (i - 1 + images.length) % images.length) }}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center border border-white/10 text-gray-300 hover:text-white hover:border-white/30 transition-all"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Next */}
      <button
        type="button"
        aria-label={l({ fr: 'Suivant', en: 'Next' })}
        onClick={e => { e.stopPropagation(); setIdx(i => (i + 1) % images.length) }}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center border border-white/10 text-gray-300 hover:text-white hover:border-white/30 transition-all"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Image */}
      <AnimatePresence mode="wait">
        <motion.img
          key={idx}
          src={images[idx]}
          alt={`${project.client} — ${l({ fr: 'capture', en: 'screenshot' })} ${idx + 1}`}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[86vw] max-h-[80vh] object-contain"
          onClick={e => e.stopPropagation()}
          onError={e => { e.currentTarget.src = '/images/showcase/placeholder.svg' }}
        />
      </AnimatePresence>

      {/* Thumb strip */}
      <div className="absolute bottom-4 inset-x-0 flex justify-center gap-1.5 px-6 overflow-x-auto">
        {images.map((img, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Image ${i + 1}`}
            onClick={e => { e.stopPropagation(); setIdx(i) }}
            className="shrink-0 overflow-hidden transition-all duration-200"
            style={{
              width: 48,
              height: 32,
              opacity: i === idx ? 1 : 0.3,
              outline: i === idx ? `1.5px solid ${project.accent}` : '1.5px solid transparent',
            }}
          >
            <img src={img} alt="" className="w-full h-full object-cover object-top" />
          </button>
        ))}
      </div>
    </motion.div>
  )
}

// ── Image grid — shows ALL images, no carousel ────────────────────────────────

const NoScreenshotCard = ({ project }: { project: ClientProject }) => {
  const l = useL()
  return (
  <a
    href={project.href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center gap-3 py-20 border-y border-white/[0.06] hover:bg-white/[0.02] transition-colors group"
  >
    <span className="font-code text-sm" style={{ color: project.accent }}>
      {l({ fr: `Voir ${project.client} en ligne`, en: `View ${project.client} online` })}
    </span>
    <ExternalLink className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity" style={{ color: project.accent }} />
  </a>
  )
}

const ImageGrid = ({
  project,
  onOpen,
}: {
  project: ClientProject
  onOpen: (i: number) => void
}) => {
  const l = useL()
  const imgs = project.images
  const n = imgs.length

  if (n === 0) return project.href ? <NoScreenshotCard project={project} /> : null

  const imgCell = (src: string, i: number, extraClass = '') => (
    <div
      key={i}
      className={`overflow-hidden cursor-zoom-in group relative ${extraClass}`}
      onClick={() => onOpen(i)}
    >
      <img
        src={src}
        alt={`${project.client} — ${l({ fr: 'capture', en: 'screenshot' })} ${i + 1}`}
        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
        onError={e => { e.currentTarget.src = '/images/showcase/placeholder.svg' }}
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
    </div>
  )

  // 1 image
  if (n === 1) {
    return (
      <div className="w-full" style={{ height: 480 }}>
        {imgCell(imgs[0], 0, 'w-full h-full')}
      </div>
    )
  }

  // 2 images — side by side
  if (n === 2) {
    return (
      <div className="grid grid-cols-2 gap-[3px]" style={{ height: 400 }}>
        {imgs.map((src, i) => imgCell(src, i, 'h-full'))}
      </div>
    )
  }

  // 3 images — 1 large left + 2 stacked right
  if (n === 3) {
    return (
      <div className="grid grid-cols-2 gap-[3px]" style={{ height: 480 }}>
        {imgCell(imgs[0], 0, 'row-span-2 h-full')}
        {imgCell(imgs[1], 1, 'h-full')}
        {imgCell(imgs[2], 2, 'h-full')}
      </div>
    )
  }

  // 4 images — 2×2
  if (n === 4) {
    return (
      <div className="grid grid-cols-2 gap-[3px]">
        {imgs.map((src, i) => imgCell(src, i, 'h-[280px] md:h-[320px]'))}
      </div>
    )
  }

  // 5 images — 1 hero full width + 4 below
  if (n === 5) {
    return (
      <div className="flex flex-col gap-[3px]">
        <div style={{ height: 380 }}>
          {imgCell(imgs[0], 0, 'w-full h-full')}
        </div>
        <div className="grid grid-cols-4 gap-[3px]" style={{ height: 200 }}>
          {imgs.slice(1).map((src, i) => imgCell(src, i + 1, 'h-full'))}
        </div>
      </div>
    )
  }

  // 6+ images — 3 columns grid
  return (
    <div className="grid grid-cols-3 gap-[3px]">
      {imgs.map((src, i) => imgCell(src, i, 'h-[220px] md:h-[260px]'))}
    </div>
  )
}

// ── Project row ───────────────────────────────────────────────────────────────

const ProjectRow = ({ project }: { project: ClientProject; index?: number }) => {
  const l = useL()
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <>
      <AnimatePresence>
        {lightbox !== null && (
          <Lightbox
            project={project}
            startIndex={lightbox}
            onClose={() => setLightbox(null)}
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        className="border-t border-white/[0.06]"
      >
        {/* Project header */}
        <div className="px-6 md:px-12 pt-10 pb-6 flex items-start justify-between gap-6">
          <div className="flex items-start gap-5">
            {/* Number */}
            <span
              className="font-code text-[11px] tracking-[0.25em] mt-1.5 shrink-0 tabular-nums"
              style={{ color: project.accent }}
            >
              {project.number}
            </span>

            {/* Client info */}
            <div>
              <h3
                className="font-black text-white tracking-tight leading-none mb-1"
                style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}
              >
                {project.client}
              </h3>
              <p className="font-code text-xs text-gray-500 tracking-widest uppercase">
                {l(project.subtitle)}
              </p>
            </div>
          </div>

          {/* Right — year + confidential */}
          <div className="text-right shrink-0 pt-1 flex flex-col items-end gap-2">
            <span className="font-code text-[11px] text-gray-600">{project.year}</span>
            {project.confidential && (
              <span className="inline-flex items-center gap-1 font-code text-[9px] text-gray-600 border border-gray-800/80 px-2 py-0.5">
                <Lock className="w-2.5 h-2.5" />
                NDA
              </span>
            )}
          </div>
        </div>

        {/* Images — full width, no padding */}
        <div className="px-0">
          <ImageGrid project={project} onOpen={i => setLightbox(i)} />
        </div>

        {/* Project footer */}
        <div className="px-6 md:px-12 py-6 flex flex-wrap items-start justify-between gap-5">
          {/* Description + tags */}
          <div className="flex-1 min-w-0">
            <p className="text-gray-400 text-sm leading-relaxed max-w-2xl mb-4">
              {l(project.description)}
            </p>
            <div className="flex flex-wrap gap-2">
              {l(project.tags).map(tag => (
                <span
                  key={tag}
                  className="font-code text-[9px] uppercase tracking-widest px-2.5 py-1 border"
                  style={{
                    color: project.accent,
                    borderColor: `${project.accent}28`,
                    background: `${project.accent}0a`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="shrink-0">
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-code text-sm hover:opacity-70 transition-opacity"
                style={{ color: project.accent }}
              >
                {l({ fr: 'Voir le site', en: 'Visit site' })} <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-code text-xs text-gray-700">
                {project.confidential
                  ? <><Lock className="w-3 h-3" /> {l({ fr: 'Sous NDA', en: 'Under NDA' })}</>
                  : l({ fr: 'Sur demande', en: 'On request' })}
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </>
  )
}

// ── Client ticker ────────────────────────────────────────────────────────────

const TICKER_CLIENTS: { name: string; accent: string; logo?: string; darkLogo?: boolean }[] = [
  { name: 'Givenchy',         accent: '#C9A96E', logo: '/images/logos/givenchy.svg' },
  { name: "L'Oréal",          accent: '#FF2D55', logo: '/images/logos/loreal.svg' },
  { name: 'Rabanne',          accent: '#F5A623', logo: '/images/logos/rabanne.svg' },
  { name: 'Hermès',           accent: '#E07B39', logo: '/images/logos/hermes.svg' },
  { name: 'Carolina Herrera', accent: '#DB2777', logo: '/images/logos/carolina-herrera.svg' },
  { name: 'Caudalie',         accent: '#7C3AED', logo: '/images/logos/caudalie.svg' },
  { name: 'ISSVA',            accent: '#5E8EFF' },
  { name: 'ATEE',             accent: '#0D9488' },
  { name: 'DPGPlay',          accent: '#E8002D' },
  { name: 'Wallets',          accent: '#9A4DFF' },
  { name: 'First Conseil',    accent: '#E63312' },
  { name: 'Prada',            accent: '#C8B89A', logo: '/images/logos/prada.svg' },
  { name: 'Valentino',        accent: '#B5121B', logo: '/images/logos/valentino.svg' },
  { name: 'Jean Paul Gaultier', accent: '#C8102E', logo: '/images/showcase/jpg/logo.png', darkLogo: true },
  { name: 'Thermomix',        accent: '#00A64F' },
  { name: 'Comundi',          accent: '#E5004F' },
  { name: 'HSBC',             accent: '#DB0011' },
]

const ClientTicker = () => {
  const doubled = [...TICKER_CLIENTS, ...TICKER_CLIENTS]
  return (
    <div className="relative overflow-hidden border-y border-white/[0.04] py-5 bg-[#07090D]">
      <motion.div
        className="flex items-center gap-14 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((c, i) => (
          <span key={i} className="inline-flex items-center gap-14 shrink-0">
            {c.logo
              ? (
                <img
                  src={c.logo}
                  alt={c.name}
                  className="h-6 w-auto object-contain opacity-40 hover:opacity-90 transition-opacity duration-300"
                  style={c.darkLogo ? { filter: 'invert(1)' } : undefined}
                  onError={e => { e.currentTarget.style.display = 'none' }}
                />
              )
              : (
                <span
                  className="font-black tracking-[0.18em] text-[11px] uppercase opacity-40 hover:opacity-80 transition-opacity duration-300"
                  style={{ color: c.accent, letterSpacing: '0.2em' }}
                >
                  {c.name}
                </span>
              )
            }
            <span className="text-white/10 text-xs">·</span>
          </span>
        ))}
      </motion.div>
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#07090D] to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#07090D] to-transparent pointer-events-none" />
    </div>
  )
}

// ── Section ───────────────────────────────────────────────────────────────────

const Showcase = () => {
  const l = useL()
  return (
  <section id="showcase" className="bg-[#07090D]">

    {/* Section header */}
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="px-6 md:px-12 pt-20 pb-12 border-b border-white/[0.06] flex items-end justify-between gap-8"
    >
      <div>
        <p className="text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-4 font-medium">
          {l({ fr: 'Réalisations clients', en: 'Client work' })}
        </p>
        <h2
          className="font-black text-white leading-none tracking-tight"
          style={{ fontSize: 'clamp(42px, 7vw, 88px)' }}
        >
          {l({ fr: 'Réalisations', en: 'Selected work' })}
        </h2>
        <p className="text-gray-500 mt-4 text-sm max-w-lg leading-relaxed">
          {l({
            fr: 'Plateformes web sur mesure pour les plus grandes maisons de luxe et entreprises françaises. Chaque projet conçu et développé via',
            en: 'Bespoke web platforms for leading luxury houses and French companies. Every project designed and built through',
          })}{' '}
          <a
            href="https://ajmtech.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-300 hover:text-indigo-200 transition-colors"
          >
            ajmtech.fr
          </a>
          .
        </p>
      </div>

      <div className="hidden md:flex flex-col items-end gap-1 shrink-0">
        <span className="font-code text-[11px] text-gray-600">{PROJECTS.length} {l({ fr: 'clients', en: 'clients' })}</span>
        <span className="font-code text-[11px] text-gray-700">
          {PROJECTS.reduce((acc, p) => acc + p.images.length, 0)} {l({ fr: 'captures', en: 'screenshots' })}
        </span>
      </div>
    </motion.div>

    {/* Client ticker */}
    <ClientTicker />

    {/* Projects */}
    <div>
      {PROJECTS.map((p, i) => (
        <ProjectRow key={p.id} project={p} index={i} />
      ))}
    </div>

    {/* Footer */}
    <div className="px-6 md:px-12 py-8 border-t border-white/[0.06] flex items-center justify-between gap-4">
      <a
        href="https://ajmtech.fr"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 font-code text-xs text-indigo-300 hover:opacity-70 transition-opacity"
      >
        {l({ fr: 'Voir toutes les réalisations sur ajmtech.fr', en: 'See all projects on ajmtech.fr' })}
        <ExternalLink className="w-3 h-3" />
      </a>
      <span className="font-code text-[10px] text-gray-700">{PROJECTS.length} {l({ fr: 'projets clients', en: 'client projects' })}</span>
    </div>
  </section>
  )
}

export default Showcase
