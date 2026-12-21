import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, RefreshCw, Search, Flame, ShieldAlert, AlertTriangle, Bug } from 'lucide-react'
import { useL, useLang } from '../i18n/useL'
import type { L } from '../i18n/useL'

type Severity = 'critical' | 'high' | 'medium' | 'low' | 'exploited' | ''

interface CveItem {
  id: string
  date: string | null
  score: number | null
  severity: Severity
  product?: string
  name?: string | null
  summary?: string
  exploited: boolean
  ransomware: boolean
  certfr: { ref: string; link: string } | null
  sources: string[]
  link: string
}
interface CertFrAlert { ref: string; title: string; summary: string; link: string; date: string | null; updated: boolean }
interface Feed {
  updatedAt: string
  window: { criticalDays: number; highDays: number; exploitedDays: number }
  stats: { critical: number; high: number; exploited: number; certfr: number }
  items: CveItem[]
  certfr: CertFrAlert[]
}

type Filter = 'all' | 'critical' | 'high' | 'exploited' | 'certfr'

// Live endpoint first (serverless function), then the snapshot made at build time.
const SOURCES = ['/api/cve', 'cve.json']
const PAGE = 10

async function loadFeed(): Promise<{ feed: Feed; live: boolean } | null> {
  for (const [i, url] of SOURCES.entries()) {
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } })
      if (!res.ok) continue
      const data = (await res.json()) as Feed
      if (Array.isArray(data.items)) return { feed: data, live: i === 0 }
    } catch {
      // try the next source
    }
  }
  return null
}

const SEV: Record<string, { label: L; color: string; bg: string }> = {
  critical:  { label: { fr: 'Critique', en: 'Critical' }, color: '#F87171', bg: 'rgba(239,68,68,0.10)' },
  high:      { label: { fr: 'Élevée', en: 'High' },       color: '#FB923C', bg: 'rgba(249,115,22,0.10)' },
  medium:    { label: { fr: 'Moyenne', en: 'Medium' },    color: '#FACC15', bg: 'rgba(234,179,8,0.08)' },
  low:       { label: { fr: 'Faible', en: 'Low' },        color: '#A1A1AA', bg: 'rgba(161,161,170,0.08)' },
  exploited: { label: { fr: 'Exploitée', en: 'Exploited' }, color: '#F87171', bg: 'rgba(239,68,68,0.10)' },
  '':        { label: { fr: 'Non notée', en: 'Unrated' }, color: '#A1A1AA', bg: 'rgba(161,161,170,0.08)' },
}

