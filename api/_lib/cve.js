// Automatic CVE watch: merges three public sources into one JSON feed.
//  - NVD (NIST): newly published CVEs rated CRITICAL or HIGH, with CVSS score
//  - CISA KEV: vulnerabilities known to be exploited in the wild
//  - CERT-FR (ANSSI): French national CERT security alerts
// Each source is optional: if one is slow or down, the others are still returned.
// Used by api/cve.js (Vercel), netlify/functions/cve.js and scripts/fetch-cve.mjs.

import { getCertFr } from './certfr.js'

const NVD = 'https://services.nvd.nist.gov/rest/json/cves/2.0'
const KEV = 'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json'
const UA = { 'User-Agent': 'portfolio-cve-watch/1.0', Accept: 'application/json' }
const DAY = 86400000

const iso = d => d.toISOString().replace('Z', '').replace(/\.\d+$/, '.000')
const clip = (s = '', n = 320) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s)
const CVE_RE = /CVE-\d{4}-\d{4,}/g

async function getJson(url, ms) {
  const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(ms) })
  if (!res.ok) throw new Error(`HTTP ${res.status} on ${new URL(url).host}`)
  return res.json()
}

// Best CVSS metric available (v4.0, then v3.1, then v3.0).
function cvss(metrics = {}) {
  for (const key of ['cvssMetricV40', 'cvssMetricV31', 'cvssMetricV30']) {
    const list = metrics[key]
    if (!list?.length) continue
    const m = list.find(x => x.type === 'Primary') || list[0]
    const d = m.cvssData || {}
    return { score: d.baseScore ?? null, severity: (d.baseSeverity || m.baseSeverity || '').toLowerCase(), version: d.version, vector: d.vectorString }
  }
  return { score: null, severity: '', version: null, vector: null }
}

// "cpe:2.3:a:vendor:product:..." -> "Vendor Product"
function product(cve) {
  for (const conf of cve.configurations || []) {
    for (const node of conf.nodes || []) {
      for (const m of node.cpeMatch || []) {
        const [, , , vendor, prod] = (m.criteria || '').split(':')
        if (vendor && prod && vendor !== '*') {
          const pretty = s => s.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
          return vendor === prod || prod.startsWith(vendor + '_') ? pretty(prod) : `${pretty(vendor)} ${pretty(prod)}`
        }
      }
    }
  }
  return ''
}

async function nvdRecent(severity, days, ms) {
  const end = new Date()
  const start = new Date(end.getTime() - days * DAY)
  const url = `${NVD}?pubStartDate=${iso(start)}&pubEndDate=${iso(end)}&cvssV3Severity=${severity}&resultsPerPage=300`
  const data = await getJson(url, ms)
  return (data.vulnerabilities || []).map(({ cve }) => {
    const m = cvss(cve.metrics)
    const desc = (cve.descriptions || []).find(d => d.lang === 'en')?.value || ''
    return {
      id: cve.id,
      published: cve.published ? new Date(cve.published + (cve.published.endsWith('Z') ? '' : 'Z')).toISOString() : null,
      score: m.score,
      severity: m.severity || severity.toLowerCase(),
      vector: m.vector,
      product: product(cve),
      summary: clip(desc),
      cwe: cve.weaknesses?.[0]?.description?.find(d => d.lang === 'en')?.value || null,
    }
  })
}

// CVEs added to CISA KEV in the last `days`, with their NVD scores.
async function nvdKev(days, ms) {
  const end = new Date()
  const start = new Date(end.getTime() - days * DAY)
  const data = await getJson(`${NVD}?hasKev&kevStartDate=${iso(start)}&kevEndDate=${iso(end)}&resultsPerPage=200`, ms)
  return (data.vulnerabilities || []).map(({ cve }) => {
    const m = cvss(cve.metrics)
    const desc = (cve.descriptions || []).find(d => d.lang === 'en')?.value || ''
    return {
      id: cve.id,
      published: cve.published ? new Date(cve.published + (cve.published.endsWith('Z') ? '' : 'Z')).toISOString() : null,
      score: m.score,
      severity: m.severity,
      vector: m.vector,
      product: product(cve),
      summary: clip(desc),
      name: cve.cisaVulnerabilityName || null,
    }
  })
}

