// Reads the public CERT-FR (ANSSI) RSS feeds and returns the latest
// security alerts ("alertes") and advisories ("avis") as plain JSON.
// Shared by the Vercel function (api/certfr.js), the Netlify function
// and the build-time snapshot (scripts/fetch-certfr.mjs).

const FEEDS = {
  alertes: ['https://cert.cyber.gouv.fr/alerte/feed/', 'https://www.cert.ssi.gouv.fr/alerte/feed/'],
  avis: ['https://cert.cyber.gouv.fr/avis/feed/', 'https://www.cert.ssi.gouv.fr/avis/feed/'],
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

const decode = (s = '') =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => {
      if (e[0] === '#') {
        const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)
        return Number.isFinite(code) ? String.fromCodePoint(code) : m
      }
      return ENTITIES[e.toLowerCase()] ?? m
    })
    .replace(/<[^>]+>/g, '')
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim()

const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, 'i'))
  return m ? decode(m[1]) : ''
}

export function parseFeed(xml, kind) {
  const items = xml.match(/<item>[\s\S]*?<\/item>/gi) || []
  return items
    .map(item => {
      const link = tag(item, 'link') || tag(item, 'guid')
      const ref = (link.match(/CERTFR-\d{4}-(?:ALE|AVI)-\d+/i) || [''])[0].toUpperCase()
      const rawTitle = tag(item, 'title')
      // Titles end with "(04 décembre 2026)": keep the date in its own field.
      const title = rawTitle.replace(/\s*\([^()]*\d{4}\)\s*$/, '')
      const updated = /^\[MàJ\]/i.test(title)
      const date = new Date(tag(item, 'pubDate'))
      let summary = tag(item, 'description')
      if (summary.length > 260) summary = summary.slice(0, 257).replace(/\s+\S*$/, '') + '…'
      return {
        kind,
        ref,
        title: title.replace(/^\[MàJ\]\s*/i, ''),
        updated,
        summary,
        link: link.replace('://www.cert.cyber.gouv.fr', '://cert.cyber.gouv.fr'),
        date: Number.isNaN(date.getTime()) ? null : date.toISOString(),
      }
    })
    .filter(i => i.link)
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
}

async function fetchFirst(urls) {
  let lastError
  for (const url of urls) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'portfolio-certfr-feed/1.0', Accept: 'application/rss+xml, application/xml, text/xml' },
        redirect: 'follow',
        signal: AbortSignal.timeout(8000),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status} on ${url}`)
      return await res.text()
    } catch (err) {
      lastError = err
    }
  }
  throw lastError
}

export async function getCertFr({ alertes = 6, avis = 10 } = {}) {
  const [alerteXml, avisXml] = await Promise.all([fetchFirst(FEEDS.alertes), fetchFirst(FEEDS.avis)])
  return {
    source: 'CERT-FR (ANSSI)',
    updatedAt: new Date().toISOString(),
    alertes: parseFeed(alerteXml, 'alerte').slice(0, alertes),
    avis: parseFeed(avisXml, 'avis').slice(0, avis),
  }
}
