import { useCallback, useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ExternalLink, Lock, Images } from 'lucide-react'
import { REALISATIONS } from '../data/realisations'
import type { Kind, Realisation } from '../data/realisations'
import { useL } from '../i18n/useL'
import type { L } from '../i18n/useL'

type Filter = 'all' | Kind

const FILTERS: { key: Filter; hash: string; label: L }[] = [
  { key: 'all', hash: '', label: { fr: 'Tout', en: 'All' } },
  { key: 'client', hash: 'clients', label: { fr: 'Projets clients', en: 'Client projects' } },
  { key: 'perso', hash: 'perso', label: { fr: 'Projets perso', en: 'Personal projects' } },
  { key: 'concept', hash: 'concepts', label: { fr: 'Concepts & maquettes', en: 'Concepts & mock-ups' } },
]

const KIND_LABEL: Record<Kind, L> = {
  client: { fr: 'Client', en: 'Client' },
  perso: { fr: 'Projet perso', en: 'Personal project' },
  concept: { fr: 'Concept', en: 'Concept' },
}

const filterFromHash = (): Filter => {
  const h = window.location.hash.replace('#', '')
  return FILTERS.find(f => f.hash && f.hash === h)?.key ?? 'all'
}

// ── Lightbox ────────────────────────────────────────────────────────────────