async function kevRecent(ms) {
  const data = await getJson(KEV, ms)
  return (data.vulnerabilities || [])
    .map(v => ({
      id: v.cveID,
      dateAdded: v.dateAdded ? new Date(v.dateAdded + 'T00:00:00Z').toISOString() : null,
      product: [v.vendorProject, v.product].filter(Boolean).join(' '),
      name: v.vulnerabilityName,
      summary: clip(v.shortDescription || ''),
      ransomware: v.knownRansomwareCampaignUse === 'Known',
      dueDate: v.dueDate || null,
    }))
    .sort((a, b) => (b.dateAdded || '').localeCompare(a.dateAdded || ''))
}

const settle = p => p.then(value => ({ ok: true, value }), error => ({ ok: false, error: String(error?.message || error) }))

export async function getCveFeed() {
  const [crit, high, kev, scoredKev, certfr] = await Promise.all([
    settle(nvdRecent('CRITICAL', 7, 9000)),
    settle(nvdRecent('HIGH', 2, 9000)),
    settle(kevRecent(9000)),
    settle(nvdKev(30, 9000)),
    settle(getCertFr({ alertes: 8, avis: 0 })),
  ])

  const kevAll = kev.ok ? kev.value : []
  const kevById = new Map(kevAll.map(k => [k.id, k]))
  const alertes = certfr.ok ? certfr.value.alertes : []
  // CVE ids quoted in CERT-FR alerts, to flag them on matching entries.
  const certById = new Map()
  for (const a of alertes) for (const id of (a.title + ' ' + a.summary).match(CVE_RE) || []) certById.set(id, a)

  const byId = new Map()
  const add = item => {
    const prev = byId.get(item.id)
    byId.set(item.id, prev ? { ...prev, ...Object.fromEntries(Object.entries(item).filter(([, v]) => v != null && v !== '')) } : item)
  }

  // Keep the feed small: every critical, the 30 most recent high ones.
  const recentHigh = (high.ok ? high.value : []).sort((a, b) => (b.published || '').localeCompare(a.published || '')).slice(0, 30)
  for (const v of [...(crit.ok ? crit.value : []), ...recentHigh]) add({ ...v, sources: ['NVD'] })
  for (const v of scoredKev.ok ? scoredKev.value : []) add({ ...v, sources: ['NVD'] })

  // Newly exploited vulnerabilities (last 30 days), even when NVD has no fresh entry for them.
  const since = Date.now() - 30 * DAY
  for (const k of kevAll.filter(k => k.dateAdded && Date.parse(k.dateAdded) >= since).slice(0, 25)) {
    add({
      id: k.id,
      published: byId.get(k.id)?.published ?? null,
      product: byId.get(k.id)?.product || k.product,
      summary: byId.get(k.id)?.summary || k.summary,
      name: k.name,
    })
  }

  const items = [...byId.values()].map(v => {
    const k = kevById.get(v.id)
    const c = certById.get(v.id)
    const sources = new Set(v.sources || [])
    if (k) sources.add('CISA KEV')
    if (c) sources.add('CERT-FR')
    return {
      ...v,
      severity: v.severity || (k ? 'exploited' : ''),
      exploited: Boolean(k),
      exploitedSince: k?.dateAdded ?? null,
      ransomware: Boolean(k?.ransomware),
      certfr: c ? { ref: c.ref, link: c.link } : null,
      sources: [...sources],
      score: v.score ?? null,
      link: `https://nvd.nist.gov/vuln/detail/${v.id}`,
      date: k?.dateAdded && (!v.published || k.dateAdded > v.published) ? k.dateAdded : v.published,
    }
  })

  // Exploited first, then by score, then most recent.
  const rank = i => (i.exploited ? 2 : 0) + (i.severity === 'critical' ? 1 : 0)
  items.sort((a, b) => (b.date || '').slice(0, 10).localeCompare((a.date || '').slice(0, 10)) || rank(b) - rank(a) || (b.score ?? 0) - (a.score ?? 0))

  return {
    updatedAt: new Date().toISOString(),
    window: { criticalDays: 7, highDays: 2, exploitedDays: 30 },
    stats: {
      critical: items.filter(i => i.severity === 'critical').length,
      high: items.filter(i => i.severity === 'high').length,
      exploited: items.filter(i => i.exploited).length,
      certfr: alertes.length,
    },
    sources: {
      nvd: crit.ok || high.ok ? 'ok' : crit.error,
      nvdKev: scoredKev.ok ? 'ok' : scoredKev.error,
      kev: kev.ok ? 'ok' : kev.error,
      certfr: certfr.ok ? 'ok' : certfr.error,
    },
    items,
    certfr: alertes,
  }
}