const CveWatch = () => {
  const l = useL()
  const lang = useLang()
  const [state, setState] = useState<{ feed: Feed; live: boolean } | null | 'loading'>('loading')
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [shown, setShown] = useState(PAGE)

  useEffect(() => {
    let alive = true
    loadFeed().then(r => { if (alive) setState(r) })
    return () => { alive = false }
  }, [])

  useEffect(() => { setShown(PAGE) }, [filter, query])

  const feed = state && state !== 'loading' ? state.feed : null
  const locale = lang === 'fr' ? 'fr-FR' : 'en-GB'
  const fmt = (iso: string | null) =>
    iso ? new Date(iso).toLocaleDateString(locale, { day: 'numeric', month: 'short' }) : ''
  const ago = (iso: string) => {
    const mins = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000))
    const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
    if (mins < 60) return rtf.format(-mins, 'minute')
    if (mins < 60 * 48) return rtf.format(-Math.round(mins / 60), 'hour')
    return rtf.format(-Math.round(mins / 1440), 'day')
  }

  const items = useMemo(() => {
    if (!feed) return []
    const q = query.trim().toLowerCase()
    return feed.items.filter(i => {
      if (filter === 'critical' && i.severity !== 'critical') return false
      if (filter === 'high' && i.severity !== 'high') return false
      if (filter === 'exploited' && !i.exploited) return false
      if (!q) return true
      return [i.id, i.product, i.name, i.summary].some(v => v?.toLowerCase().includes(q))
    })
  }, [feed, filter, query])

  const alerts = useMemo(() => {
    if (!feed) return []
    const q = query.trim().toLowerCase()
    return feed.certfr.filter(a => !q || [a.ref, a.title, a.summary].some(v => v.toLowerCase().includes(q)))
  }, [feed, query])

  const tiles: { key: Filter; icon: typeof Flame; value: number; label: L; sub: L; color: string }[] = feed ? [
    { key: 'critical', icon: Flame, value: feed.stats.critical, label: { fr: 'Critiques', en: 'Critical' }, sub: { fr: `CVSS ≥ 9 · ${feed.window.criticalDays} derniers jours`, en: `CVSS ≥ 9 · last ${feed.window.criticalDays} days` }, color: '#F87171' },
    { key: 'high', icon: AlertTriangle, value: feed.stats.high, label: { fr: 'Élevées', en: 'High' }, sub: { fr: `CVSS 7–8.9 · ${feed.window.highDays * 24} dernières heures`, en: `CVSS 7–8.9 · last ${feed.window.highDays * 24} hours` }, color: '#FB923C' },
    { key: 'exploited', icon: Bug, value: feed.stats.exploited, label: { fr: 'Exploitées activement', en: 'Actively exploited' }, sub: { fr: `CISA KEV · ${feed.window.exploitedDays} derniers jours`, en: `CISA KEV · last ${feed.window.exploitedDays} days` }, color: '#F87171' },
    { key: 'certfr', icon: ShieldAlert, value: feed.stats.certfr, label: { fr: 'Alertes CERT-FR', en: 'CERT-FR alerts' }, sub: { fr: 'ANSSI · dernières alertes', en: 'ANSSI · latest alerts' }, color: '#818CF8' },
  ] : []

  const tabs: { key: Filter; label: L }[] = [
    { key: 'all', label: { fr: 'Tout', en: 'All' } },
    { key: 'critical', label: { fr: 'Critiques', en: 'Critical' } },
    { key: 'high', label: { fr: 'Élevées', en: 'High' } },
    { key: 'exploited', label: { fr: 'Exploitées', en: 'Exploited' } },
    { key: 'certfr', label: { fr: 'CERT-FR', en: 'CERT-FR' } },
  ]

  return (
    <motion.div
      id="cve-watch"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mt-16 border border-zinc-800/70 bg-white/[0.015] p-6 md:p-8"
    >
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="inline-flex items-center gap-2 text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-2 font-medium">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping motion-reduce:hidden" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
            </span>
            {l({ fr: 'Veille automatique', en: 'Automated watch' })}
          </p>
          <h3 className="font-inter font-bold text-white text-2xl md:text-3xl tracking-tight">
            {l({ fr: 'Veille CVE en temps réel', en: 'Live CVE watch' })}
          </h3>
          <p className="text-sm text-gray-500 mt-2 max-w-2xl leading-relaxed">
            {l({
              fr: 'Les nouvelles vulnérabilités critiques et élevées (NVD), celles exploitées activement (CISA KEV) et les alertes du CERT-FR, récupérées automatiquement toutes les heures.',
              en: 'New critical and high vulnerabilities (NVD), actively exploited ones (CISA KEV) and CERT-FR alerts, fetched automatically every hour.',
            })}
          </p>
        </div>
        {feed && state !== 'loading' && state && (
          <p className="inline-flex items-center gap-2 text-xs text-gray-500">
            <RefreshCw className="w-3.5 h-3.5" />
            {state.live ? l({ fr: 'Mis à jour', en: 'Updated' }) : l({ fr: 'Instantané du', en: 'Snapshot from' })}{' '}
            {ago(feed.updatedAt)}
          </p>
        )}
      </div>

      {state === 'loading' && (
        <div className="space-y-3" aria-busy="true">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">{[0, 1, 2, 3].map(i => <div key={i} className="h-24 bg-white/[0.03] animate-pulse" />)}</div>
          {[0, 1, 2, 3, 4].map(i => <div key={i} className="h-16 bg-white/[0.03] animate-pulse" />)}
        </div>
      )}

      {state === null && (
        <p className="text-sm text-gray-500">
          {l({ fr: 'La veille est momentanément indisponible. ', en: 'The watch is temporarily unavailable. ' })}
          <a href="https://nvd.nist.gov/vuln/search" target="_blank" rel="noopener noreferrer" className="text-indigo-400 underline underline-offset-4">NVD</a>
          {' · '}
          <a href="https://cert.cyber.gouv.fr/" target="_blank" rel="noopener noreferrer" className="text-indigo-400 underline underline-offset-4">CERT-FR</a>
        </p>
      )}

      {feed && (
        <>
          {/* Stat tiles (also filters) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {tiles.map(t => {
              const on = filter === t.key
              return (
                <button
                  key={t.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(on ? 'all' : t.key)}
                  className={`text-left p-4 border transition-colors ${on ? 'border-zinc-500 bg-white/[0.04]' : 'border-zinc-800 hover:border-zinc-700 bg-[#0D1117]'}`}
                >
                  <span className="flex items-center gap-2 text-xs text-gray-400">
                    <t.icon className="w-3.5 h-3.5" style={{ color: t.color }} />
                    {l(t.label)}
                  </span>
                  <span className="block font-inter font-black text-3xl mt-2 tabular-nums" style={{ color: t.color }}>{t.value}</span>
                  <span className="block text-[11px] text-gray-600 mt-1">{l(t.sub)}</span>
                </button>
              )
            })}
          </div>

          {/* Tabs + search */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div role="tablist" className="flex flex-wrap gap-1">
              {tabs.map(t => (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === t.key}
                  onClick={() => setFilter(t.key)}
                  className={`px-3 py-1.5 text-xs border transition-colors ${
                    filter === t.key ? 'border-indigo-500/50 text-white bg-indigo-500/10' : 'border-zinc-800 text-gray-500 hover:text-gray-200'
                  }`}
                >
                  {l(t.label)}
                </button>
              ))}
            </div>
            <label className="ml-auto relative w-full sm:w-72">
              <span className="sr-only">{l({ fr: 'Rechercher', en: 'Search' })}</span>
              <Search className="w-4 h-4 text-gray-600 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={l({ fr: 'Produit, CVE, éditeur…', en: 'Product, CVE, vendor…' })}
                className="w-full bg-[#0D1117] border border-zinc-800 focus:border-indigo-500/60 outline-none pl-9 pr-3 py-2 text-base sm:text-sm text-gray-200 placeholder:text-gray-600"
              />
            </label>
          </div>

          {/* CVE list */}
          {filter !== 'certfr' && (
            <>
              <ul className="border-t border-zinc-800/70">
                {items.slice(0, shown).map(item => {
                  const sev = SEV[item.score == null && item.exploited ? 'exploited' : item.severity] ?? SEV['']
                  return (
                    <li key={item.id}>
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group grid grid-cols-[72px_minmax(0,1fr)_auto] sm:grid-cols-[88px_minmax(0,1fr)_auto] gap-4 py-4 border-b border-zinc-800/70 hover:bg-white/[0.02] transition-colors"
                      >
                        <span className="self-start flex flex-col items-center justify-center border text-center py-2.5" style={{ borderColor: `${sev.color}55`, background: sev.bg }}>
                          <span className="font-inter font-black text-lg leading-none tabular-nums" style={{ color: sev.color }}>
                            {item.score != null ? item.score.toFixed(1) : '—'}
                          </span>
                          <span className="text-[10px] mt-1 font-medium" style={{ color: sev.color }}>{l(sev.label)}</span>
                        </span>
                        <span className="min-w-0">
                          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="text-sm font-semibold text-white tabular-nums whitespace-nowrap">{item.id}</span>
                            {item.product && <span className="text-sm text-gray-400 truncate">· {item.product}</span>}
                            {item.exploited && (
                              <span className="text-[10px] font-semibold px-1.5 py-0.5 text-red-300 border border-red-500/40 bg-red-500/10">
                                {l({ fr: 'Exploitée activement', en: 'Exploited in the wild' })}
                              </span>
                            )}
                            {item.ransomware && (
                              <span className="text-[10px] font-semibold px-1.5 py-0.5 text-amber-300 border border-amber-500/40 bg-amber-500/10">Ransomware</span>
                            )}
                            {item.certfr && (
                              <span className="text-[10px] font-semibold px-1.5 py-0.5 text-indigo-300 border border-indigo-500/40 bg-indigo-500/10">{item.certfr.ref}</span>
                            )}
                          </span>
                          {item.name && <span className="block text-[13px] text-gray-300 mt-1">{item.name}</span>}
                          {item.summary && <span className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">{item.summary}</span>}
                        </span>
                        <span className="flex flex-col items-end gap-2 text-xs text-gray-500 tabular-nums">
                          {fmt(item.date)}
                          <ArrowUpRight className="w-4 h-4 text-gray-700 group-hover:text-white transition-colors" />
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ul>
              {items.length === 0 && (
                <p className="py-8 text-sm text-gray-500 text-center">{l({ fr: 'Aucune vulnérabilité ne correspond.', en: 'No matching vulnerability.' })}</p>
              )}
              {items.length > shown && (
                <button
                  type="button"
                  onClick={() => setShown(s => s + PAGE)}
                  className="mt-5 w-full py-2.5 text-sm text-gray-400 border border-zinc-800 hover:border-zinc-600 hover:text-white transition-colors"
                >
                  {l({ fr: `Afficher plus (${items.length - shown} restantes)`, en: `Show more (${items.length - shown} left)` })}
                </button>
              )}
            </>
          )}

          {/* CERT-FR alerts */}
          {filter === 'certfr' && (
            <ul className="border-t border-zinc-800/70">
              {alerts.map(a => (
                <li key={a.link}>
                  <a href={a.link} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-[88px_minmax(0,1fr)_auto] gap-4 py-4 border-b border-zinc-800/70 hover:bg-white/[0.02] transition-colors">
                    <span className="text-xs text-gray-500 tabular-nums pt-0.5">{fmt(a.date)}</span>
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 text-indigo-300 border border-indigo-500/40 bg-indigo-500/10">{a.ref}</span>
                        {a.updated && <span className="text-[10px] text-amber-300/90">{l({ fr: 'Mise à jour', en: 'Updated' })}</span>}
                      </span>
                      <span className="block text-sm text-gray-200 mt-1.5 group-hover:text-white">{a.title}</span>
                      <span className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">{a.summary}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-gray-700 group-hover:text-white transition-colors" />
                  </a>
                </li>
              ))}
            </ul>
          )}

          <p className="mt-6 text-xs text-gray-600 leading-relaxed">
            {l({ fr: 'Sources : ', en: 'Sources: ' })}
            <a href="https://nvd.nist.gov/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">NVD (NIST)</a>
            {' · '}
            <a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">CISA KEV</a>
            {' · '}
            <a href="https://cert.cyber.gouv.fr/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">CERT-FR (ANSSI)</a>
            {l({
              fr: '. Descriptions officielles en anglais (NVD / CISA) et en français (CERT-FR).',
              en: '. Official descriptions: English (NVD / CISA) and French (CERT-FR).',
            })}
          </p>
        </>
      )}
    </motion.div>
  )
}

export default CveWatch