const Viewer = ({ item, onClose }: { item: Realisation; onClose: () => void }) => {
  const l = useL()
  const [idx, setIdx] = useState(0)
  const n = item.images.length
  const prev = useCallback(() => setIdx(i => (i - 1 + n) % n), [n])
  const next = useCallback(() => setIdx(i => (i + 1) % n), [n])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose, prev, next])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div className="min-h-full flex flex-col items-center justify-center px-4 py-14 md:px-16" onClick={e => e.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label={l({ fr: 'Fermer', en: 'Close' })} className="fixed top-4 right-4 w-11 h-11 flex items-center justify-center border border-white/15 text-gray-300 hover:text-white hover:border-white/40">
          <X className="w-5 h-5" />
        </button>

        <div className="relative w-full max-w-6xl">
          <AnimatePresence mode="wait">
            <motion.img
              key={idx}
              src={item.images[idx]}
              alt={`${item.title} — ${idx + 1}/${n}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full h-auto max-h-[72vh] object-contain"
            />
          </AnimatePresence>
          {n > 1 && (
            <>
              <button type="button" onClick={prev} aria-label={l({ fr: 'Précédente', en: 'Previous' })} className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-black/50 border border-white/15 text-gray-200 hover:text-white">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button type="button" onClick={next} aria-label={l({ fr: 'Suivante', en: 'Next' })} className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-black/50 border border-white/15 text-gray-200 hover:text-white">
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {n > 1 && (
          <div className="flex gap-2 mt-4 overflow-x-auto max-w-full pb-1">
            {item.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={`${i + 1}/${n}`}
                className={`shrink-0 w-20 h-10 overflow-hidden border ${i === idx ? 'border-white' : 'border-white/10 opacity-50 hover:opacity-90'}`}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="w-full max-w-3xl mt-8 text-center">
          <p className="text-[11px] uppercase tracking-[0.2em]" style={{ color: item.accent }}>
            {l(KIND_LABEL[item.kind])} · {item.year}
          </p>
          <h3 className="font-inter font-black text-white text-3xl tracking-tight mt-2">{item.title}</h3>
          <p className="text-gray-400 text-sm mt-1">{l(item.subtitle)}</p>
          <p className="text-gray-300 text-[15px] leading-relaxed mt-4">{l(item.description)}</p>
          {item.kind === 'concept' && (
            <p className="text-xs text-gray-500 mt-3">
              {l({ fr: 'Concept : marque fictive, maquette conçue et intégrée pour montrer un style et un savoir-faire.', en: 'Concept: fictional brand, mock-up designed and built to show a style and know-how.' })}
            </p>
          )}
          <div className="flex flex-wrap justify-center gap-2 mt-5">
            {l(item.tags).map(t => (
              <span key={t} className="text-xs text-gray-300 border border-white/10 px-2.5 py-1">{t}</span>
            ))}
          </div>
          {item.href && (
            <a href={item.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-white text-[#09090B] text-sm font-semibold hover:bg-gray-100">
              {l({ fr: 'Voir le site', en: 'Visit site' })}
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

// ── Gallery ─────────────────────────────────────────────────────────────────

const Gallery = () => {
  const l = useL()
  const [filter, setFilter] = useState<Filter>(filterFromHash)
  const [open, setOpen] = useState<Realisation | null>(null)

  useEffect(() => {
    const onHash = () => setFilter(filterFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const choose = (f: Filter) => {
    setFilter(f)
    const hash = FILTERS.find(x => x.key === f)?.hash
    history.replaceState(null, '', hash ? `#${hash}` : window.location.pathname)
  }

  const items = useMemo(() => (filter === 'all' ? REALISATIONS : REALISATIONS.filter(r => r.kind === filter)), [filter])
  const count = (f: Filter) => (f === 'all' ? REALISATIONS.length : REALISATIONS.filter(r => r.kind === f).length)

  return (
    <section id="galerie" className="relative px-6 md:px-14 py-16 bg-[#0A0C10]">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-3 font-medium">Portfolio</p>
          <h2 className="font-inter font-black text-white leading-none tracking-tight" style={{ fontSize: 'clamp(32px, 5vw, 56px)' }}>
            {l({ fr: 'Toutes mes réalisations', en: 'All my work' })}
          </h2>
          <p className="text-gray-500 mt-3 text-sm max-w-xl">
            {l({
              fr: 'Plateformes livrées pour des clients, projets personnels et maquettes de concept. Cliquez sur un projet pour voir toutes les captures.',
              en: 'Platforms delivered for clients, personal projects and concept mock-ups. Click a project to see every screenshot.',
            })}
          </p>
        </div>
        <div role="tablist" aria-label={l({ fr: 'Filtrer', en: 'Filter' })} className="flex flex-wrap gap-1.5">
          {FILTERS.filter(f => count(f.key) > 0).map(f => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={filter === f.key}
              onClick={() => choose(f.key)}
              className={`px-3.5 py-2 text-xs border transition-colors ${
                filter === f.key ? 'border-white bg-white text-[#09090B] font-semibold' : 'border-zinc-800 text-gray-400 hover:text-white hover:border-zinc-600'
              }`}
            >
              {l(f.label)} <span className="opacity-60 tabular-nums">{count(f.key)}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.ul layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        <AnimatePresence initial={false}>
          {items.map(item => (
            <motion.li key={item.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <button
                type="button"
                onClick={() => setOpen(item)}
                className="group block w-full text-left border border-zinc-800/80 bg-[#0D1117] hover:border-zinc-600 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400"
              >
                <span className="relative block aspect-[2/1] overflow-hidden bg-black">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute bottom-3 left-3 text-[10px] font-semibold uppercase tracking-wider px-2 py-1 bg-black/75 backdrop-blur text-white border border-white/10">
                    {l(KIND_LABEL[item.kind])}
                  </span>
                  {item.confidential && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 text-[10px] px-2 py-1 bg-black/75 text-gray-300 border border-white/10">
                      <Lock className="w-3 h-3" /> NDA
                    </span>
                  )}
                </span>
                <span className="block p-5">
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-inter font-bold text-white text-lg truncate">{item.title}</span>
                    <span className="inline-flex items-center gap-1 text-xs text-gray-500 shrink-0">
                      <Images className="w-3.5 h-3.5" /> {item.images.length}
                    </span>
                  </span>
                  <span className="block text-sm mt-1" style={{ color: item.accent }}>{l(item.subtitle)}</span>
                  <span className="flex flex-wrap gap-1.5 mt-3">
                    {l(item.tags).slice(0, 4).map(t => (
                      <span key={t} className="text-[11px] text-gray-400 border border-zinc-800 px-2 py-0.5">{t}</span>
                    ))}
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>{open && <Viewer item={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}

export default Gallery
