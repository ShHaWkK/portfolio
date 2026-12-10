import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, ShieldAlert, ArrowUpRight, RefreshCw } from 'lucide-react'
import { useL, useLang } from '../i18n/useL'

interface Item {
  kind: 'alerte' | 'avis'
  ref: string
  title: string
  updated: boolean
  summary: string
  link: string
  date: string | null
}
interface Feed { updatedAt: string; alertes: Item[]; avis: Item[] }

// Live endpoint first (serverless function), then the snapshot made at build time.
const SOURCES = ['/api/certfr', 'certfr.json']

async function loadFeed(): Promise<{ feed: Feed; live: boolean } | null> {
  for (const [i, url] of SOURCES.entries()) {
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } })
      if (!res.ok) continue
      const data = (await res.json()) as Feed
      if (Array.isArray(data.alertes) && Array.isArray(data.avis)) return { feed: data, live: i === 0 }
    } catch {
      // try the next source
    }
  }
  return null
}

const CertFrFeed = () => {
  const l = useL()
  const lang = useLang()
  const [state, setState] = useState<{ feed: Feed; live: boolean } | null | 'loading'>('loading')

  useEffect(() => {
    let alive = true
    loadFeed().then(r => { if (alive) setState(r) })
    return () => { alive = false }
  }, [])

  const locale = lang === 'fr' ? 'fr-FR' : 'en-GB'
  const fmt = (iso: string | null) =>
    iso ? new Date(iso).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' }) : ''
  const ago = (iso: string) => {
    const mins = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000))
    const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
    if (mins < 60) return rtf.format(-mins, 'minute')
    if (mins < 60 * 48) return rtf.format(-Math.round(mins / 60), 'hour')
    return rtf.format(-Math.round(mins / 1440), 'day')
  }

  const Column = ({ items, kind }: { items: Item[]; kind: 'alerte' | 'avis' }) => (
    <div>
      <div className="flex items-center gap-2 mb-4">
        {kind === 'alerte'
          ? <AlertTriangle className="w-4 h-4 text-red-400" />
          : <ShieldAlert className="w-4 h-4 text-indigo-400" />}
        <h4 className="text-sm font-semibold text-white">
          {kind === 'alerte'
            ? l({ fr: 'Alertes de sécurité', en: 'Security alerts' })
            : l({ fr: 'Avis de sécurité', en: 'Security advisories' })}
        </h4>
        <span className="text-xs text-gray-600">
          {kind === 'alerte'
            ? l({ fr: 'menaces exploitées ou critiques', en: 'exploited or critical threats' })
            : l({ fr: 'vulnérabilités et correctifs', en: 'vulnerabilities and patches' })}
        </span>
      </div>
      <ul className="border-t border-zinc-800/70">
        {items.map(item => (
          <li key={item.ref + item.link}>
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[88px_minmax(0,1fr)_auto] gap-4 py-3.5 border-b border-zinc-800/70 hover:bg-white/[0.02] transition-colors"
            >
              <span className="text-xs text-gray-500 tabular-nums pt-0.5">{fmt(item.date)}</span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-2">
                  <span className={`text-[10px] font-semibold tracking-wide px-1.5 py-0.5 border ${
                    kind === 'alerte' ? 'text-red-300 border-red-500/30 bg-red-500/[0.06]' : 'text-indigo-300 border-indigo-500/30 bg-indigo-500/[0.06]'
                  }`}>{item.ref}</span>
                  {item.updated && (
                    <span className="text-[10px] text-amber-300/90">{l({ fr: 'Mise à jour', en: 'Updated' })}</span>
                  )}
                </span>
                <span className="block text-sm text-gray-200 mt-1.5 leading-snug group-hover:text-white">{item.title}</span>
                {kind === 'alerte' && item.summary && (
                  <span className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">{item.summary}</span>
                )}
              </span>
              <ArrowUpRight className="w-4 h-4 text-gray-700 group-hover:text-white transition-colors mt-0.5" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mt-16 border border-zinc-800/70 bg-white/[0.015] p-6 md:p-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-2 font-medium">
            {l({ fr: 'Veille en direct', en: 'Live watch' })}
          </p>
          <h3 className="font-inter font-bold text-white text-2xl tracking-tight">
            {l({ fr: 'Dernières vulnérabilités — CERT-FR (ANSSI)', en: 'Latest vulnerabilities — CERT-FR (ANSSI)' })}
          </h3>
          <p className="text-sm text-gray-500 mt-2 max-w-2xl">
            {l({
              fr: 'Alertes et avis publiés par le CERT-FR, mis à jour automatiquement. Je les suis au quotidien pour mon travail en SOC.',
              en: 'Alerts and advisories published by CERT-FR (France’s national CERT), updated automatically. I follow them daily for my SOC work. Entries are in French, as published.',
            })}
          </p>
        </div>
        {state && state !== 'loading' && (
          <p className="inline-flex items-center gap-2 text-xs text-gray-500">
            <RefreshCw className="w-3.5 h-3.5" />
            {state.live
              ? l({ fr: 'Mis à jour', en: 'Updated' })
              : l({ fr: 'Instantané du', en: 'Snapshot from' })}{' '}
            {ago(state.feed.updatedAt)}
          </p>
        )}
      </div>

      {state === 'loading' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10" aria-busy="true">
          {[0, 1].map(c => (
            <div key={c} className="space-y-3">
              {[0, 1, 2, 3].map(r => <div key={r} className="h-12 bg-white/[0.03] animate-pulse" />)}
            </div>
          ))}
        </div>
      )}

      {state === null && (
        <p className="text-sm text-gray-500">
          {l({ fr: 'Le flux est momentanément indisponible. ', en: 'The feed is temporarily unavailable. ' })}
          <a href="https://cert.cyber.gouv.fr/" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4">
            {l({ fr: 'Voir directement sur le site du CERT-FR', en: 'See it directly on the CERT-FR website' })}
          </a>
        </p>
      )}

      {state && state !== 'loading' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <Column items={state.feed.alertes} kind="alerte" />
          <Column items={state.feed.avis.slice(0, 7)} kind="avis" />
        </div>
      )}

      <p className="mt-6 text-xs text-gray-600">
        {l({ fr: 'Source : ', en: 'Source: ' })}
        <a href="https://cert.cyber.gouv.fr/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
          cert.cyber.gouv.fr
        </a>
        {l({ fr: ' · flux RSS publics de l’ANSSI', en: ' · public ANSSI RSS feeds' })}
      </p>
    </motion.div>
  )
}

export default CertFrFeed
